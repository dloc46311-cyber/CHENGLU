import React, { useState } from 'react';
import { ArrowLeftRight, Check, ChevronRight } from 'lucide-react';
import { FighterJet } from '../data/fighters';
import { FighterSilhouette } from './FighterSilhouette';

interface FighterCardProps {
  fighter: FighterJet;
  onSelect: (fighter: FighterJet) => void;
  isSelectedForCompare: boolean;
  onToggleCompare: (fighterId: string) => void;
}

export const FighterCard: React.FC<FighterCardProps> = ({
  fighter,
  onSelect,
  isSelectedForCompare,
  onToggleCompare,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const showPhoto = Boolean(fighter.imageUrl) && !imgFailed;

  return (
    <article className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white overflow-hidden hover:border-slate-400 transition-colors duration-150">
      {/* Clickable visual + primary info */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => onSelect(fighter)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(fighter);
          }
        }}
        className="flex-1 flex flex-col text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-700"
      >
        {/* Top Media Frame (4:3) */}
        <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-slate-200 bg-slate-100">
          {showPhoto ? (
            <img
              src={fighter.imageUrl}
              alt={`${fighter.name} (${fighter.country})`}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
            />
          ) : (
            <div className="w-full h-full blueprint-grid flex items-center justify-center p-5">
              <FighterSilhouette
                silhouetteId={fighter.silhouetteId}
                showGridCallouts
                lengthM={fighter.dimensions.lengthM}
                wingspanM={fighter.dimensions.wingspanM}
                className="w-full h-full max-w-[210px] group-hover:scale-[1.03] transition-transform duration-200"
              />
            </div>
          )}
        </div>

        {/* Body */}
        <div className="p-5 flex-1 flex flex-col">
          {/* Unboxed inline metadata — zero pills */}
          <div className="flex items-center gap-1.5 text-xs text-slate-500 truncate">
            <span className="font-semibold text-slate-700">{fighter.country}</span>
            <span aria-hidden="true">·</span>
            <span>{fighter.generation}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{fighter.manufacturer}</span>
          </div>

          <h3 className="mt-1.5 text-xl font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
            {fighter.name}
          </h3>

          <p className="mt-1 text-xs font-medium text-slate-600">{fighter.airframeLabel}</p>

          <p className="mt-3 text-sm text-slate-600 leading-relaxed line-clamp-2">
            {fighter.summary}
          </p>

          {/* Precision Tabular Specs */}
          <dl className="mt-auto pt-4 border-t border-slate-100 grid grid-cols-3 gap-3 text-xs">
            <div>
              <dt className="text-slate-500">Trọng lượng rỗng</dt>
              <dd className="mt-0.5 font-mono tabular-nums font-semibold text-slate-900">
                {fighter.weights.emptyWeightKg.toLocaleString('vi-VN')} kg
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Cất cánh tối đa</dt>
              <dd className="mt-0.5 font-mono tabular-nums font-semibold text-slate-900">
                {fighter.weights.mtowKg.toLocaleString('vi-VN')} kg
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Tốc độ tối đa</dt>
              <dd className="mt-0.5 font-mono tabular-nums font-semibold text-slate-900">
                Mach {fighter.performance.maxSpeedMach.toFixed(2)}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Footer Action Bar */}
      <div className="px-5 py-3 bg-slate-50/80 border-t border-slate-200 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onToggleCompare(fighter.id)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            isSelectedForCompare
              ? 'bg-blue-700 border-blue-700 text-white hover:bg-blue-800'
              : 'bg-white border-slate-300 text-slate-700 hover:text-slate-900 hover:border-slate-400'
          }`}
        >
          {isSelectedForCompare ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Đang so sánh</span>
            </>
          ) : (
            <>
              <ArrowLeftRight className="w-3.5 h-3.5" />
              <span>So sánh</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => onSelect(fighter)}
          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-800 hover:text-blue-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Hồ sơ chi tiết</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </article>
  );
};
