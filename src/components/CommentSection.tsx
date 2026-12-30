import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  collection,
  doc,
  increment,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  type Timestamp,
} from 'firebase/firestore';
import { Heart, MessageSquare, Send } from 'lucide-react';
import {
  db,
  handleFirestoreError,
  OperationType,
  testConnection,
} from '../firebase';
import {
  formatRelativeTime,
  getMsUntilNextAutoComment,
  getVisibleAutoComments,
} from '../utils/autoComments';

const LOCAL_LIKES_KEY = 'tw_liked_ids_v1';

interface RemoteComment {
  id: string;
  authorName: string;
  text: string;
  likesCount: number;
  createdAtMs: number;
  source: 'remote';
}

interface DisplayComment {
  id: string;
  authorName: string;
  text: string;
  likesCount: number;
  timestampMs: number;
  source: 'remote' | 'auto';
}

function readLocalLikes(): Record<string, boolean> {
  try {
    const raw = window.localStorage.getItem(LOCAL_LIKES_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'U';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

function timestampToMs(val: unknown): number {
  if (val && typeof val === 'object' && 'toMillis' in val) {
    return (val as Timestamp).toMillis();
  }
  return Date.now();
}

export function CommentSection() {
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [remoteComments, setRemoteComments] = useState<RemoteComment[]>([]);
  const [likedMap, setLikedMap] = useState<Record<string, boolean>>(() =>
    typeof window !== 'undefined' ? readLocalLikes() : {}
  );

  const [authorName, setAuthorName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState<{ kind: 'error' | 'success'; text: string } | null>(
    null
  );
  const [likeBusyId, setLikeBusyId] = useState<string | null>(null);

  // Startup connection check
  useEffect(() => {
    void testConnection();
  }, []);

  // Hourly auto-comment rollover timer + relative timestamp refresh
  useEffect(() => {
    let rolloverTimer = 0;

    const scheduleNext = () => {
      const delay = getMsUntilNextAutoComment(Date.now()) + 150;
      rolloverTimer = window.setTimeout(() => {
        setNowMs(Date.now());
        scheduleNext();
      }, delay);
    };

    scheduleNext();

    const tickTimer = window.setInterval(() => {
      setNowMs(Date.now());
    }, 30000);

    return () => {
      window.clearTimeout(rolloverTimer);
      window.clearInterval(tickTimer);
    };
  }, []);

  // Real-time Firestore public comments stream (bounded to latest 40)
  useEffect(() => {
    const commentsRef = collection(db, 'comments');
    const q = query(commentsRef, orderBy('createdAt', 'desc'), limit(40));

    const unsub = onSnapshot(
      q,
      (snapshot) => {
        const items: RemoteComment[] = snapshot.docs.map((docSnap) => {
          const d = docSnap.data();
          return {
            id: docSnap.id,
            authorName: String(d.authorName ?? 'User'),
            text: String(d.text ?? ''),
            likesCount: typeof d.likesCount === 'number' ? d.likesCount : 0,
            createdAtMs: timestampToMs(d.createdAt),
            source: 'remote',
          };
        });
        setRemoteComments(items);
      },
      (error) => {
        console.error('Failed to stream comments:', error);
      }
    );

    return unsub;
  }, []);

  // Persist which comments this browser has liked
  useEffect(() => {
    try {
      window.localStorage.setItem(LOCAL_LIKES_KEY, JSON.stringify(likedMap));
    } catch {
      // Ignore storage quota errors
    }
  }, [likedMap]);

  const autoComments = useMemo(() => getVisibleAutoComments(nowMs, 10), [nowMs]);

  const combinedComments: DisplayComment[] = useMemo(() => {
    const merged: DisplayComment[] = [
      ...remoteComments.map((c) => ({
        id: c.id,
        authorName: c.authorName,
        text: c.text,
        likesCount: c.likesCount,
        timestampMs: c.createdAtMs,
        source: 'remote' as const,
      })),
      ...autoComments.map((c) => ({
        id: c.id,
        authorName: c.authorName,
        text: c.text,
        likesCount: c.baseLikes + (likedMap[c.id] ? 1 : 0),
        timestampMs: c.timestampMs,
        source: 'auto' as const,
      })),
    ];

    return merged.sort((a, b) => b.timestampMs - a.timestampMs);
  }, [remoteComments, autoComments, likedMap]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleanName = authorName.trim().slice(0, 48);
    const cleanText = commentText.trim().slice(0, 500);

    if (cleanName.length < 1) {
      setNotice({ kind: 'error', text: 'Please enter your name.' });
      return;
    }
    if (cleanText.length < 2) {
      setNotice({ kind: 'error', text: 'Please write at least 2 characters.' });
      return;
    }

    setSubmitting(true);
    setNotice(null);

    try {
      const newRef = doc(collection(db, 'comments'));
      try {
        await setDoc(newRef, {
          authorName: cleanName,
          text: cleanText,
          likesCount: 0,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setCommentText('');
        setNotice({ kind: 'success', text: 'Comment posted!' });
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `comments/${newRef.id}`);
      }
    } catch {
      setNotice({
        kind: 'error',
        text: 'Could not post comment. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleLike = async (comment: DisplayComment) => {
    const alreadyLiked = Boolean(likedMap[comment.id]);

    if (comment.source === 'auto') {
      setLikedMap((prev) => ({
        ...prev,
        [comment.id]: !alreadyLiked,
      }));
      return;
    }

    if (likeBusyId === comment.id) return;
    setLikeBusyId(comment.id);

    const commentRef = doc(db, 'comments', comment.id);

    try {
      await updateDoc(commentRef, {
        likesCount: increment(alreadyLiked ? -1 : 1),
        updatedAt: serverTimestamp(),
      });
      setLikedMap((prev) => ({ ...prev, [comment.id]: !alreadyLiked }));
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `comments/${comment.id}`);
    } finally {
      setLikeBusyId(null);
    }
  };

  return (
    <section
      aria-label="Community likes and comments"
      className="animate-rise-in mt-7 sm:mt-9 w-full"
      style={{ animationDelay: '420ms' }}
    >
      {/* Section Header */}
      <div className="flex items-center gap-2 mb-3.5 px-1">
        <MessageSquare className="w-4 h-4 text-[#f2cf68]" />
        <h2 className="font-display text-[17px] sm:text-[19px] font-bold text-[#f7eed3] tracking-tight">
          User Comments &amp; Reviews
        </h2>
        <span className="text-xs text-slate-400 tabular-nums">
          · {combinedComments.length}
        </span>
      </div>

      {/* Comment Composer Card */}
      <form
        onSubmit={handleSubmit}
        className="card-glass-stats rounded-[16px] p-4 sm:p-5 mb-4"
      >
        <div className="mb-2.5">
          <input
            type="text"
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            maxLength={48}
            placeholder="Your name (e.g. Rakib Hasan)"
            aria-label="Your name"
            className="w-full rounded-xl bg-[#090f20]/90 border border-slate-400/25 px-3.5 py-2.5 text-[13.5px] text-slate-100 placeholder:text-slate-400/70 focus:outline-none focus:border-[#e6bf52]/70 transition-colors"
          />
        </div>

        <textarea
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          maxLength={500}
          rows={2}
          placeholder="Write your comment or earning review…"
          aria-label="Your comment"
          className="w-full resize-none rounded-xl bg-[#090f20]/90 border border-slate-400/25 px-3.5 py-2.5 text-[13.5px] text-slate-100 placeholder:text-slate-400/70 focus:outline-none focus:border-[#e6bf52]/70 transition-colors"
        />

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11.5px] text-slate-400">
            New review every hour · {commentText.length}/500
          </span>

          <button
            type="submit"
            disabled={submitting}
            className="btn-gold-outer rounded-xl p-[2px] cursor-pointer transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.98] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffe394]"
          >
            <span className="btn-gold-inner rounded-[10px] px-4 py-2 flex items-center gap-1.5 text-[13px] font-bold text-[#14171f] whitespace-nowrap">
              <Send className="w-3.5 h-3.5 shrink-0" />
              <span>{submitting ? 'Posting…' : 'Post Comment'}</span>
            </span>
          </button>
        </div>

        {notice && (
          <p
            role="status"
            className={`mt-2.5 text-[12px] font-medium ${
              notice.kind === 'error' ? 'text-rose-300' : 'text-emerald-300'
            }`}
          >
            {notice.text}
          </p>
        )}
      </form>

      {/* Comments Feed */}
      <div className="space-y-3">
        {combinedComments.map((comment) => {
          const isLiked = Boolean(likedMap[comment.id]);

          return (
            <article
              key={comment.id}
              className="animate-ticker-in card-glass-step rounded-[14px] px-4 py-3.5 transition-all duration-200 hover:border-[#e6bf52]/40"
            >
              <div className="flex items-start gap-3">
                {/* Avatar circle with initials */}
                <div
                  className="w-9 h-9 rounded-full shrink-0 flex items-center justify-center text-[12px] font-bold text-[#f7e29a] bg-gradient-to-br from-[#233357] to-[#11192e] border border-[#d6b25e]/35"
                  aria-hidden="true"
                >
                  {getInitials(comment.authorName)}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-[13.5px] font-semibold text-[#f7eed3] truncate">
                      {comment.authorName}
                    </h3>
                    <span className="text-[11px] text-slate-400 whitespace-nowrap shrink-0">
                      {formatRelativeTime(comment.timestampMs, nowMs)}
                    </span>
                  </div>

                  <p className="mt-1 text-[13px] text-slate-200/90 leading-relaxed break-words">
                    {comment.text}
                  </p>

                  <div className="mt-2.5 flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => void handleToggleLike(comment)}
                      disabled={likeBusyId === comment.id}
                      aria-pressed={isLiked}
                      className={`inline-flex items-center gap-1.5 text-[12px] font-medium transition-all duration-150 cursor-pointer active:scale-95 disabled:opacity-60 ${
                        isLiked
                          ? 'text-[#f7d56c]'
                          : 'text-slate-400 hover:text-[#f7e29a]'
                      }`}
                    >
                      <Heart
                        className={`w-3.5 h-3.5 transition-transform duration-150 ${
                          isLiked ? 'fill-[#f2cf68] text-[#f2cf68] scale-110' : ''
                        }`}
                      />
                      <span className="tabular-nums">{comment.likesCount}</span>
                      <span>Like</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
