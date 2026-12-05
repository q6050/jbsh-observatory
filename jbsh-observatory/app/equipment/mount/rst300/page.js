import Link from 'next/link';

export default function RST300Page() {
  return (
    <div className="font-clean pb-16">
      <h1 className="text-4xl font-light text-center py-16 text-blue-900">Rainbow Astro RST-300</h1>
      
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
            <li>사용 기어: 하모닉기어 (파동기어)</li>
            <li>탑재중량: 30kg (최대 50kg)</li>
            <li>
              체결 경통: {' '}
              <Link href="/equipment/telescope/cdk12-5" className="underline underline-offset-4">PlaneWave CDK12.5</Link>, {' '}
              <Link href="/equipment/telescope/toa150b" className="underline underline-offset-4">TAKAHASHI TOA-150B</Link>, {' '}
              <Link href="/equipment/telescope/lunt152" className="underline underline-offset-4">Lunt 152mm Doppler True 태양 망원경</Link>, {' '}
              <Link href="/equipment/telescope/newton" className="underline underline-offset-4">메타스페이스 뉴턴 망원경</Link>
            </li>
          </ul>
        </div>

        <div className="bg-[#1a1c3b] py-4 px-8 md:px-32 mt-1">
          <h2 className="text-white text-xl font-bold">특징</h2>
        </div>
        <div className="bg-white py-8 px-8 md:px-32">
          <ul className="space-y-3 list-square pl-4 text-gray-800 text-[15px]">
            <li>탑재중량 30kg까지 무게추가 필요하지 않다.</li>
            <li>밸런스에 둔감하기 때문에 카메라나 가이드스코프 같은 악세서리를 변경하여도 밸런스를 다시 맞출 필요가 없다.</li>
            <li>적경축에 브레이크 시스템이 내장되어 있어 백드라이브 현상을 방지한다.</li>
            <li>와이파이를 내장하고 있다.</li>
            <li>스마트폰의 SkySafari앱을 통해 마운트를 제어할 수 있다.</li>
            <li>Ascom Driver도 USB뿐만 아니라 WiFi로 연결할 수 있다.</li>
            <li>GPS 수신기가 내장되어 있다.</li>
            <li>기계적인 원점을 찾기 위한 홈 센서가 내장되어 있다.</li>
            <li>Made In Korea</li>
          </ul>
        </div>
      </div>
    </div>
  );
}