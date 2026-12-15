import React from 'react';
import { FIGHTER_JETS, FighterJet } from '../data/fighters';
import { RadarChart } from './RadarChart';
import { FighterSilhouette } from './FighterSilhouette';

interface ComparisonSectionProps {
  selectedIds: string[];
  onChangeSlot: (slotIndex: number, fighterId: string) => void;
  onSelectDetail: (fighter: FighterJet) => void;
}

export const ComparisonSection: React.FC<ComparisonSectionProps> = ({
  selectedIds,
  onChangeSlot,
  onSelectDetail,
}) => {
  const selectedFighters = selectedIds
    .map((id) => FIGHTER_JETS.find((jet) => jet.id === id))
    .filter((jet): jet is FighterJet => Boolean(jet));

  const maxMtow = Math.max(...selectedFighters.map((f) => f.weights.mtowKg), 38000);

  return (
    <section id="so-sanh" className="py-16 sm:py-20 border-t border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div>
            <p className="text-xs font-semibold text-blue-700 tracking-wide">
              Đối chiếu kỹ thuật trực tiếp
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900 text-balance">
              So sánh kiểu dáng, trọng lượng và hiệu năng
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
              Chọn tối đa 3 mẫu tiêm kích từ các quốc gia khác nhau để quan sát sự khác biệt về triết lý khí động học, khối lượng cất cánh và tốc độ hành trình.
            </p>
          </div>
        </div>

        {/* 3 Slot Selectors */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[0, 1, 2].map((slotIdx) => {
            const currentId = selectedIds[slotIdx] || '';
            const currentJet = FIGHTER_JETS.find((j) => j.id === currentId);
            return (
              <div
                key={slotIdx}
                className="p-4 rounded-lg border border-slate-200 bg-slate-50/70 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor={`compare-slot-${slotIdx}`}
                    className="text-xs font-semibold text-slate-500"
                  >
                    {`Mẫu đối chiếu ${slotIdx + 1}`}
                  </label>
                  {currentJet && (
                    <span className="text-xs font-medium text-slate-700">
                      {currentJet.country}
                    </span>
                  )}
                </div>

                <select
                  id={`compare-slot-${slotIdx}`}
                  value={currentId}
                  onChange={(e) => onChangeSlot(slotIdx, e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 text-sm font-semibold text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 cursor-pointer"
                >
                  {FIGHTER_JETS.map((jet) => (
                    <option key={jet.id} value={jet.id}>
                      {jet.name} — {jet.country}
                    </option>
                  ))}
                </select>
              </div>
            );
          })}
        </div>

        {/* Radar Chart + Weight Comparison Bars */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Radar Chart (5 cols) */}
          <div className="lg:col-span-5 p-6 rounded-xl border border-slate-200 bg-slate-50/40">
            <h3 className="text-base font-bold text-slate-900 mb-1">
              Biểu đồ năng lực đa trục
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              Chỉ số chuẩn hóa (0–100) dựa trên thông số công bố của từng dòng máy bay.
            </p>
            <RadarChart fighters={selectedFighters} />
          </div>

          {/* Right: Planform Silhouettes & Weight Bars (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Silhouette side-by-side scale strip */}
            <div className="p-6 rounded-xl border border-slate-200 bg-slate-50/40">
              <h3 className="text-base font-bold text-slate-900 mb-1">
                So sánh hình chiếu bằng (Planform)
              </h3>
              <p className="text-xs text-slate-500 mb-4">
                Quan sát trực tiếp sự khác biệt giữa cánh hình thoi, cánh tam giác-vịt và thân nâng LERX.
              </p>

              <div className="grid grid-cols-3 gap-4">
                {selectedFighters.map((jet) => (
                  <button
                    key={jet.id}
                    type="button"
                    onClick={() => onSelectDetail(jet)}
                    className="group p-3 rounded-lg border border-slate-200 bg-white hover:border-blue-600 transition-colors text-left cursor-pointer"
                  >
                    <div className="aspect-square blueprint-grid rounded-md p-2 flex items-center justify-center">
                      <FighterSilhouette
                        silhouetteId={jet.silhouetteId}
                        className="w-full h-full group-hover:scale-105 transition-transform duration-200"
                      />
                    </div>
                    <div className="mt-2.5 text-xs font-bold text-slate-900 truncate">
                      {jet.name}
                    </div>
                    <div className="text-[11px] font-mono tabular-nums text-slate-500 truncate">
                      {jet.dimensions.lengthM}m × {jet.dimensions.wingspanM}m
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Weight Comparison Horizontal Bars */}
            <div className="p-6 rounded-xl border border-slate-200 bg-white">
              <h3 className="text-base font-bold text-slate-900 mb-4">
                Đối chiếu trọng lượng rỗng & cất cánh tối đa (MTOW)
              </h3>

              <div className="space-y-4">
                {selectedFighters.map((jet) => {
                  const emptyWidth = (jet.weights.emptyWeightKg / maxMtow) * 100;
                  const mtowWidth = (jet.weights.mtowKg / maxMtow) * 100;
                  return (
                    <div key={jet.id} className="space-y-1.5">
                      <div className="flex items-baseline justify-between gap-2 text-xs">
                        <span className="font-semibold text-slate-900">
                          {jet.name}{' '}
                          <span className="font-normal text-slate-500">({jet.country})</span>
                        </span>
                        <span className="font-mono tabular-nums text-slate-700">
                          Rỗng {jet.weights.emptyWeightKg.toLocaleString('vi-VN')} kg · MTOW{' '}
                          <strong className="text-slate-900">
                            {jet.weights.mtowKg.toLocaleString('vi-VN')} kg
                          </strong>
                        </span>
                      </div>

                      <div className="relative h-4 w-full bg-slate-100 rounded-sm overflow-hidden border border-slate-200">
                        <div
                          style={{ width: `${mtowWidth}%` }}
                          className="absolute inset-y-0 left-0 bg-blue-200"
                          title={`MTOW: ${jet.weights.mtowKg.toLocaleString('vi-VN')} kg`}
                        />
                        <div
                          style={{ width: `${emptyWidth}%` }}
                          className="absolute inset-y-0 left-0 bg-slate-800"
                          title={`Trọng lượng rỗng: ${jet.weights.emptyWeightKg.toLocaleString('vi-VN')} kg`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 pt-3 border-t border-slate-200 flex flex-wrap gap-6 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-slate-800 rounded-xs inline-block" />
                  <span>Trọng lượng rỗng</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-blue-200 border border-blue-300 rounded-xs inline-block" />
                  <span>Ngưỡng cất cánh tối đa (MTOW)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Comparison Table */}
        <div className="mt-8 overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="py-3.5 px-4 font-semibold text-slate-700 w-56">Thông số kỹ thuật</th>
                {selectedFighters.map((jet) => (
                  <th key={jet.id} className="py-3.5 px-4 font-bold text-slate-900 min-w-[200px]">
                    <div>{jet.name}</div>
                    <div className="text-xs font-normal text-slate-500 mt-0.5">
                      {jet.country} · {jet.generation}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              <tr>
                <td className="py-3 px-4 text-slate-500">Hãng chế tạo</td>
                {selectedFighters.map((jet) => (
                  <td key={jet.id} className="py-3 px-4 font-medium text-slate-900">
                    {jet.manufacturer}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 px-4 text-slate-500">Năm biên chế</td>
                {selectedFighters.map((jet) => (
                  <td key={jet.id} className="py-3 px-4 font-mono tabular-nums text-slate-900">
                    {jet.serviceEntryYear}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 px-4 text-slate-500">Kiểu dáng khí động học</td>
                {selectedFighters.map((jet) => (
                  <td key={jet.id} className="py-3 px-4 text-slate-800">
                    {jet.airframeLabel}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 px-4 text-slate-500">Trọng lượng rỗng</td>
                {selectedFighters.map((jet) => (
                  <td key={jet.id} className="py-3 px-4 font-mono tabular-nums text-slate-900">
                    {jet.weights.emptyWeightKg.toLocaleString('vi-VN')} kg
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 px-4 text-slate-500">Cất cánh tối đa (MTOW)</td>
                {selectedFighters.map((jet) => (
                  <td
                    key={jet.id}
                    className="py-3 px-4 font-mono tabular-nums font-semibold text-slate-900"
                  >
                    {jet.weights.mtowKg.toLocaleString('vi-VN')} kg
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 px-4 text-slate-500">Tải trọng vũ khí tối đa</td>
                {selectedFighters.map((jet) => (
                  <td key={jet.id} className="py-3 px-4 font-mono tabular-nums text-slate-900">
                    {jet.weights.maxPayloadKg.toLocaleString('vi-VN')} kg
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 px-4 text-slate-500">Kích thước (Dài × Sải cánh)</td>
                {selectedFighters.map((jet) => (
                  <td key={jet.id} className="py-3 px-4 font-mono tabular-nums text-slate-900">
                    {jet.dimensions.lengthM.toFixed(2)} m × {jet.dimensions.wingspanM.toFixed(2)} m
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 px-4 text-slate-500">Tốc độ tối đa</td>
                {selectedFighters.map((jet) => (
                  <td key={jet.id} className="py-3 px-4 font-mono tabular-nums text-slate-900">
                    Mach {jet.performance.maxSpeedMach.toFixed(2)} ({jet.performance.maxSpeedKmh.toLocaleString('vi-VN')} km/h)
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 px-4 text-slate-500">Tỷ lệ lực đẩy / trọng lượng</td>
                {selectedFighters.map((jet) => (
                  <td key={jet.id} className="py-3 px-4 font-mono tabular-nums text-slate-900">
                    {jet.performance.thrustToWeight.toFixed(2)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 px-4 text-slate-500">Bán kính chiến đấu</td>
                {selectedFighters.map((jet) => (
                  <td key={jet.id} className="py-3 px-4 font-mono tabular-nums text-slate-900">
                    {jet.performance.combatRadiusKm.toLocaleString('vi-VN')} km
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 px-4 text-slate-500">Hệ thống động cơ</td>
                {selectedFighters.map((jet) => (
                  <td key={jet.id} className="py-3 px-4 text-slate-800">
                    {jet.performance.engines}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
