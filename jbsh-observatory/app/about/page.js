// 파일 위치: app/about/page.js

export default function AboutPage() {
  return (
    <div className="font-clean pb-24">
      {/* 상단 타이틀 */}
      <div className="max-w-5xl mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl font-light text-blue-900">천문대 소개</h1>
      </div>

      {/* 연혁 (History) 배너 */}
      <div className="w-full bg-gray-500 py-16 relative flex items-center justify-center overflow-hidden mb-16">
        {/* 배경 이미지 자리 (현재는 단색 배경이지만 추후 천문대 배경 사진을 넣으면 좋습니다) */}
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        
        <div className="relative z-20 max-w-5xl w-full px-8 text-white">
          <h2 className="text-3xl font-bold mb-6">연혁 History</h2>
          <ul className="space-y-3 text-sm md:text-base font-light list-square pl-4">
            <li className="flex items-center gap-2"><span className="w-1 h-1 bg-white inline-block rounded-sm"></span> 2024년 8월: 착공</li>
            <li className="flex items-center gap-2"><span className="w-1 h-1 bg-white inline-block rounded-sm"></span> 2024년 11월: 완공</li>
            <li className="flex items-center gap-2"><span className="w-1 h-1 bg-white inline-block rounded-sm"></span> 2024년 12월 3일: 주 망원경 이전 (원형 돔)</li>
            <li className="flex items-center gap-2"><span className="w-1 h-1 bg-white inline-block rounded-sm"></span> 2025년 1월 23~24일: 보조 망원경 설치 (슬라이딩 돔)</li>
            <li className="flex items-center gap-2"><span className="w-1 h-1 bg-white inline-block rounded-sm"></span> 2025년 2월 27일: IAU MPC 소행성 관측지 인가 (P62)</li>
          </ul>
        </div>
      </div>

      {/* 정보 섹션 (아코디언 스타일) */}
      <div className="max-w-4xl mx-auto px-4 space-y-6">
        
        {/* 1. 담당 선생님 */}
        <details className="group border-b border-gray-300 pb-4" open>
          <summary className="flex justify-between items-center font-medium cursor-pointer list-none text-xl text-gray-700 py-2">
            <span>담당 선생님</span>
            <span className="transition group-open:rotate-180 text-gray-400">
              <svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" w="24"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </span>
          </summary>
          <div className="text-gray-600 mt-4 px-2 space-y-2 text-sm">
            <p className="flex items-center gap-2"><span className="w-1 h-1 bg-gray-400 inline-block rounded-sm"></span> 지구과학과 김경민 선생님 (2024년~현재)</p>
            <p className="flex items-center gap-2"><span className="w-1 h-1 bg-gray-400 inline-block rounded-sm"></span> 지구과학과 신정선 선생님 (2024년~2025년)</p>
            <p className="flex items-center gap-2"><span className="w-1 h-1 bg-gray-400 inline-block rounded-sm"></span> 행정실 신철웅 선생님 (2025년 7월~현재)</p>
            <p className="flex items-center gap-2"><span className="w-1 h-1 bg-gray-400 inline-block rounded-sm"></span> 행정실 이주은 선생님 (2024년~2025년 7월)</p>
          </div>
        </details>

        {/* 2. 별벗 부장 */}
        <details className="group border-b border-gray-300 pb-4">
          <summary className="flex justify-between items-center font-medium cursor-pointer list-none text-xl text-gray-700 py-2">
            <span>별벗 부장</span>
            <span className="transition group-open:rotate-180 text-gray-400">
              <svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" w="24"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </span>
          </summary>
          <div className="text-gray-600 mt-4 px-2 space-y-2 text-sm">
            <p className="flex items-center gap-2"><span className="w-1 h-1 bg-gray-400 inline-block rounded-sm"></span> 2023학년도: 32기 이학진</p>
            <p className="flex items-center gap-2"><span className="w-1 h-1 bg-gray-400 inline-block rounded-sm"></span> 2024학년도: 33기 박병민</p>
            <p className="flex items-center gap-2"><span className="w-1 h-1 bg-gray-400 inline-block rounded-sm"></span> 2025학년도: 34기 이용후</p>
            <p className="flex items-center gap-2"><span className="w-1 h-1 bg-gray-400 inline-block rounded-sm"></span> 2026학년도: 35기 황재영</p>
          </div>
        </details>

        {/* 3. 별벗 차장 */}
        <details className="group border-b border-gray-300 pb-4">
          <summary className="flex justify-between items-center font-medium cursor-pointer list-none text-xl text-gray-700 py-2">
            <span>별벗 차장</span>
            <span className="transition group-open:rotate-180 text-gray-400">
              <svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" w="24"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </span>
          </summary>
          <div className="text-gray-600 mt-4 px-2 space-y-2 text-sm">
            <p className="flex items-center gap-2"><span className="w-1 h-1 bg-gray-400 inline-block rounded-sm"></span> 2023학년도: 32기 김성은</p>
            <p className="flex items-center gap-2"><span className="w-1 h-1 bg-gray-400 inline-block rounded-sm"></span> 2024학년도: 33기 장서희</p>
            <p className="flex items-center gap-2"><span className="w-1 h-1 bg-gray-400 inline-block rounded-sm"></span> 2025학년도: 34기 손지윤</p>
            <p className="flex items-center gap-2"><span className="w-1 h-1 bg-gray-400 inline-block rounded-sm"></span> 2026학년도: 35기 정재영</p>
          </div>
        </details>

        {/* 4. 위치 */}
        <details className="group border-b border-gray-300 pb-4">
          <summary className="flex justify-between items-center font-medium cursor-pointer list-none text-xl text-gray-700 py-2">
            <span>위치</span>
            <span className="transition group-open:rotate-180 text-gray-400">
              <svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" w="24"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </span>
          </summary>
          <div className="text-gray-600 mt-4 px-2 space-y-3 text-sm">
            <p>위도: 36°00&apos;50.4&quot;N</p>
            <p>경도: 127°02&apos;09.5&quot;E</p>
            <p>고도: 67m</p>
            <p className="text-xs mt-2 text-gray-400">Google Earth 기반</p>
          </div>
        </details>
      </div>

      {/* 하단 갤러리/슬라이드 사진 영역 */}
      <div className="max-w-4xl mx-auto px-4 mt-16">
        <div className="w-full aspect-video bg-gray-200 rounded-sm flex items-center justify-center text-gray-500 shadow-sm relative">
           <span className="absolute left-4 bg-gray-800 text-white p-2 rounded-full opacity-50 cursor-pointer">{"<"}</span>
           [천문대 외부 노을 사진 슬라이드 영역]
           <span className="absolute right-4 bg-gray-800 text-white p-2 rounded-full opacity-50 cursor-pointer">{">"}</span>
        </div>
        <div className="flex justify-center gap-2 mt-4">
          <span className="w-2 h-2 rounded-full bg-blue-900"></span>
          <span className="w-2 h-2 rounded-full bg-gray-300"></span>
          <span className="w-2 h-2 rounded-full bg-gray-300"></span>
          <span className="w-2 h-2 rounded-full bg-gray-300"></span>
        </div>
      </div>

    </div>
  );}