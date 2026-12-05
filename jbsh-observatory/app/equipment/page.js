import Link from "next/link";

export default function EquipPage() {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <main className="max-w-7xl mx-auto px-4">
        {/* 페이지 타이틀 */}
        <h2 className="text-3xl font-bold text-gray-800 mb-8 border-b-2 border-blue-800 pb-2">
          🔭 천문대 관측 장비 및 매뉴얼
        </h2>

        {/* 2x2 대시보드 그리드 레이아웃 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* 1. 보유 경통 (Telescopes) */}
          <div className="bg-white p-6 border border-gray-300 shadow-sm rounded-lg">
            <h3 className="font-bold text-xl text-blue-900 mb-4 flex items-center gap-2">
              🔭 보유 경통 (Telescopes)
            </h3>
            <div className="space-y-2">
              <Link href="/equip/cdk17" className="block p-3 bg-gray-50 hover:bg-blue-50 text-gray-800 font-bold rounded border border-gray-200 hover:border-blue-300 transition">
                PlaneWave CDK17 상세 보기 →
              </Link>
              <Link href="/equip/cdk12-5" className="block p-3 bg-gray-50 hover:bg-blue-50 text-gray-800 font-bold rounded border border-gray-200 hover:border-blue-300 transition">
                PlaneWave CDK12.5 상세 보기 →
              </Link>
              <Link href="/equip/toa150b" className="block p-3 bg-gray-50 hover:bg-blue-50 text-gray-800 font-bold rounded border border-gray-200 hover:border-blue-300 transition">
                TAKAHASHI TOA-150B 상세 보기 →
              </Link>
              <Link href="/equip/lunt152" className="block p-3 bg-gray-50 hover:bg-blue-50 text-gray-800 font-bold rounded border border-gray-200 hover:border-blue-300 transition">
                Lunt 152mm 태양 망원경 상세 보기 →
              </Link>
              <Link href="/equip/newton" className="block p-3 bg-gray-50 hover:bg-blue-50 text-gray-800 font-bold rounded border border-gray-200 hover:border-blue-300 transition">
                메타스페이스 뉴턴 망원경 상세 보기 →
              </Link>
            </div>
          </div>

          {/* 2. 보유 가대 (Mounts) */}
          <div className="bg-white p-6 border border-gray-300 shadow-sm rounded-lg flex flex-col justify-between">
            <div>
              <h3 className="font-bold text-xl text-blue-900 mb-4 flex items-center gap-2">
                ⚙️ 보유 가대 (Mounts)
              </h3>
              <div className="space-y-2">
                <Link href="/equip/mount-me2" className="block p-3 bg-gray-50 hover:bg-blue-50 text-gray-800 font-bold rounded border border-gray-200 hover:border-blue-300 transition">
                  Paramount ME II 상세 사양 →
                </Link>
                <Link href="/equip/rst300" className="block p-3 bg-gray-50 hover:bg-blue-50 text-gray-800 font-bold rounded border border-gray-200 hover:border-blue-300 transition">
                  Rainbow Astro RST-300 상세 사양 →
                </Link>
              </div>
            </div>
            
            {/* 하단 매뉴얼 바로가기 퀵 배너 */}
            <div className="mt-6 pt-6 border-t border-gray-100">
              <span className="text-xs font-bold text-gray-400 block mb-2">HOT MANUAL</span>
              <Link href="/equip/manual-rst300" className="block p-4 bg-blue-900 hover:bg-blue-950 text-white text-center font-bold rounded-lg transition shadow-md">
                📘 RST-300 + ASI2600MC Air 하드웨어 매뉴얼
              </Link>
            </div>
          </div>

          {/* 3. 카메라 (Cameras) */}
          <div className="bg-white p-6 border border-gray-300 shadow-sm rounded-lg">
            <h3 className="font-bold text-xl text-blue-900 mb-4 flex items-center gap-2">
              📸 카메라 및 검출기 (Cameras)
            </h3>
            <div className="space-y-2">
              <Link href="/equip/sbig" className="block p-3 bg-gray-50 hover:bg-blue-50 text-gray-800 font-bold rounded border border-gray-200 hover:border-blue-300 transition">
                SBIG STXL-11002 CCD 상세 보기 →
              </Link>
              <div className="p-3 bg-gray-100 text-gray-500 font-bold rounded border border-gray-200 cursor-not-allowed">
                ZWO ASI2600MC Air (매뉴얼에서 자세히 확인 가능)
              </div>
            </div>
          </div>

          {/* 4. 부속품 및 아이피스 (Accessories) */}
          <div className="bg-white p-6 border border-gray-300 shadow-sm rounded-lg flex flex-col justify-between">
            <div>
              <h3 className="font-bold text-xl text-blue-900 mb-4 flex items-center gap-2">
                🔍 접안렌즈 및 부속품 (Accessories)
              </h3>
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                안정적인 관측을 도와주는 PENTAX XW 고성능 아이피스 및 보조 도구들입니다.
              </p>
            </div>
            <Link href="/equip/eyepiece" className="block p-3 bg-blue-50 hover:bg-blue-100 text-blue-900 text-center font-bold rounded border border-blue-200 transition">
              아이피스(PENTAX XW) 보유 목록 열기 →
            </Link>
          </div>

        </div>
      </main>
    </div>
  );
}