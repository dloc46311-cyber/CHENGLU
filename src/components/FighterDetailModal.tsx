import React, { useEffect, useState } from 'react';
import { X, ArrowLeftRight, Check } from 'lucide-react';
import { FighterJet } from '../data/fighters';
import { FighterSilhouette } from './FighterSilhouette';

interface FighterDetailModalProps {
  fighter: FighterJet | null;
  onClose: () => void;
  isSelectedForCompare: boolean;
  onToggleCompare: (fighterId: string) => void;
}

const formatKg = (value: number) => `${value.toLocaleString('vi-VN')} kg`;

export const FighterDetailModal: React.FC<FighterDetailModalProps> = ({
  fighter,
  onClose,
  isSelectedForCompare,
  onToggleCompare,
}) => {
  const [viewMode, setViewMode] = useState<'photo' | 'blueprint'>('photo');
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (fighter) {
      setViewMode(fighter.imageUrl ? 'photo' : 'blueprint');
      setImgFailed(false);
    }
  }, [fighter]);

  useEffect(() => {
    if (!fighter) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [fighter, onClose]);

  if (!fighter) return null;

  const hasPhoto = Boolean(fighter.imageUrl) && !imgFailed;
  const emptyPct = Math.round((fighter.weights.emptyWeightKg / fighter.weights.mtowKg) * 100);
  const fuelPct = Math.round((fighter.weights.internalFuelKg / fighter.weights.mtowKg) * 100);
  const payloadPct = Math.max(5, 100 - emptyPct - fuelPct);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 sm:p-6 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="fighter-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-white border border-slate-200 rounded-xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar inside modal */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 bg-white/95 backdrop-blur-sm border-b border-slate-200 px-6 py-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-slate-500 truncate">
              <span>{fighter.country}</span>
              <span aria-hidden="true">·</span>
              <span>{fighter.manufacturer}</span>
              <span aria-hidden="true">·</span>
              <span>{fighter.generation}</span>
            </div>
            <h2
              id="fighter-modal-title"
              className="text-xl sm:text-2xl font-bold text-slate-900 truncate mt-0.5"
            >
              {fighter.name}
            </h2>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onToggleCompare(fighter.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSelectedForCompare
                  ? 'bg-blue-700 border-blue-700 text-white hover:bg-blue-800'
                  : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
              }`}
            >
              {isSelectedForCompare ? <Check className="w-4 h-4" /> : <ArrowLeftRight className="w-4 h-4" />}
              <span>{isSelectedForCompare ? 'Đang trong bảng so sánh' : 'Thêm vào so sánh'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng chi tiết máy bay"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          {/* Visual Stage & Accession Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Visual Viewer (7 cols) */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="flex items-center justify-between gap-4 mb-3">
                <span className="text-xs font-medium text-slate-500">
                  {viewMode === 'photo' && hasPhoto
                    ? 'Tư liệu hình ảnh thực địa'
                    : 'Bản vẽ hình chiếu bằng khí động học'}
                </span>

                {hasPhoto && (
                  <div className="inline-flex items-center p-0.5 bg-slate-100 border border-slate-200 rounded-lg">
                    <button
                      type="button"
                      onClick={() => setViewMode('photo')}
                      className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        viewMode === 'photo'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Ảnh chụp
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('blueprint')}
                      className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        viewMode === 'blueprint'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Bản vẽ kiểu dáng
                    </button>
                  </div>
                )}
              </div>

              <div className="relative flex-1 min-h-[280px] sm:min-h-[340px] rounded-lg border border-slate-200 overflow-hidden bg-slate-100">
                {viewMode === 'photo' && hasPhoto ? (
                  <img
                    src={fighter.imageUrl}
                    alt={`${fighter.name} — ${fighter.role}`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full blueprint-grid flex items-center justify-center p-6">
                    <FighterSilhouette
                      silhouetteId={fighter.silhouetteId}
                      showGridCallouts
                      lengthM={fighter.dimensions.lengthM}
                      wingspanM={fighter.dimensions.wingspanM}
                      className="w-full max-w-[290px] h-auto"
                    />
                  </div>
                )}
              </div>

              <p className="mt-2.5 text-xs text-slate-500 italic">
                {viewMode === 'photo' && hasPhoto && fighter.imageCaption
                  ? fighter.imageCaption
                  : `Sơ đồ hình chiếu bằng tỷ lệ: Dài ${fighter.dimensions.lengthM} m × Sải cánh ${fighter.dimensions.wingspanM} m × Cao ${fighter.dimensions.heightM} m.`}
              </p>
            </div>

            {/* Right: Origin & Accession Metadata (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-semibold text-slate-900 pb-2 border-b border-slate-200">
                  Hồ sơ xuất xứ & phân loại
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{fighter.summary}</p>

                <dl className="mt-5 divide-y divide-slate-200 border-t border-b border-slate-200 text-sm">
                  <div className="py-2.5 flex items-baseline justify-between gap-4">
                    <dt className="text-slate-500">Quốc gia xuất xứ</dt>
                    <dd className="font-semibold text-slate-900 text-right">{fighter.country}</dd>
                  </div>
                  <div className="py-2.5 flex items-baseline justify-between gap-4">
                    <dt className="text-slate-500">Hãng chế tạo</dt>
                    <dd className="font-medium text-slate-900 text-right">{fighter.manufacturer}</dd>
                  </div>
                  <div className="py-2.5 flex items-baseline justify-between gap-4">
                    <dt className="text-slate-500">Định danh / Biệt danh</dt>
                    <dd className="font-mono text-xs text-slate-800 text-right">{fighter.codeName}</dd>
                  </div>
                  <div className="py-2.5 flex items-baseline justify-between gap-4">
                    <dt className="text-slate-500">Chuyến bay đầu tiên</dt>
                    <dd className="font-mono tabular-nums text-slate-900">{fighter.firstFlightYear}</dd>
                  </div>
                  <div className="py-2.5 flex items-baseline justify-between gap-4">
                    <dt className="text-slate-500">Đưa vào biên chế</dt>
                    <dd className="font-mono tabular-nums text-slate-900">{fighter.serviceEntryYear}</dd>
                  </div>
                  <div className="py-2.5 flex items-baseline justify-between gap-4">
                    <dt className="text-slate-500">Đơn giá tham khảo</dt>
                    <dd className="font-mono tabular-nums font-medium text-slate-900">
                      {fighter.unitCostApprox}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          {/* Section: Design & Aerodynamics */}
          <section className="pt-6 border-t border-slate-200">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
              <h3 className="text-lg font-bold text-slate-900">
                01. Kiểu dáng & Đặc điểm khí động học
              </h3>
              <span className="text-xs font-medium text-blue-700">{fighter.airframeLabel}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="p-4 rounded-lg border border-slate-200 bg-slate-50/70">
                  <h4 className="text-xs font-semibold text-slate-500 mb-1.5">Cấu hình cánh</h4>
                  <p className="text-sm leading-relaxed text-slate-700">
                    {fighter.designProfile.wingConfiguration}
                  </p>
                </div>
                <div className="p-4 rounded-lg border border-slate-200 bg-slate-50/70">
                  <h4 className="text-xs font-semibold text-slate-500 mb-1.5">
                    Thân máy bay & Cửa hút khí
                  </h4>
                  <p className="text-sm leading-relaxed text-slate-700">
                    {fighter.designProfile.fuselageAndInlets}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-lg border border-slate-200 bg-slate-50/70">
                  <h4 className="text-xs font-semibold text-slate-500 mb-1.5">
                    Đuôi & Vòi phụt động cơ
                  </h4>
                  <p className="text-sm leading-relaxed text-slate-700">
                    {fighter.designProfile.tailAndNozzles}
                  </p>
                </div>
                <div className="p-4 rounded-lg border border-slate-200 bg-slate-50/70">
                  <h4 className="text-xs font-semibold text-slate-500 mb-1.5">
                    Vật liệu & Tàng hình
                  </h4>
                  <p className="text-sm leading-relaxed text-slate-700">
                    {fighter.designProfile.stealthAndMaterials}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 p-4 rounded-lg border border-blue-200 bg-blue-50/50 text-sm text-slate-800">
              <span className="font-semibold text-blue-900">Dấu hiệu nhận diện nhanh: </span>
              {fighter.designProfile.recognitionCue}
            </div>
          </section>

          {/* Section: Weights & Dimensions */}
          <section className="pt-6 border-t border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-4">
              02. Trọng lượng & Kích thước hình học
            </h3>

            {/* Weight Breakdown Visual Bar */}
            <div className="p-5 rounded-lg border border-slate-200 bg-white mb-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                <span className="text-sm font-semibold text-slate-900">
                  Phân bổ khối lượng tới ngưỡng cất cánh tối đa (MTOW)
                </span>
                <span className="font-mono tabular-nums text-sm font-bold text-slate-900">
                  {formatKg(fighter.weights.mtowKg)}
                </span>
              </div>

              <div className="h-3.5 w-full rounded-md overflow-hidden flex bg-slate-100 border border-slate-200">
                <div
                  style={{ width: `${emptyPct}%` }}
                  className="bg-slate-800"
                  title={`Trọng lượng rỗng: ${formatKg(fighter.weights.emptyWeightKg)}`}
                />
                <div
                  style={{ width: `${fuelPct}%` }}
                  className="bg-blue-700"
                  title={`Nhiên liệu trong thân: ${formatKg(fighter.weights.internalFuelKg)}`}
                />
                <div
                  style={{ width: `${payloadPct}%` }}
                  className="bg-amber-600"
                  title={`Vũ khí & dự phòng tải trọng`}
                />
              </div>

              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-xs bg-slate-800 inline-block" />
                  <span>
                    Trọng lượng rỗng:{' '}
                    <strong className="font-mono tabular-nums text-slate-900">
                      {formatKg(fighter.weights.emptyWeightKg)}
                    </strong>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-xs bg-blue-700 inline-block" />
                  <span>
                    Nhiên liệu trong thân:{' '}
                    <strong className="font-mono tabular-nums text-slate-900">
                      {formatKg(fighter.weights.internalFuelKg)}
                    </strong>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-xs bg-amber-600 inline-block" />
                  <span>
                    Tải trọng vũ khí tối đa:{' '}
                    <strong className="font-mono tabular-nums text-slate-900">
                      {formatKg(fighter.weights.maxPayloadKg)}
                    </strong>
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 rounded-lg border border-slate-200">
                <div className="text-xs text-slate-500">Cất cánh tiêu chuẩn</div>
                <div className="mt-1 text-lg font-mono tabular-nums font-bold text-slate-900">
                  {formatKg(fighter.weights.loadedWeightKg)}
                </div>
              </div>
              <div className="p-4 rounded-lg border border-slate-200">
                <div className="text-xs text-slate-500">Chiều dài toàn bộ</div>
                <div className="mt-1 text-lg font-mono tabular-nums font-bold text-slate-900">
                  {fighter.dimensions.lengthM.toFixed(2)} m
                </div>
              </div>
              <div className="p-4 rounded-lg border border-slate-200">
                <div className="text-xs text-slate-500">Sải cánh</div>
                <div className="mt-1 text-lg font-mono tabular-nums font-bold text-slate-900">
                  {fighter.dimensions.wingspanM.toFixed(2)} m
                </div>
              </div>
              <div className="p-4 rounded-lg border border-slate-200">
                <div className="text-xs text-slate-500">Diện tích cánh</div>
                <div className="mt-1 text-lg font-mono tabular-nums font-bold text-slate-900">
                  {fighter.dimensions.wingAreaM2.toFixed(1)} m²
                </div>
              </div>
            </div>
          </section>

          {/* Section: Performance & Armament */}
          <section className="pt-6 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-4">03. Hiệu năng & Động cơ</h3>
              <dl className="divide-y divide-slate-200 border-t border-b border-slate-200 text-sm">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-slate-500">Động cơ phản lực</dt>
                  <dd className="font-medium text-slate-900 text-right">
                    {fighter.performance.engines}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-slate-500">Tổng lực đẩy đốt sau</dt>
                  <dd className="font-mono tabular-nums font-medium text-slate-900">
                    {fighter.performance.afterburnerThrustKn} kN
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-slate-500">Tỷ lệ lực đẩy / trọng lượng</dt>
                  <dd className="font-mono tabular-nums font-medium text-slate-900">
                    {fighter.performance.thrustToWeight.toFixed(2)}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-slate-500">Tốc độ tối đa</dt>
                  <dd className="font-mono tabular-nums font-medium text-slate-900">
                    Mach {fighter.performance.maxSpeedMach.toFixed(2)} ({fighter.performance.maxSpeedKmh.toLocaleString('vi-VN')} km/h)
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-slate-500">Bán kính chiến đấu</dt>
                  <dd className="font-mono tabular-nums font-medium text-slate-900">
                    {fighter.performance.combatRadiusKm.toLocaleString('vi-VN')} km
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-slate-500">Trần bay thực tế</dt>
                  <dd className="font-mono tabular-nums font-medium text-slate-900">
                    {fighter.performance.serviceCeilingM.toLocaleString('vi-VN')} m
                  </dd>
                </div>
              </dl>
            </div>

            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-4">04. Radar & Vũ khí trang bị</h3>
              <div className="p-4 rounded-lg border border-slate-200 bg-slate-50/70 mb-4">
                <div className="text-xs font-semibold text-slate-500">Hệ thống Radar</div>
                <div className="mt-1 text-sm font-medium text-slate-900">{fighter.systems.radar}</div>
                <div className="mt-2 text-xs text-slate-600">
                  {fighter.systems.avionicsHighlight}
                </div>
              </div>

              <ul className="space-y-2 text-sm text-slate-700">
                {fighter.systems.armament.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="text-blue-700 font-mono text-xs mt-1">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
