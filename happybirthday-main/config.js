/**
 * ✨ EDIT THIS FILE to customize the birthday greeting! ✨
 *
 * This is the ONLY file you need to modify.
 * No need to touch HTML, CSS, or any other JavaScript files.
 *
 * AVAILABLE SECTION TYPES:
 *   "greeting"      → Opening greeting with recipient's name
 *   "announcement"  → Birthday announcement text
 *   "chatbox"       → Chat message with typing animation
 *   "ideas"         → Sequential text reveals, one by one
 *   "quote"         → Styled quote card with optional author
 *   "countdown"     → Animated 3-2-1 countdown
 *   "stars"         → Twinkling stars background
 *   "fireworks"     → Colorful firework sparks burst
 *   "balloons"      → Floating balloon animation
 *   "profile"       → Profile photo with birthday wish
 *   "confetti"      → Confetti burst animation
 *   "closing"       → Closing message with replay button
 *
 * HOW TO USE:
 *   REMOVE a section  → Delete its object from the sections array
 *   DUPLICATE          → Copy-paste any section object
 *   REORDER            → Move the section object up/down in the array
 *   EDIT TEXT          → Change the string values
 */

const CONFIG = {
  // ── Recipient Info ────────────────────────────────────────────
  name: "Sayangkuu",
  photo: "./img/pa.jpeg",       // Place your photo in the img/ folder
  music: "./music/You're Still The One.mp3",      // Place your music in the music/ folder

  // ── Theme Colors ──────────────────────────────────────────────
  // A toggle button lets the viewer switch between dark & light mode.
  colors: {
    primary: "#f472b6",           // Main accent color (rose pink)
    accent: "#60a5fa",            // Secondary accent color (sky blue)
    dark: {
      background: "#0f172a",      // Slate 900
      text: "#f1f5f9",            // Slate 100
    },
    light: {
      background: "#fafaf9",      // Stone 50
      text: "#1e293b",            // Slate 800
    },
  },

  // ── Default Color Mode ────────────────────────────────────────
  // Options: "dark" or "light"
  defaultMode: "dark",

  // ── Sections ──────────────────────────────────────────────────
  // Add, remove, duplicate, or reorder as you wish!
  sections: [
    {
      type: "greeting",
      title: "Hiii",
      subtitle: "I lovee uu somuchh in every universee!",
    },
    {
      type: "countdown",
      from: 3,                    // Countdown from this number
      goText: "🎉",              // Text shown after countdown ends
    },
    {
      type: "announcement",
      text: "it's your birthday!! SWEET SEVENTEEN YAAA:D",
    },
    {
      type: "chatbox",
      message:
        "happy birthdayy cantikuuu, aku berdoaaa kamu selalu jadi diri kamu sendrii, jadii anak baik, selalu mendapatkan kebahagiaan yaaa!",
      buttonText: "Send",
    },
    {
      type: "ideas",
      lines: [
        "Makasii yaa udaa hadir dalam hidupku.",
        "kehadiran muu sangatt berhargaa di dunia ini.",
        "itu karenaa kamu <strong>special</strong>.",
        "Because,",
        "You are Special <span>:)</span>",
      ],
      bigLetters: "SO",
    },
    {
      type: "quote",
      text: "Selamat ulang tahun untuk seseorang yang menjadi rumah bagi hatiku Jika hidup adalah perjalanan panjang yang penuh persimpangan maka kamu adalah alasan mengapa aku tidak takut tersesat Kehadiranmu mengajarkanku bahwa dicintai bukan tentang menemukan seseorang yang sempurna tetapi menemukan seseorang yang membuat dunia terasa lebih hangat setiap harinya Hari ini usiamu bertambah tetapi cintaku padamu juga ikut bertambah Semoga semesta selalu baik padamu karena seseorang sebaik kamu pantas mendapatkan kebahagiaan yang tak pernah setengah setengah Terima kasih sudah lahir Terima kasih sudah bertahan Dan terima kasih karena memilih tetap ada.",
      author: "cowo nya aii",
    },
    {
      type: "stars",
      count: 40,
    },
    {
      type: "balloons",
      count: 25,
    },
    {
      type: "profile",
      wishTitle: "Happy Birthday!",
      wishText: "i always be with you! ;)",
    },
    {
      type: "fireworks",
      count: 24,
    },
    {
      type: "confetti",
      count: 9,
    },
    {
      type: "closing",
      text: "Okay, now come back and tell me if you liked it.",
      replayText: "Or click, if you want to watch it again.",
    },
  ],
};
