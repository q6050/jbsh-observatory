export default function PrecautionsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16 font-clean">
      <h1 className="text-4xl font-light text-blue-900 mb-16 text-center">
        <span className="text-yellow-500">⚠️</span> 주의사항 <span className="text-yellow-500">⚠️</span>
      </h1>
      
      <div className="bg-gray-100 p-12 rounded-sm">
        <ul className="space-y-4 text-[15px] text-gray-800 list-square pl-4">
          <li className="flex items-start">
            <span className="mr-2">▪</span>
            <span><span className="text-red-600">이용 전 장비 상태를 점검</span>하고 <span className="text-red-600">이상 발견 시 즉시 보고</span>한다.</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">▪</span>
            <span>정숙을 유지하고 다른 이용자의 학습 및 관측을 방해하지 않는다.</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">▪</span>
            <span><span className="text-red-600">천문대 이용 후 정리정돈을 철저히</span> 한다.</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">▪</span>
            <span>긴급 상황 발생 시 즉시 담당 교사 또는 운영 담당자에게 보고한다.</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">▪</span>
            <span>망원경 사용 후 파킹 위치에 놓고, <span className="text-red-600">보호 부품(아이피스 캡, 경통 캡 등)을 장착</span>한다.</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">▪</span>
            <span>돔 사용 후 <span className="text-red-600">끝까지 잘 닫혔는지 확인</span>한다.</span>
          </li>
        </ul>
      </div>
    </div>
  );
}