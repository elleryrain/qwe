export const STARTINVENTORYID = 0;
export const STARTBAGID = 24;
export const STARTFASTID = 36;
export const STARTPERSONID = 42;
export const STARTSTREETID = 59;
export const STARTCARID = 82;

export const MAXIVENTORYSLOTS = 15;
export const MAXBAGSLOTS = 10;
export const MAXFASTSLOTS = 5;
export const MAXPERSONSLOTS = 16;

export const MAX_INV_WEIGHT = 30;
export const MAX_BAG_WEIGHT = 20;
export const MAX_HOT_WEIGHT = 10;

export const EItemType = {
  weapon_knife: 'weapon_knife',
  weapon_bat: 'weapon_bat',
  weapon_crowbar: 'weapon_crowbar',
  weapon_knuckle: 'weapon_knuckle',
  weapon_pistol50: 'weapon_pistol50',
  weapon_pistolxm3: 'weapon_pistolxm3',
  weapon_combatpistol: 'weapon_combatpistol',
  weapon_pistol_mk2: 'weapon_pistol_mk2',
  weapon_ceramicpistol: 'weapon_ceramicpistol',
  weapon_snspistol_mk2: 'weapon_snspistol_mk2',
  weapon_heavypistol: 'weapon_heavypistol',
  weapon_snspistol: 'weapon_snspistol',
  weapon_vintagepistol: 'weapon_vintagepistol',
  weapon_revolver: 'weapon_revolver',
  weapon_musket: 'weapon_musket',
  weapon_pumpshotgun_mk2: 'weapon_pumpshotgun_mk2',
  weapon_pumpshotgun: 'weapon_pumpshotgun',
  weapon_sawnoffshotgun: 'weapon_sawnoffshotgun',
  weapon_combatpdw: 'weapon_combatpdw',
  weapon_tecpistol: 'weapon_tecpistol',
  weapon_smg_mk2: 'weapon_smg_mk2',
  weapon_microsmg: 'weapon_microsmg',
  weapon_machinepistol: 'weapon_machinepistol',
  weapon_minismg: 'weapon_minismg',
  weapon_specialcarbine: 'weapon_specialcarbine',
  weapon_carbinerifle: 'weapon_carbinerifle',
  weapon_tacticalrifle: 'weapon_tacticalrifle',
  weapon_bullpuprifle: 'weapon_bullpuprifle',
  weapon_assaultrifle: 'weapon_assaultrifle',
  weapon_militaryrifle: 'weapon_militaryrifle',
  weapon_compactrifle: 'weapon_compactrifle',

  ammo_pistol: 'ammo_pistol',
  ammo_shotgun: 'ammo_shotgun',
  ammo_rifle: 'ammo_rifle',

  gasoline: 'gasoline',
  cigarettes: 'cigarettes',
  flashlight: 'flashlight',

  standartMaleTop1: 'standartMaleTop1',
  standartMaleTop2: 'standartMaleTop2',
  standartMaleTop3: 'standartMaleTop3',
  standartMaleDown1: 'standartMaleDown1',
  standartMaleDown2: 'standartMaleDown2',
  standartMaleDown3: 'standartMaleDown3',
  standartMaleBoot1: 'standartMaleBoot1',
  standartMaleBoot2: 'standartMaleBoot2',
  standartMaleBoot3: 'standartMaleBoot3',
  standartFemaleTop1: 'standartFemaleTop1',
  standartFemaleTop2: 'standartFemaleTop2',
  standartFemaleTop3: 'standartFemaleTop3',
  standartFemaleDown1: 'standartFemaleDown1',
  standartFemaleDown2: 'standartFemaleDown2',
  standartFemaleDown3: 'standartFemaleDown3',
  standartFemaleBoot1: 'standartFemaleBoot1',
  standartFemaleBoot2: 'standartFemaleBoot2',
  standartFemaleBoot3: 'standartFemaleBoot3',

  tshirt_gucci: 'tshirt_gucci', ///setClDlc mp_m_1 Top 11 | /setCl Tors 0 | Футболка Gucci
  windbreaker_adidas: 'windbreaker_adidas', ///setClDlc mp_m_1 Top 12 | /setCl Tors 0 | Ветровка Adidas
  yellow_tnf_puffer: 'yellow_tnf_puffer', ///setClDlc mp_m_1 Top 13 | /setCl Tors 0 | Пуховик желтый TNF
  hoodie_supreme_lv: 'hoodie_supreme_lv', ///setClDlc mp_m_1 Top 14 | /setCl Tors 0 | Худи Supreme X LV
  zip_hoodie_adidas: 'zip_hoodie_adidas', ///setClDlc mp_m_1 Top 17 | /setCl Tors 14 | Зип-худи Adidas
  gucci_jacket_open: 'gucci_jacket_open', ///setClDlc mp_m_1 Top 23 | /setCl Tors 14 | Пиджак Gucci растегнутый
  gucci_jacket_closed: 'gucci_jacket_closed', ///setClDlc mp_m_1 Top 24  | /setCl Tors 14 | Пиджак Gucci застегнутый
  tshirt_louis_vuitton: 'tshirt_louis_vuitton', ///setClDlc mp_m_1 Top 25 | /setCl Tors 0 | Футболка Louis Vuitton
  ripndip_sweater: 'ripndip_sweater', ///setClDlc mp_m_1 Top 27 | /setCl Tors 14 | Кофта RipnDip
  bape_jumper_open: 'bape_jumper_open', ///setClDlc mp_m_1 Top 30 | /setCl Tors 14 | Джемпер Bape растегнутый
  bape_jumper_closed: 'bape_jumper_closed', ///setClDlc mp_m_1 Top 31 | /setCl Tors 14 | Джемпер Bape застегнутый
  black_palm_angels_tshirt: 'black_palm_angels_tshirt', ///setClDlc mp_m_1 Top 32 | /setCl Tors 0 | Футболка Palm Angels черная
  black_gucci_polo: 'black_gucci_polo', ///setClDlc mp_m_1 Top 34 | /setCl Tors 0 | Поло Gucci черная
  bape_camo_jacket: 'bape_camo_jacket', ///setClDlc mp_m_1 Top 36 | /setCl Tors 14 | Куртка Bape камуфляж
  black_bape_jacket: 'black_bape_jacket', ///setClDlc mp_m_1 Top 37 | /setCl Tors 14 | Куртка Bape черная
  supreme_champion_jumper: 'supreme_champion_jumper', ///setClDlc mp_m_1 Top 41 | /setCl Tors 14 | Джемпер Supreme X Champion
  stone_island_sweatshirt: 'stone_island_sweatshirt', ///setClDlc mp_m_1 Top 43 | /setCl Tors 14 | Свитшот Stone island
  nike_sweater: 'nike_sweater', ///setClDlc mp_m_1 Top 46 | /setCl Tors 4 | Кофта Nike
  tnf_windbreaker: 'tnf_windbreaker', ///setClDlc mp_m_1 Top 47 | /setCl Tors 4 | Ветровка TNF
  palm_angels_track_jacket: 'palm_angels_track_jacket', ///setClDlc mp_m_1 Top 48 | /setCl Tors 14 | Олимпийка Palm Angels
  hieroglyphics_hoodie: 'hieroglyphics_hoodie', ///setClDlc mp_m_1 Top 49 | /setCl Tors 1 | Худи с иероглифами
  checkered_vest: 'checkered_vest', ///setClDlc mp_m_1 Top 50 | /setCl Tors 15 | Жилет в клетку
  dior_vest: 'dior_vest', ///setClDlc mp_m_1 Top 51 | /setCl Tors 2 | Жилет Dior
  kool_whip_tshirt: 'kool_whip_tshirt', ///setClDlc mp_m_1 Top 52 | /setCl Tors 0 | Футболка Kool Whip
  amg_jacket: 'amg_jacket', ///setClDlc mp_m_1 Top 53 | /setCl Tors 14 | Куртка AMG
  lightning_jacket: 'lightning_jacket', ///setClDlc mp_m_1 Top 54 | /setCl Tors 12 | Куртка с чёрно белыми молниями
  anime_hoodie: 'anime_hoodie', ///setClDlc mp_m_1 Top 55 | /setCl Tors 1 | Худи аниме
  ornament_longsleeve: 'ornament_longsleeve', ///setClDlc mp_m_1 Top 56 | /setCl Tors 0 | Лонгслив с орнаментом
  masquerade_cape: 'masquerade_cape', ///setClDlc mp_m_1 Top 57 | /setCl Tors 0 | Маскарадный плащ
  gucci_track_jacket: 'gucci_track_jacket', ///setClDlc mp_m_1 Top 58 | /setCl Tors 0 | Олимпийка Gucci
  oversized_off_white_tshirt: 'oversized_off_white_tshirt', ///setClDlc mp_m_1 Top 59 | /setCl Tors 0 | Оверсайз футболка Off-White
  black_white_jacket: 'black_white_jacket', ///setClDlc mp_m_1 Top 60 | /setCl Tors 12 | Чёрно белая куртка
  versace_track_jacket: 'versace_track_jacket', ///setClDlc mp_m_1 Top 61 | /setCl Tors 14 | Олимпийка Versace
  japanese_sweatshirt: 'japanese_sweatshirt', ///setClDlc mp_m_1 Top 62 | /setCl Tors 8 | Свитшот Японский
  hieroglyphics_hoodie_alt: 'hieroglyphics_hoodie_alt', ///setClDlc mp_m_1 Top 63 | /setCl Tors 4 | Худи иероглифы
  purple_longsleeve: 'purple_longsleeve', ///setClDlc mp_m_1 Top 64 | /setCl Tors 1 | Фиолетовый лонгслив
  police_top: 'police_top', ///setClDlc mp_m_1 Top 65 | /setCl Tors 1 | Полиция верх
  police_top_with_badge: 'police_top_with_badge', ///setClDlc mp_m_1 Top 66 | /setCl Tors 1 | Полиция верх с житоном
  summer_police_shirt: 'summer_police_shirt', ///setClDlc mp_m_1 Top 67 | /setCl Tors 11 | Полиция верх летняя рубашка с коротким рукавом
  omon_top: 'omon_top', ///setClDlc mp_m_1 Top 68 | /setCl Tors 1 | Омоновский верх
  rosgvardiya_top: 'rosgvardiya_top', ///setClDlc mp_m_1 Top 69 | /setCl Tors 1 | Росгвардия верх
  gray_gucci_track_jacket_closed: 'gray_gucci_track_jacket_closed', ///setClDlc mp_m_1 Top 70 | /setCl Tors 1 | Серая олимпийка Gucci застегнутая
  gray_gucci_track_jacket_open: 'gray_gucci_track_jacket_open', ///setClDlc mp_m_1 Top 71 | /setCl Tors 14 | Серая олимпийка Gucci расстёгнутая
  pink_nike_sport_track_jacket: 'pink_nike_sport_track_jacket', ///setClDlc mp_m_1 Top 72 | /setCl Tors 1 | Розовая спортивная олимпийка Nike
  police_sweatshirt_with_pants: 'police_sweatshirt_with_pants', ///setClDlc mp_m_1 Top 73 | /setCl Tors 1 | Свитшот Полиция (смотреть со штанами)
  police_jacket: 'police_jacket', ///setClDlc mp_m_1 Top 74 | /setCl Tors 14 | Полицейская куртка
  police_tunic: 'police_tunic', ///setClDlc mp_m_1 Top 75 | /setCl Tors 1 | Полицейская гимнастерка
  police_tunic_alt: 'police_tunic_alt', ///setClDlc mp_m_1 Top 76 | /setCl Tors 1 | Полицейская гимнастерка
  military_tunic: 'military_tunic', ///setClDlc mp_m_1 Top 77 | /setCl Tors 1 | Военная гимнастерка
  police_tunic_with_collar: 'police_tunic_with_collar', ///setClDlc mp_m_1 Top 78 | /setCl Tors 1 | Полицейская гимнастерка с воротником
  police_tunic_different_collar: 'police_tunic_different_collar', ///setClDlc mp_m_1 Top 79 | /setCl Tors 1 | Полицейская гимнастерка другой воротник
  police_summer_shirt: 'police_summer_shirt', ///setClDlc mp_m_1 Top 80 | /setCl Tors 11 | Полицейская летняя рубашка
  police_summer_shirt_alt: 'police_summer_shirt_alt', ///setClDlc mp_m_1 Top 81 | /setCl Tors 11 | Полицейская летняя рубашка другой воротник
  police_tunic_fight: 'police_tunic_fight', ///setClDlc mp_m_1 Top 82 | /setCl Tors 1 | Полицейская гимнастерка на забив
  police_summer_polo: 'police_summer_polo', ///setClDlc mp_m_1 Top 83 | /setCl Tors 19 | Полицейская летнее поло
  inkassator_polo: 'inkassator_polo', ///setClDlc mp_m_1 Top 84 | /setCl Tors 1 | Инкосаторское поло
  emergency_track_jacket: 'emergency_track_jacket', ///setClDlc mp_m_1 Top 85 | /setCl Tors 1 | Олимпийка скорой
  short_sleeve_shirt_with_epaulets: 'short_sleeve_shirt_with_epaulets', ///setClDlc mp_m_1 Top 86 | /setCl Tors 0 | Рубашка с коротким рукавом под погоны
  prosecutor_jacket_1: 'prosecutor_jacket_1', ///setClDlc mp_m_1 Top 87 | /setCl Tors 14 | Пиджак прокурорский
  military_top_1: 'military_top_1', ///setClDlc mp_m_1 Top 88 | /setCl Tors 11 | Верх военки
  military_top_high_rank: 'military_top_high_rank', ///setClDlc mp_m_1 Top 89 | /setCl Tors 6 | Верх военки для высоких рангов
  bape_puffer: 'bape_puffer', ///setClDlc mp_m_1 Top 90 | /setCl Tors 14 | Пуховик Bape
  doctor_white_coat: 'doctor_white_coat', ///setClDlc mp_m_1 Top 91 | /setCl Tors 14 | Белый халат врача (есть повтор с 111)
  checkered_vest_alt: 'checkered_vest_alt', ///setClDlc mp_m_1 Top 92 | /setCl Tors 15 | Жилет в клетку
  masquerade_cape_alt: 'masquerade_cape_alt', ///setClDlc mp_m_1 Top 93 | /setCl Tors 14 | Маскарадный плащ
  hoodie_hieroglyphs_with_stripe: 'hoodie_hieroglyphs_with_stripe', ///setClDlc mp_m_1 Top 94 | /setCl Tors 4 |  Худи иероглифы с полоской
  police_top_with_tshirt: 'police_top_with_tshirt', ///setClDlc mp_m_1 Top 95 | /setCl Tors 1 | Полиция верх  (почти как 66, но с футболкой)
  police_top_alt: 'police_top_alt', ///setClDlc mp_m_1 Top 96 | /setCl Tors 1 | Полиция верх
  police_top_alt2: 'police_top_alt2', ///setClDlc mp_m_1 Top 97 | /setCl Tors 11 | Полиция верх
  omon_top_with_tshirt: 'omon_top_with_tshirt', ///setClDlc mp_m_1 Top 98 | /setCl Tors 1 | Омон верх (уже был, тут с футболкой)
  rosgvardiya_top_alt: 'rosgvardiya_top_alt', ///setClDlc mp_m_1 Top 99 | /setCl Tors 1 | Росгвардия  верх (как дубль 69)
  unknown_item: 'unknown_item', ///setClDlc mp_m_1 Top 100 | /setCl Tors 11 | Хуй знает что
  prosecutor_jacket_2: 'prosecutor_jacket_2', ///setClDlc mp_m_1 Top 101 | /setCl Tors 4 | Прокурорский пиджак
  prosecutor_jacket_alt: 'prosecutor_jacket_alt', ///setClDlc mp_m_1 Top 102 | /setCl Tors 4 | Прокурорский пиджак
  shirt: 'shirt', ///setClDlc mp_m_1 Top 103 | /setCl Tors 4 | Рубашка
  white_pullover_with_shirt: 'white_pullover_with_shirt', ///setClDlc mp_m_1 Top 104 | /setCl Tors 4 | Белый пуловер с рубашкой
  hoodie_froge: 'hoodie_froge', ///setClDlc mp_m_1 Top 105 | /setCl Tors 1 | Худи Froge
  blue_zip_hoodie: 'blue_zip_hoodie', ///setClDlc mp_m_1 Top 106 | /setCl Tors 4 | Зип-худи синее
  colorful_fleece_jacket: 'colorful_fleece_jacket', ///setClDlc mp_m_1 Top 107 | /setCl Tors 14 | Флисовая цветная куртка
  dps_summer_top: 'dps_summer_top', ///setClDlc mp_m_1 Top 108 | /setCl Tors 11 | ДПС летний верх
  emergency_jacket: 'emergency_jacket', ///setClDlc mp_m_1 Top 109 | /setCl Tors 0 | Кутка скорая помощь
  ess_tshirt: 'ess_tshirt', ///setClDlc mp_m_1 Top 110 | /setCl Tors 0 | Футболка ЕСС
  medical_coat: 'medical_coat', ///setClDlc mp_m_1 Top 111 | /setCl Tors 14 | Медицинский халат
  yellow_checkered_shirt: 'yellow_checkered_shirt', ///setClDlc mp_m_1 Top 112 | /setCl Tors 14 | Желтая рубашка в клетку
  red_hoodie_biker_vest_combo: 'red_hoodie_biker_vest_combo', ///setClDlc mp_m_1 Top 113 | /setCl Tors 14 | Комбо красного худи и байкерской жилетки
  colorful_windbreaker: 'colorful_windbreaker', ///setClDlc mp_m_1 Top 114 | /setCl Tors 0 | Разноцветная ветровка
  red_zip_hoodie: 'red_zip_hoodie', ///setClDlc mp_m_1 Top 115 | /setCl Tors 1 | Красное зип-худи
  dps_top: 'dps_top', ///setClDlc mp_m_1 Top 116 | /setCl Tors 1 | ДПС верх
  prosecutor_summer_top: 'prosecutor_summer_top', ///setClDlc mp_m_1 Top 117 | /setCl Tors 0 | Прокуратура верх летний
  politsiya_verkh: 'politsiya_verkh', ///setClDlc mp_m_1 Top 118 | /setCl Tors 0 | Полиция верх
  verkh_voennogo_vysokogo_ranga_generala: 'verkh_voennogo_vysokogo_ranga_generala', ///setClDlc mp_m_1 Top 119 | /setCl Tors 14 | Верх военного высокого ранга генерала
  fso_top: 'fso_top', ///setClDlc mp_m_1 Top 120 | /setCl Tors 1 | ФСО вверх
  military_top_2: 'military_top_2', ///setClDlc mp_m_1 Top 121 | /setCl Tors 1 | Военные вверх
  military_top_alt: 'military_top_alt', ///setClDlc mp_m_1 Top 122 | /setCl Tors 11 | Военные вверх
  kimono_1: 'kimono_1', ///setClDlc mp_m_1 Top 123 | /setCl Tors 14 | Кимоно
  traveler_shirt: 'traveler_shirt', ///setClDlc mp_m_1 Top 124 | /setCl Tors 15 | Рубашка путешественника
  zip_sweater: 'zip_sweater', ///setClDlc mp_m_1 Top 125 | /setCl Tors 1 | Свитер с молнией
  military_top_alt1: 'military_top_alt1', ///setClDlc mp_m_1 Top 126 | /setCl Tors 4 | Верх военки
  military_top_alt2: 'military_top_alt2', ///setClDlc mp_m_1 Top 127 | /setCl Tors 4 | Верх военки
  police_pants_raid: 'police_pants_raid', ///setClDlc mp_m_1 Leg 1 | Штаны полиция рейды
  police_pants_with_cuffs_1: 'police_pants_with_cuffs_1', ///setClDlc mp_m_1 Leg 2 | Штаны полиция с подкатами
  adidas_sport_pants: 'adidas_sport_pants', ///setClDlc mp_m_1 Leg 3 | Спортивки Adidas
  military_pants_1: 'military_pants_1', ///setClDlc mp_m_1 Leg 4 | Военные штаны
  yellow_sport_pants: 'yellow_sport_pants', ///setClDlc mp_m_1 Leg 5 | Желтые спортивные штаны
  emergency_pants_1: 'emergency_pants_1', ///setClDlc mp_m_1 Leg 6 | Штаны скорой помощи
  black_lewis_jeans_1: 'black_lewis_jeans_1', ///setClDlc mp_m_1 Leg 7 | Черные джинсы Lewis
  beige_gucci_pants: 'beige_gucci_pants', ///setClDlc mp_m_1 Leg 8 | Штаны Gucci бежевые
  black_pants: 'black_pants', ///setClDlc mp_m_1 Leg 9 | Штаны черные
  versace_sport_pants: 'versace_sport_pants', ///setClDlc mp_m_1 Leg 10 | Штаны спортивные Versace
  christmas_pajama_pants: 'christmas_pajama_pants', ///setClDlc mp_m_1 Leg 11 | Пижамные новогодние штаны
  black_red_stripe_sport_pants: 'black_red_stripe_sport_pants', ///setClDlc mp_m_1 Leg 12 | Штаны спортивные черные с красной полоской
  nike_white_pants: 'nike_white_pants', ///setClDlc mp_m_1 Leg 13 | Штаны Nike белые
  nike_swoosh_white_pants: 'nike_swoosh_white_pants', ///setClDlc mp_m_1 Leg 14 | Штаны Nike Swoosh белые
  blue_palm_angels_pants: 'blue_palm_angels_pants', ///setClDlc mp_m_1 Leg 15 | Штаны Palm Angels синие
  checkered_gucci_pants: 'checkered_gucci_pants', ///setClDlc mp_m_1 Leg 16 | Штаны Gucci в клетку
  mma_shorts: 'mma_shorts', ///setClDlc mp_m_1 Leg 17 | Шорты для занятия MMA
  nike_black_pants: 'nike_black_pants', ///setClDlc mp_m_1 Leg 18 | Штаны черные Nike
  redan_style_shorts: 'redan_style_shorts', ///setClDlc mp_m_1 Leg 19 | Шорты в стиле Редан
  versace_black_pants: 'versace_black_pants', ///setClDlc mp_m_1 Leg 20 | Штаны черные  Versace
  off_white_black_pants_1: 'off_white_black_pants_1', ///setClDlc mp_m_1 Leg 21 | Штаны черные Off-White
  police_pants_1: 'police_pants_1', ///setClDlc mp_m_1 Leg 22 | Штаны полицейские
  police_pants_with_cuffs_2: 'police_pants_with_cuffs_2', ///setClDlc mp_m_1 Leg 23 | Штаны полицейские с подворотами
  nike_pink_pants: 'nike_pink_pants', ///setClDlc mp_m_1 Leg 24 | Штаны Nike розовые
  gucci_gray_pants: 'gucci_gray_pants', ///setClDlc mp_m_1 Leg 25 | Штаны Gucci серые
  police_pants_alt1: 'police_pants_alt1', ///setClDlc mp_m_1 Leg 26 | Штаны полицейские
  police_pants_alt2: 'police_pants_alt2', ///setClDlc mp_m_1 Leg 27 | Штаны полицейские
  police_pants_alt3: 'police_pants_alt3', ///setClDlc mp_m_1 Leg 28 | Штаны  полицейские
  military_pants_2: 'military_pants_2', ///setClDlc mp_m_1 Leg 29 | Военные штаны
  emergency_pants_2: 'emergency_pants_2', ///setClDlc mp_m_1 Leg 30 | Штаны скорая
  black_lewis_jeans_2: 'black_lewis_jeans_2', ///setClDlc mp_m_1 Leg 31 | Черные джинсы Lewis
  black_red_stripe_joggers: 'black_red_stripe_joggers', ///setClDlc mp_m_1 Leg 32 | Джоггеры черные с красной полоской
  black_red_stripe_joggers_alt: 'black_red_stripe_joggers_alt', ///setClDlc mp_m_1 Leg 33 | Джоггеры черные с красной полоской
  military_pants_alt: 'military_pants_alt', ///setClDlc mp_m_1 Leg 34 | Военные штаны
  police_pants_alt4: 'police_pants_alt4', ///setClDlc mp_m_1 Leg 35 | Полицейские штаны
  nike_red_pants: 'nike_red_pants', ///setClDlc mp_m_1 Leg 36 | Штаны Nike красные
  white_sport_pants: 'white_sport_pants', ///setClDlc mp_m_1 Leg 37 | Штаны спортивные белые
  blue_classic_trousers: 'blue_classic_trousers', ///setClDlc mp_m_1 Leg 38 | Брюки классические голубые
  skater_jeans: 'skater_jeans', ///setClDlc mp_m_1 Leg 39 | Джинсы скейтерские
  black_zip_pants: 'black_zip_pants', ///setClDlc mp_m_1 Leg 40 | Штаны черные с молнией
  red_cuffed_pants: 'red_cuffed_pants', ///setClDlc mp_m_1 Leg 41 | Штаны красные с подворотом
  rapper_sport_pants: 'rapper_sport_pants', ///setClDlc mp_m_1 Leg 42 | Рэперские спортивные штаны
  office_classic_trousers: 'office_classic_trousers', ///setClDlc mp_m_1 Leg 43 | Классические офисные брюки
  beach_shorts: 'beach_shorts', ///setClDlc mp_m_1 Leg 44 | Шорты пляжные
  military_cuffed_pants: 'military_cuffed_pants', ///setClDlc mp_m_1 Leg 45 | Военные штаны с подворотами
  military_cuffed_pants_kneepads: 'military_cuffed_pants_kneepads', ///setClDlc mp_m_1 Leg 46 | Военные штаны с подворотами и наколенниками
  adidas_yeezy_boost_350_v2: 'adidas_yeezy_boost_350_v2', ///setClDlc mp_m_1 Sho 1 | Кроссовки Adidas Yeezy Boost 350 V2
  alexander_mcqueen_sneakers: 'alexander_mcqueen_sneakers', ///setClDlc mp_m_1 Sho 2 | Кеды Alexander McQueen
  balenciaga_triple_s: 'balenciaga_triple_s', ///setClDlc mp_m_1 Sho 3 | Кроссовки Balenciaga Triple S
  nike_air_more_uptempo: 'nike_air_more_uptempo', ///setClDlc mp_m_1 Sho 4 | Кроссовки Nike Air More Uptempo
  nike_air_force: 'nike_air_force', ///setClDlc mp_m_1 Sho 5 | Кроссовки Nike Air Force
  air_jordan_1_retro_low: 'air_jordan_1_retro_low', ///setClDlc mp_m_1 Sho 6 | Кроссовки Air Jordan 1 Retro Low
  crocs: 'crocs', ///setClDlc mp_m_1 Sho 7 | Кроксы
  adidas_superstar: 'adidas_superstar', ///setClDlc mp_m_1 Sho 8 | Кроссовки Adidas Superstar
  timberland_boots: 'timberland_boots', ///setClDlc mp_m_1 Sho 9 | Ботинки Timberland
  nike_air_jordan_3_retro: 'nike_air_jordan_3_retro', ///setClDlc mp_m_1 Sho 10 | Кроссовки Nike Air Jordan 3 Retro
  nike_air_jordan_1_retro_high: 'nike_air_jordan_1_retro_high', ///setClDlc mp_m_1 Sho 11 | Кроссовки Nike Air Jordan 1 Retro High
  krossovki_nike_air_max_90_sprung_iron: 'krossovki_nike_air_max_90_sprung_iron', ///setClDlc mp_m_1 Sho 12 | Кросовки Nike Air Max 90 Sprung Iron
  shlepki_adidas: 'shlepki_adidas', ///setClDlc mp_m_1 Sho 13 | Шлепки Adidas
  krossovki_nike_air_jordan_11_retro: 'krossovki_nike_air_jordan_11_retro', ///setClDlc mp_m_1 Sho 14 | Кроссовки Nike Air Jordan 11 Retro
  krossovki_adidas_yeezy_450: 'krossovki_adidas_yeezy_450', ///setClDlc mp_m_1 Sho 15 | Кроссовки Adidas Yeezy 450
  krossovki_nike_air_max_plus: 'krossovki_nike_air_max_plus', ///setClDlc mp_m_1 Sho 16 | Кроссовки Nike Air Max Plus
  slipony: 'slipony', ///setClDlc mp_m_1 Sho 17 | Слипоны
  krossovki_nike_dunk: 'krossovki_nike_dunk', ///setClDlc mp_m_1 Sho 18 | Кроссовки Nike Dunk
  krossovki_adidas_yeezy_boost_700: 'krossovki_adidas_yeezy_boost_700', ///setClDlc mp_m_1 Sho 19 | Кроссовки Adidas Yeezy Boost 700
  krossovki_nike_mag: 'krossovki_nike_mag', ///setClDlc mp_m_1 Sho 20 | Кроссовки Nike Mag
  krossovki_balenciaga_3xl: 'krossovki_balenciaga_3xl', ///setClDlc mp_m_1 Sho 21 | Кроссовки Balenciaga 3xl
  bertsy_1: 'bertsy_1', ///setClDlc mp_m_1 Sho 22 | Берцы
  bertsy_2: 'bertsy_2', ///setClDlc mp_m_1 Sho 23 | Берцы
  bertsy_3: 'bertsy_3', ///setClDlc mp_m_1 Sho 24 | Берцы
  verkh_voenki_1: 'verkh_voenki_1', ///setClDlc mp_m_cloth2 Top 1 | /setCl Tors 1 | Верх военки
  verkh_politsii_1: 'verkh_politsii_1', ///setClDlc mp_m_cloth2 Top 1 | /setCl Tors 1 | Верх полиции
  verkh_politsii_zapravlennyi_1: 'verkh_politsii_zapravlennyi_1', ///setClDlc mp_m_cloth2 Top 3 | /setCl Tors 1 | Верх полиции заправленный
  verkh_voenki_2: 'verkh_voenki_2', ///setClDlc mp_m_cloth2 Top 4 | /setCl Tors 1 | Верх военки
  verkh_politsii_zapravlennyi_2: 'verkh_politsii_zapravlennyi_2', ///setClDlc mp_m_cloth2 Top 5 | /setCl Tors 1 | Верх полиции заправленный
  verkh_politsii_zapravlennyi_drugoi_vorotnik: 'verkh_politsii_zapravlennyi_drugoi_vorotnik', ///setClDlc mp_m_cloth2 Top 6 | /setCl Tors 1 | Верх полиции заправленный (другой воротник)
  verkh_politsiya_leto: 'verkh_politsiya_leto', ///setClDlc mp_m_cloth2 Top 7 | /setCl Tors 11 | Верх полиция лето
  verkh_militsiya_leto: 'verkh_militsiya_leto', ///setClDlc mp_m_cloth2 Top 8 | /setCl Tors 11 | Верх милиция лето
  verkh_voenki_3: 'verkh_voenki_3', ///setClDlc mp_m_cloth2 Top 9 | /setCl Tors 11 | Верх военки
  verkh_politsiya_leto_2: 'verkh_politsiya_leto_2', ///setClDlc mp_m_cloth2 Top 10 | /setCl Tors 0 | Верх полиция лето
  inkassatsiya_verkh_leto: 'inkassatsiya_verkh_leto', ///setClDlc mp_m_cloth2 Top 11 | /setCl Tors 0 | Инкассация верх лето
  verkh_bolnitsa: 'verkh_bolnitsa', ///setClDlc mp_m_cloth2 Top 6 | /setCl Tors 1 | Верх больница
  verkh_leto_rubashka: 'verkh_leto_rubashka', ///setClDlc mp_m_cloth2 Top 13 | /setCl Tors 0 | Верх лето рубашка
  prokuror_verkh: 'prokuror_verkh', ///setClDlc mp_m_cloth2 Top 14 | /setCl Tors 14 | Прокурор верх
  verkh_voenki_4: 'verkh_voenki_4', ///setClDlc mp_m_cloth2 Top 15 | /setCl Tors 11 | Верх военки
  verkh_voenki_5: 'verkh_voenki_5', ///setClDlc mp_m_cloth2 Top 16 | /setCl Tors 6 | Верх военки
  pukhovik_bape: 'pukhovik_bape', ///setClDlc mp_m_cloth2 Top 17 | /setCl Tors 14 | Пуховик Bape
  khalat_meditsinskii: 'khalat_meditsinskii', ///setClDlc mp_m_cloth2 Top 18 | /setCl Tors 14 | Халат медицинский
  zhilet_v_kletku: 'zhilet_v_kletku', ///setClDlc mp_m_cloth2 Top 19 | /setCl Tors 15 | Жилет в клетку
  kostyumernyi_kostyum: 'kostyumernyi_kostyum', ///setClDlc mp_m_cloth2 Top 20 | /setCl Tors 1 | Костюмерный костюм
  hudi_ieroglify_s_poloskoi: 'hudi_ieroglify_s_poloskoi', ///setClDlc mp_m_cloth2 Top 21 | /setCl Tors 1 | Худи иероглифы с полоской
  verkh_politsii_2: 'verkh_politsii_2', ///setClDlc mp_m_cloth2 Top 22 | /setCl Tors 1 | Верх полиции
  verkh_politsii_3: 'verkh_politsii_3', ///setClDlc mp_m_cloth2 Top 23 | /setCl Tors 1 | Верх полиции
  verkh_politsii_4: 'verkh_politsii_4', ///setClDlc mp_m_cloth2 Top 24 | /setCl Tors 11 | Верх полиции
  verkh_omon: 'verkh_omon', ///setClDlc mp_m_cloth2 Top 25 | /setCl Tors 1 | Верх ОМОН
  verkh_rosgvardiya: 'verkh_rosgvardiya', ///setClDlc mp_m_cloth2 Top 26 | /setCl Tors 1 | Верх Росгвардия
  rubashka_politsii: 'rubashka_politsii', ///setClDlc mp_m_cloth2 Top 27 | /setCl Tors 11 | Рубашка полиции
  verkh_prokuror_1: 'verkh_prokuror_1', ///setClDlc mp_m_cloth2 Top 28 | /setCl Tors 4 | Верх прокурор
  verkh_prokuror_2: 'verkh_prokuror_2', ///setClDlc mp_m_cloth2 Top 29 | /setCl Tors 4 | Верх прокурор
  rubashka: 'rubashka', ///setClDlc mp_m_cloth2 Top 30 | /setCl Tors 1 | Рубашка
  belyi_pulover_s_rubashkoi: 'belyi_pulover_s_rubashkoi', ///setClDlc mp_m_cloth2 Top 31 | /setCl Tors 4 | Белый пуловер с рубашкой
  hudi_froge: 'hudi_froge', ///setClDlc mp_m_cloth2 Top 32 | /setCl Tors 1 | Худи Froge
  zip_hudi_sinee: 'zip_hudi_sinee', ///setClDlc mp_m_cloth2 Top 33 | /setCl Tors 4 | Зип-худи синее
  flisovaya_tsvetnaya_kurtka: 'flisovaya_tsvetnaya_kurtka', ///setClDlc mp_m_cloth2 Top 34 | /setCl Tors 14 | Флисовая цветная куртка
  dps_letnii_verkh: 'dps_letnii_verkh', ///setClDlc mp_m_cloth2 Top 35 | /setCl Tors 11 | ДПС летний верх
  kurtka_skoraya_pomoshch: 'kurtka_skoraya_pomoshch', ///setClDlc mp_m_cloth2 Top 36 | /setCl Tors 0 | Кутка скорая помощь
  futbolka_ess: 'futbolka_ess', ///setClDlc mp_m_cloth2 Top 37 | /setCl Tors 0 | Футболка ЕСС
  meditsinskii_khalat: 'meditsinskii_khalat', ///setClDlc mp_m_cloth2 Top 38 | /setCl Tors 14 | Медицинский халат
  zheltaya_rubashka_v_kletku: 'zheltaya_rubashka_v_kletku', ///setClDlc mp_m_cloth2 Top 39 | /setCl Tors 14 | Желтая рубашка в клетку
  kombo_krasnogo_hudi_i_baikerskoi_zhiletki: 'kombo_krasnogo_hudi_i_baikerskoi_zhiletki', ///setClDlc mp_m_cloth2 Top 40 | /setCl Tors 14 | Комбо красного худи и байкерской жилетки
  raznotsvetnaya_vetrovka: 'raznotsvetnaya_vetrovka', ///setClDlc mp_m_cloth2 Top 41 | /setCl Tors 0 | Разноцветная ветровка
  krasnoe_zip_hudi: 'krasnoe_zip_hudi', ///setClDlc mp_m_cloth2 Top 42 | /setCl Tors 1 | Красное зип-худи
  dps_verkh: 'dps_verkh', ///setClDlc mp_m_cloth2 Top 43 | /setCl Tors 1 | ДПС верх
  prokuratura_verkh_letnii: 'prokuratura_verkh_letnii', ///setClDlc mp_m_cloth2 Top 44 | /setCl Tors 0 | Прокуратура верх летний
  rubashka_politsii_2: 'rubashka_politsii_2', ///setClDlc mp_m_cloth2 Top 45 | /setCl Tors 0 | Рубашка полиции
  verkh_prokuror_3: 'verkh_prokuror_3', ///setClDlc mp_m_cloth2 Top 46 | /setCl Tors 14 | Верх прокурор
  fso_verkh: 'fso_verkh', ///setClDlc mp_m_cloth2 Top 47 | /setCl Tors 1 | ФСО вверх
  voennye_verkh_1: 'voennye_verkh_1', ///setClDlc mp_m_cloth2 Top 48 | /setCl Tors 1 | Военные вверх
  voennye_verkh_2: 'voennye_verkh_2', ///setClDlc mp_m_cloth2 Top 49 | /setCl Tors 11 | Военные вверх
  kimono_2: 'kimono_2', ///setClDlc mp_m_cloth2 Top 50 | /setCl Tors 14 | Кимоно
  rubashka_puteshestvennika: 'rubashka_puteshestvennika', ///setClDlc mp_m_cloth2 Top 51 | /setCl Tors 15 | Рубашка путешественника
  sviter_s_molniei: 'sviter_s_molniei', ///setClDlc mp_m_cloth2 Top 52 | /setCl Tors 1 | Свитер с молнией
  verkh_voenki_6: 'verkh_voenki_6', ///setClDlc mp_m_cloth2 Top 53 | /setCl Tors 4 | Верх военки
  verkh_voenki_7: 'verkh_voenki_7', ///setClDlc mp_m_cloth2 Top 54 | /setCl Tors 4 | Верх военки
  verkh_voenki_vysokii_rang_1: 'verkh_voenki_vysokii_rang_1', ///setClDlc mp_m_cloth2 Top 55 | /setCl Tors 4 | Верх военки высокий ранг
  verkh_politsii_vysokii_rang_1: 'verkh_politsii_vysokii_rang_1', ///setClDlc mp_m_cloth2 Top 56 | /setCl Tors 4 | Верх полиции высокий ранг
  verkh_politsii_vysokii_rang_2: 'verkh_politsii_vysokii_rang_2', ///setClDlc mp_m_cloth2 Top 57 | /setCl Tors 4 | Верх полиции высокий ранг
  verkh_politsii_vysokii_rang_3: 'verkh_politsii_vysokii_rang_3', ///setClDlc mp_m_cloth2 Top 58 | /setCl Tors 4 | Верх полиции высокий ранг
  prokuror_1: 'prokuror_1', ///setClDlc mp_m_cloth2 Top 59 | /setCl Tors 4 | Прокурор
  prokuror_2: 'prokuror_2', ///setClDlc mp_m_cloth2 Top 60 | /setCl Tors 4 | Прокурор
  verkh_voenki_vysokii_rang_2: 'verkh_voenki_vysokii_rang_2', ///setClDlc mp_m_cloth2 Top 61 | /setCl Tors 4 | Верх военки высокий ранг
  verkh_voenki_vysokii_rang_3: 'verkh_voenki_vysokii_rang_3', ///setClDlc mp_m_cloth2 Top 62 | /setCl Tors 4 | Верх военки высокий ранг
  verkh_voenki_vysokii_rang_4: 'verkh_voenki_vysokii_rang_4', ///setClDlc mp_m_cloth2 Top 63 | /setCl Tors 4 | Верх военки высокий ранг
  verkh_voenki_vysokii_rang_5: 'verkh_voenki_vysokii_rang_5', ///setClDlc mp_m_cloth2 Top 64 | /setCl Tors 4 | Верх военки высокий ранг
  verkh_voenki_vysokii_rang_6: 'verkh_voenki_vysokii_rang_6', ///setClDlc mp_m_cloth2 Top 65 | /setCl Tors 4 | Верх военки высокий ранг
  verkh_voenki_vysokii_rang_7: 'verkh_voenki_vysokii_rang_7', ///setClDlc mp_m_cloth2 Top 66 | /setCl Tors 4 | Верх военки высокий ранг
  verkh_voenki_8: 'verkh_voenki_8', ///setClDlc mp_m_cloth2 Top 67 | /setCl Tors 11 | Верх военки
  verkh_voenki_9: 'verkh_voenki_9', ///setClDlc mp_m_cloth2 Top 68 | /setCl Tors 1 | Верх военки
  verkh_prokuratora: 'verkh_prokuratora', ///setClDlc mp_m_cloth2 Top 69 | /setCl Tors 4 | Верх прокуратора
  verkh_fso_1: 'verkh_fso_1', ///setClDlc mp_m_cloth2 Top 70 | /setCl Tors 11 | Верх ФСО
  verkh_fso_2: 'verkh_fso_2', ///setClDlc mp_m_cloth2 Top 71 | /setCl Tors 1 | Верх ФСО
  verkh_voennaya_politsiya: 'verkh_voennaya_politsiya', ///setClDlc mp_m_cloth2 Top 72 | /setCl Tors 1 | Верх военная полиция
  verkh_voenki_10: 'verkh_voenki_10', ///setClDlc mp_m_cloth2 Top 73 | /setCl Tors 1 | Верх военки
  shtany_politsiya_reidy_2: 'shtany_politsiya_reidy_2', ///setClDlc mp_m_cloth2 Leg 1 | Штаны полиция рейды
  shtany: 'shtany', ///setClDlc mp_m_cloth2 Leg 2 | Штаны
  shtany_voennye: 'shtany_voennye', ///setClDlc mp_m_cloth2 Leg 3 | Штаны военные
  shtany_skoroi_pomoshchi: 'shtany_skoroi_pomoshchi', ///setClDlc mp_m_cloth2 Leg 4 | Штаны скорой помощи
  dzhinsy_chernye_zauzhennye: 'dzhinsy_chernye_zauzhennye', ///setClDlc mp_m_cloth2 Leg 5 | Джинсы черные зауженные
  shtany_politsiya: 'shtany_politsiya', ///setClDlc mp_m_cloth2 Leg 6 | Штаны полиция
  shtany_politsiya_podvernutye: 'shtany_politsiya_podvernutye', ///setClDlc mp_m_cloth2 Leg 7 | Штаны полиция подвернутые
  shtany_voennye_2: 'shtany_voennye_2', ///setClDlc mp_m_cloth2 Leg 8 | Штаны военные
  shtany_politseiskie: 'shtany_politseiskie', ///setClDlc mp_m_cloth2 Leg 9 | Штаны полицейские
  shtany_nike_krasnye: 'shtany_nike_krasnye', ///setClDlc mp_m_cloth2 Leg 10 | Штаны Nike красные
  shtany_belye_sportivnye: 'shtany_belye_sportivnye', ///setClDlc mp_m_cloth2 Leg 11 | Штаны белые спортивные
  shtany_skoroi_pomoshchi_2: 'shtany_skoroi_pomoshchi_2', ///setClDlc mp_m_cloth2 Leg 12 | Штаны скорой помощи
  shtany_chernye_2: 'shtany_chernye_2', ///setClDlc mp_m_cloth2 Leg 13 | Штаны  черные
  shtany_chernye_s_molniei: 'shtany_chernye_s_molniei', ///setClDlc mp_m_cloth2 Leg 14 | Штаны черные с молнией
  shtany_krasnye_s_podvorotom: 'shtany_krasnye_s_podvorotom', ///setClDlc mp_m_cloth2 Leg 15 | Штаны красные с подворотом
  reperskie_sportivnye_shtany: 'reperskie_sportivnye_shtany', ///setClDlc mp_m_cloth2 Leg 16 | Рэперские спортивные штаны
  klassicheskie_ofisnye_bryuki: 'klassicheskie_ofisnye_bryuki', ///setClDlc mp_m_cloth2 Leg 17 | Классические офисные брюки
  shorty_plyazhnye: 'shorty_plyazhnye', ///setClDlc mp_m_cloth2 Leg 18 | Шорты пляжные
  voennye_shtany_s_podvorotami: 'voennye_shtany_s_podvorotami', ///setClDlc mp_m_cloth2 Leg 19 | Военные штаны с подворотами
  voennye_shtany_s_podvorotami_i_nakolennikami: 'voennye_shtany_s_podvorotami_i_nakolennikami', ///setClDlc mp_m_cloth2 Leg 20 | Военные штаны с подворотами и наколенниками
  bertsy_4: 'bertsy_4', ///setClDlc mp_m_cloth2 Sho 1 | Берцы
  bertsy_5: 'bertsy_5', ///setClDlc mp_m_cloth2 Sho 2 | Берцы
  kepka_politsii_1: 'kepka_politsii_1', ///setPDlc mp_m_cloth2 Hat 1 | Кепка полиции
  krapovyi_beret_1: 'krapovyi_beret_1', ///setPDlc mp_m_cloth2 Hat 2 | Краповый берет
  kepka_inkosatora: 'kepka_inkosatora', ///setPDlc mp_m_cloth2 Hat 3 | Кепка инкосатора
  ushki_lisinye_1: 'ushki_lisinye_1', ///setPDlc mp_m_cloth2 Hat 4 | Ушки лисиные
  ushki_lisinye_2: 'ushki_lisinye_2', ///setPDlc mp_m_cloth2 Hat 5 | Ушки лисиные 2
  shlem_voennogo: 'shlem_voennogo', ///setPDlc mp_m_cloth2 Hat 6 | Шлем военного
  kepka_voennogo: 'kepka_voennogo', ///setPDlc mp_m_cloth2 Hat 7 | Кепка военного
  generalskaya_furazhka_1: 'generalskaya_furazhka_1', ///setPDlc mp_m_cloth2 Hat 8 | Для военного высокого ранга Генеральская фуражка
  kepka_detskaya: 'kepka_detskaya', ///setPDlc mp_m_cloth2 Hat 9 | Кепка детская
  shlem_politseiskii_dlya_reidov: 'shlem_politseiskii_dlya_reidov', ///setPDlc mp_m_cloth2 Hat 10 | Шлем полицейский для рейдов
  maska_cherepa: 'maska_cherepa', ///setPDlc mp_m_cloth2 Hat 11 | Макса черепа
  kepka_politsii_2: 'kepka_politsii_2', ///setPDlc mp_m_cloth2 Hat 12 | Кепка полиции
  kepka_fsin: 'kepka_fsin', ///setPDlc mp_m_cloth2 Hat 13 | Кепка ФСИН
  zayachi_ushi: 'zayachi_ushi', ///setPDlc mp_m_cloth2 Hat 14 | Заячьи уши
  rozhki_dyavola: 'rozhki_dyavola', ///setPDlc mp_m_cloth2 Hat 15 | Рожки дьявола
  maska_klouna: 'maska_klouna', ///setPDlc mp_m_cloth2 Hat 16 | Маска клоуна
  kepka_politsii_3: 'kepka_politsii_3', ///setPDlc mp_m_cloth2 Hat 17 | Кепка полиции
  generalskaya_furazhka_2: 'generalskaya_furazhka_2', ///setPDlc mp_m_cloth2 Hat 18 | Для военного высокого ранга Генеральская фуражка
  krapovyi_beret_2: 'krapovyi_beret_2', ///setPDlc mp_m_cloth2 Hat 19 | Краповый берет
  shlem_voennyi_1: 'shlem_voennyi_1', ///setPDlc mp_m_cloth2 Hat 20 | Шлем военный
  kepka_voennyi_korrespondent: 'kepka_voennyi_korrespondent', ///setPDlc mp_m_cloth2 Hat 21 | Кепка Военный корреспондент
  kepka_kozyrek_chernaya: 'kepka_kozyrek_chernaya', ///setPDlc mp_m_cloth2 Hat 22 | Кепка-козырек черная
  naushniki_airpods_max_zo_zvezdoi: 'naushniki_airpods_max_zo_zvezdoi', ///setPDlc mp_m_cloth2 Hat 23 | Наушники Airpods Max со звездой
  naushniki_airpods_max: 'naushniki_airpods_max', ///setPDlc mp_m_cloth2 Hat 24 | Наушники Airpods Max
  generalskaya_furazhka_politsii: 'generalskaya_furazhka_politsii', ///setPDlc mp_m_cloth2 Hat 25 | Для полиции высокого ранга Генеральская фуражка
  shlem_voennyi_vysokogo_ranga: 'shlem_voennyi_vysokogo_ranga', ///setPDlc mp_m_cloth2 Hat 26 | Для военного высокого ранга
  shlem_voennyi_2: 'shlem_voennyi_2', ///setPDlc mp_m_cloth2 Hat 27 | Шлем военный
  shlem_voennyi_s_masloi_ot_snega: 'shlem_voennyi_s_masloi_ot_snega', ///setPDlc mp_m_cloth2 Hat 28 | Шлем военный с маской от снега
  shlem_voennyi_takticheskii: 'shlem_voennyi_takticheskii', ///setPDlc mp_m_cloth2 Hat 29 | Шлем военный тактический
  krapovyi_beret_3: 'krapovyi_beret_3', ///setPDlc mp_m_cloth2 Hat 30 | Краповый берет
  kepka_voennaya: 'kepka_voennaya', ///setPDlc mp_m_cloth2 Hat 31 | Кепка военная
  shlem_voennyi_3: 'shlem_voennyi_3', ///setPDlc mp_m_cloth2 Hat 32 | Шлем военный
  ochki_krugloi_formy: 'ochki_krugloi_formy', ///setPDlc mp_m_cloth2 Glass 1 | Очки круглой формы
  ochki_letuchaya_mysh: 'ochki_letuchaya_mysh', ///setPDlc mp_m_cloth2 Glass 2 | Очки Летучая мышь
  gornolyzhnaya_maska: 'gornolyzhnaya_maska', ///setPDlc mp_m_cloth2 Glass 3 | Горнолыжная маска
  ochki_mlg: 'ochki_mlg', ///setPDlc mp_m_cloth2 Glass 4 | Очки MLG
  ochki_mono_otrazhayushchie: 'ochki_mono_otrazhayushchie', ///setPDlc mp_m_cloth2 Glass 5 | Очки-моно отражающие
  krupnye_solntsezashchitnye_ochki: 'krupnye_solntsezashchitnye_ochki', ///setPDlc mp_m_cloth2 Glass 6 | Крупные солнцезащитные очки
  ochki_krupnoi_formy: 'ochki_krupnoi_formy', ///setPDlc mp_m_cloth2 Glass 7 | ОЧки крупной формы
  ochki_reperskie_s_tsepochkoi: 'ochki_reperskie_s_tsepochkoi', ///setPDlc mp_m_cloth2 Glass 8 | Очки рэперские с цепочкой
  ochki_khippi: 'ochki_khippi', ///setPDlc mp_m_cloth2 Glass 9 | Очки Хиппи
  takticheskie_naushniki_voennye: 'takticheskie_naushniki_voennye', ///setPDlc mp_m_cloth2 Ears 1 | Тактические наушники военные
  watch_1: 'watch_1', ///setPDlc mp_m_cloth2 Watch 1 | Часы
  watch_2: 'watch_2', ///setPDlc mp_m_cloth2 Watch 2 | Часы
  watch_3: 'watch_3', ///setPDlc mp_m_cloth2 Watch 3 | Часы
  watch_4: 'watch_4', ///setPDlc mp_m_cloth2 Watch 4 | Часы

  chain: 'chain',
  jacket: 'jacket',
  hat: 'hat',
  earrings: 'earrings',
  tshirt: 'tshirt',
  glass: 'glass',
  bracelet: 'bracelet',
  pants: 'pants',
  shoes: 'shoes',
  tie: 'tie',
  watch: 'watch',
  mask: 'mask',
  backpack: 'backpack',
  suit: 'suit',
  gloves: 'gloves',
  band: 'band',
  accessories: 'accessories',
  header: 'header',
  top_clothes: 'top_clothes',
  potato: 'potato',
  chocolate: 'chocolate',
  lighter: 'lighter',
  screwdriver: 'screwdriver',
  sim_card: 'sim_card',
  smartphone: 'smartphone',
  water: 'water',
  cola: 'cola',
  fries: 'fries',
  hamburger: 'hamburger',
  hotdog: 'hotdog',
  shawerma: 'shawerma',
  coffee: 'coffee',
  bulletprof_vest: 'bulletprof_vest',
  aid_kit: 'aid_kit',
  army_kit: 'army_kit',
  tool_kit: 'tool_kit',

  carton_box: 'carton_box',
} as const;
