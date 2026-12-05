"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { auth } from "../../lib/firebase"; 
import { onAuthStateChanged } from "firebase/auth";

export default function ActivityPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 🔐 [보안] 로그인한 유저인지 확인합니다.
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser); // 로그인 되어있으면 통과
      } else {
        alert("별벗 부원만 볼 수 있는 시크릿 공간입니다! 먼저 로그인해 주세요.");
        router.push("/login"); // 안 되어있으면 튕겨냄
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-xl font-bold text-gray-600">입장 확인 중... 🚀</p>
      </div>
    );
  }

  // 튕겨내기 직전 잠깐 빈 화면이 보이는 것을 방지
  if (!user) return null; 

  return (
    <main className="max-w-5xl mx-auto px-4 py-12 min-h-screen">
      <div className="border-b-4 border-blue-900 pb-2 mb-8">
        <h2 className="text-3xl font-extrabold text-gray-900">✨ 별벗 활동</h2>
        <p className="text-gray-600 mt-2">로그인한 동아리 부원들만 볼 수 있는 공간입니다.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 예시 기능 1: 관측 일지 */}
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition">
          <h3 className="text-xl font-bold text-blue-800 mb-2">🔭 관측 일지</h3>
          <p className="text-gray-600 text-sm mb-4">오늘 밤 관측한 별자리, 행성, 딥스카이 천체들을 기록하고 공유해보세요.</p>
          <button className="bg-blue-100 text-blue-800 px-4 py-2 rounded text-sm font-bold w-full">일지 작성하러 가기</button>
        </div>

        {/* 예시 기능 2: 천체 사진 갤러리 */}
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition">
          <h3 className="text-xl font-bold text-purple-800 mb-2">📸 별빛 갤러리</h3>
          <p className="text-gray-600 text-sm mb-4">천체 망원경으로 직접 촬영한 아름다운 밤하늘 사진을 자랑하는 곳입니다.</p>
          <button className="bg-purple-100 text-purple-800 px-4 py-2 rounded text-sm font-bold w-full">사진 구경하러 가기</button>
        </div>
      </div>
    </main>
  );
}