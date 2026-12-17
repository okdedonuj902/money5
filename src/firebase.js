import { initializeApp } from "firebase/app";
import { initializeFirestore } from "firebase/firestore";
import {
  initializeAuth,
  indexedDBLocalPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  browserPopupRedirectResolver,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDc_mhkGwuiXS81NNXR3kWrnczPtByWlog",
  authDomain: "my-budget-app-fe8cb.firebaseapp.com",
  projectId: "my-budget-app-fe8cb",
  storageBucket: "my-budget-app-fe8cb.firebasestorage.app",
  messagingSenderId: "32037479697",
  appId: "1:32037479697:web:7e3ba53677975eab2858b0"
};

const app = initializeApp(firebaseConfig);

// 資料庫：直接固定使用「長輪詢」連線。
// 手機（尤其是 iPhone Safari／主畫面捷徑、行動網路）常常連不上預設的即時連線，
// 「自動偵測」又要等很久才會切換，所以這裡一開始就用最穩定的方式。
export const db = initializeFirestore(app, {
  experimentalForceLongPolling: true,
});

// 登入：手機上 IndexedDB 偶爾會整個卡死，會讓畫面永遠停在「載入中」。
// 所以手機改用 localStorage 保存登入狀態，完全不碰 IndexedDB；
// 電腦維持原本的順序，已登入的狀態不會被登出。
const isMobile =
  /Android|iPhone|iPad|iPod|Mobi/i.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1); // iPad 桌面版模式

initializeAuth(app, {
  persistence: isMobile
    ? [browserLocalPersistence, browserSessionPersistence]
    : [indexedDBLocalPersistence, browserLocalPersistence, browserSessionPersistence],
  popupRedirectResolver: browserPopupRedirectResolver,
});
