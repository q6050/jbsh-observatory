import Link from "next/link";

export default function CircularDomePage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-16 text-center font-clean">
      <h1 className="text-4xl font-light text-blue-900 mb-16">원형 돔</h1>
      
      <div className="flex flex-col md:flex-row justify-center items-start gap-8 mb-16">
        {/* 전등 스위치 설명 */}
        <div className="w-full md:w-1/2 flex flex-col items-center">
          <div className="w-full aspect-square bg-gray-200 mb-4 flex items-center justify-center text-gray-500 rounded-sm">
            [전등 스위치 사진]
          </div>
          <p className="text-sm text-gray-700">원형 돔에 들어간 뒤 문 옆에 있는 스위치로 전등을 켭니다.</p>
        </div>

        {/* 컨트롤 박스 설명 */}
        <div className="w-full md:w-1/2 flex flex-col items-center">
          <div className="w-full aspect-video bg-gray-200 mb-2 flex items-center justify-center text-gray-500 rounded-sm">
            [내부 회전 사진]
          </div>
          <div className="w-full aspect-video bg-gray-200 mb-4 flex items-center justify-center text-gray-500 rounded-sm">
            [컨트롤 박스 사진]
          </div>
          <p className="text-sm text-gray-700 mb-1">컨트롤 박스의 스위치로 돔을 열거나 닫고, 회전 시킵니다.</p>
          <p className="text-sm text-gray-700">돔은 <span className="text-red-500 font-bold">우회전</span>이 시계 방향, <span className="text-red-500 font-bold">좌회전</span>이 시계반대 방향으로 움직입니다.</p>
        </div>
      </div>

      {/* 하단 장비 링크 버튼 */}
      <div className="bg-gray-100 py-8 px-4 flex flex-wrap justify-center gap-6">
        <Link href="/equipment/mount/paramount" className="flex flex-col items-center group">
          <div className="w-32 h-32 bg-gray-300 mb-2 rounded-sm overflow-hidden">[ME II 사진]</div>
          <div className="bg-blue-900 text-white text-xs py-2 px-6 rounded-sm w-full group-hover:bg-blue-800 transition">ME II 정보</div>
        </Link>
        <Link href="/equipment/telescope/cdk17" className="flex flex-col items-center group">
          <div className="w-32 h-32 bg-gray-300 mb-2 rounded-sm overflow-hidden">[CDK17 사진]</div>
          <div className="bg-blue-900 text-white text-xs py-2 px-6 rounded-sm w-full group-hover:bg-blue-800 transition">CDK17 정보</div>
        </Link>
      </div>
    </div>
  );
}