// --- [얇고 세련된 애플 스타일 폰트(Pretendard) 전체 강제 적용] ---
const fontLink = document.createElement('link');
fontLink.rel = "stylesheet";
fontLink.href = "https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css";
document.head.appendChild(fontLink);

const fontStyle = document.createElement('style');
fontStyle.innerHTML = `
    * { font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, system-ui, Roboto, sans-serif !important; letter-spacing: -0.3px; }
    body, p, span, input, div { font-weight: 300 !important; }
    .font-bold, h1, h2, h3, h4, b, strong, button { font-weight: 500 !important; }
    .font-extrabold { font-weight: 700 !important; }
`;
document.head.appendChild(fontStyle);
// -------------------------------------------------------------

// 웹사이트 전체 페이지 구조도 (검색용 데이터베이스 역할)
const siteMap = [
    { title: "홈", url: "index.html", keywords: "메인 대문 기상청 천문력 최근 관측" },
    { title: "천문대 소개", url: "intro.html", keywords: "소개 인사말 연혁" },
    { title: "이용 방법 - 슬라이딩 돔", url: "usage_slide.html", keywords: "슬라이딩 돔 여는법 닫는법 이용" },
    { title: "이용 방법 - 원형 돔", url: "usage_circle.html", keywords: "원형 돔 셔터 회전 이용" },
    { title: "이용 방법 - 주의사항", url: "usage_caution.html", keywords: "주의사항 경고 안전" },
    { title: "장비 정보 - 망원경", url: "equip_telescope.html", keywords: "망원경 경통 렌즈 굴절 반사" },
    { title: "장비 정보 - 가대", url: "equip_mount.html", keywords: "가대 마운트 적도의" },
    { title: "장비 및 SW - 하드웨어", url: "manual_hw.html", keywords: "설명서 매뉴얼 하드웨어 조작" },
    { title: "장비 및 SW - 소프트웨어", url: "manual_sw.html", keywords: "소프트웨어 프로그램 설치 캡쳐" },
    { title: "유용한 사이트 및 자료실", url: "links.html", keywords: "링크 날씨 커뮤니티 다운로드 파일" }
];

function renderLayout() {
    const headerHTML = `
        <header class="bg-white py-6 border-b border-gray-200 text-center relative">
            <h1 class="text-4xl font-extrabold text-gray-900 tracking-tight"><a href="index.html">전북과학고등학교 천문대</a></h1>
            <div class="absolute top-4 right-4 text-sm flex gap-3">
                <a href="login.html" class="text-gray-600 hover:text-blue-600 font-bold">로그인/회원가입</a>
            </div>
        </header>
        <nav class="bg-white border-b border-gray-300 sticky top-0 z-50 shadow-sm">
            <!-- 메뉴들을 감싸는 메인 컨테이너 시작 -->
            <div class="max-w-7xl mx-auto px-4 flex flex-wrap justify-center items-center py-3 text-base relative gap-4 sm:gap-8">
                <a href="index.html" class="font-bold text-gray-800 hover:text-blue-600">홈</a>
                <a href="intro.html" class="font-bold text-gray-800 hover:text-blue-600">천문대 소개</a>
                
                <div class="relative group">
                    <button class="font-bold text-gray-800 hover:text-blue-600 flex items-center gap-1 pb-1">
                        천문대 이용 방법 <svg class="w-4 h-4 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                    </button>
                    <div class="absolute left-0 mt-1 w-40 bg-white border border-gray-200 shadow-lg hidden group-hover:block z-50 rounded-b">
                        <a href="usage_slide.html" class="block px-4 py-3 hover:bg-gray-50 border-b border-gray-100">슬라이딩 돔</a>
                        <a href="usage_circle.html" class="block px-4 py-3 hover:bg-gray-50 border-b border-gray-100">원형 돔</a>
                        <a href="usage_caution.html" class="block px-4 py-3 text-red-600 hover:bg-red-50">주의사항</a>
                    </div>
                </div>

                <!-- 장비 정보 다단계 드롭다운 -->
                <div class="relative group/main">
                    <button class="font-bold text-gray-800 hover:text-blue-600 flex items-center gap-1 pb-1">
                        장비 정보 <svg class="w-4 h-4 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                    </button>
                    <!-- 1차 메뉴 (경통, 가대, 카메라 등) -->
                    <div class="absolute left-0 mt-1 w-52 bg-white border border-gray-200 shadow-lg hidden group-hover/main:block z-50 rounded-b">
                        
                        <!-- 🔭 1. 경통 -->
                        <div class="relative group/sub1">
                            <a href="#" class="w-full px-4 py-3 hover:bg-gray-50 border-b border-gray-100 flex justify-between items-center text-gray-700 font-medium">
                                경통 <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
                            </a>
                            <div class="absolute left-full top-0 w-64 bg-white border border-gray-200 shadow-lg hidden group-hover/sub1:block rounded">
                                <a href="equip_cdk17.html" class="block px-4 py-3 hover:bg-gray-50 border-b border-gray-100 text-sm text-gray-600">PlaneWave CDK17</a>
                                <a href="equip_cdk125.html" class="block px-4 py-3 hover:bg-gray-50 border-b border-gray-100 text-sm text-gray-600">PlaneWave CDK12.5</a>
                                <a href="equip_toa150b.html" class="block px-4 py-3 hover:bg-gray-50 border-b border-gray-100 text-sm text-gray-600">TAKAHASHI TOA-150B</a>
                                <a href="equip_lunt.html" class="block px-4 py-3 hover:bg-gray-50 border-b border-gray-100 text-sm text-gray-600">Lunt 152mm 태양 망원경</a>
                                <a href="equip_newton.html" class="block px-4 py-3 hover:bg-gray-50 text-sm text-gray-600">메타스페이스 뉴턴 망원경</a>
                            </div>
                        </div>

                        <!-- ⚙️ 2. 가대 -->
                        <div class="relative group/sub2">
                            <a href="#" class="w-full px-4 py-3 hover:bg-gray-50 border-b border-gray-100 flex justify-between items-center text-gray-700 font-medium">
                                가대 <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
                            </a>
                            <div class="absolute left-full top-0 w-64 bg-white border border-gray-200 shadow-lg hidden group-hover/sub2:block rounded">
                                <a href="equip_me2.html" class="block px-4 py-3 hover:bg-gray-50 border-b border-gray-100 text-sm text-gray-600">Paramount ME II</a>
                                <a href="equip_rst300.html" class="block px-4 py-3 hover:bg-gray-50 text-sm text-gray-600">Rainbow Astro RST-300</a>
                            </div>
                        </div>

                        <!-- 📷 3. 카메라 -->
                        <div class="relative group/sub3">
                            <a href="#" class="w-full px-4 py-3 hover:bg-gray-50 border-b border-gray-100 flex justify-between items-center text-gray-700 font-medium">
                                카메라 <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
                            </a>
                            <div class="absolute left-full top-0 w-64 bg-white border border-gray-200 shadow-lg hidden group-hover/sub3:block rounded">
                                <a href="equip_sbig.html" class="block px-4 py-3 hover:bg-gray-50 border-b border-gray-100 text-sm text-gray-600">SBIG STXL-11002 CCD</a>
                                <a href="equip_2600mc.html" class="block px-4 py-3 hover:bg-gray-50 border-b border-gray-100 text-sm text-gray-600">ZWO ASI2600MC Air</a>
                                <a href="equip_462mc.html" class="block px-4 py-3 hover:bg-gray-50 border-b border-gray-100 text-sm text-gray-600">ZWO ASI462MC</a>
                                <a href="equip_80d.html" class="block px-4 py-3 hover:bg-gray-50 text-sm text-gray-600">CDS Astro 80D(Canon)</a>
                            </div>
                        </div>

                        <a href="equip_eyepiece.html" class="block px-4 py-3 hover:bg-gray-50 text-gray-700 font-medium">접안렌즈 및 부속품</a>
                    </div>
                </div>

                <!-- 사용 설명서 다단계 드롭다운 (정상 위치로 이동 완료) -->
                <div class="relative group/manual">
                    <button class="font-bold text-gray-800 hover:text-blue-600 flex items-center gap-1 pb-1">
                        장비 및 SW 사용 설명서 <svg class="w-4 h-4 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                    </button>
                    <div class="absolute left-0 mt-1 w-52 bg-white border border-gray-200 shadow-lg hidden group-hover/manual:block z-50 rounded-b">
                        
                        <!-- 하드웨어 -->
                        <div class="relative group/hw">
                            <a href="#" class="w-full px-4 py-3 hover:bg-gray-50 border-b border-gray-100 flex justify-between items-center text-gray-700 font-medium">
                                하드웨어 <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
                            </a>
                            <div class="absolute left-full top-0 w-72 bg-white border border-gray-200 shadow-lg hidden group-hover/hw:block rounded">
                                <a href="manual_hw_rst300.html" class="block px-4 py-3 hover:bg-gray-50 border-b border-gray-100 text-sm text-gray-600">RST-300 + ASI2600MC Air (ASIAIR)</a>
                            </div>
                        </div>

                        <!-- 소프트웨어 -->
                        <div class="relative group/sw">
                            <a href="#" class="w-full px-4 py-3 hover:bg-gray-50 flex justify-between items-center text-gray-700 font-medium">
                                소프트웨어 <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
                            </a>
                            <div class="absolute left-full top-0 w-48 bg-white border border-gray-200 shadow-lg hidden group-hover/sw:block rounded">
                                <a href="#" class="block px-4 py-3 hover:bg-gray-50 text-sm text-gray-400">(준비 중)</a>
                            </div>
                        </div>
                    </div>
                </div>

                <a href="links.html" class="font-bold text-gray-800 hover:text-blue-600">유용한 사이트</a>
                
                <button onclick="toggleSearch()" class="text-gray-600 hover:text-blue-600 ml-4">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                </button>
            </div>
            <!-- 메뉴들을 감싸는 메인 컨테이너 끝 -->
        </nav>

        <!-- 검색 모달창 (원본 유지) -->
        <div id="search-modal" class="fixed inset-0 bg-black bg-opacity-50 z-[100] hidden flex justify-center items-start pt-20">
            <div class="bg-white w-full max-w-2xl p-6 rounded-lg shadow-2xl relative">
                <button onclick="toggleSearch()" class="absolute top-4 right-4 text-gray-500 hover:text-red-500 font-bold text-xl">✕</button>
                <h2 class="text-2xl font-bold mb-4">사이트 내 검색</h2>
                <input type="text" id="search-input" onkeyup="performSearch()" class="w-full p-3 border-2 border-blue-500 rounded text-lg focus:outline-none" placeholder="검색어를 입력하세요 (예: 돔, 망원경)">
                <div id="search-results" class="mt-4 max-h-64 overflow-y-auto"></div>
            </div>
        </div>
    `;

    // 다크 모드 푸터 (원본 유지)
    const footerHTML = `
        <footer class="bg-gray-800 text-white py-8 mt-16">
            <div class="max-w-7xl mx-auto px-4 text-sm text-center md:text-left flex flex-col md:flex-row justify-between">
                <div>
                    <p class="font-bold text-lg mb-1">전북과학고등학교 천문대</p>
                    <p class="text-gray-400">최초 제작자: 전북과학고등학교 33기 박병민</p>
                </div>
            </div>
        </footer>
    `;

    document.getElementById('app-header').innerHTML = headerHTML;
    document.getElementById('app-footer').innerHTML = footerHTML;
}

// 검색 기능 함수 (원본 유지)
window.toggleSearch = function() {
    const modal = document.getElementById('search-modal');
    modal.classList.toggle('hidden');
    if(!modal.classList.contains('hidden')) {
        document.getElementById('search-input').focus();
    }
}

window.performSearch = function() {
    const query = document.getElementById('search-input').value.toLowerCase().trim();
    const resultsContainer = document.getElementById('search-results');
    resultsContainer.innerHTML = '';

    if (!query) return;

    const results = siteMap.filter(page => 
        page.title.toLowerCase().includes(query) || 
        page.keywords.toLowerCase().includes(query)
    );

    if (results.length === 0) {
        resultsContainer.innerHTML = '<p class="text-gray-500 p-2">검색 결과가 없습니다.</p>';
        return;
    }

    results.forEach(res => {
        const link = document.createElement('a');
        link.href = res.url;
        link.className = 'block p-3 border-b border-gray-100 hover:bg-blue-50 text-blue-700 font-bold';
        link.innerText = '📄 ' + res.title;
        resultsContainer.appendChild(link);
    });
}

window.onload = renderLayout;