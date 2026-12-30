export interface AutoComment {
  id: string;
  authorName: string;
  text: string;
  baseLikes: number;
  timestampMs: number;
  hourIndex: number;
}

const HOUR_MS = 60 * 60 * 1000;
// Fixed launch anchor aligned with the landing page release.
// Starts with 3 visible community reviews immediately, then adds 1 new unique review every 1 hour forever.
const ANCHOR_MS = Date.UTC(2026, 11, 30, 20, 41, 0);

const AUTHOR_NAMES = [
  'Tanvir Ahmed',
  'Sadia Rahman',
  'Rakib Hasan',
  'Nusrat Jahan',
  'Ariful Islam',
  'Mehedi Karim',
  'Farhana Akter',
  'Shahin Alam',
  'Nadia Sultana',
  'Jahid Hossain',
  'Mim Chowdhury',
  'Imran Khan',
  'Kamrul Islam',
  'Tanjila Akter',
  'Sakibul Hasan',
  'Sumon Mia',
  'Jannat Ferdous',
  'Rifat Hossain',
  'Tamim Rahman',
  'Sohel Rana',
  'Ashikur Rahman',
  'Rubel Ahmed',
  'Faruk Hossain',
  'Munna Islam',
  'Tania Begum',
  'Nasir Uddin',
  'Shuvo Das',
  'Lima Akter',
  'Rasel Mia',
  'Puja Sen',
  'Mahmudul Hasan',
  'Fariha Islam',
  'Sabbir Hossain',
  'Afsana Mimi',
  'Mizanur Rahman',
  'Riya Chowdhury',
];

const REVIEW_MESSAGES = [
  'Alhamdulillah, really smooth app! Already completed my first few daily tasks and withdrew directly to bKash.',
  'Best earning app I have tried so far. Tasks are super easy and payout arrived without any hassle.',
  'অনেক ভালো একটি অ্যাপ! প্রতিদিন কিছু সময় কাজ করে ভালো টাকা ইনকাম করা যাচ্ছে।',
  'Tried it with low expectations, but the daily bonus and quick Nagad withdrawal genuinely impressed me.',
  'Very clean interface and fast loading on Android. Got my payment confirmed in just a few minutes!',
  'খুব সুন্দর এবং বিশ্বস্ত প্ল্যাটফর্ম। আজকে প্রথমবার উইথড্র দিলাম, টাকা পেয়ে গেছি।',
  'Love that you can sync between PC web and Android app. Makes finishing daily tasks so effortless.',
  'Great side-income platform for students. Simple app tasks, clear rewards, and honest payouts.',
  'ভাই সত্যিই দারুণ কাজ করে! ফ্রি সময়ে অ্যাপ ইউজ করেই ভালো আর্নিং হচ্ছে।',
  'Instant verification and zero confusing steps. Recommended this to three friends already.',
  'Daily check-in bonuses add up quickly! Really happy with the bKash and Nagad support.',
  'একদম রিয়েল পেমেন্ট দেয়। আগে অনেক অ্যাপ ট্রাই করেছি, কিন্তু Task Winner সবচেয়ে সেরা।',
  'Super lightweight APK, installed in seconds and runs smoothly even on older phones.',
  'Consistent earning opportunities every day. Payout to PayPal worked seamlessly for me.',
  'প্রতিদিন নতুন নতুন টাস্ক আসে, বোর হওয়ার কোনো সুযোগ নেই। পেমেন্টও অনেক ফাস্ট।',
  'Easy to use, trustworthy, and the rewards are actually worth the time spent.',
  'Got my second payout today! So glad I found a reliable platform that pays on time.',
  'সাপোর্ট ও ইন্টারফেস দুটোই অসাধারণ। সবাই নিশ্চিন্তে ডাউনলোড করে কাজ শুরু করতে পারেন।',
  'The game milestones are actually fun to play and pay decent cash rewards when completed.',
  'Fastest Nagad cashout I have seen from any task app. Keep up the awesome work team!',
  'সত্যি বলতে খুব ভালো টাকা আর্নিং করা যায় যদি প্রতিদিন নিয়মিত টাস্কগুলো কমপ্লিট করা হয়।',
  'Everything is clear from install to withdrawal. No hidden tricks, just straightforward tasks.',
  'Using Task Winner every evening after classes—nice extra pocket money each week!',
  'অনেক দিন ধরে খুঁজছিলাম এমন একটা ট্রাস্টেড অ্যাপ। ফাইনালি পেলাম, থ্যাংকস!',
  'Smooth experience on both mobile and desktop browser. Earned my welcome bonus right after install.',
  'Really appreciate the bKash, Nagad, and Crypto payout options all in one place.',
  'খুব সহজ টাস্ক, যে কেউ খুব সহজেই করতে পারবে এবং প্রতিদিন ভালো আয় করতে পারবে।',
  'Solid app with regular task refreshes. My withdrawal landed smoothly with zero stress.',
  'Just got paid again via bKash! Super reliable platform, 5 stars from me.',
  'ডিজাইনটা যেমন প্রিমিয়াম, কাজ করাও তেমন সহজ। নিয়মিত পেমেন্ট পাচ্ছি।',
  'Awesome way to turn spare minutes into real cash rewards. Definitely worth downloading.',
  'Verified and working smoothly. Love watching my daily balance grow step by step!',
];

function seededUnit(seed: number): number {
  let x = (seed + 0x6d2b79f5) | 0;
  x = Math.imul(x ^ (x >>> 15), x | 1);
  x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
  return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
}

export function getAutoCommentHourIndex(nowMs: number = Date.now()): number {
  if (nowMs <= ANCHOR_MS) return 0;
  return Math.floor((nowMs - ANCHOR_MS) / HOUR_MS);
}

export function getMsUntilNextAutoComment(nowMs: number = Date.now()): number {
  if (nowMs < ANCHOR_MS) {
    return Math.max(1000, ANCHOR_MS + HOUR_MS - nowMs);
  }
  const currentIdx = getAutoCommentHourIndex(nowMs);
  return Math.max(1000, ANCHOR_MS + (currentIdx + 1) * HOUR_MS - nowMs);
}

/**
 * Generates visible hourly auto-comments (newest first).
 * Starts with 3 initial reviews immediately, then unlocks 1 brand-new unique review every 1 hour forever.
 */
export function getVisibleAutoComments(
  nowMs: number = Date.now(),
  maxCount: number = 12
): AutoComment[] {
  const currentHour = getAutoCommentHourIndex(nowMs);
  const startSequence = -2; // Shows 3 initial comments right away at hour 0 (-2, -1, 0)
  const items: AutoComment[] = [];

  for (let h = currentHour; h >= startSequence && items.length < maxCount; h--) {
    const seq = h - startSequence; // 0, 1, 2, ...
    const msgIdx = (seq * 7 + Math.floor(seededUnit(seq * 101 + 17) * 5)) % REVIEW_MESSAGES.length;
    // Guarantee non-repeating adjacent message
    const adjustedMsgIdx =
      items.length > 0 && REVIEW_MESSAGES[msgIdx] === items[items.length - 1].text
        ? (msgIdx + 1) % REVIEW_MESSAGES.length
        : msgIdx;

    const nameIdx = (seq * 5 + Math.floor(seededUnit(seq * 313 + 7) * 4)) % AUTHOR_NAMES.length;
    const baseLikes = 4 + Math.floor(seededUnit(seq * 977 + 31) * 28) + Math.min(currentHour - h, 40);
    const timestampMs = ANCHOR_MS + h * HOUR_MS;

    items.push({
      id: `auto-${h}`,
      authorName: AUTHOR_NAMES[nameIdx],
      text: REVIEW_MESSAGES[adjustedMsgIdx],
      baseLikes,
      timestampMs,
      hourIndex: h,
    });
  }

  return items;
}

export function formatRelativeTime(timestampMs: number, nowMs: number = Date.now()): string {
  const diffSec = Math.max(0, Math.floor((nowMs - timestampMs) / 1000));
  if (diffSec < 60) return 'just now';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDay = Math.floor(diffHr / 24);
  return `${diffDay}d ago`;
}
