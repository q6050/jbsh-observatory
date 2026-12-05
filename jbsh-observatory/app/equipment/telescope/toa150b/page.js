import Link from 'next/link';

export default function TOA150BPage() {
  return (
    <div className="font-clean pb-16">
      <h1 className="text-4xl font-light text-center py-16 text-blue-900">TAKAHASHI TOA-150B</h1>
      
      <div className="max-w-5xl mx-auto w-full aspect-[21/9] bg-gray-200 flex items-center justify-center text-gray-500 mb-8">
        [망원경 가로 사진]
      </div>

      <div className="w-full">
        <div className="bg-[#1a1c3b] py-4 px-8 md:px-32">
          <h2 className="text-white text-xl font-bold">사양</h2>
        </div>
        <div className="bg-gray-100 py-8 px-8 md:px-32">
          <ul className="space-y-3 list-square pl-4 text-gray-800 text-[15px]">
            <li>구경: 6인치 (150 mm)</li>
            <li>초점거리: 1100 mm</li>
            <li>초점비: f/7.3</li>
            <li>체결 가대: <Link href="/equipment/mount/rst300" className="underline underline-offset-4">Rainbow Astro RST-300</Link></li>
          </ul>
        </div>

        <div className="bg-[#1a1c3b] py-4 px-8 md:px-32 mt-1">
          <h2 className="text-white text-xl font-bold">특징</h2>
        </div>
        <div className="bg-white py-8 px-8 md:px-32">
          <ul className="space-y-3 list-square pl-4 text-gray-800 text-[15px]">
            <li>아포크로매틱(apochromatic) 렌즈 구성으로 색수차가 최소화 되어있다.</li>
            <li>중간 정도의 초점거리를 가지고 있어 거의 모든 천체 대상에 적합하다.</li>
            <li>6인치의 대구경으로 높은 집광력을 가진다.</li>
            <li>초점비가 작은 편에 속하기 때문에 상이 밝다는 장점이 있다.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}