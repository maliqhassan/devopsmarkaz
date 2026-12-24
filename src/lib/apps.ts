import {
  Bell,
  Bot,
  BookOpen,
  CalendarClock,
  Camera,
  ChartColumn,
  ChartPie,
  ClipboardCheck,
  Coins,
  FileSpreadsheet,
  GraduationCap,
  HandCoins,
  Hourglass,
  Languages,
  LayoutGrid,
  Lock,
  MessageCircle,
  MessagesSquare,
  Mic,
  Percent,
  PiggyBank,
  QrCode,
  Receipt,
  Repeat,
  ScanLine,
  ShieldCheck,
  Timer,
  Users,
  Wallet,
  WifiOff,
  type LucideIcon,
} from "lucide-react";

export type AppPage = {
  /** Matches the project slug in site.ts and the /apps/[slug] route. */
  slug: string;
  name: string;
  /** Hero headline, split so the second part can be highlighted. */
  headline: [string, string];
  summary: string;
  category: string;
  /** App brand color used for highlights on its page. */
  accent: string;
  icon: string;
  playUrl: string;
  screens: string[];
  highlights: { value: string; label: string }[];
  features: { icon: LucideIcon; title: string; text: string }[];
  steps: { title: string; text: string }[];
  plans: { name: string; note: string; items: string[]; featured?: boolean }[];
  privacy: { title: string; text: string };
  faqs: { q: string; a: string }[];
};

const screens = (slug: string, count: number) =>
  Array.from({ length: count }, (_, i) => `/apps/${slug}/screen-${i + 1}.png`);

export const apps: AppPage[] = [
  {
    slug: "translita",
    name: "Translita Offline Translator",
    headline: ["Say it in", "any language."],
    summary:
      "An offline translator and language-learning app in one. Translate text, voice, photos and conversations in 85+ languages — or learn to speak one with Fabalita, your AI language coach.",
    category: "Education · Translation",
    accent: "#22c3e6",
    icon: "/projects/apps/translita-icon.png",
    playUrl: "https://play.google.com/store/apps/details?id=com.translita.app",
    screens: screens("translita", 5),
    highlights: [
      { value: "85+", label: "Languages online" },
      { value: "50+", label: "Languages offline" },
      { value: "60-day", label: "AI language course" },
      { value: "Free", label: "Full translator" },
    ],
    features: [
      {
        icon: WifiOff,
        title: "Offline translator",
        text: "Download language packs and translate without Wi-Fi or mobile data — perfect for flights, travel and roaming.",
      },
      {
        icon: Mic,
        title: "Voice translator",
        text: "Speak instead of typing, and hear every translation read aloud with text to speech.",
      },
      {
        icon: Camera,
        title: "Camera translator",
        text: "Point your camera at signs, menus, labels and printed pages. Text is recognised on your device, then translated.",
      },
      {
        icon: MessagesSquare,
        title: "Conversation mode",
        text: "Talk face to face with two microphones, one for each person — Translita translates both sides.",
      },
      {
        icon: GraduationCap,
        title: "Fabalita AI coach",
        text: "A 60-day course from beginner (A1) to everyday conversations (A2) in about 10 minutes a day.",
      },
      {
        icon: Bot,
        title: "AI speaking practice",
        text: "Chat with a friendly AI partner in real situations — a café, a hotel, the airport — with gentle corrections.",
      },
      {
        icon: Languages,
        title: "Text translator",
        text: "Type or paste text, detect the language automatically, swap in one tap, then copy, share or listen.",
      },
      {
        icon: BookOpen,
        title: "Phrasebook & history",
        text: "Ready-made travel phrases, searchable history and favourites, with large text, flags and dark mode.",
      },
    ],
    steps: [
      { title: "Pick your languages", text: "Choose from 85+ languages, or let Translita detect the language for you." },
      { title: "Download for offline", text: "Save both languages of a pair once and translate anywhere, signal or not." },
      { title: "Type, speak or snap", text: "Translate text, voice, photos or a live conversation — then learn with Fabalita." },
    ],
    plans: [
      { name: "Free", note: "Forever", items: ["The full translator", "Offline language packs", "Voice, camera & conversation", "Supported by ads"] },
      { name: "Translita Pro", note: "Monthly or yearly", items: ["Everything in Free", "Ad-free translator", "Low monthly or yearly price"] },
      {
        name: "Fabalita Elite",
        note: "Learn a language",
        featured: true,
        items: ["Every Fabalita course & AI coaching", "German, French, Spanish, Italian, Portuguese & Swedish", "Certificate after the final exam", "Ad-free translator included"],
      },
    ],
    privacy: {
      title: "Translations that stay on your phone",
      text: "Offline translations and camera text recognition happen entirely on your device. Online translations send only the text you translate, and AI lessons send only what you write or say in them.",
    },
    faqs: [
      { q: "Does Translita work without internet?", a: "Yes. Download language packs and translate offline in 50+ languages with no Wi-Fi or mobile data at all. Online, Translita covers 85+ languages." },
      { q: "What is Fabalita?", a: "Fabalita is Translita's AI language coach: a 60-day course that takes you from complete beginner (A1) to everyday conversations (A2) in German, French, Spanish, Italian, Brazilian Portuguese or Swedish. Day 1 of every course is free." },
      { q: "Can it translate a conversation?", a: "Yes. Conversation mode gives each person their own microphone and translates both sides. Conversations are saved so you can carry on later or clear them anytime." },
      { q: "Is Translita free?", a: "The full translator is free with ads. Translita Pro removes ads, and Fabalita Elite adds every course and AI coaching. You can cancel anytime in Google Play." },
    ],
  },
  {
    slug: "unbreakable",
    name: "Unbreakable — App Blocker & Focus",
    headline: ["Your phone.", "Your limits."],
    summary:
      "Pick the apps that pull you away, choose how long to block them, and get on with your day. When you open a blocked app, you get a calm reminder instead of the feed.",
    category: "Productivity · Digital Wellbeing",
    accent: "#9fd8ad",
    icon: "/projects/apps/unbreakable-icon.png",
    playUrl: "https://play.google.com/store/apps/details?id=com.unbreakablelock.app",
    screens: screens("unbreakable", 6),
    highlights: [
      { value: "1 tap", label: "To lock distractions" },
      { value: "100%", label: "Data stays on your phone" },
      { value: "0", label: "Accounts required" },
      { value: "Free", label: "To get started" },
    ],
    features: [
      {
        icon: Timer,
        title: "Lock timer",
        text: "Block an app for fifteen minutes or eight hours. The countdown runs from a real clock, so restarting won't end it early.",
      },
      {
        icon: Hourglass,
        title: "Daily limits",
        text: "Give an app fifteen minutes a day. Once the allowance is gone it locks itself, and everything resets at midnight.",
      },
      {
        icon: Lock,
        title: "Strict Mode",
        text: "No cancel button, on purpose. Turn it on and there's no extra minute or snooze to talk yourself into.",
      },
      {
        icon: ChartColumn,
        title: "Screen time report",
        text: "See your day hour by hour, grouped into social, entertainment and productivity, plus your most-used apps.",
      },
      {
        icon: CalendarClock,
        title: "Schedules",
        text: "Block social apps on weeknights or during work hours automatically. Schedules survive a restart.",
      },
      {
        icon: ShieldCheck,
        title: "Honest by design",
        text: "No hidden services or accessibility tricks. If Android ever stops a lock, Unbreakable tells you plainly.",
      },
    ],
    steps: [
      { title: "Pick the apps", text: "Choose the apps that steal your day — it takes about 30 seconds." },
      { title: "Set a timer, limit or schedule", text: "Lock them now, cap them daily, or block them on a schedule." },
      { title: "Stay focused", text: "Open a blocked app and get a calm reminder instead of the feed." },
    ],
    plans: [
      { name: "Free", note: "Forever", items: ["One protected app", "Any timer length", "Daily usage limits", "Screen time report", "Supported by ads"] },
      {
        name: "Pro",
        note: "Unlock everything",
        featured: true,
        items: ["Unlimited apps", "Recurring schedules", "Strict Mode", "No ads", "Subscription follows you to a new phone"],
      },
    ],
    privacy: {
      title: "Your habits never leave your phone",
      text: "Blocked apps, schedules, limits and usage figures stay on your device. No account required, no analytics, no tracking — and no server of ours for your data to go to. Usage Access reads app names and times only, never your screen contents or messages.",
    },
    faqs: [
      { q: "Can I end a lock early?", a: "Outside Strict Mode you can take one more minute, a short snooze or the rest of the day. With Strict Mode on, there's no way out until the timer ends — that's the point." },
      { q: "Does Unbreakable read my messages?", a: "No. Usage Access only tells the app which app is in front of you and how long you use it. It never sees your screen contents, messages or anything inside your apps." },
      { q: "Do I need an account?", a: "No. Signing in is optional and only exists so a Pro subscription follows you to a new phone." },
      { q: "Why does it ask for Autostart on some phones?", a: "Some manufacturers' battery managers stop background apps. Unbreakable shows you where the Autostart setting is so your locks keep running." },
    ],
  },
  {
    slug: "money-manager",
    name: "Money Manager: Expense Tracker",
    headline: ["Find where your", "money goes."],
    summary:
      "A simple expense tracker and budget planner that helps you see where your money goes, stay on budget and save for what matters. No bank login, no account — start tracking in under a minute.",
    category: "Finance · Budgeting",
    accent: "#2bb7c2",
    icon: "/projects/apps/moneymanager-icon.png",
    playUrl: "https://play.google.com/store/apps/details?id=com.expensemanage.app",
    screens: screens("money-manager", 6),
    highlights: [
      { value: "< 1 min", label: "To start tracking" },
      { value: "90+", label: "Currencies" },
      { value: "100%", label: "Works offline" },
      { value: "0", label: "Bank logins, ever" },
    ],
    features: [
      {
        icon: Receipt,
        title: "Track expenses & income",
        text: "Add a transaction in a few taps with category, account, note and date. Split payments and attach receipt photos.",
      },
      {
        icon: ChartPie,
        title: "Budget planner",
        text: "Set monthly budgets by category, see what's left to spend and spot overspending before the month ends.",
      },
      {
        icon: Wallet,
        title: "Accounts & balances",
        text: "Cash, bank accounts, credit cards and wallets in one place, with your total balance and each account's history.",
      },
      {
        icon: Bell,
        title: "Bills & reminders",
        text: "Add rent, subscriptions and loans once. Recurring payments are logged on schedule, with reminders before they're due.",
      },
      {
        icon: PiggyBank,
        title: "Savings goals",
        text: "Save for a holiday, an emergency fund or a new phone, and see how close you are.",
      },
      {
        icon: ChartColumn,
        title: "Reports & insights",
        text: "Spending by category and merchant, monthly comparisons and your real savings rate.",
      },
      {
        icon: Coins,
        title: "Multi-currency",
        text: "Pick from 90+ currencies and record spending abroad, with automatic or custom exchange rates.",
      },
      {
        icon: FileSpreadsheet,
        title: "CSV import & export",
        text: "Import your bank's CSV statement with a preview first, and export all your data at any time.",
      },
    ],
    steps: [
      { title: "Add your accounts", text: "Cash, bank, cards and wallets — no bank login or sign-up needed." },
      { title: "Log spending in seconds", text: "Add expenses as they happen, or let recurring bills log themselves." },
      { title: "Budget and save", text: "Set budgets and goals, then watch your trends and savings rate improve." },
    ],
    plans: [
      { name: "Free", note: "Forever", items: ["Every budgeting & tracking feature", "Works fully offline", "CSV import & export", "Supported by ads"] },
      {
        name: "MoneyManager Pro",
        note: "Monthly or yearly",
        featured: true,
        items: ["Everything in Free", "Sign in with Google", "Back up & sync across devices", "No ads"],
      },
    ],
    privacy: {
      title: "Your money data stays yours",
      text: "MoneyManager works fully offline and stores your data on your phone, not in the cloud, unless you choose to sync. No bank connection and no bank passwords — ever.",
    },
    faqs: [
      { q: "Do I need to connect my bank?", a: "No. MoneyManager never asks for a bank connection or bank password. You can import your bank's CSV statement if you want to bring in past transactions." },
      { q: "Does it work offline?", a: "Yes. Everything works without internet, and your data is stored on your phone unless you choose to sync with Pro." },
      { q: "Can I track spending in other currencies?", a: "Yes. Choose your main currency from 90+ options and record spending in others, with exchange rates updated automatically or entered by you." },
      { q: "What does Pro add?", a: "Pro lets you sign in with Google to back up and sync across devices, and removes ads. Every budgeting and tracking feature stays free." },
    ],
  },
  {
    slug: "evenly",
    name: "Evenly Split – Shared Expenses",
    headline: ["Split bills,", "stay friends."],
    summary:
      "Split bills with flatmates, trips, couples and teams. Add a bill, choose who shared it, and Evenly keeps one clear balance for everyone — so you always know who owes what and can settle up in a tap.",
    category: "Finance · Shared Expenses",
    accent: "#a9cdb0",
    icon: "/projects/apps/evenly-icon.png",
    playUrl: "https://play.google.com/store/apps/details?id=com.evenlysplit.app",
    screens: screens("evenly", 8),
    highlights: [
      { value: "5", label: "Ways to split" },
      { value: "8", label: "Languages" },
      { value: "1", label: "Balance per person" },
      { value: "0", label: "Bank details needed" },
    ],
    features: [
      { icon: Percent, title: "Split any way", text: "Equally, by exact amounts, percentages, shares or adjustments — and splits always add up exactly, down to the last cent." },
      { icon: Receipt, title: "Item-by-item splits", text: "Split a bill line by line, with tax and tip shared fairly. Save a default split for each group." },
      { icon: Users, title: "Know who owes what", text: "One balance per person across all your groups — green is what you're owed, red is what you owe." },
      { icon: HandCoins, title: "Settle up in a tap", text: "Record a payment and the other person confirms it, or send a friendly reminder. Evenly never moves money itself." },
      { icon: QrCode, title: "Invite with a link or QR", text: "Bring friends into a group instantly and get notified when expenses are added or settled." },
      { icon: Repeat, title: "Recurring expenses", text: "Rent, bills and subscriptions are added on schedule, so shared costs never slip through." },
      { icon: ScanLine, title: "Receipt scanning", text: "Scan a receipt on your phone to fill in the total, date and items automatically." },
      { icon: Coins, title: "Multi-currency & CSV", text: "Every currency tracked separately with an approximate total at today's rates, plus CSV import from spreadsheets or bank exports." },
    ],
    steps: [
      { title: "Create a group", text: "Flatmates, a trip, a couple or a team — invite everyone with a link or QR code." },
      { title: "Add a bill", text: "Enter the amount, choose who shared it and how to split it." },
      { title: "Settle up", text: "Check who owes what, record payments and send reminders when needed." },
    ],
    plans: [
      { name: "Free", note: "Forever", items: ["3 groups you create", "15 expenses a month", "Unlimited joining & settling up", "Supported by small ads"] },
      {
        name: "Evenly Pro",
        note: "Monthly or yearly",
        featured: true,
        items: ["Unlimited groups & expenses", "Receipt scanning & item-by-item splits", "Currency totals & CSV import", "No ads"],
      },
    ],
    privacy: {
      title: "Private by design",
      text: "Your groups and expenses are only visible to the people you invite. Sign in securely with Google. Evenly only records payments made elsewhere — it never moves money or asks for bank details.",
    },
    faqs: [
      { q: "Does Evenly move money?", a: "No. Evenly only records payments you make elsewhere, like cash or a bank transfer. It never moves money or asks for bank details." },
      { q: "Who can see my expenses?", a: "Only the people you invite to a group. Your groups and expenses aren't visible to anyone else." },
      { q: "What's free and what's Pro?", a: "Free includes 3 groups you create and 15 expenses a month, with small ads. Joining friends' groups and settling up are always unlimited. Pro removes the limits and ads and adds receipt scanning, item-by-item splits, currency totals and CSV import." },
      { q: "Which languages does Evenly support?", a: "English, Urdu, Arabic, Hindi, Spanish, French, Turkish and Indonesian." },
    ],
  },
  {
    slug: "cuebook",
    name: "CueBook: Snooker Club Manager",
    headline: ["Run your club,", "not a register."],
    summary:
      "CueBook replaces the paper register at your snooker club counter. Tables, timers, bills, udhaar, expenses and daily cash — all on one screen, with the owner watching live from their own phone.",
    category: "Business · Club Management",
    accent: "#3fb57f",
    icon: "/projects/apps/cuebook-icon.png",
    playUrl: "https://play.google.com/store/apps/details?id=com.cuebook.app",
    screens: screens("cuebook", 8),
    highlights: [
      { value: "1-tap", label: "Start a game" },
      { value: "15 days", label: "Free trial" },
      { value: "2", label: "Languages + voice" },
      { value: "Offline", label: "Counter keeps working" },
    ],
    features: [
      { icon: LayoutGrid, title: "Every table at a glance", text: "See which tables are free, running or paused. Start a game in one tap — the timer and bill run on their own." },
      { icon: Timer, title: "Flexible rates", text: "Per-minute, per-frame or fixed rates, with night and weekend pricing, and split a bill between players." },
      { icon: BookOpen, title: "Udhaar khata", text: "Every customer has their own khata of games, payments and what they owe. Take cash, JazzCash, Easypaisa or bank transfer." },
      { icon: MessageCircle, title: "WhatsApp reminders", text: "Send udhaar reminders and statements on WhatsApp. Mistakes are corrected with a record, never erased." },
      { icon: Receipt, title: "Expenses & canteen", text: "Record expenses and canteen sales, and set monthly bills like rent and salaries once, then mark them paid." },
      { icon: ClipboardCheck, title: "Close the day", text: "Compare the cash in the drawer with what the app expects, so every day ends balanced." },
      { icon: ChartColumn, title: "Owner reports & alerts", text: "Watch the club live from anywhere, get alerts when a bill is cancelled or lowered, and export reports as PDF or Excel." },
      { icon: WifiOff, title: "Works without internet", text: "The counter keeps working when the internet goes, and everything syncs when it's back. Use it in English or Urdu, with voice entry." },
    ],
    steps: [
      { title: "Set up your club", text: "Add your tables and rates, and decide what the counter person can do." },
      { title: "Start games", text: "Tap a table to start a game — the timer and bill run on their own." },
      { title: "Bill and close", text: "Take payment or leave it on udhaar, then close the day against the cash drawer." },
    ],
    plans: [
      { name: "Free trial", note: "15 days", items: ["Your first club", "Every feature included", "No card needed"] },
      {
        name: "CueBook",
        note: "USD 2 a month per club",
        featured: true,
        items: ["Unlimited tables & games", "Udhaar khata & WhatsApp reminders", "Owner live view, alerts & reports", "Billed through Google Play"],
      },
    ],
    privacy: {
      title: "A record you can trust",
      text: "Mistakes are corrected with a record, never erased, and the owner decides what the counter person can do — so the books stay honest even when you're not at the club.",
    },
    faqs: [
      { q: "Does CueBook work without internet?", a: "Yes. The counter keeps working when the internet goes, and everything syncs when it's back." },
      { q: "Can I watch my club when I'm not there?", a: "Yes. The owner sees the club live from their own phone, gets a notification when it opens or closes, and alerts when a bill is cancelled or lowered." },
      { q: "How much does it cost?", a: "15 days free for your first club, no card needed. Then USD 2 a month per club, through Google Play." },
      { q: "Which languages does CueBook support?", a: "English and Urdu, and you can speak entries by voice in either language." },
    ],
  },
];

export const getApp = (slug: string) => apps.find((a) => a.slug === slug);
