import Link from 'next/link';

export default function ParamountPage() {
  return (
    <div className="font-clean pb-16">
      <h1 className="text-4xl font-light text-center py-16 text-blue-900">Paramount ME II</h1>
      
      {/* 2장의 이미지를 나란히 배치하기 위해 grid 적용 */}
      <div className="max-w-5xl mx-auto w-full grid grid-cols-2 gap-4 mb-8">
        <div className="aspect-[4/3] bg-gray-200 flex items-center justify-center text-gray-500">
          [가대 사진 1]
        </div>
        <div className="aspect-[4/3] bg-gray-200 flex items-center justify-center text-gray-500">
          [가대 사진 2]
        </div>
      </div>

      <div className="w-full">
        <div className="bg-[#1a1c3b] py-4 px-8 md:px-32">
          <h2 className="text-white text-xl font-bold">사양</h2>
        </div>
        <div className="bg-gray-100 py-8 px-8 md:px-32">
          <ul className="space-y-3 list-square pl-4 text-gray-800 text-[15px]">
            <li>가대 형식: 적도의</li>
            <li>사용 기어: 웜기어</li>
            <li>탑재중량: 109kg (최대 218kg)</li>
            <li>체결 경통: <Link href="/equipment/telescope/cdk17" className="underline underline-offset-4">PlaneWave CDK17</Link></li>
          </ul>
        </div>

        <div className="bg-[#1a1c3b] py-4 px-8 md:px-32 mt-1">
          <h2 className="text-white text-xl font-bold">특징</h2>
        </div>
        <div className="bg-white py-8 px-8 md:px-32">
          <ul className="space-y-3 list-square pl-4 text-gray-800 text-[15px]">
            <li>The Sky X와 연동 시, TPoint 모델로 정교한 추적이 가능하다.</li>
            <li>The Sky X와 연동 시, PEC 학습을 통해 주기오차를 보정할 수 있다.</li>
            <li>MKS 5000 메인보드 탑재 (굉장히 약하고 민감한 보드로 유명하다)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}