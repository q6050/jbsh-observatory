"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../firebase"; // ⚠️ 주의: 본인의 firebase.js 파일 위치에 맞게 경로('../firebase' 등)를 꼭 수정해 주세요!

export default function Header() {
  // 로그인 상태와 유저 이메일을 저장할 state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState("");

  useEffect(() => {
    // 사이트 접속 시 Firebase 로그인 상태 감지
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setIsLoggedIn(true);
        // 이메일 앞부분(ID)만 추출해서 보여주고 싶다면 user.email.split('@')[0] 을 사용하셔도 좋습니다.
        setUserEmail(user.email);
      } else {
        setIsLoggedIn(false);
        setUserEmail("");
      }
    });

    // 컴포넌트가 사라질 때 감지 종료
    return () => unsubscribe();
  }, []);

  // 로그아웃 처리 함수
  const handleLogout = async () => {
    try {
      await signOut(auth);
      alert("성공적으로 로그아웃 되었습니다.");
    } catch (error) {
      console.error("로그아웃 중 에러 발생:", error);
    }
  };

  return (
    <header className="bg-white border-b border-gray-200 border-t-[6px] border-[#3b3838] relative z-50">
      {/* 상단 진한 색 띠 (border-t) 적용 주석은 이렇게 안쪽으로 들어와야 안전합니다! */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
        <div className="flex justify-between items-center h-20">
          
          {/* 왼쪽: 로고 및 타이틀 영역 */}
          <div className="flex-shrink-0 flex items-center">
            <div className="w-12 h-12 mr-4 flex items-center justify-center rounded-full overflow-hidden border border-gray-200 shadow-sm">
              <img src="/logo.png" alt="학교마크" className="w-full h-full object-cover" />
            </div>
            <Link href="/" className="text-2xl font-light text-gray-800 tracking-wide">
              전북과학고 천문대
            </Link>
          </div>

          {/* 오른쪽: 네비게이션 메뉴 영역 */}
          <nav className="hidden md:flex items-center space-x-8 h-full">
            <Link href="/" className="text-base font-bold text-gray-800 hover:text-gray-500 transition">
              홈
            </Link>
            
            <Link href="/intro" className="text-base text-gray-600 hover:text-gray-900 transition">
              천문대 소개
            </Link>

            {/* 천문대 이용 방법 드롭다운 */}
            <div className="relative group flex items-center h-full cursor-pointer">
              <span className="text-base text-gray-600 group-hover:text-gray-900 transition flex items-center">
                천문대 이용 방법 <span className="ml-2 text-xs text-gray-400">▼</span>
              </span>
              <div className="absolute top-20 left-1/2 -translate-x-1/2 w-48 bg-white border border-gray-200 shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <Link href="/usage/rule" className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 border-b border-gray-100">이용 수칙</Link>
                <Link href="/usage/reserve" className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50">예약 안내</Link>
              </div>
            </div>

            {/* 장비 정보 드롭다운 */}
            <div className="relative group flex items-center h-full cursor-pointer">
              <span className="text-base text-gray-600 group-hover:text-gray-900 transition flex items-center">
                장비 정보 <span className="ml-2 text-xs text-gray-400">▼</span>
              </span>
              
              <div className="absolute top-20 left-1/2 -translate-x-1/2 w-56 bg-white border border-gray-200 shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
                
                {/* 경통 */}
                <div className="relative group/sub">
                  <div className="px-4 py-2 flex justify-between items-center text-sm text-gray-700 hover:bg-gray-50 border-b border-gray-100">
                    <span className="flex items-center gap-2"><span className="border border-gray-400 text-[10px] px-1 rounded-sm">▼</span> 경통</span>
                  </div>
                  <div className="absolute top-0 left-full w-48 bg-white border border-gray-200 shadow-lg opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible transition-all">
                    <Link href="/equip/cdk17" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 border-b border-gray-100">PlaneWave CDK17</Link>
                    <Link href="/equip/cdk12-5" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 border-b border-gray-100">PlaneWave CDK12.5</Link>
                    <Link href="/equip/toa150b" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 border-b border-gray-100">TAKAHASHI TOA-150B</Link>
                    <Link href="/equip/lunt152" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 border-b border-gray-100">Lunt 152mm 태양 망원경</Link>
                    <Link href="/equip/newton" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">메타스페이스 뉴턴</Link>
                  </div>
                </div>

                {/* 가대 */}
                <div className="relative group/sub">
                  <div className="px-4 py-2 flex justify-between items-center text-sm text-gray-700 hover:bg-gray-50 border-b border-gray-100">
                    <span className="flex items-center gap-2"><span className="border border-gray-400 text-[10px] px-1 rounded-sm">▼</span> 가대</span>
                  </div>
                  <div className="absolute top-0 left-full w-48 bg-white border border-gray-200 shadow-lg opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible transition-all">
                    <Link href="/equip/mount-me2" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 border-b border-gray-100">Paramount ME II</Link>
                    <Link href="/equip/rst300" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Rainbow Astro RST-300</Link>
                  </div>
                </div>

                {/* 카메라 */}
                <div className="relative group/sub">
                  <div className="px-4 py-2 flex justify-between items-center text-sm text-gray-700 hover:bg-gray-50 border-b border-gray-100">
                    <span className="flex items-center gap-2"><span className="border border-gray-400 text-[10px] px-1 rounded-sm">▼</span> 카메라</span>
                  </div>
                  <div className="absolute top-0 left-full w-48 bg-white border border-gray-200 shadow-lg opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible transition-all">
                    <Link href="/equip/sbig" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 border-b border-gray-100">SBIG STXL-11002 CCD</Link>
                    <span className="block px-4 py-2 text-sm text-gray-400">ASI2600MC Air (매뉴얼 참고)</span>
                  </div>
                </div>

                <Link href="/equip/eyepiece" className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50">
                  <span className="ml-7">접안렌즈 및 부속품</span>
                </Link>

              </div>
            </div>

            {/* 장비 및 SW 사용 설명서 드롭다운 */}
            <div className="relative group flex items-center h-full cursor-pointer">
              <span className="text-base text-gray-600 group-hover:text-gray-900 transition flex items-center">
                장비 및 SW 사용 설명서 <span className="ml-2 text-xs text-gray-400">▼</span>
              </span>
              <div className="absolute top-20 left-1/2 -translate-x-1/2 w-64 bg-white border border-gray-200 shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
                <Link href="/equip/manual-rst300" className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50">RST-300 + ASI2600MC Air 하드웨어</Link>
              </div>
            </div>

            <Link href="/links" className="text-base text-gray-600 hover:text-gray-900 transition">
              유용한 사이트
            </Link>
            
            {/* 돋보기 아이콘 */}
            <button className="text-gray-500 hover:text-gray-800 transition">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
            </button>

            {/* 💡 로그인/로그아웃 상태 표시 영역 (추가된 부분) */}
            <div className="flex items-center border-l border-gray-300 pl-6 ml-2">
              {isLoggedIn ? (
                <div className="flex items-center space-x-4">
                  <span className="text-sm font-medium text-[#1a1c3b]">{userEmail}</span>
                  <button 
                    onClick={handleLogout}
                    className="text-sm text-gray-500 hover:text-red-600 transition"
                  >
                    로그아웃
                  </button>
                </div>
              ) : (
                <Link href="/login" className="text-sm font-bold text-gray-600 hover:text-blue-700 transition">
                  로그인
                </Link>
              )}
            </div>

          </nav>

        </div>
      </div>
    </header>
  );
}