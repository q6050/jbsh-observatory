import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "전북과학고 천문대",
  description: "전북과학고등학교 천문대 웹사이트입니다.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <head>
        {/* 다중 메뉴(2단계 드롭다운)가 부드럽게 열리도록 CSS 추가 */}
        <style dangerouslySetInnerHTML={{
          __html: `
            .menu-group:hover > .menu-dropdown { display: block !important; }
            .sub-menu-group:hover > .sub-menu-dropdown { display: block !important; }
          `
        }} />
      </head>
      <body>
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-20">
              
              {/* 좌측: 로고 및 타이틀 */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center overflow-hidden">
                  <span className="text-xs text-gray-400 font-bold">학교<br/>마크</span>
                </div>
                <Link href="/" className="text-2xl font-bold text-gray-800 tracking-tight hover:text-blue-800 transition font-clean">
                  전북과학고 천문대
                </Link>
              </div>

              {/* 우측: 데스크톱 메뉴 */}
              <nav className="hidden lg:flex space-x-8 items-center text-[15px] font-clean h-full">
                <Link href="/" className="text-gray-900 font-bold hover:text-blue-600 transition">홈</Link>
                <Link href="/about" className="text-gray-600 hover:text-blue-600 transition">천문대 소개</Link>
                
                {/* 1. 천문대 이용 방법 */}
                <div className="menu-group relative h-full flex items-center">
                  <div className="cursor-pointer flex items-center gap-1 text-gray-600 hover:text-blue-600 transition">
                    천문대 이용 방법 <span className="text-[10px] text-gray-400">▼</span>
                  </div>
                  <div className="menu-dropdown hidden absolute top-full left-0 pt-2 w-48">
                    <div className="bg-white border border-gray-200 shadow-lg rounded-sm py-2 flex flex-col z-50">
                      <Link href="/usage/sliding-dome" className="px-5 py-3 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 transition">
                        슬라이딩 돔
                      </Link>
                      <Link href="/usage/circular-dome" className="px-5 py-3 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 transition">
                        원형 돔
                      </Link>
                      <Link href="/usage/precautions" className="px-5 py-3 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 transition">
                        주의사항
                      </Link>
                    </div>
                  </div>
                </div>
                
                {/* 2. 장비 정보 (다중 드롭다운 적용) */}
                <div className="menu-group relative h-full flex items-center">
                  <div className="cursor-pointer flex items-center gap-1 text-gray-600 hover:text-blue-600 transition">
                    장비 정보 <span className="text-[10px] text-gray-400">▼</span>
                  </div>
                  <div className="menu-dropdown hidden absolute top-full left-0 pt-2 w-48">
                    <div className="bg-white border border-gray-200 shadow-lg rounded-sm py-2 flex flex-col z-50 relative">
                      
                      {/* [경통] 서브 메뉴 */}
                      <div className="sub-menu-group relative">
                        <div className="px-5 py-3 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 transition flex justify-between items-center cursor-pointer">
                          경통 <span className="text-[10px] text-gray-400">▶</span>
                        </div>
                        <div className="sub-menu-dropdown hidden absolute top-0 left-full pl-0.5 w-64">
                          <div className="bg-white border border-gray-200 shadow-lg rounded-sm py-2 flex flex-col z-50">
                            <Link href="/equipment/telescope/cdk17" className="px-5 py-3 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 transition">PlaneWave CDK17</Link>
                            <Link href="/equipment/telescope/cdk12-5" className="px-5 py-3 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 transition">PlaneWave CDK12.5</Link>
                            <Link href="/equipment/telescope/toa150b" className="px-5 py-3 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 transition">TAKAHASHI TOA-150B</Link>
                            <Link href="/equipment/telescope/lunt152" className="px-5 py-3 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 transition">Lunt 152mm Doppler T...</Link>
                            <Link href="/equipment/telescope/newton" className="px-5 py-3 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 transition">메타스페이스 뉴턴 망원경</Link>
                          </div>
                        </div>
                      </div>

                      {/* [가대] 서브 메뉴 */}
                      <div className="sub-menu-group relative">
                        <div className="px-5 py-3 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 transition flex justify-between items-center cursor-pointer">
                          가대 <span className="text-[10px] text-gray-400">▶</span>
                        </div>
                        <div className="sub-menu-dropdown hidden absolute top-0 left-full pl-0.5 w-64">
                          <div className="bg-white border border-gray-200 shadow-lg rounded-sm py-2 flex flex-col z-50">
                            <Link href="/equipment/mount/paramount" className="px-5 py-3 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 transition">Paramount ME II</Link>
                            <Link href="/equipment/mount/rst300" className="px-5 py-3 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 transition">Rainbow Astro RST-300</Link>
                          </div>
                        </div>
                      </div>

                      {/* [카메라] 서브 메뉴 */}
                      <div className="sub-menu-group relative">
                        <div className="px-5 py-3 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 transition flex justify-between items-center cursor-pointer">
                          카메라 <span className="text-[10px] text-gray-400">▶</span>
                        </div>
                        <div className="sub-menu-dropdown hidden absolute top-0 left-full pl-0.5 w-64">
                          <div className="bg-white border border-gray-200 shadow-lg rounded-sm py-2 flex flex-col z-50">
                            <Link href="/equipment/camera/sbig" className="px-5 py-3 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 transition">SBIG STXL-11002 CCD</Link>
                            <Link href="/equipment/camera/asi2600" className="px-5 py-3 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 transition">ZWO ASI2600MC Air</Link>
                            <Link href="/equipment/camera/asi462" className="px-5 py-3 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 transition">ZWO ASI462MC</Link>
                            <Link href="/equipment/camera/canon" className="px-5 py-3 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 transition">CDS Astro 80D(Canon)</Link>
                          </div>
                        </div>
                      </div>

                      {/* 접안렌즈 및 부속품 (하위 메뉴 없음) */}
                      <Link href="/equipment/accessories" className="px-5 py-3 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 transition">
                        접안렌즈 및 부속품
                      </Link>
                    </div>
                  </div>
                </div>
                
                {/* 3. 장비 및 SW 사용 설명서 */}
                <div className="menu-group relative h-full flex items-center">
                  <div className="cursor-pointer flex items-center gap-1 text-gray-600 hover:text-blue-600 transition">
                    장비 및 SW 사용 설명서 <span className="text-[10px] text-gray-400">▼</span>
                  </div>
                  <div className="menu-dropdown hidden absolute top-full left-0 pt-2 w-64"> 
                    <div className="bg-white border border-gray-200 shadow-lg rounded-sm py-2 flex flex-col z-50">
                      <Link href="/manual/rst300" className="px-5 py-3 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 transition">
                        RST-300 + ASI2600MC A...
                      </Link>
                      <Link href="/manual/asiair" className="px-5 py-3 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 transition">
                        ASIAIR
                      </Link>
                    </div>
                  </div>
                </div>
                
                <Link href="/links" className="text-gray-600 hover:text-blue-600 transition">유용한 사이트</Link>
                
                {/* 돋보기 (검색) 아이콘 */}
                <button className="text-gray-500 hover:text-blue-600 transition ml-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
              </nav>
            </div>
          </div>
        </header>

        {/* 본문 컨텐츠가 들어갈 자리 */}
        {children}
        
      </body>
    </html>
  );
}