import React, { useMemo, useState } from 'react';
import { Search, RotateCcw } from 'lucide-react';
import {
  AirframeCategory,
  COUNTRIES,
  FIGHTER_JETS,
  FighterJet,
  GenerationType,
  HERO_IMAGE_URL,
} from './data/fighters';
import { FighterCard } from './components/FighterCard';
import { FighterDetailModal } from './components/FighterDetailModal';
import { ComparisonSection } from './components/ComparisonSection';
import { AerodynamicsGuide } from './components/AerodynamicsGuide';
import { FighterSilhouette } from './components/FighterSilhouette';

type SortOption = 'default' | 'mtow-desc' | 'speed-desc' | 'year-desc';

export default function App() {
  const [selectedCountry, setSelectedCountry] = useState<string>('Tất cả');
  const [selectedGeneration, setSelectedGeneration] = useState<'Tất cả' | GenerationType>('Tất cả');
  const [selectedAirframe, setSelectedAirframe] = useState<'Tất cả' | AirframeCategory>('Tất cả');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [activeFighter, setActiveFighter] = useState<FighterJet | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  // Pre-populated 3 distinct national aircraft for instant comparative utility
  const [compareIds, setCompareIds] = useState<string[]>([
    'f-22a-raptor',
    'su-57-felon',
    'dassault-rafale-f4',
  ]);

  const filteredFighters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = FIGHTER_JETS.filter((jet) => {
      if (selectedCountry !== 'Tất cả' && jet.country !== selectedCountry) return false;
      if (selectedGeneration !== 'Tất cả' && jet.generation !== selectedGeneration) return false;
      if (selectedAirframe !== 'Tất cả' && jet.airframeCategory !== selectedAirframe) return false;
      if (q) {
        const haystack = [
          jet.name,
          jet.codeName,
          jet.country,
          jet.manufacturer,
          jet.airframeLabel,
          jet.role,
          jet.summary,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'mtow-desc') {
      return [...list].sort((a, b) => b.weights.mtowKg - a.weights.mtowKg);
    }
    if (sortBy === 'speed-desc') {
      return [...list].sort((a, b) => b.performance.maxSpeedMach - a.performance.maxSpeedMach);
    }
    if (sortBy === 'year-desc') {
      return [...list].sort((a, b) => b.serviceEntryYear - a.serviceEntryYear);
    }
    return list;
  }, [selectedCountry, selectedGeneration, selectedAirframe, searchQuery, sortBy]);

  const handleToggleCompare = (fighterId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(fighterId)) {
        if (prev.length <= 2) return prev;
        return prev.filter((id) => id !== fighterId);
      }
      if (prev.length >= 3) {
        return [...prev.slice(0, 2), fighterId];
      }
      return [...prev, fighterId];
    });
  };

  const handleChangeCompareSlot = (slotIndex: number, fighterId: string) => {
    setCompareIds((prev) => {
      const next = [...prev];
      next[slotIndex] = fighterId;
      return next;
    });
  };

  const handleResetFilters = () => {
    setSelectedCountry('Tất cả');
    setSelectedGeneration('Tất cả');
    setSelectedAirframe('Tất cả');
    setSearchQuery('');
    setSortBy('default');
  };

  const handleSelectAirframeFromGuide = (category: AirframeCategory) => {
    setSelectedAirframe(category);
    setSelectedCountry('Tất cả');
    setSelectedGeneration('Tất cả');
    const el = document.getElementById('danh-muc');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Bar Contract: Strictly 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#tong-quan"
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Tàng Thư Chiến Đấu Cơ
          </a>

          {/* Zone 2: 4 single-line nav links */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#tong-quan"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Tổng quan
            </a>
            <a
              href="#danh-muc"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Danh mục
            </a>
            <a
              href="#kieu-dang"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Kiểu dáng
            </a>
            <a
              href="#so-sanh"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              So sánh
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <a
              href="#so-sanh"
              className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
            >
              Đối chiếu ngay
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Split Section */}
        <section id="tong-quan" className="bg-white border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Left Narrative (6 cols) */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs font-semibold text-blue-700 tracking-wide">
                  Hồ sơ kỹ thuật hàng không quân sự đương đại
                </p>

                <h1 className="mt-3 text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-slate-900 leading-[1.15] text-balance">
                  Các dòng máy bay chiến đấu chủ lực của nhiều quốc gia
                </h1>

                <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-xl">
                  Tổng hợp có hệ thống về xuất xứ, hãng chế tạo, triết lý kiểu dáng khí động học, bảng phân bổ trọng lượng và hiệu năng tác chiến của những mẫu tiêm kích xương sống từ Hoa Kỳ, Nga, Trung Quốc, Pháp, Châu Âu, Thụy Điển và Hàn Quốc.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <a
                    href="#danh-muc"
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                  >
                    Khám phá 9 chiến đấu cơ
                  </a>
                  <a
                    href="#kieu-dang"
                    className="px-4 py-2.5 text-sm font-semibold text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                  >
                    Xem phân loại kiểu dáng
                  </a>
                </div>
              </div>

              {/* Right Visual Stage (6 cols) */}
              <div className="lg:col-span-6 flex flex-col">
                <div className="relative flex-1 min-h-[260px] lg:min-h-[360px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                  {!heroImgFailed ? (
                    <>
                      <img
                        src={HERO_IMAGE_URL}
                        alt="Tiêm kích tàng hình hai động cơ bay qua dãy núi tuyết ở độ cao lớn"
                        referrerPolicy="no-referrer"
                        onError={() => setHeroImgFailed(true)}
                        className="w-full h-full lg:h-full object-cover"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent p-5">
                        <p className="text-xs font-medium text-white/95">
                          Cấu hình thân nâng dẹt kết hợp cánh hình thoi — đặc trưng của thế hệ tiêm kích tàng hình chiếm ưu thế trên không.
                        </p>
                      </div>
                    </>
                  ) : (
                    <div className="w-full h-full blueprint-grid flex items-center justify-center p-8">
                      <FighterSilhouette
                        silhouetteId="f22"
                        showGridCallouts
                        lengthM={18.92}
                        wingspanM={13.56}
                        className="w-full max-w-[260px] h-auto"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Full-width 4-Column KPI Strip below hero split */}
            <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <div className="text-xs text-slate-500">Phạm vi lưu trữ</div>
                <div className="mt-1 text-2xl font-mono tabular-nums font-bold text-slate-900">
                  7 Quốc gia &amp; Liên minh
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Mẫu máy bay chủ lực</div>
                <div className="mt-1 text-2xl font-mono tabular-nums font-bold text-slate-900">
                  9 Tiêm kích thế hệ 4.5–5
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Tốc độ cực đại ghi nhận</div>
                <div className="mt-1 text-2xl font-mono tabular-nums font-bold text-slate-900">
                  Mach 2.25
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Trọng lượng cất cánh tối đa</div>
                <div className="mt-1 text-2xl font-mono tabular-nums font-bold text-slate-900">
                  16.500 – 38.000 kg
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Catalog & Filter Workspace */}
        <section id="danh-muc" className="py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
              <div>
                <p className="text-xs font-semibold text-blue-700 tracking-wide">
                  Danh mục tra cứu đa quốc gia
                </p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900">
                  Các mẫu chiến đấu cơ tiêu biểu
                </h2>
              </div>

              <div className="text-sm text-slate-600 font-mono tabular-nums">
                Hiển thị <strong className="text-slate-900">{filteredFighters.length}</strong> /{' '}
                {FIGHTER_JETS.length} mẫu
              </div>
            </div>

            {/* Filter Toolbar */}
            <div className="mt-6 space-y-4 p-5 rounded-xl border border-slate-200 bg-white">
              {/* Row 1: Search + Generation + Airframe + Sort */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
                <div className="lg:col-span-4 relative">
                  <Search
                    className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Tìm tên máy bay, hãng sản xuất, kiểu cánh..."
                    aria-label="Tìm kiếm máy bay chiến đấu"
                    className="w-full min-h-[42px] pl-10 pr-3 py-2 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-700"
                  />
                </div>

                <div className="lg:col-span-3">
                  <select
                    value={selectedGeneration}
                    onChange={(e) =>
                      setSelectedGeneration(e.target.value as 'Tất cả' | GenerationType)
                    }
                    aria-label="Lọc theo thế hệ"
                    className="w-full min-h-[42px] px-3 py-2 text-sm text-slate-800 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-700 cursor-pointer"
                  >
                    <option value="Tất cả">Tất cả thế hệ</option>
                    <option value="Thế hệ 5">Thế hệ 5 (Tàng hình)</option>
                    <option value="Thế hệ 4.5 / 4++">Thế hệ 4.5 / 4++</option>
                  </select>
                </div>

                <div className="lg:col-span-3">
                  <select
                    value={selectedAirframe}
                    onChange={(e) =>
                      setSelectedAirframe(e.target.value as 'Tất cả' | AirframeCategory)
                    }
                    aria-label="Lọc theo kiểu dáng khí động học"
                    className="w-full min-h-[42px] px-3 py-2 text-sm text-slate-800 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-700 cursor-pointer"
                  >
                    <option value="Tất cả">Tất cả kiểu dáng khí động</option>
                    <option value="stealth-diamond">Thân dẹt tàng hình / Hình thoi</option>
                    <option value="delta-canard">Cánh tam giác - Cánh vịt</option>
                    <option value="blended-lerx">Thân tích hợp LERX truyền thống</option>
                  </select>
                </div>

                <div className="lg:col-span-2">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    aria-label="Sắp xếp danh sách"
                    className="w-full min-h-[42px] px-3 py-2 text-sm text-slate-800 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-700 cursor-pointer"
                  >
                    <option value="default">Sắp xếp: Mặc định</option>
                    <option value="mtow-desc">MTOW nặng nhất</option>
                    <option value="speed-desc">Tốc độ cao nhất</option>
                    <option value="year-desc">Biên chế mới nhất</option>
                  </select>
                </div>
              </div>

              {/* Row 2: Country Filter Buttons */}
              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-medium text-slate-500 mr-2">Quốc gia xuất xứ:</span>
                {COUNTRIES.map((country) => {
                  const active = selectedCountry === country;
                  return (
                    <button
                      key={country}
                      type="button"
                      onClick={() => setSelectedCountry(country)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-slate-900 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-900'
                      }`}
                    >
                      {country}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Catalog Grid or Empty State */}
            {filteredFighters.length > 0 ? (
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredFighters.map((fighter) => (
                  <FighterCard
                    key={fighter.id}
                    fighter={fighter}
                    onSelect={setActiveFighter}
                    isSelectedForCompare={compareIds.includes(fighter.id)}
                    onToggleCompare={handleToggleCompare}
                  />
                ))}
              </div>
            ) : (
              <div className="mt-8 p-12 rounded-xl border border-slate-200 bg-white text-center">
                <p className="text-base font-semibold text-slate-900">
                  Không tìm thấy mẫu máy bay nào khớp với bộ lọc hiện tại
                </p>
                <p className="mt-1.5 text-sm text-slate-600">
                  Hãy thử mở rộng quốc gia xuất xứ hoặc xóa từ khóa tìm kiếm.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-5 inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Đặt lại toàn bộ bộ lọc</span>
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Aerodynamics Design Guide */}
        <AerodynamicsGuide onSelectAirframeFilter={handleSelectAirframeFromGuide} />

        {/* Side-by-Side Comparison Matrix */}
        <ComparisonSection
          selectedIds={compareIds}
          onChangeSlot={handleChangeCompareSlot}
          onSelectDetail={setActiveFighter}
        />
      </main>

      {/* Clean Institutional Footer */}
      <footer className="border-t border-slate-200 bg-slate-50 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            <span className="font-semibold text-slate-800">Tàng Thư Chiến Đấu Cơ</span>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span>
              Dữ liệu trọng lượng, kích thước và thông số khí động học mang tính tổng hợp tham khảo từ tài liệu hàng không công khai.
            </span>
          </div>
          <div className="flex items-center gap-5 shrink-0">
            <a href="#tong-quan" className="hover:text-slate-900 transition-colors whitespace-nowrap">
              Lên đầu trang
            </a>
            <a href="#danh-muc" className="hover:text-slate-900 transition-colors whitespace-nowrap">
              Danh mục
            </a>
            <a href="#so-sanh" className="hover:text-slate-900 transition-colors whitespace-nowrap">
              So sánh
            </a>
          </div>
        </div>
      </footer>

      {/* Detail Monograph Modal */}
      <FighterDetailModal
        fighter={activeFighter}
        onClose={() => setActiveFighter(null)}
        isSelectedForCompare={activeFighter ? compareIds.includes(activeFighter.id) : false}
        onToggleCompare={handleToggleCompare}
      />
    </div>
  );
}
