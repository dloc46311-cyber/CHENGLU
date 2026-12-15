import React from 'react';
import { AirframeCategory } from '../data/fighters';
import { FighterSilhouette } from './FighterSilhouette';

interface AerodynamicsGuideProps {
  onSelectAirframeFilter: (category: AirframeCategory) => void;
}

const ARCHETYPES: Array<{
  id: AirframeCategory;
  index: string;
  title: string;
  subtitle: string;
  silhouetteId: 'f22' | 'rafale' | 'su35';
  description: string;
  advantages: string[];
  examples: string;
}> = [
  {
    id: 'stealth-diamond',
    index: '01.',
    title: 'Thân dẹt tàng hình & Cánh hình thoi',
    subtitle: 'Triết lý giảm tiết diện phản xạ radar (RCS)',
    silhouetteId: 'f22',
    description:
      'Mép trước cánh và mép sau đuôi ngang được thiết kế song song theo các góc cố định để phản xạ sóng radar đi chệch hướng, kết hợp thân phẳng có gờ chine và khoang vũ khí giấu kín trong bụng.',
    advantages: [
      'Khả năng tàng hình đa phổ vượt trội ở băng tần X và Ku',
      'Giảm lực cản sóng ở tốc độ siêu hành trình (Supercruise)',
      'Đuôi đứng kép nghiêng ra ngoài triệt tiêu góc phản xạ vuông 90°',
    ],
    examples: 'F-22A Raptor, F-35A, Su-57, KF-21 Boramae',
  },
  {
    id: 'delta-canard',
    index: '02.',
    title: 'Cánh tam giác kết hợp cánh vịt (Delta-Canard)',
    subtitle: 'Tối ưu tốc độ vòng ngoặt & cất cánh đường băng ngắn',
    silhouetteId: 'rafale',
    description:
      'Cặp cánh mũi nhỏ (canard) đặt phía trước cánh tam giác chính tạo ra dòng xoáy năng lượng cao quét qua mặt trên cánh, giữ lực nâng ổn định ở góc tấn lớn và cải thiện khả năng cơ động tức thời.',
    advantages: [
      'Tốc độ lượn vòng và khả năng leo cao xuất sắc ở độ cao lớn',
      'Khoang cánh tam giác lớn chứa được nhiều nhiên liệu và điểm treo vũ khí',
      'Rút ngắn đáng kể quãng đường chạy đà cất và hạ cánh',
    ],
    examples: 'Dassault Rafale, Eurofighter Typhoon, J-20, JAS 39E Gripen',
  },
  {
    id: 'blended-lerx',
    index: '03.',
    title: 'Thân tích hợp LERX & Cánh đuôi truyền thống',
    subtitle: 'Siêu cơ động & tầm hoạt động vượt đại dương',
    silhouetteId: 'su35',
    description:
      'Khung thân trung tâm uốn lượn hòa mượt vào phần kéo dài mép trước gốc cánh (LERX), tạo diện tích nâng lớn và dòng khí ổn định cho cặp động cơ phản lực vector lực đẩy 3D.',
    advantages: [
      'Thể tích thân cực lớn cho tầm bay không tiếp dầu hàng đầu phân khúc',
      'Độ ổn định và khả năng kiểm soát hậu thất tốc (post-stall) vượt trội',
      'Mang được tải trọng vũ khí nặng trên 12 điểm treo ngoài',
    ],
    examples: 'Su-35S Flanker-E',
  },
];

export const AerodynamicsGuide: React.FC<AerodynamicsGuideProps> = ({
  onSelectAirframeFilter,
}) => {
  return (
    <section id="kieu-dang" className="py-16 sm:py-20 border-t border-slate-200 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-blue-700 tracking-wide">
            Phân tích hình thái khí động học
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900 text-balance">
            Ba trường phái kiểu dáng chiến đấu cơ hiện đại
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Hình dáng bên ngoài của mỗi dòng tiêm kích phản ánh trực tiếp học thuyết tác chiến của quốc gia chế tạo — từ ưu tiên tàng hình tuyệt đối đến siêu cơ động cận chiến hay tác chiến đường băng dã chiến.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {ARCHETYPES.map((arch) => (
            <article
              key={arch.id}
              className="flex flex-col justify-between p-6 rounded-xl border border-slate-200 bg-white"
            >
              <div>
                <div className="aspect-[4/3] blueprint-grid rounded-lg border border-slate-200 p-4 flex items-center justify-center mb-5">
                  <FighterSilhouette silhouetteId={arch.silhouetteId} className="w-full h-full max-w-[180px]" />
                </div>

                <div className="text-xs text-slate-500">{arch.subtitle}</div>
                <h3 className="mt-1 text-lg font-bold text-slate-900">
                  {arch.index} {arch.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {arch.description}
                </p>

                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-700">
                  {arch.advantages.map((adv) => (
                    <li key={adv} className="flex items-start gap-2">
                      <span className="text-blue-700 font-mono">—</span>
                      <span>{adv}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                <div className="text-xs text-slate-500 truncate">
                  <span className="font-medium text-slate-700">Tiêu biểu: </span>
                  {arch.examples}
                </div>
                <button
                  type="button"
                  onClick={() => onSelectAirframeFilter(arch.id)}
                  className="text-xs font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Lọc mẫu này →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
