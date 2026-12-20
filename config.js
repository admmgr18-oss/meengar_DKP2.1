/* ============================================================
   TETAPAN APP – hanya fail ini yang perlu diubah
   ============================================================ */
// 1) Link Web App Apps Script anda (berakhir dengan /exec)
self.APP_URL = 'TAMPAL_LINK_EXEC_ANDA_DI_SINI';

// 2) Firebase (untuk notifikasi telefon). Firebase console → Project settings → General → Your apps → Web app → "Config"
self.FIREBASE_CONFIG = {
  apiKey: 'TAMPAL',
  authDomain: 'TAMPAL',
  projectId: 'TAMPAL',
  messagingSenderId: 'TAMPAL',
  appId: 'TAMPAL'
};
// 3) Firebase console → Project settings → Cloud Messaging → Web Push certificates → "Key pair"
self.VAPID_KEY = 'TAMPAL';
