/**
 * Mẫu cấu hình kết nối Firebase Auth (Google / Facebook thật) & Firestore
 * Hướng dẫn:
 * 1. Tạo dự án tại https://console.firebase.google.com/
 * 2. Bật Authentication -> Sign-in method -> Google & Facebook
 * 3. Đổi tên file này thành `firebase-config.js`, điền thông tin từ Project Settings
 * 4. Import vào `index.html` và thay sự kiện click của `#googleLoginBtn` / `#facebookLoginBtn` trong `app.js`
 */

export const firebaseConfig = {
  apiKey: "YOUR_FIREBASE_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

export const ADMIN_EMAILS = [
  "admin@leclat.vn"
];
