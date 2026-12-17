// ==========================================
// 1. 引入 Firebase 核心 SDK (Auth + Firestore)
// ==========================================
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  updateProfile
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { 
  getFirestore, 
  collection, 
  doc,
  setDoc,
  addDoc, 
  getDocs, 
  query, 
  orderBy, 
  onSnapshot, 
  serverTimestamp 
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// ==========================================
// 2. Firebase 專案設定（已填入你的真實金鑰）
// ==========================================
const firebaseConfig = {
  apiKey: "AIzaSyBRQ7iHLR2aw_VBpAw8-oQNVsYxrz318qM",
  authDomain: "f2e-final-e68c8.firebaseapp.com",
  projectId: "f2e-final-e68c8",
  storageBucket: "f2e-final-e68c8.firebasestorage.app",
  messagingSenderId: "972496399001",
  appId: "1:972496399001:web:18f241f44e37b136536608"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// ==========================================
// 3. Cloudinary 設定（免綁卡免費圖床）
// ==========================================
const CLOUDINARY_CLOUD_NAME = "tkbq1qqb";
const CLOUDINARY_UPLOAD_PRESET = "f2e_travel_unsigned";

export async function uploadImageToCloudinary(file) {
  if (!file) throw new Error("請先選擇一張圖片");
  if (file.size > 5 * 1024 * 1024) {
    throw new Error("圖片大小不能超過 5MB");
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
    { method: "POST", body: formData }
  );

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error?.message || "Cloudinary 上傳失敗");
  }

  const data = await response.json();
  return data.secure_url;
}

// ==========================================
// 4. 會員認證 (Firebase Auth)
// ==========================================
export async function registerUser(email, password, displayName) {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  if (displayName) {
    await updateProfile(cred.user, { displayName });
  }
  await setDoc(doc(db, "users", cred.user.uid), {
    name: displayName || email.split("@")[0],
    email,
    createdAt: serverTimestamp()
  }, { merge: true });
  return cred.user;
}

export async function loginUser(email, password) {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
}

export async function logoutUser() {
  return signOut(auth);
}

export function watchAuthState(callback) {
  return onAuthStateChanged(auth, callback);
}

// ==========================================
// 5. 雲端旅遊雜記 (journals)
// ==========================================
export async function createJournal(title, content, imageFile) {
  if (!title || !content) throw new Error("請填寫標題與雜記內容");

  const fbUser = auth.currentUser;
  const legacyUser = localStorage.getItem("currentUser");
  const authorId = fbUser ? fbUser.uid : (legacyUser || "guest");
  const authorEmail = fbUser ? fbUser.email : (legacyUser || "匿名旅人");

  let coverUrl = "";
  if (imageFile) {
    coverUrl = await uploadImageToCloudinary(imageFile);
  }

  const docRef = await addDoc(collection(db, "journals"), {
    title,
    content,
    coverUrl,
    authorId,
    authorEmail,
    createdAt: serverTimestamp(),
  });

  return { id: docRef.id, coverUrl };
}

export function listenJournals(callback) {
  const q = query(collection(db, "journals"), orderBy("createdAt", "desc"));
  return onSnapshot(q, (snapshot) => {
    callback(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
  });
}

// ==========================================
// 6. 雲端購物車與優惠券 (user_states)
// ==========================================
export async function syncCartToCloud(cartItems) {
  const user = auth.currentUser;
  if (!user) return;
  await setDoc(doc(db, "user_states", user.uid), {
    cart: cartItems,
    updatedAt: serverTimestamp()
  }, { merge: true });
}

export async function syncCouponsToCloud(couponIds) {
  const user = auth.currentUser;
  if (!user) return;
  await setDoc(doc(db, "user_states", user.uid), {
    claimedCoupons: couponIds,
    updatedAt: serverTimestamp()
  }, { merge: true });
}

export async function syncCompletedActivitiesToCloud(activities) {
  const user = auth.currentUser;
  if (!user) return;
  await setDoc(doc(db, "user_states", user.uid), {
    completedActivities: activities,
    updatedAt: serverTimestamp()
  }, { merge: true });
}

// ==========================================
// 7. 公開評價跑馬燈 (reviews)
// ==========================================
export async function addPublicReview(reviewData, imageFile) {
  let photoUrl = reviewData.photo || "";
  if (imageFile) {
    photoUrl = await uploadImageToCloudinary(imageFile);
  }
  await addDoc(collection(db, "reviews"), {
    ...reviewData,
    photo: photoUrl,
    createdAt: serverTimestamp()
  });
  return photoUrl;
}

export function listenPublicReviews(callback) {
  const q = query(collection(db, "reviews"), orderBy("createdAt", "desc"));
  return onSnapshot(q, (snapshot) => {
    callback(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
  });
}

// ==========================================
// 8. 掛載到 window，讓 auth.js / cart.html / pay.html 直接呼叫
// ==========================================
window.FirebaseBridge = {
  auth,
  db,
  uploadImageToCloudinary,
  registerUser,
  loginUser,
  logoutUser,
  watchAuthState,
  syncCartToCloud,
  syncCouponsToCloud,
  syncCompletedActivitiesToCloud,
  addPublicReview,
  listenPublicReviews
};