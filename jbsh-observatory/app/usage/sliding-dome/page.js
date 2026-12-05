import Link from "next/link";

export default function SlidingDomePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16 text-center font-clean">
      <h1 className="text-4xl font-light text-blue-900 mb-16">슬라이딩 돔</h1>
      
      <div className="flex flex-col md:flex-row justify-center items-start gap-8 mb-16">
        {/* 전등 스위치 설명 */}
        <div className="w-full md:w-1/2 flex flex-col items-center">
          <div className="w-full aspect-[3/4] bg-gray-200 mb-4 flex items-center justify-center text-gray-500 rounded-sm">
            [전등 스위치 사진]
          </div>
          <p className="text-sm text-gray-700">슬라이딩 돔에 들어간 뒤 컨트롤 박스 옆에 있는 스위치로 전등을 켭니다.</p>
        </div>

        {/* 컨트롤 박스 설명 */}
        <div className="w-full md:w-1/2 flex flex-col items-center">
          <div className="w-full aspect-[3/4] bg-gray-200 mb-4 flex items-center justify-center text-gray-500 rounded-sm">
            [컨트롤 박스 사진]
          </div>
          <p className="text-sm text-gray-700">컨트롤 박스의 스위치로 돔을 열거나 닫습니다.</p>
        </div>
      </div>

      {/* 내부 전경 사진 */}
      <div className="max-w-4xl mx-auto w-full aspect-video bg-gray-200 mb-12 flex items-center justify-center text-gray-500 rounded-sm">
        [망원경 전체 배치 사진]
      </div>

      {/* 하단 장비 링크 버튼들 */}
      <div className="bg-gray-100 py-8 px-4 flex flex-wrap justify-center gap-4">
        <Link href="/equipment/telescope/cdk12-5" className="flex flex-col items-center group">
          <div className="w-32 h-24 bg-gray-300 mb-2 rounded-sm overflow-hidden">[CDK12.5 사진]</div>
          <div className="bg-blue-900 text-white text-xs py-2 px-4 rounded-sm w-full group-hover:bg-blue-800 transition">CDK12.5 정보</div>
        </Link>
        <Link href="/equipment/telescope/toa150b" className="flex flex-col items-center group">
          <div className="w-32 h-24 bg-gray-300 mb-2 rounded-sm overflow-hidden">[TOA-150 사진]</div>
          <div className="bg-blue-900 text-white text-xs py-2 px-4 rounded-sm w-full group-hover:bg-blue-800 transition">TOA-150 정보</div>
        </Link>
        <Link href="/equipment/telescope/lunt152" className="flex flex-col items-center group">
          <div className="w-32 h-24 bg-gray-300 mb-2 rounded-sm overflow-hidden">[태양망원경 사진]</div>
          <div className="bg-blue-900 text-white text-xs py-2 px-4 rounded-sm w-full group-hover:bg-blue-800 transition">태양망원경 정보</div>
        </Link>
        <Link href="/equipment/telescope/newton" className="flex flex-col items-center group">
          <div className="w-32 h-24 bg-gray-300 mb-2 rounded-sm overflow-hidden">[뉴턴 망원경 사진]</div>
          <div className="bg-blue-900 text-white text-xs py-2 px-4 rounded-sm w-full group-hover:bg-blue-800 transition">뉴턴 망원경 정보</div>
        </Link>
        <Link href="/equipment/mount/rst300" className="flex flex-col items-center group">
          <div className="w-32 h-24 bg-gray-300 mb-2 rounded-sm overflow-hidden">[RST-300 사진]</div>
          <div className="bg-blue-900 text-white text-xs py-2 px-4 rounded-sm w-full group-hover:bg-blue-800 transition">RST-300 정보</div>
        </Link>
      </div>
    </div>
  );
}