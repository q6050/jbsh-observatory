"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { db, auth } from "../../lib/firebase"; // auth(인증 도구)도 가져옵니다.
import { onAuthStateChanged, signOut } from "firebase/auth";
import { collection, getDocs, doc, updateDoc } from "firebase/firestore";

export default function AdminPage() {
  const router = useRouter();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editNicks, setEditNicks] = useState({});
  const [isAdmin, setIsAdmin] = useState(false); // 관리자 인증 여부 상태

  useEffect(() => {
    // 🔐 [보안 자물쇠] 현재 로그인된 유저가 누구인지 감시합니다.
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user && user.email === "jbsh.star.friends@gmail.com") {
        // 로그인된 이메일이 관리자 이메일과 정확히 일치할 때만 통과!
        setIsAdmin(true);
        fetchUsers(); 
      } else {
        // 관리자가 아니거나 로그인이 안 되어 있으면 경고창을 띄우고 로그인 페이지로 튕겨냅니다.
        alert("관리자만 접근할 수 있는 페이지입니다. 로그인이 필요합니다.");
        router.push("/login");
      }
    });

    return () => unsubscribe();
  }, []);

  // Firebase에서 유저 목록 불러오기
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const querySnapshot = await getDocs(collection(db, "users"));
      const userList = [];
      querySnapshot.forEach((docSnap) => {
        userList.push({ id: docSnap.id, ...docSnap.data() });
      });
      setUsers(userList);
    } catch (error) {
      console.error("유저 목록 불러오기 에러:", error);
    } finally {
      setLoading(false);
    }
  };

  // 가입 승인 / 대기 상태 바꾸기
  const toggleApprove = async (uid, currentStatus) => {
    try {
      await updateDoc(doc(db, "users", uid), { approved: !currentStatus });
      fetchUsers();
    } catch (error) {
      console.error("승인 상태 변경 에러:", error);
    }
  };

  // 유저 강퇴(차단) 상태 바꾸기
  const toggleBan = async (uid, currentStatus) => {
    const msg = currentStatus ? "차단을 해제하시겠습니까?" : "이 유저를 강퇴(차단)하여 활동을 막으시겠습니까?";
    if (window.confirm(msg)) {
      try {
        await updateDoc(doc(db, "users", uid), { banned: !currentStatus });
        fetchUsers();
      } catch (error) {
        console.error("차단 상태 변경 에러:", error);
      }
    }
  };

  // 별명(닉네임) 변경 후 저장하기
  const updateNickname = async (uid, originalName) => {
    const newNick = editNicks[uid] || originalName;
    try {
      await updateDoc(doc(db, "users", uid), { nickname: newNick });
      alert("별명이 성공적으로 변경되었습니다.");
      fetchUsers();
    } catch (error) {
      console.error("별명 변경 에러:", error);
    }
  };

  const handleNickChange = (uid, value) => {
    setEditNicks((prev) => ({ ...prev, [uid]: value }));
  };

  // 🚪 로그아웃 기능
  const handleLogout = async () => {
    if (window.confirm("로그아웃 하시겠습니까?")) {
      await signOut(auth);
      router.push("/login");
    }
  };

  // 관리자 확인 중일 때 보여줄 화면
  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-xl font-bold text-gray-600">보안 확인 중... 🔒</p>
      </div>
    );
  }

  return (
    <main className="max-w-5xl mx-auto px-4 py-12 min-h-screen">
      <div className="flex justify-between items-end border-b-4 border-blue-900 pb-2 mb-6">
        <h2 className="text-3xl font-extrabold text-gray-900">⚙️ 관리자 대시보드</h2>
        {/* 로그아웃 버튼 추가 */}
        <button 
          onClick={handleLogout}
          className="bg-gray-500 text-white font-bold px-4 py-2 rounded 텍스트-sm hover:bg-gray-600 transition"
        >
          로그아웃 🚪
        </button>
      </div>
      
      <div className="bg-white border border-gray-300 shadow-md p-6 rounded-lg">
        <h3 className="text-xl font-bold mb-4">가입된 학생(유저) 목록</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100 text-gray-700 border-b-2 border-gray-300">
                <th className="p-3">이메일</th>
                <th className="p-3">인적사항</th>
                <th className="p-3">현재 닉네임</th>
                <th className="p-3 text-center">승인 상태</th>
                <th className="p-3 text-center">차단(강퇴)</th>
                <th className="p-3 text-center">관리 조작</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {loading ? (
                <tr>
                  <td colSpan="6" className="text-center p-6 text-gray-500 font-bold">
                    데이터를 불러오는 중입니다... ⏳
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center p-6 text-gray-500">
                    아직 가입한 유저가 없습니다.
                  </td>
                </tr>
              ) : (
                users.map((user) => {
                  const currentNick = user.nickname || user.name;
                  const isApproved = user.approved === true;
                  const isBanned = user.banned === true;

                  return (
                    <tr key={user.id} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="p-3 text-gray-800 font-medium">{user.email}</td>
                      <td className="p-3 text-gray-600">
                        {user.cohort}기 / {user.studentId} {user.name}
                      </td>
                      <td className="p-3">
                        <input 
                          type="text" 
                          defaultValue={currentNick}
                          onChange={(e) => handleNickChange(user.id, e.target.value)}
                          className="border border-gray-300 p-1 w-24 text-sm focus:outline-blue-500 rounded" 
                        />
                      </td>
                      <td className="p-3 text-center">
                        <button 
                          onClick={() => toggleApprove(user.id, isApproved)}
                          className={`${isApproved ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-600'} px-2 py-1 rounded text-xs font-bold transition`}
                        >
                          {isApproved ? '✅ 승인됨' : '⏳ 대기중'}
                        </button>
                      </td>
                      <td className="p-3 text-center">
                        <button 
                          onClick={() => toggleBan(user.id, isBanned)}
                          className={`${isBanned ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-600'} px-2 py-1 rounded text-xs font-bold transition`}
                        >
                          {isBanned ? '🚫 차단됨' : '정상'}
                        </button>
                      </td>
                      <td className="p-3 text-center">
                        <button 
                          onClick={() => updateNickname(user.id, currentNick)}
                          className="bg-blue-600 text-white px-3 py-1 rounded text-xs font-bold hover:bg-blue-700 transition"
                        >
                          별명 저장
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}