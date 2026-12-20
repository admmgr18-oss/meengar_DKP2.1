/* ============================================================
   TETAPAN APP – hanya fail ini yang perlu diubah
   ============================================================ */
// 1) Link Web App Apps Script anda (berakhir dengan /exec)
self.APP_URL = 'https://script.google.com/macros/s/AKfycbxjl1jC27-EuxDWofC_EvpyPBB6zLxQ3SroapphReZZcMSBmTT_vWPy5zWC_gOC7_ly0A/execI';

// 2) Firebase (untuk notifikasi telefon). Firebase console → Project settings → General → Your apps → Web app → "Config"
self.FIREBASE_CONFIG = {
  apiKey: "AIzaSyB7xLZJftTUNwu4-nkx-xVp6mNvil3zXD4",
  authDomain: "kpi-staff-dbc21.firebaseapp.com",
  projectId: "kpi-staff-dbc21",
  storageBucket: "kpi-staff-dbc21.firebasestorage.app",
  messagingSenderId: "647944328844",
  appId: "1:647944328844:web:181f9665705d1c6b2e4da9",
  measurementId: "G-RHXTEGV57Z"
};
// 3) Firebase console → Project settings → Cloud Messaging → Web Push certificates → "Key pair"
self.VAPID_KEY = 'BPPFRZw57-qSpIzUszpQBTmft-v8vmECGksKjdWi3bdpprVxEvAO9HtJv1xnDkyG4Pm5BGM5pLNrkDLAb_ST9Q4';
