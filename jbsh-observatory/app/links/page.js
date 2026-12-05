export default function LinksPage() {
  return (
    <main className="max-w-7xl mx-auto px-4 py-8 min-h-screen">
      
      <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b-2 border-blue-800 pb-2 flex items-center gap-2">
        📂 유용한 사이트 및 자료실
      </h2>
      
      <p className="text-gray-600 mb-8 font-bold">
        천문 관측에 필요한 유용한 웹사이트와 관련 파일들을 다운로드할 수 있습니다.
      </p>

      {/* 카테고리 1: 파일 다운로드 영역 */}
      <div className="bg-white p-6 border border-gray-200 shadow-sm rounded-lg mb-8">
        <h3 className="text-xl font-bold text-blue-800 mb-4 flex items-center gap-2">
          📄 관측 관련 파일 다운로드
        </h3>
        <ul className="space-y-3 list-disc list-inside">
          <li>
            {/* href 안의 # 기호를 나중에 실제 구글 드라이브 주소로 바꿔주세요! */}
            <a href="#" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">
              관측 일지 양식 다운로드 (여기에_구글드라이브_공유링크를_넣으세요)
            </a>
          </li>
        </ul>
      </div>

      {/* 카테고리 2: 유용한 웹사이트 링크 영역 */}
      <div className="bg-white p-6 border border-gray-200 shadow-sm rounded-lg mb-8">
        <h3 className="text-xl font-bold text-blue-800 mb-4 flex items-center gap-2">
          🌐 날씨 및 관측 정보 사이트
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* 링크 버튼 1 */}
          <a href="https://www.weather.go.kr/" target="_blank" rel="noopener noreferrer" className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-md transition">
            <div className="text-3xl mr-4">⛅</div>
            <div>
              <h4 className="font-bold text-gray-800">기상청 날씨누리</h4>
              <p className="text-sm text-gray-500">실시간 구름 사진 및 기상 예보 확인</p>
            </div>
          </a>

          {/* 링크 버튼 2 */}
          <a href="https://www.meteoblue.com/ko/weather/outdoorsports/seeing/iksansi_republic-of-korea_1843491" target="_blank" rel="noopener noreferrer" className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-md transition">
            <div className="text-3xl mr-4">✨</div>
            <div>
              <h4 className="font-bold text-gray-800">메테오블루 (Meteoblue)</h4>
              <p className="text-sm text-gray-500">천문 관측 시상(Seeing) 정보 확인</p>
            </div>
          </a>

          {/* 링크 버튼 3 */}
          <a href="https://astro.kasi.re.kr/" target="_blank" rel="noopener noreferrer" className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-md transition">
            <div className="text-3xl mr-4">🔭</div>
            <div>
              <h4 className="font-bold text-gray-800">한국천문연구원 천문우주지식정보</h4>
              <p className="text-sm text-gray-500">일출/일몰, 월출/월몰 및 천문 현상 달력</p>
            </div>
          </a>

          {/* 링크 버튼 4 */}
          <a href="https://stellarium-web.org/" target="_blank" rel="noopener noreferrer" className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-md transition">
            <div className="text-3xl mr-4">🌌</div>
            <div>
              <h4 className="font-bold text-gray-800">스텔라리움 웹 (Stellarium Web)</h4>
              <p className="text-sm text-gray-500">웹 기반 실시간 밤하늘 성도 확인</p>
            </div>
          </a>

        </div>
      </div>

    </main>
  );
}