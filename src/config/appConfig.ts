export interface WithdrawalEvent {
  user: string;
  amount: string;
  method: string;
}

export const APP_CONFIG = {
  brandName: 'Task Winner',
  /**
   * Drop your custom logo image into /public/assets/ and set its path here
   * (e.g. '/assets/logo.png') to replace the default vector emblem.
   */
  logoImageUrl: '' as string,

  /**
   * Google Drive APK download URL (folder or direct file link).
   */
  apkUrl:
    'https://drive.google.com/drive/folders/11swhAQeEWNXU3cgqNI-oTzUH37ZbkStl?usp=drive_link',
  apkFileName: 'TaskWinner.apk',
  apkSize: '28 MB',
  installBonus: '+$5.00',
  version: '2.4.0',

  /**
   * Official external web platform URL for "VISIT FOR WEB".
   */
  webPlatformUrl: 'https://pchubinfo.github.io/taskwinnet/#home',

  totalPaidTarget: 12480350,
} as const;

export const LIVE_WITHDRAWALS: WithdrawalEvent[] = [
  { user: '@rakib_99', amount: '$15.50', method: 'bKash' },
  { user: '@tanvir_bd', amount: '$24.00', method: 'Nagad' },
  { user: '@sadia_m', amount: '$42.80', method: 'PayPal' },
  { user: '@ariful_21', amount: '$19.25', method: 'Crypto' },
  { user: '@nadia_k', amount: '$31.00', method: 'bKash' },
  { user: '@mehedi_x', amount: '$12.75', method: 'Nagad' },
];

export const SAMPLE_TASKS = [
  {
    title: 'Install & Try FinFlow Wallet',
    category: 'App Install',
    reward: '$2.50',
    time: '3 min',
  },
  {
    title: 'Reach Level 5 in Sky Merge',
    category: 'Mobile Game',
    reward: '$4.20',
    time: '12 min',
  },
  {
    title: 'Daily Check-In & Bonus Spin',
    category: 'Daily Streak',
    reward: '$0.85',
    time: '1 min',
  },
  {
    title: 'Complete Quick Shopping Survey',
    category: 'Survey',
    reward: '$1.90',
    time: '5 min',
  },
];
