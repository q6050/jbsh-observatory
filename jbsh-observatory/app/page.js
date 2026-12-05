"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import {
  getFirestore,
  collection,
  addDoc,
  query,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp,
  deleteDoc,
  doc,
  setDoc,
  getDoc,
} from "firebase/firestore";

// [파이어베이스 설정]
const firebaseConfig = {
  apiKey: "AIzaSyBpSd1Bgyk0ptSvTni8QXtqvjlH_wRkdQ0",
  authDomain: "jbsh-observatory.firebaseapp.com",
  projectId: "jbsh-observatory",
  storageBucket: "jbsh-observatory.firebasestorage.app",
  messagingSenderId: "431809006696",
  appId: "1:431809006696:web:db09b571c4a51e2c4fffdd",
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

const ADMIN_EMAIL = "jbsh.star.friends@gmail.com";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [nickname, setNickname] = useState("익명");
  const [isBanned, setIsBanned] = useState(false);
  
  const [chats, setChats] = useState([]);
  const [pinnedChat, setPinnedChat] = useState(null);
  const [inputText, setInputText] = useState("");

  const chatBoxRef = useRef(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const unsubscribe = onAuthStateChanged(auth, async (currUser) => {
      if (currUser) {
        setUser(currUser);
        const adminCheck = currUser.email === ADMIN_EMAIL;
        setIsAdmin(adminCheck);

        const userDocRef = doc(db, "users", currUser.uid);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists()) {
          const userData = userDoc.data();
          setNickname(userData.nickname || currUser.email.split("@")[0]);
          setIsBanned(userData.banned === true);
        } else {
          setNickname(currUser.email.split("@")[0]);
        }
      } else {
        setUser(null);
        setIsAdmin(false);
        setNickname("익명");
        setIsBanned(false);
      }
    });

    return () => unsubscribe();
  }, [mounted]);

  useEffect(() => {
    if (!mounted) return;

    const unsubPinned = onSnapshot(doc(db, "system", "pinnedChat"), (docSnap) => {
      if (docSnap.exists() && docSnap.data().text) {
        setPinnedChat(docSnap.data());
      } else {
        setPinnedChat(null);
      }
    });

    const q = query(collection(db, "chats"), orderBy("timestamp", "asc"), limit(50));
    const unsubChats = onSnapshot(q, (snapshot) => {
      const chatList = [];
      snapshot.forEach((docSnap) => {
        chatList.push({ id: docSnap.id, ...docSnap.data() });
      });
      setChats(chatList);
    });

    return () => {
      unsubPinned();
      unsubChats();
    };
  }, [mounted]);

  useEffect(() => {
    if (chatBoxRef.current) {
      chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
    }
  }, [chats]);

  const handleSendMessage = async () => {
    if (!inputText.trim() || !user || isBanned) return;
    const textToSend = inputText.trim();
    setInputText("");

    await addDoc(collection(db, "chats"), {
      text: textToSend,
      userEmail: user.email,
      nickname: nickname,
      timestamp: serverTimestamp(),
    });
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };

  const handleDeleteMessage = async (chatId) => {
    if (window.confirm("이 메시지를 삭제하시겠습니까?")) {
      await deleteDoc(doc(db, "chats", chatId));
    }
  };

  const handlePinMessage = async (text, author) => {
    if (window.confirm("이 메시지를 상단 공지로 고정하시겠습니까?")) {
      await setDoc(doc(db, "system", "pinnedChat"), { text, author });
    }
  };

  const handleUnpinMessage = async () => {
    if (window.confirm("상단 공지를 해제하시겠습니까?")) {
      await setDoc(doc(db, "system", "pinnedChat"), { text: "", author: "" });
    }
  };

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 text-gray-500">
        준비 중...
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col justify-between font-clean">
      
      {/* 둥근 크롬 스크롤바 디자인 및 프리미엄 폰트 적용 */}
      <style dangerouslySetInnerHTML={{
        __html: `
          @import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css');
          .font-clean { 
            font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, system-ui, Roboto, 'Helvetica Neue', 'Segoe UI', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif !important;
            letter-spacing: -0.02em;
          }
          #chat-box::-webkit-scrollbar { width: 8px; }
          #chat-box::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 4px; }
        `
      }} />

      {/* 🏠 메인 컨텐츠 영역 */}
      <main className="max-w-7xl mx-auto px-4 py-8 flex-1 w-full mt-4">
        {/* 메인 이미지 placeholder */}
        <div className="h-64 sm:h-96 bg-gray-200 w-full flex items-center justify-center border border-gray-300 mb-0 rounded-t-lg">
          <span className="text-gray-500 font-bold">[ 메인 망원경 사진 자리 ]</span>
        </div>

        {/* 🔗 기상청 및 천문력 퀵 배너 */}
        <div className="bg-blue-800 py-4 flex flex-col md:flex-row justify-center items-center gap-6 shadow-md border-y-4 border-blue-900 mb-8 rounded-b-lg">
          <a href="https://www.weather.go.kr/w/image/sat/gk2a.do" target="_blank" rel="noopener noreferrer" className="text-white font-bold hover:text-blue-200 transition">
            📡 기상청 위성영상
          </a>
          <span className="text-blue-400 hidden md:inline">|</span>
          <a href="https://www.meteoblue.com/en/weather/outdoorsports/seeing/k%c5%admma_south-korea_6878130" target="_blank" rel="noopener noreferrer" className="text-white font-bold hover:text-blue-200 transition">
            ☁️ 시잉(메테오블루)
          </a>
          <span className="text-blue-400 hidden md:inline">|</span>
          <a href="https://astro.kasi.re.kr/life/pageView/7" target="_blank" rel="noopener noreferrer" className="text-white font-bold hover:text-blue-200 transition">
            ⭐ 한국천문연구원 천문력
          </a>
        </div>

        {/* 💬 실시간 채팅 게시판 */}
        <section className="bg-white border border-gray-300 shadow-sm p-6 rounded-lg mb-10">
          <div className="flex justify-between items-center border-b-2 border-blue-800 pb-2 mb-4">
            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">💬 실시간 관측 현황톡</h2>
            {isAdmin && (
              <a href="/admin" className="bg-red-600 text-white text-sm font-bold px-3 py-1 rounded hover:bg-red-700 transition">
                ⚙️ 회원 관리
              </a>
            )}
          </div>

          {!user ? (
            <div className="text-center bg-gray-50 border border-gray-200 py-12 text-gray-600 rounded-lg flex flex-col items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-700 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <p className="font-semibold">
                실시간 관측 현황톡은 <a href="/login" className="text-blue-600 underline hover:text-blue-800">로그인</a> 후 이용할 수 있습니다.
              </p>
            </div>
          ) : (
            <div>
              {pinnedChat && (
                <div className="bg-blue-50 border border-blue-200 p-3 mb-4 rounded-lg text-sm text-blue-900 font-bold flex justify-between items-center">
                  <span>📌 공지: {pinnedChat.text} (by {pinnedChat.author})</span>
                  {isAdmin && (
                    <button onClick={handleUnpinMessage} className="text-xs bg-gray-300 text-gray-700 px-2 py-1 rounded hover:bg-gray-400 transition">
                      고정 해제
                    </button>
                  )}
                </div>
              )}

              <div id="chat-box" ref={chatBoxRef} className="h-80 overflow-y-auto bg-gray-50 border border-gray-200 p-4 mb-4 flex flex-col gap-3 rounded-lg">
                {chats.map((chat) => {
                  const chatTime = chat.timestamp 
                    ? new Date(chat.timestamp.toDate()).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) 
                    : "";

                  return (
                    <div key={chat.id} className="bg-white p-3 rounded-lg shadow-sm border border-gray-100 text-sm">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="font-bold text-blue-800 mr-2">{chat.nickname || "익명"}</span>
                          <span className="text-gray-800">{chat.text}</span>
                        </div>
                        <span className="text-xs text-gray-400 shrink-0">{chatTime}</span>
                      </div>
                      
                      {isAdmin && (
                        <div className="mt-2 text-right">
                          <button onClick={() => handlePinMessage(chat.text, chat.nickname || "익명")} className="text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded mr-1 hover:bg-blue-200 transition">
                            📌 상단 고정
                          </button>
                          <button onClick={() => handleDeleteMessage(chat.id)} className="text-xs text-red-600 bg-red-100 px-2 py-1 rounded hover:bg-red-200 transition">
                            🗑️ 삭제
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex gap-2">
                {isBanned ? (
                  <span className="text-red-600 font-bold p-3 w-full text-center bg-red-50 border border-red-200 rounded-lg">
                    🚫 차단된 계정입니다. 채팅을 입력할 수 없습니다.
                  </span>
                ) : (
                  <>
                    <input
                      type="text"
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      onKeyPress={handleKeyPress}
                      className="flex-1 p-3 border border-gray-300 focus:outline-blue-500 rounded-lg text-sm text-gray-800"
                      placeholder="메시지를 입력하세요 (엔터키로 전송)"
                    />
                    <button onClick={handleSendMessage} className="bg-blue-800 text-white font-bold px-6 py-2 rounded-lg hover:bg-blue-900 transition text-sm">
                      전송
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </section>

        {/* 별벗 활동 페이지 진입 배너 */}
        <div className="max-w-3xl mx-auto mt-6 mb-8 text-center p-8 bg-white rounded-lg border border-gray-200 shadow-sm">
          <h3 className="text-2xl font-bold mb-4 text-blue-900">별벗 부원 전용 공간</h3>
          
          {user ? (
            <Link href="/activity" className="inline-block bg-blue-800 text-white px-10 py-4 rounded-full font-bold shadow hover:bg-blue-900 transition text-lg">
              별벗 활동 페이지 입장하기
            </Link>
          ) : (
            <div className="text-gray-500">
              <p className="mb-3 font-medium">※ 별벗 활동 기록과 천체 사진 갤러리는 동아리 부원만 열람할 수 있습니다.</p>
              <Link href="/login" className="text-blue-600 hover:underline inline-block font-bold">
                로그인하고 입장하기 &rarr;
              </Link>
            </div>
          )}
        </div>

      </main>

      {/* 🚀 하단 푸터 */}
      <footer className="bg-gray-200 border-t border-gray-300 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-gray-600 font-medium">
          <p>© 전북과학고등학교 천문대 (JBSH Observatory) - All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}