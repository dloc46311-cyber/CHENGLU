export type AirframeCategory = 'stealth-diamond' | 'delta-canard' | 'blended-lerx';

export type GenerationType = 'Thế hệ 5' | 'Thế hệ 4.5 / 4++';

export interface FighterJet {
  id: string;
  name: string;
  codeName: string;
  country: string;
  countryCode: string;
  manufacturer: string;
  generation: GenerationType;
  role: string;
  firstFlightYear: number;
  serviceEntryYear: number;
  unitCostApprox: string;
  imageUrl?: string;
  imageCaption?: string;
  airframeCategory: AirframeCategory;
  airframeLabel: string;
  silhouetteId:
    | 'f22'
    | 'f35'
    | 'su57'
    | 'j20'
    | 'rafale'
    | 'typhoon'
    | 'su35'
    | 'gripen'
    | 'kf21';
  summary: string;
  designProfile: {
    wingConfiguration: string;
    fuselageAndInlets: string;
    tailAndNozzles: string;
    stealthAndMaterials: string;
    recognitionCue: string;
  };
  weights: {
    emptyWeightKg: number;
    loadedWeightKg: number;
    mtowKg: number;
    maxPayloadKg: number;
    internalFuelKg: number;
  };
  dimensions: {
    lengthM: number;
    wingspanM: number;
    heightM: number;
    wingAreaM2: number;
  };
  performance: {
    maxSpeedMach: number;
    maxSpeedKmh: number;
    combatRadiusKm: number;
    ferryRangeKm: number;
    serviceCeilingM: number;
    thrustToWeight: number;
    engines: string;
    afterburnerThrustKn: number;
  };
  systems: {
    radar: string;
    avionicsHighlight: string;
    armament: string[];
  };
  radarScores: {
    speed: number;
    payload: number;
    agility: number;
    range: number;
    stealth: number;
    avionics: number;
  };
}

export const HERO_IMAGE_URL = '/src/assets/images/hero_fighter_formation_1796722558680.jpg';

export const FIGHTER_JETS: FighterJet[] = [
  {
    id: 'f-22a-raptor',
    name: 'F-22A Raptor',
    codeName: 'ATF / Raptor',
    country: 'Hoa Kỳ',
    countryCode: 'US',
    manufacturer: 'Lockheed Martin & Boeing',
    generation: 'Thế hệ 5',
    role: 'Tiêm kích chiếm ưu thế trên không tàng hình',
    firstFlightYear: 1997,
    serviceEntryYear: 2005,
    unitCostApprox: '~150 triệu USD',
    imageUrl: '/src/assets/images/jet_f22_raptor_1796722561265.jpg',
    imageCaption: 'F-22A Raptor với cấu hình cánh hình thoi và hai đuôi đứng nghiêng góc 27°',
    airframeCategory: 'stealth-diamond',
    airframeLabel: 'Thân dẹt tàng hình · Cánh hình thoi',
    silhouetteId: 'f22',
    summary:
      'Mẫu tiêm kích thế hệ 5 đầu tiên trên thế giới được biên chế, thiết kế xoay quanh khả năng tàng hình đa phổ, bay hành trình siêu âm không cần đốt sau và cơ động góc tấn lớn.',
    designProfile: {
      wingConfiguration: 'Cánh hình thoi (clipped diamond) góc quét mép trước 42°, liền mạch với thân giúp giảm phản xạ radar từ sườn.',
      fuselageAndInlets: 'Mũi dẹt hình xẻng tạo đường gờ (chine) liên tục dọc thân; hai cửa hút khí hình bình hành đặt dưới gốc cánh dẫn ống S-duct che kín cánh quạt động cơ.',
      tailAndNozzles: 'Hai cánh đuôi đứng lớn nghiêng ra ngoài 27° và hai vòi phụt dẹt 2D điều chỉnh vector lực đẩy lên xuống ±20°, vừa tăng cơ động vừa giảm tín hiệu hồng ngoại.',
      stealthAndMaterials: '39% hợp kim titan, 24% vật liệu composite nhiệt rắn và lớp phủ hấp thụ sóng radar (RAM); toàn bộ vũ khí mang trong 3 khoang kín dưới thân và hai bên sườn.',
      recognitionCue: 'Dáng nhìn bằng rất rộng và cân đối dạng kim cương, vòi phụt dẹt hình chữ nhật kẹp giữa cánh đuôi ngang.',
    },
    weights: {
      emptyWeightKg: 19700,
      loadedWeightKg: 29410,
      mtowKg: 38000,
      maxPayloadKg: 10000,
      internalFuelKg: 8200,
    },
    dimensions: {
      lengthM: 18.92,
      wingspanM: 13.56,
      heightM: 5.08,
      wingAreaM2: 78.04,
    },
    performance: {
      maxSpeedMach: 2.25,
      maxSpeedKmh: 2414,
      combatRadiusKm: 852,
      ferryRangeKm: 3220,
      serviceCeilingM: 19812,
      thrustToWeight: 1.08,
      engines: '2 × Pratt & Whitney F119-PW-100',
      afterburnerThrustKn: 312,
    },
    systems: {
      radar: 'AN/APG-77(V)1 AESA (hơn 1.900 phần tử thu phát)',
      avionicsHighlight: 'Siêu hành trình Mach 1.82 không đốt sau, hợp nhất cảm biến CIP.',
      armament: [
        'Pháo M61A2 Vulcan 20 mm (480 viên)',
        '6 × AIM-120C/D AMRAAM (khoang chính)',
        '2 × AIM-9M/X Sidewinder (khoang sườn)',
        '2 × bom dẫn đường JDAM 450 kg',
      ],
    },
    radarScores: {
      speed: 92,
      payload: 74,
      agility: 95,
      range: 76,
      stealth: 98,
      avionics: 90,
    },
  },
  {
    id: 'f-35a-lightning-ii',
    name: 'F-35A Lightning II',
    codeName: 'JSF / Panther',
    country: 'Hoa Kỳ',
    countryCode: 'US',
    manufacturer: 'Lockheed Martin',
    generation: 'Thế hệ 5',
    role: 'Tiêm kích đa nhiệm tàng hình một động cơ',
    firstFlightYear: 2006,
    serviceEntryYear: 2016,
    unitCostApprox: '~82,5 triệu USD',
    imageUrl: '/src/assets/images/jet_f35_lightning_1796722563540.jpg',
    imageCaption: 'F-35A Lightning II với thân hình chắc gọn, cửa hút khí DSI và một động cơ lực đẩy cực lớn',
    airframeCategory: 'stealth-diamond',
    airframeLabel: 'Thân dẹt tàng hình · Một động cơ',
    silhouetteId: 'f35',
    summary:
      'Chiến đấu cơ tàng hình đa nhiệm phổ biến nhất phương Tây, tối ưu hóa cho tấn công chính xác, tác chiến điện tử và chia sẻ dữ liệu chiến trường theo thời gian thực.',
    designProfile: {
      wingConfiguration: 'Cánh hình thang cắt cụt (trapezoidal) góc quét 34°, diện tích nhỏ gọn hơn F-22 để tối ưu tốc độ cận âm và chi phí sản xuất.',
      fuselageAndInlets: 'Thân mập chứa lượng nhiên liệu nội bộ lớn; sử dụng cửa hút khí siêu âm không vách ngăn (DSI) với bướu lồi khí động học giúp giảm khối lượng và phản xạ radar.',
      tailAndNozzles: 'Hai cánh đuôi đứng nghiêng 15° kết hợp duy nhất 1 vòi phụt tròn có răng cưa (sawtooth) giảm tín hiệu radar và hồng ngoại phía sau.',
      stealthAndMaterials: 'Phủ vật liệu RAM sợi tổng hợp nướng liền vào vỏ composite (fiber mat), các đường ghép tấm vỏ được cắt răng cưa đồng bộ góc phản xạ.',
      recognitionCue: 'Thân dày ngắn với bướu cửa hút khí DSI đặc trưng hai bên buồng lái và một ống xả duy nhất cỡ lớn.',
    },
    weights: {
      emptyWeightKg: 13290,
      loadedWeightKg: 22470,
      mtowKg: 31751,
      maxPayloadKg: 8160,
      internalFuelKg: 8278,
    },
    dimensions: {
      lengthM: 15.67,
      wingspanM: 10.7,
      heightM: 4.38,
      wingAreaM2: 42.7,
    },
    performance: {
      maxSpeedMach: 1.6,
      maxSpeedKmh: 1930,
      combatRadiusKm: 1239,
      ferryRangeKm: 2800,
      serviceCeilingM: 15240,
      thrustToWeight: 0.87,
      engines: '1 × Pratt & Whitney F135-PW-100',
      afterburnerThrustKn: 191.3,
    },
    systems: {
      radar: 'AN/APG-81 AESA tích hợp chế độ tác chiến điện tử',
      avionicsHighlight: 'Hệ thống quang điện tử EOTS dưới mũi và khẩu độ phân tán DAS 360°.',
      armament: [
        'Pháo GAU-22/A 25 mm (180 viên trong thân)',
        '4 × AIM-120 AMRAAM (khoang trong)',
        'Bom dẫn đường GBU-31 JDAM / SDB II',
        'Chế độ "Quái thú" mang thêm giá treo ngoài tới 8,1 tấn',
      ],
    },
    radarScores: {
      speed: 72,
      payload: 76,
      agility: 78,
      range: 86,
      stealth: 95,
      avionics: 98,
    },
  },
  {
    id: 'su-57-felon',
    name: 'Su-57 Felon',
    codeName: 'T-50 / PAK FA',
    country: 'Nga',
    countryCode: 'RU',
    manufacturer: 'Sukhoi (UAC)',
    generation: 'Thế hệ 5',
    role: 'Tiêm kích đa năng tàng hình siêu cơ động',
    firstFlightYear: 2010,
    serviceEntryYear: 2020,
    unitCostApprox: '~50 triệu USD',
    imageUrl: '/src/assets/images/jet_su57_felon_1796722561161.jpg',
    imageCaption: 'Su-57 với thân dẹt tích hợp cánh rộng, hai động cơ đặt xa nhau tạo khoang vũ khí giữa thân',
    airframeCategory: 'stealth-diamond',
    airframeLabel: 'Thân dẹt tích hợp · Vector 3D',
    silhouetteId: 'su57',
    summary:
      'Tiêm kích thế hệ 5 đầu bảng của Nga, kết hợp thiết kế thân nâng dẹt với bề mặt điều khiển khí động học toàn phần và khả năng siêu cơ động vector lực đẩy 3 chiều.',
    designProfile: {
      wingConfiguration: 'Cánh chính hình thang tích hợp phần kéo dài mép trước (LEVCON) chuyển động độc lập, vừa điều khiển dòng xoáy ở góc tấn cực lớn vừa đóng vai trò cánh mũi.',
      fuselageAndInlets: 'Thân phẳng rộng (blended wing-body) đóng góp lực nâng; hai động cơ đặt tách biệt tạo rãnh sâu ở giữa chứa 2 khoang vũ khí nối tiếp nhau.',
      tailAndNozzles: 'Hai cánh đuôi đứng toàn động nhỏ gọn nghiêng mạnh ra ngoài, kết hợp vòi phụt vector lực đẩy 3D (TVC) cho phép nhào lộn vượt ngưỡng thất tốc.',
      stealthAndMaterials: '70% bề mặt ngoài làm bằng composite carbon; buồng lái phủ lớp kim loại hóa tán xạ sóng radar; 4 khoang vũ khí kín (2 chính, 2 bên gốc cánh).',
      recognitionCue: 'Hình dáng nhìn bằng dẹt rộng như cá đuối, có phần mép gốc cánh LEVCON nhô ra phía trước cửa hút khí.',
    },
    weights: {
      emptyWeightKg: 18500,
      loadedWeightKg: 26000,
      mtowKg: 35000,
      maxPayloadKg: 10000,
      internalFuelKg: 10300,
    },
    dimensions: {
      lengthM: 20.1,
      wingspanM: 14.1,
      heightM: 4.74,
      wingAreaM2: 78.8,
    },
    performance: {
      maxSpeedMach: 2.0,
      maxSpeedKmh: 2135,
      combatRadiusKm: 1500,
      ferryRangeKm: 3500,
      serviceCeilingM: 20000,
      thrustToWeight: 1.02,
      engines: '2 × Saturn AL-41F1 (đang nâng cấp Izdeliye 30)',
      afterburnerThrustKn: 294,
    },
    systems: {
      radar: 'N036 Byelka AESA (radar chính trước mũi + 2 mảng sườn X-band + L-band mép cánh)',
      avionicsHighlight: 'Cảm biến quang-hồng ngoại 101KS Atoll và hệ thống đối kháng quang điện đa băng tần.',
      armament: [
        'Pháo 9A1-4071K (GSh-30-1) 30 mm',
        'Tên lửa không đối không tầm xa R-37M / R-77M',
        'Tên lửa không đối đất Kh-59MK2 / Kh-69 (trong khoang)',
        '6 điểm treo ngoài khi không yêu cầu tàng hình tối đa',
      ],
    },
    radarScores: {
      speed: 88,
      payload: 80,
      agility: 98,
      range: 90,
      stealth: 86,
      avionics: 88,
    },
  },
  {
    id: 'j-20-mighty-dragon',
    name: 'J-20 Mighty Dragon',
    codeName: 'Uy Long (Wēilóng)',
    country: 'Trung Quốc',
    countryCode: 'CN',
    manufacturer: 'Tập đoàn Thành Đô (AVIC)',
    generation: 'Thế hệ 5',
    role: 'Tiêm kích tàng hình tầm xa chiếm ưu thế trên không',
    firstFlightYear: 2011,
    serviceEntryYear: 2017,
    unitCostApprox: '~110 triệu USD',
    imageUrl: '/src/assets/images/jet_j20_dragon_1796722560260.jpg',
    imageCaption: 'J-20 nổi bật với thân dài nhất trong các tiêm kích thế hệ 5 và cấu hình cánh vịt kết hợp tam giác',
    airframeCategory: 'delta-canard',
    airframeLabel: 'Thân dài tàng hình · Cánh vịt (Canard)',
    silhouetteId: 'j20',
    summary:
      'Chiến đấu cơ thế hệ 5 cỡ lớn của Trung Quốc, tối ưu cho tác chiến tầm xa trên đại dương, mang nhiên liệu nội bộ dồi dào và kết hợp tàng hình với cấu hình cánh vịt.',
    designProfile: {
      wingConfiguration: 'Cánh tam giác cụt kết hợp cánh vịt (canard) gắn cao phía trước và LERX kéo dài, giúp tăng lực nâng siêu âm và ổn định ở tốc độ cao.',
      fuselageAndInlets: 'Thân rất dài (21,2 m) cho phép bố trí khoang nhiên liệu lớn và khoang vũ khí dài; dùng cửa hút khí DSI góc vát tàng hình.',
      tailAndNozzles: 'Hai cánh đuôi đứng toàn động nhỏ nghiêng ngoài cùng 2 cánh bụng nhỏ (ventral fins) dưới đuôi để ổn định hướng bay.',
      stealthAndMaterials: 'Khoang vũ khí chính dưới bụng và hai khoang tên lửa tầm ngắn hai bên hông có cơ chế mở-đóng thu gọn giá phóng.',
      recognitionCue: 'Thân dài mảnh nổi bật, mũi vát tàng hình giống F-22 nhưng có cặp cánh vịt phía trước cánh chính tam giác.',
    },
    weights: {
      emptyWeightKg: 17000,
      loadedWeightKg: 25000,
      mtowKg: 37000,
      maxPayloadKg: 11000,
      internalFuelKg: 11500,
    },
    dimensions: {
      lengthM: 21.2,
      wingspanM: 13.01,
      heightM: 4.69,
      wingAreaM2: 73.0,
    },
    performance: {
      maxSpeedMach: 2.0,
      maxSpeedKmh: 2126,
      combatRadiusKm: 2000,
      ferryRangeKm: 5500,
      serviceCeilingM: 20000,
      thrustToWeight: 1.0,
      engines: '2 × Shenyang WS-10C / WS-15 (lô mới)',
      afterburnerThrustKn: 294,
    },
    systems: {
      radar: 'Type 1475 (KLJ-5) AESA băng tần X',
      avionicsHighlight: 'Hệ thống tìm kiếm hồng ngoại EOTS dưới mũi và DAS cảnh báo tiếp cận tên lửa 360°.',
      armament: [
        'Không trang bị pháo trong thân (tối ưu khối lượng & tàng hình)',
        '4–6 × tên lửa tầm xa PL-15 / PL-21 (khoang bụng)',
        '2 × tên lửa tầm ngắn PL-10 (khoang sườn)',
        'Hỗ trợ 4 giá treo thùng dầu phụ ngoài khi chuyển sân',
      ],
    },
    radarScores: {
      speed: 88,
      payload: 82,
      agility: 84,
      range: 98,
      stealth: 88,
      avionics: 90,
    },
  },
  {
    id: 'dassault-rafale-f4',
    name: 'Dassault Rafale F4',
    codeName: 'Rafale ("Cơn gió giật")',
    country: 'Pháp',
    countryCode: 'FR',
    manufacturer: 'Dassault Aviation',
    generation: 'Thế hệ 4.5 / 4++',
    role: 'Tiêm kích đa nhiệm toàn năng ("Omnirole")',
    firstFlightYear: 1986,
    serviceEntryYear: 2001,
    unitCostApprox: '~115 triệu USD',
    imageUrl: '/src/assets/images/jet_rafale_delta_1796722561534.jpg',
    imageCaption: 'Dassault Rafale F4 với đường cong cánh tam giác ghép gần (close-coupled canard) đặc trưng Pháp',
    airframeCategory: 'delta-canard',
    airframeLabel: 'Cánh tam giác · Cánh vịt ghép gần',
    silhouetteId: 'rafale',
    summary:
      'Niềm tự hào công nghiệp quốc phòng độc lập của Pháp, được thiết kế với triết lý "Omnirole" — thực hiện đồng thời nhiệm vụ không chiến, tấn công mặt đất, trinh sát và răn đe hạt nhân.',
    designProfile: {
      wingConfiguration: 'Cánh tam giác kép kết hợp cánh vịt đặt sát phía trên và hơi nhích lên trước mép cánh chính (close-coupled canard), tăng đáng kể lực nâng ở tốc độ thấp.',
      fuselageAndInlets: 'Cửa hút khí hình quả thận bo cong gắn hai bên sườn dưới buồng lái (không có ramp chuyển động), tối ưu lưu lượng khí ở góc tấn cao.',
      tailAndNozzles: 'Một cánh đuôi đứng lớn duy nhất không có đuôi ngang, hai động cơ M88 đặt sát nhau tạo phần thân sau cực kỳ thon gọn.',
      stealthAndMaterials: '70% diện tích bề mặt dùng vật liệu composite; ống hút khí hình chữ S che mặt quạt động cơ và lớp phủ giảm phản xạ radar thụ động.',
      recognitionCue: 'Vòi tiếp dầu cố định bên phải buồng lái, cửa hút khí bo tròn không vách cắt và đuôi đứng đơn thanh thoát.',
    },
    weights: {
      emptyWeightKg: 10300,
      loadedWeightKg: 15000,
      mtowKg: 24500,
      maxPayloadKg: 9500,
      internalFuelKg: 4700,
    },
    dimensions: {
      lengthM: 15.27,
      wingspanM: 10.9,
      heightM: 5.34,
      wingAreaM2: 45.7,
    },
    performance: {
      maxSpeedMach: 1.8,
      maxSpeedKmh: 1912,
      combatRadiusKm: 1850,
      ferryRangeKm: 3700,
      serviceCeilingM: 15835,
      thrustToWeight: 0.99,
      engines: '2 × Snecma M88-2 / M88-4E',
      afterburnerThrustKn: 150,
    },
    systems: {
      radar: 'Thales RBE2-AA AESA (góc quét rộng, theo dõi địa hình 3D)',
      avionicsHighlight: 'Tổ hợp tác chiến điện tử SPECTRA và cảm biến quang học mũi OSF.',
      armament: [
        'Pháo GIAT 30M791 30 mm (125 viên)',
        '14 điểm treo ngoài (tỷ lệ mang tải gần bằng trọng lượng rỗng!)',
        'Tên lửa không đối không MBDA Meteor & MICA NG',
        'Tên lửa hành trình SCALP-EG / Exocet AM39 / bom AASM Hammer',
      ],
    },
    radarScores: {
      speed: 78,
      payload: 88,
      agility: 90,
      range: 86,
      stealth: 68,
      avionics: 92,
    },
  },
  {
    id: 'eurofighter-typhoon',
    name: 'Eurofighter Typhoon',
    codeName: 'EF2000 Typhoon',
    country: 'Liên minh Châu Âu',
    countryCode: 'EU',
    manufacturer: 'Eurofighter GmbH (Anh, Đức, Ý, TBN)',
    generation: 'Thế hệ 4.5 / 4++',
    role: 'Tiêm kích đánh chặn & đa nhiệm hiệu năng cao',
    firstFlightYear: 1994,
    serviceEntryYear: 2003,
    unitCostApprox: '~110 triệu USD',
    airframeCategory: 'delta-canard',
    airframeLabel: 'Cánh tam giác · Cánh vịt đặt xa',
    silhouetteId: 'typhoon',
    summary:
      'Sản phẩm hợp tác quốc phòng lớn nhất châu Âu, được tối ưu cho đánh chặn siêu âm ở độ cao lớn, tỷ lệ lực đẩy/trọng lượng vượt trội và khả năng tăng tốc nhanh.',
    designProfile: {
      wingConfiguration: 'Cánh tam giác thuần túy kết hợp cặp cánh vịt đặt cách xa phía trước mũi (long-coupled canard) nhằm tăng tính bất ổn định chủ động để cơ động cực nhanh.',
      fuselageAndInlets: 'Cửa hút khí hình chữ nhật đôi đặt gọn dưới bụng máy bay (tương tự F-16 nhưng chia đôi), cho phép dòng khí ổn định khi ngóc mũi cao.',
      tailAndNozzles: 'Một cánh đuôi đứng đơn cao thẳng với sống lưng liền mạch từ vòm buồng lái tới gốc đuôi.',
      stealthAndMaterials: '82% cấu trúc làm từ vật liệu composite sợi carbon và hợp kim nhẹ; thiết kế giảm tiết diện radar phía trước (frontal RCS).',
      recognitionCue: 'Cửa hút khí đôi hình hộp dưới bụng và cặp cánh vịt gắn ngay hai bên mũi gần radar.',
    },
    weights: {
      emptyWeightKg: 11000,
      loadedWeightKg: 16000,
      mtowKg: 23500,
      maxPayloadKg: 9000,
      internalFuelKg: 4996,
    },
    dimensions: {
      lengthM: 15.96,
      wingspanM: 10.95,
      heightM: 5.28,
      wingAreaM2: 51.2,
    },
    performance: {
      maxSpeedMach: 2.0,
      maxSpeedKmh: 2125,
      combatRadiusKm: 1389,
      ferryRangeKm: 3790,
      serviceCeilingM: 19812,
      thrustToWeight: 1.15,
      engines: '2 × Eurojet EJ200',
      afterburnerThrustKn: 180,
    },
    systems: {
      radar: 'Captor-E (ECRS Mk1/Mk2) AESA xoay cơ học góc rộng 200°',
      avionicsHighlight: 'Cảm biến tìm kiếm hồng ngoại PIRATE IRST và mũ bay Striker II.',
      armament: [
        'Pháo Mauser BK-27 27 mm (150 viên)',
        '13 điểm treo vũ khí dưới cánh và bụng',
        'Tên lửa ngoài tầm nhìn MBDA Meteor & AIM-120 AMRAAM',
        'Tên lửa hành trình Storm Shadow / Taurus KEPD 350',
      ],
    },
    radarScores: {
      speed: 90,
      payload: 84,
      agility: 92,
      range: 82,
      stealth: 64,
      avionics: 89,
    },
  },
  {
    id: 'su-35s-flanker-e',
    name: 'Su-35S Flanker-E',
    codeName: 'Flanker-E',
    country: 'Nga',
    countryCode: 'RU',
    manufacturer: 'Sukhoi (KnAAZ)',
    generation: 'Thế hệ 4.5 / 4++',
    role: 'Tiêm kích hạng nặng chiếm ưu thế trên không',
    firstFlightYear: 2008,
    serviceEntryYear: 2014,
    unitCostApprox: '~85 triệu USD',
    airframeCategory: 'blended-lerx',
    airframeLabel: 'Thân tích hợp LERX · Cánh đuôi truyền thống',
    silhouetteId: 'su35',
    summary:
      'Đỉnh cao tiến hóa của dòng máy bay Su-27 Flanker, sở hữu khung thân lớn mang nhiên liệu khổng lồ, radar mảng pha mạnh mẽ và động cơ vector lực đẩy 3D.',
    designProfile: {
      wingConfiguration: 'Cánh chính cụp sau kết hợp phần gốc cánh kéo dài (LERX) mượt mà hòa vào mũi máy bay; lược bỏ cánh mũi canard của Su-30MKI để giảm lực cản.',
      fuselageAndInlets: 'Cấu hình "chùm 3 thân" kinh điển với buồng lái nhô cao (cổ thiên nga) và hai cụm động cơ treo tách rời bên dưới cánh.',
      tailAndNozzles: 'Hai cánh đuôi đứng song song đặt trên thanh dầm kéo dài, cánh đuôi ngang toàn động và vòi phụt vector 3D xoay nghiêng độc lập.',
      stealthAndMaterials: 'Khung hợp kim nhôm-liti gia cố tuổi thọ 6.000 giờ bay; phủ vật liệu hấp thụ radar trong hốc hút khí giảm một nửa tín hiệu RCS so với Su-27.',
      recognitionCue: 'Dáng "cổ thiên nga" kéo dài từ mũi buồng lái, không có cánh vịt, đuôi kim nhọn (stinger) vươn dài giữa hai ống xả.',
    },
    weights: {
      emptyWeightKg: 19000,
      loadedWeightKg: 25300,
      mtowKg: 34500,
      maxPayloadKg: 8000,
      internalFuelKg: 11500,
    },
    dimensions: {
      lengthM: 21.9,
      wingspanM: 15.3,
      heightM: 5.9,
      wingAreaM2: 62.0,
    },
    performance: {
      maxSpeedMach: 2.25,
      maxSpeedKmh: 2400,
      combatRadiusKm: 1600,
      ferryRangeKm: 4500,
      serviceCeilingM: 18000,
      thrustToWeight: 1.13,
      engines: '2 × Saturn AL-41F1S',
      afterburnerThrustKn: 284,
    },
    systems: {
      radar: 'N035 Irbis-E PESA công suất đỉnh 20 kW (tầm phát hiện >350 km)',
      avionicsHighlight: 'Tổ hợp OLS-35 quang-hồng ngoại và hệ thống đối kháng Khibiny-M gắn đầu cánh.',
      armament: [
        'Pháo GSh-30-1 30 mm (150 viên)',
        '12 điểm treo vũ khí tải trọng 8.000 kg',
        'Tên lửa tầm xa R-37M / R-77-1 / R-73',
        'Tên lửa chống hạm Kh-31A / chống bức xạ Kh-58UShK',
      ],
    },
    radarScores: {
      speed: 94,
      payload: 84,
      agility: 96,
      range: 94,
      stealth: 50,
      avionics: 82,
    },
  },
  {
    id: 'jas-39e-gripen',
    name: 'JAS 39E Gripen',
    codeName: 'Gripen E ("Điểu sư")',
    country: 'Thụy Điển',
    countryCode: 'SE',
    manufacturer: 'Saab AB',
    generation: 'Thế hệ 4.5 / 4++',
    role: 'Tiêm kích đa nhiệm hạng nhẹ · Đường băng ngắn',
    firstFlightYear: 2017,
    serviceEntryYear: 2023,
    unitCostApprox: '~85 triệu USD',
    airframeCategory: 'delta-canard',
    airframeLabel: 'Nhỏ gọn một động cơ · Cánh tam giác - vịt',
    silhouetteId: 'gripen',
    summary:
      'Triết lý thiết kế Bắc Âu độc đáo: nhẹ nhất trong phân khúc, chi phí vận hành thấp kỷ lục, có khả năng cất/hạ cánh trên đường cao tốc dài 500–800 m và tái nạp vũ khí chỉ trong 10 phút.',
    designProfile: {
      wingConfiguration: 'Cánh tam giác cắt góc kết hợp cánh vịt chỉnh góc chủ động (acting as airbrake khi hạ cánh), tạo đường băng cất hạ cánh siêu ngắn.',
      fuselageAndInlets: 'Thân thuôn nhỏ gọn với cửa hút khí bên sườn có bộ tách lớp biên, phiên bản E mở rộng thân để tăng 40% lượng nhiên liệu nội bộ.',
      tailAndNozzles: 'Một cánh đuôi đứng duy nhất có góc vát sắc nét và một vòi phụt động cơ F414 mạnh mẽ.',
      stealthAndMaterials: 'Tiết diện phản xạ radar tự nhiên rất nhỏ nhờ kích thước gọn nhẹ, tích hợp tác chiến điện tử thế hệ mới Arexis.',
      recognitionCue: 'Kích thước nhỏ gọn thanh mảnh nhất trong dàn tiêm kích chủ lực, một động cơ với hai cánh vịt gắn cao.',
    },
    weights: {
      emptyWeightKg: 8000,
      loadedWeightKg: 11800,
      mtowKg: 16500,
      maxPayloadKg: 7200,
      internalFuelKg: 3400,
    },
    dimensions: {
      lengthM: 15.2,
      wingspanM: 8.6,
      heightM: 4.5,
      wingAreaM2: 30.0,
    },
    performance: {
      maxSpeedMach: 2.0,
      maxSpeedKmh: 2130,
      combatRadiusKm: 1500,
      ferryRangeKm: 4000,
      serviceCeilingM: 16000,
      thrustToWeight: 1.04,
      engines: '1 × General Electric F414-GE-39E',
      afterburnerThrustKn: 98,
    },
    systems: {
      radar: 'Leonardo Raven ES-05 AESA gắn trên đĩa xoay cơ học (swashplate)',
      avionicsHighlight: 'Kiến trúc phần mềm tách biệt bay-chiến đấu cho phép nâng cấp phần mềm trong vài ngày.',
      armament: [
        'Pháo Mauser BK-27 27 mm (120 viên)',
        '10 điểm treo vũ khí ngoài',
        'Tên lửa MBDA Meteor, IRIS-T & AIM-120',
        'Tên lửa chống hạm RBS-15F ER / Taurus KEPD 350',
      ],
    },
    radarScores: {
      speed: 84,
      payload: 70,
      agility: 88,
      range: 82,
      stealth: 66,
      avionics: 90,
    },
  },
  {
    id: 'kf-21-boramae',
    name: 'KF-21 Boramae',
    codeName: 'Boramae ("Chim ưng non")',
    country: 'Hàn Quốc',
    countryCode: 'KR',
    manufacturer: 'Korea Aerospace Industries (KAI)',
    generation: 'Thế hệ 4.5 / 4++',
    role: 'Tiêm kích bán tàng hình thế hệ 4.5+',
    firstFlightYear: 2022,
    serviceEntryYear: 2026,
    unitCostApprox: '~65–80 triệu USD',
    airframeCategory: 'stealth-diamond',
    airframeLabel: 'Bán tàng hình · Khí động học hình thoi',
    silhouetteId: 'kf21',
    summary:
      'Chiến đấu cơ nội địa hiện đại nhất của Hàn Quốc, áp dụng khung thân tạo hình tàng hình tương tự thế hệ 5 nhằm giảm thiểu rủi ro phát triển trước khi tiến lên khoang vũ khí trong thân ở lô sau.',
    designProfile: {
      wingConfiguration: 'Cánh hình thang cắt cụt (trapezoidal) thừa hưởng tính khí động học cao của tiêm kích tàng hình, mép sau song song với cánh đuôi ngang.',
      fuselageAndInlets: 'Mũi có đường gờ chine sắc cạnh giảm phản xạ radar; cửa hút khí vát nghiêng đặt hai bên thân dưới buồng lái.',
      tailAndNozzles: 'Hai cánh đuôi đứng nghiêng góc rộng ra ngoài cùng hai ống xả phản lực F414 đặt sát nhau.',
      stealthAndMaterials: 'Lô sản xuất đầu (Block 1/2) mang 4 tên lửa tầm xa bán chìm (semi-recessed) dưới bụng thay vì khoang kín hoàn toàn để tăng tốc tiến độ biên chế.',
      recognitionCue: 'Kiểu dáng gợi nhớ sự giao thoa giữa F-22 và F-35 nhưng có hai ống xả tròn truyền thống và tên lửa gắn bán chìm dưới bụng.',
    },
    weights: {
      emptyWeightKg: 11800,
      loadedWeightKg: 17200,
      mtowKg: 25600,
      maxPayloadKg: 7700,
      internalFuelKg: 6000,
    },
    dimensions: {
      lengthM: 16.9,
      wingspanM: 11.2,
      heightM: 4.7,
      wingAreaM2: 46.5,
    },
    performance: {
      maxSpeedMach: 1.81,
      maxSpeedKmh: 2200,
      combatRadiusKm: 1000,
      ferryRangeKm: 2900,
      serviceCeilingM: 16760,
      thrustToWeight: 1.0,
      engines: '2 × General Electric F414-GE-400K',
      afterburnerThrustKn: 196,
    },
    systems: {
      radar: 'Hanwha Systems AESA nội địa (hơn 1.000 phần tử GaN/GaAs)',
      avionicsHighlight: 'Cảm biến quang-hồng ngoại IRST đặt trước vòm kính lái và pod chỉ thị mục tiêu EOTGP.',
      armament: [
        'Pháo M61A2 Vulcan 20 mm',
        '4 điểm treo bán chìm dưới bụng cho tên lửa Meteor',
        '6 điểm treo dưới cánh cho IRIS-T, AIM-120, bom JDAM',
        'Lộ trình Block 3 dự kiến bổ sung khoang vũ khí trong thân',
      ],
    },
    radarScores: {
      speed: 80,
      payload: 76,
      agility: 85,
      range: 74,
      stealth: 80,
      avionics: 88,
    },
  },
];

export const COUNTRIES = [
  'Tất cả',
  'Hoa Kỳ',
  'Nga',
  'Trung Quốc',
  'Pháp',
  'Liên minh Châu Âu',
  'Thụy Điển',
  'Hàn Quốc',
];
