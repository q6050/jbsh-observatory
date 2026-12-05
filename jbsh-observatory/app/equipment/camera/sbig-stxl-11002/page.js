export default function SBIGCameraPage() {
  return (
    <div className="font-clean pb-16">
      <div className="text-center py-16">
        <h1 className="text-4xl font-light text-blue-900 mb-4">SBIG STXL-11002 CCD</h1>
        <h2 className="text-2xl font-light text-gray-500">(FW8G-STXL 필터 휠 장착)</h2>
      </div>
      
      {/* 2장의 이미지를 나란히 배치 */}
      <div className="max-w-5xl mx-auto w-full grid grid-cols-2 gap-4 mb-8">
        <div className="aspect-[4/3] bg-gray-200 flex items-center justify-center text-gray-500">
          [카메라 외관 사진]
        </div>
        <div className="aspect-[4/3] bg-gray-200 flex items-center justify-center text-gray-500">
          [필터 휠 내부 사진]
        </div>
      </div>

      <div className="w-full">
        {/* 사양 섹션 */}
        <div className="bg-[#1a1c3b] py-4 px-8 md:px-32">
          <h2 className="text-white text-xl font-bold">사양</h2>
        </div>
        <div className="bg-gray-100 py-8 px-8 md:px-32">
          <ul className="space-y-3 list-square pl-4 text-gray-800 text-[15px]">
            <li>메인 CCD 소자: Kodak[KAI-11002M · ABG]</li>
            <li>메인 CCD 크기: 36.0×24.7mm</li>
            <li>메인 CCD 해상도: 4008×2672</li>
            <li>메인 CCD 픽셀 크기: 9μ</li>
            <li>가이드 CCD 소자: Kodak[KAI-340M · ABG]</li>
            <li>가이드 CCD 크기: 4.73×3.55mm</li>
            <li>가이드 CCD 해상도: 640×480</li>
            <li>가이드 CCD 픽셀 크기: 7.4μ</li>
            <li>냉각 능력: 외기온보다 최대 -60°C</li>
            <li>노출 시간: 0.12~3600초</li>
            <li>백 포커스: 약 29.43mm</li>
          </ul>
        </div>

        {/* 필터 휠 섹션 */}
        <div className="bg-[#1a1c3b] py-4 px-8 md:px-32 mt-1">
          <h2 className="text-white text-xl font-bold">FW8G-STXL 필터 휠</h2>
        </div>
        <div className="bg-gray-100 py-8 px-8 md:px-32">
          <ul className="space-y-3 list-none text-gray-800 text-[15px]">
            <li>1번 - Ha</li>
            <li>2번 - S2</li>
            <li>3번 - O3</li>
            <li>4번 - R</li>
            <li>5번 - G</li>
            <li>6번 - B</li>
            <li>7번 - UV-IR Cut</li>
            <li>8번 - 클리어</li>
          </ul>
        </div>
      </div>
    </div>
  );
}