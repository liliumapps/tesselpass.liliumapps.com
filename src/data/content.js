// What the home page says about Tessel Pass, kept here so llms.txt
// (gatsby-node.js) says the same. Each feature has a screenshot of its own:
// static/screens/<screen>.webp (see README).
const features = [
  {
    screen: "home",
    eyebrow: "Your vault",
    title: "Everything secret, in one place",
    body: "Logins, cards, identities, Wi-Fi, crypto wallets, SSH keys, API keys, bank accounts, and notes, with folders, tags, and search.",
  },
  {
    screen: "login",
    eyebrow: "Logins",
    title: "Strong passwords, codes built in",
    body: "A strength check on every password, a one-time code beside it, and custom fields and attachments when you need them.",
  },
  {
    screen: "codes",
    eyebrow: "Two-factor codes",
    title: "Every code in one tab",
    body: "Add a code from its QR or secret, then copy it with a tap. No second authenticator app to open.",
  },
  {
    screen: "check",
    eyebrow: "Password check",
    title: "Fix weak and reused passwords",
    body: "A health score for your vault, with the weak, reused, and old passwords listed and one tap from fixing.",
  },
  {
    screen: "unlock",
    eyebrow: "Unlock",
    title: "Only your master password opens it",
    body: "Or your fingerprint, through a key kept in your phone's secure hardware. Wrong guesses wait longer each time.",
  },
  {
    screen: "keepass",
    eyebrow: "KeePass",
    title: "Your vault is never locked in",
    body: "It's a standard KeePass file that opens in KeePassXC too. Bring passwords from another manager, and export them whenever you like.",
  },
]

const more = [
  ["Scan to fill", "Point the camera at a card, ID, or router sticker. Text is read on your phone, and nothing is kept."],
  ["Fills in for you", "Autofill signs you in to apps and sites while your vault is unlocked."],
  ["Locks itself", "On a timer or when you leave, and copied passwords clear from the clipboard."],
]

const principles = [
  ["No internet access", "Tessel Pass has no internet permission at all, so it can't send your passwords anywhere."],
  ["Zero knowledge", "Your vault is encrypted with your master password. Nobody else can open it, including us."],
  ["No account", "Nothing to sign up for, nothing to sync, and no tracking of any kind."],
]

// Questions people ask about Tessel Pass, answered from what the app does (its
// manifest, backup rules, and the privacy policy). Shown on the home page, in
// its FAQ structured data, and in llms.txt.
const faq = [
  [
    "Does Tessel Pass need an internet connection?",
    "No. Tessel Pass has no internet permission at all, so it works fully offline and can't send your passwords anywhere.",
  ],
  [
    "What happens if I forget my master password?",
    "Your vault can't be opened without it, by anyone, including us. There's no reset or recovery, so keep your master password somewhere safe.",
  ],
  [
    "Does Tessel Pass work with KeePass?",
    "Yes. Your vault is a standard KeePass (KDBX 4.1) database that opens in KeePassXC and other KeePass apps. You can export it as a .kdbx file and merge .kdbx files back in.",
  ],
  [
    "Can I move my passwords from another password manager?",
    "Yes. Tessel Pass can import from other password managers on the same phone, such as Google Password Manager and Bitwarden, when the phone has Google Play services. It can also merge in a KeePass .kdbx file.",
  ],
  [
    "How is my vault backed up?",
    "If Android backup is on, Android can back up your vault files to your Google account and restore them on a new phone. Only the encrypted vault files are included, and only when your phone's backup is end-to-end encrypted.",
  ],
  [
    "Does Tessel Pass have a two-factor authenticator?",
    "Yes. It keeps one-time codes beside your logins, and shows every code in one Codes tab, so you don't need a separate authenticator app.",
  ],
  [
    "Can Tessel Pass fill in passwords in other apps?",
    "Yes. Choose it as your autofill service, or on Android 14 and up as your password provider, and it fills in saved sign-ins while your vault is unlocked.",
  ],
  [
    "Is fingerprint unlock safe?",
    "Fingerprint unlock uses a key kept in your phone's secure hardware, and the key stops working if your enrolled biometrics change. Your master password always works too.",
  ],
  [
    "What happens after wrong master password guesses?",
    "Each wrong guess makes you wait longer before the next one, from 15 seconds up to 15 minutes, even if the app is closed in between. You can also choose to erase the vault after a number of failed attempts.",
  ],
  [
    "Which phones does Tessel Pass work on?",
    "Android 11 and up. It's available in 12 languages.",
  ],
  [
    "How does Tessel Pass Pro work without internet access?",
    "Tessel Pass Pro is a separate lightweight paid unlocker app on Google Play. Neither Tessel Pass nor Tessel Pass Pro has internet permission — Tessel Pass verifies the Pro key locally on your device. Opening, unlocking, and exporting your vaults always stays free.",
  ],
  [
    "Is Tessel Pass open source?",
    "Yes. The source code is licensed under GNU GPL v3.0 and published on GitHub at https://github.com/liliumapps/TesselPass.",
  ],
]

// Short facts for llms.txt.
const facts = [
  "On Google Play (https://play.google.com/store/apps/details?id=com.liliumapps.tesselpass); free core app with an optional separate offline Pro unlocker app, no ads, and no in-app purchases",
  "In early access: still young and may change between releases; keep a backup of your vault",
  "Open source under GNU GPL v3.0 (https://github.com/liliumapps/TesselPass)",
  "Android 11 and up, in 12 languages",
  "No internet permission in either app: works fully offline",
  "Zero knowledge: a KeePass (KDBX 4.1) vault encrypted with AES-256 and Argon2id",
  "No account, no analytics, no advertising, no crash reporting",
  "Made by Lilium Apps (https://liliumapps.com)",
]

module.exports = { features, more, principles, faq, facts }
