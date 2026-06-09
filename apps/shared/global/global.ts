import { JobNamespace } from "@server/systems/jobs/jobs.types";
import { BusinessType } from "@shared/business/business.enums";
import { VehicleModel } from "@shared/car/car.enum";
import { degToRad } from "@shared/utils/radDeg";
import { getRandomBetween } from "@shared/utils/randomBetween";

class Vector3Like {
  x: number;
  y: number;
  z: number;
  constructor(x: number, y: number, z: number) {
    this.x = x;
    this.y = y;
    this.z = z;
  }
}
export const BlipColor = {} as const;
export namespace GlobalNamespace {
  export let GLOBAL_PLAYER_COUNT = 0;

  export const EXPEDITOR_DEPOSIT_VEHICLE = 5000;
  export const AUTOSCHOOLE_TICKER_PRICE = 5000;
  export const AUTOBUS_DEPOSIT_VEHICLE = 3000;
  export const GLOBAL_SMS_PRICE = 10;
  export const GLOBAL_CALL_PER_MINUTE_PRICE = 1;

  export const GLOBAL_RENTAL_SCOUTER_PRICE = 15;

  export function getRandomHospResp() {
    const points = [GLOBAL_HOSPITAL_RESPAWN_1, GLOBAL_HOSPITAL_RESPAWN_2];
    const rots = [GLOBAL_HOSPITAL_RESPAWN_1_ROT, GLOBAL_HOSPITAL_RESPAWN_2_ROT];
    const randomInt = getRandomBetween(0, points.length);
    return { pos: points[randomInt], rot: rots[randomInt] };
  }

  export const getNpcBlipConfig = (charId: string, id: string) => ({
    color: GLOBAL_VARIABLES[`${id}_blip_color`],
    sprite: GLOBAL_VARIABLES[`${id}_blip_sprite`],
    name: GLOBAL_VARIABLES[`${id}_blip_name`],
    pos: new Vector3Like(
      GLOBAL_CHARACTER_POSITIONS[charId].x,
      GLOBAL_CHARACTER_POSITIONS[charId].y,
      GLOBAL_CHARACTER_POSITIONS[charId].z
    ),
  });

  export const getJobColshapeBlipConfig = (id: string) => ({
    color: GLOBAL_VARIABLES[`${id}_colshape_blip_color`],
    sprite: GLOBAL_VARIABLES[`${id}_colshape_blip_sprite`],
    name: GLOBAL_VARIABLES[`${id}_colshape_blip_name`],
  });

  export const getBlipConfig = (id: string) => ({
    color: GLOBAL_VARIABLES[`${id}_blip_color`],
    sprite: GLOBAL_VARIABLES[`${id}_blip_sprite`],
    name: GLOBAL_VARIABLES[`${id}_blip_name`],
  });

  export const GLOBAL_TRADE_COMMISION_PROC = 5;

  export const GLOBAL_HUNGER_CONSUMPTION = 1;
  export const GLOBAL_HUNGER_LAP = 90 * 1000;
  export const GLOBAL_HEALTH_CONSUMPTION = 1;
  export const GLOBAL_HEALTH_LAP = 40 * 1000;
  export const GLOBAL_IMPOUND_RELEASE_COST = 10000;
  export const GLOBAL_ONLINE_IMPOUND_PERSON_CAR_DEFAULT_MIN_TIME = 60;
  export const GLOBAL_OFFLINE_IMPOUND_PERSON_CAR_DEFAULT_MIN_TIME = 10;
  export const GLOBAL_IMPOUND_FRACTION_CAR_DEFAULT_MIN_TIME = 10;
  export const GLOBAL_FRACTION_CAR_BLIP_APPEARANCE_TIME = 1;

  export const GLOBAL_DEFAULT_FILLIING_TIMEOUT = 10 * 60 * 1000;

  export const GLOBAL_DEFAULT_CHAT_RADIUS = 10;
  export const GLOBAL_WHISPER_CHAT_RADIUS = 5;
  export const GLOBAL_SCREAM_CHAT_RADIUS = 20;

  export const GLOBAL_DEFAULT_SPAWN: Vector3Like = new Vector3Like(10, 20, 70); //
  export const GLOBAL_DEFAULT_AUTO_SPAWN: Vector3Like = new Vector3Like(
    -20,
    15,
    70
  );

  // export const GLOBAL_DEFAULT_SPAWN: Vector3Like = new Vector3Like(
  //   -679.32,
  //   2613.59,
  //   416.724
  // ); //
  // export const GLOBAL_DEFAULT_AUTO_SPAWN: Vector3Like = new Vector3Like(
  //   410.7365,
  //   3344.7446,
  //   149.2734
  // );
  export const GLOBAL_DEFAULT_AUTO_SPAWN_ROT: Vector3Like = new Vector3Like(
    0,
    0,
    degToRad(180)
  );

  export const GLOBAL_DEFAULT_AUTO_SPAWN_DEV_SERVER: Vector3Like =
    new Vector3Like(1680.94, 2348.56, 149.47);
  export const GLOBAL_DEFAULT_AUTO_SPAWN_ROT_DEV_SERVER = new Vector3Like(
    0,
    0,
    degToRad(180)
  );

  // export const GLOBAL_JAIL_SPAWN: Vector3Like = new Vector3Like(0, 0, 0)

  export const GLOBAL_CHAR_EDIT_ROOM: Vector3Like = new Vector3Like(
    2088.1506,
    1775.3939,
    191.6418
  );
  export const GLOBAL_CHAREDIT_SPAWN_ROT: Vector3Like = new Vector3Like(
    0,
    0,
    39
  );

  export const GLOBAL_HOSPITAL_RESPAWN_1 = new Vector3Like(
    1348.3711,
    1716.8774,
    149.6655
  );
  export const GLOBAL_HOSPITAL_RESPAWN_1_ROT = -158.431;

  export const GLOBAL_HOSPITAL_RESPAWN_2 = new Vector3Like(
    1355.981,
    1720.0356,
    149.6655
  );
  export const GLOBAL_HOSPITAL_RESPAWN_2_ROT = -168.5595;

  export const GLOBAL_DIMENTION_SHIFT = {
    [`${BusinessType.CLOTHES_SHOP}|1`]: 10,
    [`${BusinessType.BARBER_SHOP}|1`]: 100,
    [`vehicleShop|1`]: 1000,
    ["charEdit"]: 10000,
    ["house"]: 100000,
    ["jail"]: 1000000,
  };

  export const GLOBAL_NPC_MODELS = {
    [BusinessType.MARKET24_SHOP]: "s_f_y_sweatshop_01",
    [BusinessType.SHAURMA]: "s_m_y_chef_01",
    [BusinessType.FILLING_STATION]: "mp_f_counterfeit_01",
  };

  export const GLOBAL_CHARACTER_POSITIONS = {
    ["PASSPORT_POS"]: new Vector3Like(508.9452, 3283.0938, 149.2734),
    [JobNamespace.JobsTypes.GARBAGE_TRUCK_JOB]: new Vector3Like(
      1026.5093,
      1804.8678,
      149.2737
    ), // 2300.803 2187.747 407.873
    [JobNamespace.JobsTypes.LUMBER_JOB]: new Vector3Like(
      -83.797,
      899.472,
      235.641
    ),
    [JobNamespace.JobsTypes.COURIER_JOB]: new Vector3Like(
      707.4696,
      5097.4023,
      149.9034
    ), // -368.188 2754.237 415.677
    [JobNamespace.JobsTypes.EXPEDITOR_JOB]: new Vector3Like(
      1170.6371,
      1879.4424,
      149.2738
    ), // -1791.16 2758.06 403.4
    [JobNamespace.JobsTypes.LOADER_JOB]: new Vector3Like(
      1835.1329,
      1855.7502,
      149.279
    ), // -1785.734 2844.739 403.4
    [JobNamespace.JobsTypes.AUTOBUS_JOB]: new Vector3Like(
      395.4136,
      3302.1293,
      149.2733
    ), // -623.190 2630.416 417.719
    [`${BusinessType.GUN_SHOP}|1`]: new Vector3Like(
      1990.5562,
      2376.7255,
      149.8585
    ), // 1493.745 2272.797 409.323

    [`${BusinessType.MARKET24_SHOP}|1`]: new Vector3Like(
      1696.2287,
      2048.6853,
      149.4635
    ),
    [`${BusinessType.MARKET24_SHOP}|2`]: new Vector3Like(
      301.5259,
      3342.1267,
      149.8138
    ),

    [`${BusinessType.SHAURMA}|1`]: new Vector3Like(
      1829.5319,
      1882.9312,
      149.2767
    ), // -1778.131 2833.249 403.415 Порт
    [`${BusinessType.SHAURMA}|2`]: new Vector3Like(-1470.952, 2419.28, 410.706), // -1470.952 2419.280 409.706 Полиция
    [`${BusinessType.SHAURMA}|3`]: new Vector3Like(-704.674, 2496.025, 418.803), // -704.674 2496.025 418.803 Вокзал
    [`${BusinessType.SHAURMA}|4`]: new Vector3Like(-842.776, 2046.444, 412.879), // -842.776 2046.444 412.879 ФСБ
    [`${BusinessType.SHAURMA}|5`]: new Vector3Like(303.569, 2458.641, 421.344), // 303.569 2458.641 421.344 Красная площадь
    [`${BusinessType.SHAURMA}|6`]: new Vector3Like(1071.666, 2347.791, 411.674), // 1071.666 2347.791 410.674 Арбат
    [`${BusinessType.SHAURMA}|7`]: new Vector3Like(1060.072, 2635.363, 410.3), // 1060.072 2635.363 409.300 Останкино
    [`${BusinessType.SHAURMA}|8`]: new Vector3Like(2347.876, 2279.07, 408.074), // 2347.876 2279.07 408.074 Москоу сити

    [`${BusinessType.CLOTHES_SHOP}|1`]: new Vector3Like(
      1763.2158,
      1987.8929,
      149.8231
    ),
    [`${BusinessType.BARBER_SHOP}|1`]: new Vector3Like(
      1640.1798095703125,
      2503.25927734375,
      150.1345672607422
    ), // -950.053 2733.614 415.998

    [`vehicleShop|1`]: new Vector3Like(1458.6387, 2302.325, 566), // 550.628 2485.313 415.834

    [`${BusinessType.FILLING_STATION}|1`]: new Vector3Like(
      2325.8208,
      2105.397,
      149.3384
    ), // -1411.52 2746.168 415.177
    [`${BusinessType.FILLING_STATION}|2`]: new Vector3Like(
      757.1656,
      3146.1987,
      149.5038
    ), // -271.821 2872.430 415.162
    [`${BusinessType.FILLING_STATION}|3`]: new Vector3Like(
      1073.937,
      2604.24,
      410.304
    ), // 1073.937 2604.240 409.304

    [`${BusinessType.CAR_WASHING}|1`]: new Vector3Like(
      2335.0908,
      2120.6289,
      148.2418
    ), // 1244.762 2177.727 407.812
    [`${BusinessType.CAR_WASHING}|2`]: new Vector3Like(
      738.5861,
      3171.469482421875,
      148.4419
    ),

    ["test"]: new Vector3Like(-641.891, 2674.022, 417.724),
    "bank|1": new Vector3Like(2014.7041, 2073.4428, 148.5163),
    "bank|2": new Vector3Like(2014.9184, 2075.1171, 148.5163),
    "auto_rent|1": new Vector3Like(2144.77, 4611.932, 137.243), // 2144.770 4611.932 137.243
    "auto_rent|2": new Vector3Like(-686.045, 2623.106, 100.019), // -686.045 2623.106 417.019
    "auto_rent|3": new Vector3Like(-1781.743, 2876.456, 403.4), // -1781.743 2876.456 402.400
    "auto_rent|4": new Vector3Like(478.133, 2497.408, 420.606), // 478.133 2497.408 421.606
    "auto_rent|5": new Vector3Like(2128.635, 2682.893, 408.073), // 2128.635 2682.893 408.073
    "auto_schoole|1": new Vector3Like(1534.9575, 1800.3485, 149.6922), // 1283.507 2510.085 410.857
    "impound|1": new Vector3Like(1611.3891, 1827.8337, 149.6078), //-1473.14 2396.75 411
    afimol_samokat_rent: new Vector3Like(
      1768.7342529296875,
      2429.363525390625,
      148.43182373046875
    ),
    afimol_samokat_rent_2: new Vector3Like(
      2054.294189453125,
      2278.443115234375,
      148.4296417236328
    ),
    afimol_samokat_rent_3: new Vector3Like(
      1910.1561279296875,
      2083.8779296875,
      148.42962646484375
    ),
    moscow_city_scene_samokat_rent: new Vector3Like(
      1542.084716796875,
      2092.786376953125,
      148.42979431152344
    ),
    moscow_city_school_samokat_rent: new Vector3Like(
      2074.163818359375,
      1840.267578125,
      148.429595947265
    ),
    moscow_city_houses_samokat_rent: new Vector3Like(
      2360.835205078125,
      1867.25439453125,
      148.4295654296875
    ),
    samokat_rent_1: new Vector3Like(
      510.21795654296875,
      4699.01416015625,
      154.5651
    ),
    samokat_rent_2: new Vector3Like(
      526.6151123046875,
      4014.562255859375,
      148.2575
    ),
    samokat_rent_3: new Vector3Like(
      346.13336181640625,
      3331.33740234375,
      148.2734
    ),
    samokat_rent_4: new Vector3Like(
      -303.8882751464844,
      4207.646484375,
      148.2733
    ),
    samokat_rent_5: new Vector3Like(
      712.2833251953125,
      5091.40966796875,
      148.1486
    ),
    samokat_rent_6: new Vector3Like(
      1103.78564453125,
      4470.22021484375,
      141.59919
    ),
    samokat_rent_7: new Vector3Like(
      104.42791748046875,
      4460.78564453125,
      148.2733
    ),
    samokat_rent_8: new Vector3Like(
      21.060272216796875,
      3903.384521484375,
      148.2733
    ),
    samokat_rent_9: new Vector3Like(
      731.2597045898438,
      3598.263427734375,
      148.27362
    ),
    samokat_rent_10: new Vector3Like(
      1206.5284423828125,
      2109.30712890625,
      148.2733
    ),
    samokat_rent_11: new Vector3Like(
      1176.8321533203125,
      2552.12646484375,
      148.2735
    ),
    samokat_rent_12: new Vector3Like(
      976.7384643554688,
      3049.564208984375,
      148.2734
    ),
    samokat_rent_13: new Vector3Like(
      1575.4073486328125,
      3075.864013671875,
      148.2927
    ),
    samokat_rent_14: new Vector3Like(
      1992.130126953125,
      2519.59423828125,
      148.2756
    ),
  };

  export const GLOBAL_VARIABLES = {
    [`${BusinessType.SHAURMA}_DEFAULT_RADIUS`]: 3,

    [`${BusinessType.BARBER_SHOP}|1_BUSINESS_POS`]: new Vector3Like(
      -940,
      2729.781,
      414.531
    ),

    [`${BusinessType.BARBER_SHOP}|1_BUSINESS_UNLOAD_POS`]: new Vector3Like(
      -940,
      2729.781,
      414.531
    ),

    [`${BusinessType.MARKET24_SHOP}|1_BUSINESS_POS`]: new Vector3Like(
      1702.9603,
      2051.1557,
      148.4295
    ),
    [`${BusinessType.MARKET24_SHOP}|2_BUSINESS_POS`]: new Vector3Like(
      310.2074,
      3338.8508,
      148.2735
    ),
    [`${BusinessType.MARKET24_SHOP}|3_BUSINESS_POS`]: new Vector3Like(
      1574.742,
      2613.889,
      408.79
    ),
    [`${BusinessType.MARKET24_SHOP}|4_BUSINESS_POS`]: new Vector3Like(
      2558.859,
      2311.996,
      406.871
    ),

    [`${BusinessType.MARKET24_SHOP}|1_BUSINESS_UNLOAD_POS`]: new Vector3Like(
      -1008.21,
      2849,
      414.521
    ),
    [`${BusinessType.MARKET24_SHOP}|2_BUSINESS_UNLOAD_POS`]: new Vector3Like(
      -1004.83,
      2247.704,
      416.168
    ),
    [`${BusinessType.MARKET24_SHOP}|3_BUSINESS_UNLOAD_POS`]: new Vector3Like(
      1574.742,
      2613.889,
      408.79
    ),
    [`${BusinessType.MARKET24_SHOP}|4_BUSINESS_UNLOAD_POS`]: new Vector3Like(
      2558.859,
      2311.996,
      406.871
    ),

    [`${BusinessType.SHAURMA}|1_BUSINESS_POS`]: new Vector3Like(
      1828.884,
      1885.729,
      148.2765
    ), // -1778.704 2837.320 402.400

    [`${BusinessType.SHAURMA}|1_BUSINESS_UNLOAD_POS`]: new Vector3Like(
      -1778.704,
      2837.32,
      402.4
    ), // -1778.704 2837.320 402.400
    [`${BusinessType.SHAURMA}|2_BUSINESS_UNLOAD_POS`]: new Vector3Like(
      -1468.669,
      2416.145,
      409.706
    ), // -1468.669 2416.145 409.706
    [`${BusinessType.SHAURMA}|3_BUSINESS_UNLOAD_POS`]: new Vector3Like(
      -708.51,
      2497.094,
      417.796
    ), // -708.510 2497.094 417.796
    [`${BusinessType.SHAURMA}|4_BUSINESS_UNLOAD_POS`]: new Vector3Like(
      -839.3326,
      2044.575,
      411.806
    ), // -839.3326 2044.575 411.806
    [`${BusinessType.SHAURMA}|5_BUSINESS_UNLOAD_POS`]: new Vector3Like(
      306.321,
      2460.876,
      420.34
    ), // 306.321 2460.876 420.340
    [`${BusinessType.SHAURMA}|6_BUSINESS_UNLOAD_POS`]: new Vector3Like(
      1072.425,
      2343.586,
      410.674
    ), // 1072.425 2343.586 410.674
    [`${BusinessType.SHAURMA}|7_BUSINESS_UNLOAD_POS`]: new Vector3Like(
      1064.66,
      2636.206,
      409.297
    ), // 1064.66 2636.206 409.297
    [`${BusinessType.SHAURMA}|8_BUSINESS_UNLOAD_POS`]: new Vector3Like(
      2351.088,
      2281.126,
      407.073
    ), // 2351.088 2281.126 407.073

    [`${BusinessType.FILLING_STATION}|1_BUSINESS_POS`]: new Vector3Like(
      2318.2764,
      2094.9744,
      148.2926
    ), // -1414.284 2749.860 414.1399
    [`${BusinessType.FILLING_STATION}|2_BUSINESS_POS`]: new Vector3Like(
      757.5496,
      3150.1716,
      148.442
    ), // -268.990 2868.579 414.140

    [`${BusinessType.FILLING_STATION}|1_BUSINESS_UNLOAD_POS`]: new Vector3Like(
      -1414.284,
      2749.86,
      414.1399
    ), // -1414.284 2749.860 414.1399
    [`${BusinessType.FILLING_STATION}|2_BUSINESS_UNLOAD_POS`]: new Vector3Like(
      -268.99,
      2868.579,
      414.14
    ), // -268.990 2868.579 414.140
    [`${BusinessType.FILLING_STATION}|3_BUSINESS_UNLOAD_POS`]: new Vector3Like(
      1069.837,
      2601.475,
      409.296
    ), // 1069.837 2601.475 409.296

    [`${BusinessType.CLOTHES_SHOP}|1_BUSINESS_POS`]: new Vector3Like(
      1767.9859,
      2000.2581,
      148.4293
    ),
    [`${BusinessType.CLOTHES_SHOP}|1_BUSINESS_UNLOAD_POS`]: new Vector3Like(
      1707.1083984375,
      2031.17431640625,
      149.8386993408203
    ), // -794.608 2387.635 417.804

    [`${BusinessType.CAR_WASHING}|1_BUSINESS_POS`]: new Vector3Like(
      2336.194,
      2113.863,
      148.2926
    ), // 1245.529 2177.864 407.812
    [`${BusinessType.CAR_WASHING}|2_BUSINESS_POS`]: new Vector3Like(
      743.9879,
      3177.8989,
      148.4418
    ),

    [`${BusinessType.CAR_WASHING}|1_BUSINESS_UNLOAD_POS`]: new Vector3Like(
      1172.693,
      2508.389,
      410.039
    ),

    [`${BusinessType.GUN_SHOP}|1_BUSINESS_POS`]: new Vector3Like(
      1983.8315,
      2361.4458,
      148.4295
    ),

    [`${BusinessType.BARBER_SHOP}|1_STAND_POS_1`]: new Vector3Like(
      1637.6874,
      2500.9465,
      150.1347
    ),
    [`${BusinessType.BARBER_SHOP}|1_STAND_ROT_1`]: new Vector3Like(0, 0, -90),

    [`${JobNamespace.JobsTypes.GARBAGE_TRUCK_JOB}_point_color`]: {
      a: 255,
      r: 254,
      g: 154,
      b: 1,
    },

    [`${JobNamespace.JobsTypes.GARBAGE_TRUCK_JOB}_drop_1`]: new Vector3Like(
      2334.738,
      2108.548,
      407.263
    ), // 2334.738 2108.548 407.263

    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_color`]: {
      a: 255,
      r: 254,
      g: 154,
      b: 1,
    },

    house_yard_parking_point_color: {
      a: 255,
      r: 254,
      g: 154,
      b: 1,
    },

    fraction_parking_point_color: {
      a: 255,
      r: 254,
      g: 154,
      b: 1,
    },

    [`${BusinessType.MARKET24_SHOP}|1_HEADING`]: degToRad(-89),
    [`${BusinessType.MARKET24_SHOP}|2_HEADING`]: degToRad(-119),
    [`${BusinessType.MARKET24_SHOP}|3_HEADING`]: degToRad(-1),
    [`${BusinessType.MARKET24_SHOP}|4_HEADING`]: degToRad(29),

    [`${BusinessType.SHAURMA}|1_HEADING`]: degToRad(-76.3),
    [`${BusinessType.SHAURMA}|2_HEADING`]: degToRad(120),
    [`${BusinessType.SHAURMA}|3_HEADING`]: degToRad(-27.33),
    [`${BusinessType.SHAURMA}|4_HEADING`]: degToRad(144.48),
    [`${BusinessType.SHAURMA}|5_HEADING`]: degToRad(-157.92),
    [`${BusinessType.SHAURMA}|6_HEADING`]: degToRad(90),
    [`${BusinessType.SHAURMA}|7_HEADING`]: degToRad(174),
    [`${BusinessType.SHAURMA}|8_HEADING`]: degToRad(-158.4),

    [`vehicleShop|1_ENTRANCE`]: new Vector3Like(1458.6387, 2302.325, 148.5656), //1182.217 2507.097 411.037
    [`vehicleShop|1_INTERIOR`]: new Vector3Like(1463.9054, 2305.2534, 150.0531),
    [`vehicleShop|1_CAR_POS_1`]: new Vector3Like(
      1477.3785,
      2298.0136,
      150.8489
    ), // 539.726 2490.779 414.5
    [`vehicleShop|1_CAR_ROT_1`]: new Vector3Like(0, 0, 126.2034),
    [`vehicleShop|1_CHAR_POS_1`]: new Vector3Like(
      1463.9054,
      2305.2534,
      150.0531
    ),
    [`vehicleShop|1_TEST_DRIVE_POS`]: new Vector3Like(
      1448.2406,
      2287.1177,
      149.2678
    ),
    [`vehicleShop|1_TEST_DRIVE_ROT`]: new Vector3Like(0, 0, degToRad(-90)),

    [`${BusinessType.FILLING_STATION}|1_HEADING`]: degToRad(-121.043),
    [`${BusinessType.FILLING_STATION}|2_HEADING`]: degToRad(-121.04),
    [`${BusinessType.FILLING_STATION}|3_HEADING`]: degToRad(1),

    [`${BusinessType.FILLING_STATION}_base_color`]: {
      a: 255,
      r: 254,
      g: 154,
      b: 1,
    },

    [`${BusinessType.FILLING_STATION}|1_DISPENSER_1`]: new Vector3Like(
      2329.896,
      2097.853,
      147.8492
    ), //-1407.212 2756.757 414.134
    [`${BusinessType.FILLING_STATION}|1_DISPENSER_2`]: new Vector3Like(
      2324.6514,
      2094.2183,
      147.8492
    ),
    [`${BusinessType.FILLING_STATION}|1_DISPENSER_3`]: new Vector3Like(
      2335.7878,
      2089.645,
      147.8492
    ),
    [`${BusinessType.FILLING_STATION}|1_DISPENSER_4`]: new Vector3Like(
      2332.5278,
      2086.7686,
      147.8492
    ),
    [`${BusinessType.FILLING_STATION}|1_DISPENSER_5`]: new Vector3Like(
      2343.4897,
      2079.3152,
      147.8492
    ),
    [`${BusinessType.FILLING_STATION}|1_DISPENSER_6`]: new Vector3Like(
      2339.0164,
      2076.0381,
      147.8492
    ),

    [`${BusinessType.FILLING_STATION}|2_DISPENSER_1`]: new Vector3Like(
      778.4164,
      3166.4641,
      148.6052
    ), //-1407.212 2756.757 414.134
    [`${BusinessType.FILLING_STATION}|2_DISPENSER_2`]: new Vector3Like(
      777.2734,
      3161.8159,
      148.6048
    ),
    [`${BusinessType.FILLING_STATION}|2_DISPENSER_3`]: new Vector3Like(
      772.0339,
      3168.1062,
      148.6051
    ),
    [`${BusinessType.FILLING_STATION}|2_DISPENSER_4`]: new Vector3Like(
      771.1665,
      3163.4558,
      148.6057
    ),
    [`${BusinessType.FILLING_STATION}|2_DISPENSER_5`]: new Vector3Like(
      765.2938,
      3164.3459,
      148.6046
    ),
    [`${BusinessType.FILLING_STATION}|2_DISPENSER_6`]: new Vector3Like(
      766.3821,
      3169.1682,
      148.6044
    ),

    [`${BusinessType.FILLING_STATION}|3_DISPENSER_1`]: new Vector3Like(
      1037.761,
      2606.664,
      409.283
    ), //-1407.212 2756.757 414.134
    [`${BusinessType.FILLING_STATION}|3_DISPENSER_2`]: new Vector3Like(
      1041.809,
      2607.158,
      409.285
    ),
    [`${BusinessType.FILLING_STATION}|3_DISPENSER_3`]: new Vector3Like(
      1048.233,
      2607.499,
      409.284
    ),
    [`${BusinessType.FILLING_STATION}|3_DISPENSER_4`]: new Vector3Like(
      1052.155,
      2607.577,
      409.285
    ),
    [`${BusinessType.FILLING_STATION}|3_DISPENSER_5`]: new Vector3Like(
      1058.527,
      2607.926,
      409.286
    ),
    [`${BusinessType.FILLING_STATION}|3_DISPENSER_6`]: new Vector3Like(
      1062.403,
      2608.2,
      409.285
    ),

    [`${BusinessType.CLOTHES_SHOP}|1_STAND_POS_1`]: new Vector3Like(
      1757.8511,
      1990.3074,
      149.8233
    ), // -767.238 2399.115 417.841
    [`${BusinessType.CLOTHES_SHOP}|1_STAND_ROT_1`]: new Vector3Like(
      0,
      0,
      -64.4891
    ),
    [`${BusinessType.CLOTHES_SHOP}|1_STAND_POS_2`]: new Vector3Like(
      1762.8822021484375,
      1987.84716796875,
      149.82305908203125
    ),
    [`${BusinessType.CLOTHES_SHOP}|1_STAND_ROT_2`]: new Vector3Like(
      0,
      0,
      -1.686461091041565
    ),
    [`${BusinessType.CLOTHES_SHOP}|1_EXIT_1`]: new Vector3Like(
      -764.774,
      2406.14,
      417.841
    ),

    [`${BusinessType.CAR_WASHING}|1_PLACE_1`]: new Vector3Like(
      2335.2048,
      2120.6289,
      148.2927
    ), // 1237.417 2170.442 407.292
    [`${BusinessType.CAR_WASHING}|1_PLACE_2`]: new Vector3Like(
      738.9417,
      3172.9746,
      148.4419
    ),
    [`${BusinessType.CAR_WASHING}|1_PLACE_3`]: new Vector3Like(
      1224.125,
      2170.874,
      407.292
    ),
    [`${BusinessType.CAR_WASHING}|1_PLACE_4`]: new Vector3Like(
      1211.998,
      2171.159,
      407.292
    ),
    [`${BusinessType.CAR_WASHING}|1_PLACE_5`]: new Vector3Like(
      1205.486,
      2170.978,
      407.292
    ),
    [`${BusinessType.CAR_WASHING}|1_PLACE_6`]: new Vector3Like(
      1198.826,
      2171.106,
      407.292
    ),

    [`${BusinessType.CAR_WASHING}|1_FX_POS_1_1`]: new Vector3Like(
      1236.944,
      2171.593,
      413.292
    ),
    [`${BusinessType.CAR_WASHING}|1_FX_ROT_1_1`]: new Vector3Like(0, 180, 0),

    [`${BusinessType.CAR_WASHING}|1_FX_POS_2_1`]: new Vector3Like(
      1230.826,
      2171.744,
      413.292
    ),
    [`${BusinessType.CAR_WASHING}|1_FX_ROT_2_1`]: new Vector3Like(0, 180, 0),

    [`${BusinessType.CAR_WASHING}|1_FX_POS_3_1`]: new Vector3Like(
      1223.586,
      2171,
      413.292
    ),
    [`${BusinessType.CAR_WASHING}|1_FX_ROT_3_1`]: new Vector3Like(0, 180, 0),

    [`${BusinessType.CAR_WASHING}|1_FX_POS_4_1`]: new Vector3Like(
      1212.133,
      2170.958,
      413.292
    ),
    [`${BusinessType.CAR_WASHING}|1_FX_ROT_4_1`]: new Vector3Like(0, 180, 0),

    [`${BusinessType.CAR_WASHING}|1_FX_POS_5_1`]: new Vector3Like(
      1205.527,
      2170.942,
      413.292
    ),
    [`${BusinessType.CAR_WASHING}|1_FX_ROT_5_1`]: new Vector3Like(0, 180, 0),

    [`${BusinessType.CAR_WASHING}|1_FX_POS_6_1`]: new Vector3Like(
      1198.948,
      2171.074,
      413.292
    ),
    [`${BusinessType.CAR_WASHING}|1_FX_ROT_6_1`]: new Vector3Like(0, 180, 0),

    ["hospital_healing_zone"]: new Vector3Like(1367.0272, 1695.8876, 142.5312),

    [`${BusinessType.CAR_WASHING}_base_color`]: {
      a: 255,
      r: 254,
      g: 154,
      b: 1,
    },

    [`${JobNamespace.JobsTypes.LOADER_JOB}_base_color`]: {
      a: 255,
      r: 254,
      g: 154,
      b: 1,
    },
    [`${JobNamespace.JobsTypes.LOADER_JOB}_base_colshape_type`]: 1,
    [`${JobNamespace.JobsTypes.LOADER_JOB}_Point_Pos_1`]: new Vector3Like(
      1813.6067,
      1831.2418,
      148.2813
    ), //-1792.583 2856.877 403.400
    // [`${JobNamespace.JobsTypes.LOADER_JOB}_Point_Pos_2`]: new Vector3Like(-1802.472, 2854.529, 402.4),
    [`${JobNamespace.JobsTypes.LOADER_JOB}_Point_Pos_3`]: new Vector3Like(
      1859.8812,
      1835.9407,
      148.28
    ),
    [`${JobNamespace.JobsTypes.LOADER_JOB}_Point_Pos_4`]: new Vector3Like(
      1750.9331,
      1832.9358,
      148.2802
    ),

    [`auto_schoole|1_COLSHAPE_1`]: new Vector3Like(
      1545.0173,
      1798.8414,
      148.9632
    ), // 1279.886 2500.267 408.857
    [`auto_schoole|1_COLSHAPE_2`]: new Vector3Like(
      1542.7258,
      1798.1287,
      148.981
    ),

    [`healing_spot|1_COLSHAPE_1`]: new Vector3Like(
      1351.2914,
      1719.0789,
      149.1169
    ), // 1387.53 2740.92 408.67
    [`healing_spot|1_COLSHAPE_2`]: new Vector3Like(
      1352.1484,
      1716.3826,
      149.1169
    ),
    [`healing_spot|1_COLSHAPE_3`]: new Vector3Like(
      1352.8278,
      1713.8834,
      149.1169
    ),
    [`healing_spot|1_COLSHAPE_4`]: new Vector3Like(
      1358.3232,
      1720.9534,
      149.1169
    ),
    [`healing_spot|1_COLSHAPE_5`]: new Vector3Like(
      1358.6979,
      1718.3778,
      149.1169
    ),
    [`healing_spot|1_COLSHAPE_6`]: new Vector3Like(
      1359.4967,
      1715.682,
      149.1169
    ),

    [`${BusinessType.BARBER_SHOP}_blip_name`]: "Барбер",
    [`${BusinessType.BARBER_SHOP}_blip_sprite`]: 71,
    [`${BusinessType.BARBER_SHOP}_blip_color`]: BlipColor.LightBrown,

    [`${BusinessType.CAR_WASHING}_blip_name`]: "Автомойка",
    [`${BusinessType.CAR_WASHING}_blip_sprite`]: 100,
    [`${BusinessType.CAR_WASHING}_blip_color`]: BlipColor.DarkCyan,

    [`${BusinessType.CLOTHES_SHOP}_blip_name`]: "ЦУМ",
    [`${BusinessType.CLOTHES_SHOP}_blip_sprite`]: 73,
    [`${BusinessType.CLOTHES_SHOP}_blip_color`]: BlipColor.DarkOrange,

    [`${BusinessType.MARKET24_SHOP}_blip_name`]: "Магазин 24/7",
    [`${BusinessType.MARKET24_SHOP}_blip_sprite`]: 52,
    [`${BusinessType.MARKET24_SHOP}_blip_color`]: BlipColor.LemonGreen,

    [`${BusinessType.FILLING_STATION}_blip_name`]: "Запрвка",
    [`${BusinessType.FILLING_STATION}_blip_sprite`]: 361,
    [`${BusinessType.FILLING_STATION}_blip_color`]: BlipColor.BlizzardBlue,

    [`${BusinessType.GUN_SHOP}_blip_name`]: "Магазин оружия",
    [`${BusinessType.GUN_SHOP}_blip_sprite`]: 567,
    [`${BusinessType.GUN_SHOP}_blip_color`]: BlipColor.LightRed,

    [`${BusinessType.SHAURMA}_blip_name`]: "Шаурма",
    [`${BusinessType.SHAURMA}_blip_sprite`]: 889,
    [`${BusinessType.SHAURMA}_blip_color`]: BlipColor.DeepRed,

    [`vehicleShop|blip_name`]: "Автосалон",
    [`vehicleShop|blip_sprite`]: 825,
    [`vehicleShop|blip_color`]: BlipColor.Violet,

    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_blip_name`]:
      "Работа водителя автобуса",
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_blip_sprite`]: 513,
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_blip_color`]: BlipColor.Gold,

    [`${JobNamespace.JobsTypes.BRICK_JOB}_blip_name`]: "Работа каменьшика",

    [`${JobNamespace.JobsTypes.COURIER_JOB}_blip_name`]: "Работа курьера",
    [`${JobNamespace.JobsTypes.COURIER_JOB}_blip_sprite`]: 888,
    [`${JobNamespace.JobsTypes.COURIER_JOB}_blip_color`]:
      BlipColor.MulberryPink,

    [`${JobNamespace.JobsTypes.EXPEDITOR_JOB}_blip_name`]: "Работа экспедитора",
    [`${JobNamespace.JobsTypes.EXPEDITOR_JOB}_blip_sprite`]: 67,
    [`${JobNamespace.JobsTypes.EXPEDITOR_JOB}_blip_color`]: BlipColor.White,

    [`${JobNamespace.JobsTypes.GARBAGE_TRUCK_JOB}_blip_name`]:
      "Работа мусорщика",
    [`${JobNamespace.JobsTypes.GARBAGE_TRUCK_JOB}_blip_sprite`]: 318,
    [`${JobNamespace.JobsTypes.GARBAGE_TRUCK_JOB}_blip_color`]:
      BlipColor.ForestGreen,

    [`${JobNamespace.JobsTypes.GARBAGE_TRUCK_JOB}_colshape_blip_name`]:
      "Ближайшая мусорка",
    [`${JobNamespace.JobsTypes.GARBAGE_TRUCK_JOB}_colshape_blip_sprite`]: 5,
    [`${JobNamespace.JobsTypes.GARBAGE_TRUCK_JOB}_colshape_blip_color`]:
      BlipColor.DarkOrange,

    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_colshape_blip_name`]:
      "Следующая точка маршрута",
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_colshape_blip_sprite`]: 5,
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_colshape_blip_color`]:
      BlipColor.DarkOrange,

    [`${JobNamespace.JobsTypes.EXPEDITOR_JOB}_load_colshape_blip_name`]:
      "Точка заггрузки",
    [`${JobNamespace.JobsTypes.EXPEDITOR_JOB}_load_colshape_blip_sprite`]: 5,
    [`${JobNamespace.JobsTypes.EXPEDITOR_JOB}_load_colshape_blip_color`]:
      BlipColor.DarkOrange,

    [`${JobNamespace.JobsTypes.EXPEDITOR_JOB}_load_off_colshape_blip_name`]:
      "Точка разгрузки",
    [`${JobNamespace.JobsTypes.EXPEDITOR_JOB}_load_off_colshape_blip_sprite`]: 5,
    [`${JobNamespace.JobsTypes.EXPEDITOR_JOB}_load_off_colshape_blip_color`]:
      BlipColor.DarkOrange,

    [`${JobNamespace.JobsTypes.COURIER_JOB}_colshape_blip_name`]:
      "Следующий адрес доставки",
    [`${JobNamespace.JobsTypes.COURIER_JOB}_colshape_blip_sprite`]: 5,
    [`${JobNamespace.JobsTypes.COURIER_JOB}_colshape_blip_color`]:
      BlipColor.DarkOrange,

    [`${JobNamespace.JobsTypes.LOADER_JOB}_blip_name`]: "Работа грузчика",
    [`${JobNamespace.JobsTypes.LOADER_JOB}_blip_sprite`]: 911,
    [`${JobNamespace.JobsTypes.LOADER_JOB}_blip_color`]: BlipColor.OracleBlue,

    [`${JobNamespace.JobsTypes.LUMBER_JOB}_blip_name`]: "Работа дравосека",
    [`${JobNamespace.JobsTypes.MEDIC_JOB}_blip_name`]: "Работа медика",
    [`${JobNamespace.JobsTypes.TAXI_JOB}_blip_name`]: "Работа таксиста",

    [`jail|1_POSITION`]: new Vector3Like(-1450.394, 2568.213, 410.07),
    [`jail|2_POSITION`]: new Vector3Like(-1454.929, 2565.523, 410.07),

    ["jaildays|warns"]: 10,

    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}|vehicle_pos`]: new Vector3Like(
      -627.489,
      2631.903,
      416.892
    ),
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}|vehicle_rot`]: new Vector3Like(
      0,
      0,
      -84.98
    ),
    house_building_blip_pos_1: new Vector3Like(2339.2978, 1938.9971, 216.7773),
    house_building_blip_pos_2: new Vector3Like(2082.8801, 1769.241, 213.5517),
    hospital_blip_pos_1: new Vector3Like(1338.5546, 1709.7452, 173.0356),
    autoshop_blip_pos_1: new Vector3Like(1467.4735, 2300.5776, 157.0808),
    bank_blip_pos_1: new Vector3Like(2002.21789, 2075.3696, 150.5872),
  };

  export const JOBS_CONFIG = {
    // EXPEDITOR
    [`${JobNamespace.JobsTypes.EXPEDITOR_JOB}_car_model`]: "mule3",
    // Маршрут мусоровозки

    [`${JobNamespace.JobsTypes.GARBAGE_TRUCK_JOB}_car_model`]: "trash",
    [`${JobNamespace.JobsTypes.GARBAGE_TRUCK_JOB}_bin_1`]: {
      stop: new Vector3Like(1047.7663, 1830.8541, 149.3996),
      takeTrash: new Vector3Like(1054.1385, 1832.4437, 148.1736),
      stopType: JobNamespace.EGarbagePointType.stop,
      takeTrashType: JobNamespace.EGarbagePointType.takeTrash,
    } satisfies JobNamespace.IGarbagePoint,
    [`${JobNamespace.JobsTypes.GARBAGE_TRUCK_JOB}_bin_2`]: {
      stop: new Vector3Like(1626.016, 2459.223, 408.073),
      takeTrash: new Vector3Like(1620.1, 2466.737, 407.9),
      stopType: JobNamespace.EGarbagePointType.stop,
      takeTrashType: JobNamespace.EGarbagePointType.takeTrash,
    } satisfies JobNamespace.IGarbagePoint,
    [`${JobNamespace.JobsTypes.GARBAGE_TRUCK_JOB}_bin_3`]: {
      stop: new Vector3Like(1706.398, 2533.052, 408.076),
      takeTrash: new Vector3Like(1711.278, 2524.341, 407.886),
      stopType: JobNamespace.EGarbagePointType.stop,
      takeTrashType: JobNamespace.EGarbagePointType.takeTrash,
    } satisfies JobNamespace.IGarbagePoint,
    [`${JobNamespace.JobsTypes.GARBAGE_TRUCK_JOB}_bin_4`]: {
      stop: new Vector3Like(-898.993, 2624.344, 414.727),
      takeTrash: new Vector3Like(-891.845, 2616.747, 414.59),
      stopType: JobNamespace.EGarbagePointType.stop,
      takeTrashType: JobNamespace.EGarbagePointType.takeTrash,
    } satisfies JobNamespace.IGarbagePoint,
    [`${JobNamespace.JobsTypes.GARBAGE_TRUCK_JOB}_bin_5`]: {
      stop: new Vector3Like(-977.705, 2676.875, 414.727),
      takeTrash: new Vector3Like(-982.381, 2665.057, 414.562),
      stopType: JobNamespace.EGarbagePointType.stop,
      takeTrashType: JobNamespace.EGarbagePointType.takeTrash,
    } satisfies JobNamespace.IGarbagePoint,
    [`${JobNamespace.JobsTypes.GARBAGE_TRUCK_JOB}_bin_6`]: {
      stop: new Vector3Like(-1132.23, 2446.422, 414.726),
      takeTrash: new Vector3Like(-1131.712, 2459.775, 414.545),
      stopType: JobNamespace.EGarbagePointType.stop,
      takeTrashType: JobNamespace.EGarbagePointType.takeTrash,
    } satisfies JobNamespace.IGarbagePoint,
    [`${JobNamespace.JobsTypes.GARBAGE_TRUCK_JOB}_bin_7`]: {
      stop: new Vector3Like(-1082.388, 2476.18, 414.722),
      takeTrash: new Vector3Like(-1073.584, 2476.362, 414.328),
      stopType: JobNamespace.EGarbagePointType.stop,
      takeTrashType: JobNamespace.EGarbagePointType.takeTrash,
    } satisfies JobNamespace.IGarbagePoint,
    [`${JobNamespace.JobsTypes.GARBAGE_TRUCK_JOB}_bin_8`]: {
      stop: new Vector3Like(-710.098, 2761.9, 414.695),
      takeTrash: new Vector3Like(-716.637, 2740.512, 414.509),
      stopType: JobNamespace.EGarbagePointType.stop,
      takeTrashType: JobNamespace.EGarbagePointType.takeTrash,
    } satisfies JobNamespace.IGarbagePoint,
    [`${JobNamespace.JobsTypes.GARBAGE_TRUCK_JOB}_bin_9`]: {
      stop: new Vector3Like(-790.071, 2801.394, 414.694),
      takeTrash: new Vector3Like(-783.887, 2799.023, 414.527),
      stopType: JobNamespace.EGarbagePointType.stop,
      takeTrashType: JobNamespace.EGarbagePointType.takeTrash,
    } satisfies JobNamespace.IGarbagePoint,
    [`${JobNamespace.JobsTypes.GARBAGE_TRUCK_JOB}_bin_10`]: {
      stop: new Vector3Like(1073.761, 2722.196, 406.319),
      takeTrash: new Vector3Like(1077.991, 2715.557, 406.123),
      stopType: JobNamespace.EGarbagePointType.stop,
      takeTrashType: JobNamespace.EGarbagePointType.takeTrash,
    } satisfies JobNamespace.IGarbagePoint,
    [`${JobNamespace.JobsTypes.GARBAGE_TRUCK_JOB}_bin_11`]: {
      stop: new Vector3Like(1131.355, 2801.788, 406.306),
      takeTrash: new Vector3Like(1124.987, 2798.779, 406.115),
      stopType: JobNamespace.EGarbagePointType.stop,
      takeTrashType: JobNamespace.EGarbagePointType.takeTrash,
    } satisfies JobNamespace.IGarbagePoint,
    [`${JobNamespace.JobsTypes.GARBAGE_TRUCK_JOB}_bin_12`]: {
      stop: new Vector3Like(1664.734, 2279.663, 407.965),
      takeTrash: new Vector3Like(1670.661, 2275.879, 407.779),
      stopType: JobNamespace.EGarbagePointType.stop,
      takeTrashType: JobNamespace.EGarbagePointType.takeTrash,
    } satisfies JobNamespace.IGarbagePoint,
    [`${JobNamespace.JobsTypes.GARBAGE_TRUCK_JOB}_bin_13`]: {
      stop: new Vector3Like(1681.248, 2312.706, 407.97),
      takeTrash: new Vector3Like(1676.52, 2307.998, 407.802),
      stopType: JobNamespace.EGarbagePointType.stop,
      takeTrashType: JobNamespace.EGarbagePointType.takeTrash,
    } satisfies JobNamespace.IGarbagePoint,
    [`${JobNamespace.JobsTypes.GARBAGE_TRUCK_JOB}_bin_14`]: {
      stop: new Vector3Like(1728.289, 2375.618, 407.955),
      takeTrash: new Vector3Like(1724.644, 2379.625, 407.803),
      stopType: JobNamespace.EGarbagePointType.stop,
      takeTrashType: JobNamespace.EGarbagePointType.takeTrash,
    } satisfies JobNamespace.IGarbagePoint,

    [`${JobNamespace.JobsTypes.COURIER_JOB}_base_color`]: {
      a: 255,
      r: 254,
      g: 154,
      b: 1,
    },
    [`${JobNamespace.JobsTypes.COURIER_JOB}_list_1`]: new Vector3Like(
      716.7781,
      5107.5488,
      148.9037
    ), // -354.676 2759.270 415.677
    [`${JobNamespace.JobsTypes.EXPEDITOR_JOB}_load`]: new Vector3Like(
      1162.5089,
      1826.0928,
      148.2735
    ), // -354.676 2759.270 415.677
    [`${JobNamespace.JobsTypes.EXPEDITOR_JOB}_load_2`]: new Vector3Like(
      1158.275,
      1826.4542,
      148.2735
    ),
    [`${JobNamespace.JobsTypes.EXPEDITOR_JOB}_load_3`]: new Vector3Like(
      1154.8476,
      1826.3876,
      149.2735
    ),
    [`${JobNamespace.JobsTypes.EXPEDITOR_JOB}_load_off`]: new Vector3Like(
      1888.8811,
      2207.7834,
      149.4293
    ),
    // Маршрут курьер 1
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_1_1`]: new Vector3Like(
      361.8966,
      5019.604,
      148.2733
    ), // -637.005 1873.515 410.451
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_1_2`]: new Vector3Like(
      361.4338,
      5097.395,
      148.2736
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_1_3`]: new Vector3Like(
      281.6228,
      5058.29,
      148.275
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_1_4`]: new Vector3Like(
      200.6151,
      5009.2651,
      148.2736
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_1_5`]: new Vector3Like(
      245.2433,
      4851.209,
      148.2736
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_1_6`]: new Vector3Like(
      199.7613,
      4745.9224,
      148.2738
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_1_7`]: new Vector3Like(
      314.86,
      4714.8516,
      148.2736
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_1_8`]: new Vector3Like(
      341.262,
      4716.645,
      148.2736
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_1_9`]: new Vector3Like(
      666.129,
      4886.3628,
      148.2735
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_1_10`]: new Vector3Like(
      693.6818,
      4908.2266,
      148.2733
    ),
    // Маршрут курьер 2
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_2_1`]: new Vector3Like(
      674.229,
      2609.696,
      412.901
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_2_2`]: new Vector3Like(
      820.562,
      2763.534,
      407.464
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_2_3`]: new Vector3Like(
      1108.671,
      2785.671,
      411.651
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_2_4`]: new Vector3Like(
      1110.931,
      2788.688,
      416.023
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_2_5`]: new Vector3Like(
      1178.922,
      2711.932,
      407.335
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_2_6`]: new Vector3Like(
      1176.55,
      2700.979,
      416.097
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_2_7`]: new Vector3Like(
      1182.122,
      2707.835,
      420.467
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_2_8`]: new Vector3Like(
      1076.885,
      2692.768,
      411.697
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_2_9`]: new Vector3Like(
      1076.89,
      2698.982,
      416.066
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_2_10`]: new Vector3Like(
      1087.99,
      2695.887,
      420.446
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_2_11`]: new Vector3Like(
      1181.462,
      2781.558,
      420.443
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_2_12`]: new Vector3Like(
      2269.474,
      2516.416,
      407.074
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_2_13`]: new Vector3Like(
      2430.12,
      2349.196,
      408.048
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_2_14`]: new Vector3Like(
      2551.902,
      2625.103,
      407.074
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_2_15`]: new Vector3Like(
      2401.164,
      2583.983,
      407.239
    ),

    // Маршрут курьер 3
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_3_1`]: new Vector3Like(
      451.43,
      2716.033,
      416.216
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_3_2`]: new Vector3Like(
      470.989,
      2570.876,
      416.218
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_3_3`]: new Vector3Like(
      692.087,
      2242.733,
      413.771
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_3_4`]: new Vector3Like(
      1131.332,
      2275.213,
      408.618
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_3_5`]: new Vector3Like(
      1349.66,
      2377.831,
      410.647
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_3_6`]: new Vector3Like(
      1773.797,
      2285.415,
      413.313
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_3_7`]: new Vector3Like(
      1771.569,
      2291.842,
      422.059
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_3_8`]: new Vector3Like(
      1653.961,
      2257.462,
      408.971
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_3_9`]: new Vector3Like(
      1654.197,
      2257.915,
      417.721
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_3_10`]: new Vector3Like(
      1655.167,
      2252.896,
      422.103
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_3_11`]: new Vector3Like(
      1633.784,
      2509.362,
      413.434
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_3_12`]: new Vector3Like(
      1645.061,
      2506.995,
      417.811
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_3_13`]: new Vector3Like(
      1699.241,
      2569.954,
      417.809
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_3_14`]: new Vector3Like(
      1690.374,
      2572.691,
      422.183
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_3_15`]: new Vector3Like(
      1609.56,
      2572.093,
      409.057
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_3_16`]: new Vector3Like(
      1618.918,
      2569.722,
      413.432
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_3_17`]: new Vector3Like(
      1616.349,
      2572.613,
      417.805
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_3_18`]: new Vector3Like(
      1195.854,
      2586.708,
      410.29
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_3_19`]: new Vector3Like(
      832.518,
      2468.217,
      414.325
    ),
    [`${JobNamespace.JobsTypes.COURIER_JOB}_point_3_20`]: new Vector3Like(
      338.136,
      2486.338,
      420.34
    ),

    // Маршрут автобус 1
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_1`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(445.2413, 3291.9673, 147.3282), // 148.8282 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_2`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(401.1383, 3279.3486, 147.3011), // 148.8011 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_3`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(368.9702, 3301.0527, 147.3187), // 148.8187 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_4`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(365.9284, 3357.5078, 147.3491), // 148.8491 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_5`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(388.6324, 3461.5347, 147.3278), // 148.8278 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_6`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(402.2234, 3527.1052, 147.3289), // 148.8289 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_7`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(339.2196, 3554.5962, 147.3496), // 148.8496 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_8`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(312.8397, 3611.6514, 147.3144), // 148.8144 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_9`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(277.1605, 3585.7168, 147.3283), // 148.8283 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_10`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(212.6083, 3607.8088, 147.3185), // 148.8185 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_11`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(120.5298, 3506.1387, 147.3126), // 148.8126 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_12`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(75.5416, 3442.9504, 147.3144), // 148.8144 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_13`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(46.3813, 3441.4114, 147.3102), // 148.8102 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_14`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(-88.0092, 3546.2278, 147.3024), // 148.8024 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_15`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(-162.6474, 3617.7341, 147.3133), // 148.8133 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_16`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(-228.8363, 3715.4734, 147.316), // 148.8160 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_17`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(-273.2574, 3795.7039, 147.3132), // 148.8132 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_18`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(-293.3645, 3851.7344, 147.3317), // 148.8317 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_19`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(-329.5333, 4054.9224, 147.3031), // 148.8031 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_20`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(-334.8589, 4231.3794, 147.3027), // 148.8027 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_21`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(-333.7453, 4325.0771, 147.3179), // 148.8179 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_22`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(-312.1615, 4520.9634, 147.3116), // 148.8116 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_23`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(-265.6002, 4641.6411, 147.3207), // 148.8207 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_24`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(-81.8961, 4881.3027, 147.3146), // 148.8146 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_25`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(67.5216, 4982.269, 147.3143), // 148.8143 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_26`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(165.9129, 5041.3257, 147.315), // 148.8150 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_27`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(324.2937, 5125.0107, 147.3193), // 148.8193 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_28`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(526.3898, 5132.6245, 147.3141), // 148.8141 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_29`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(746.9078, 5123.0493, 147.3348), // 148.8348 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_30`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(845.9297, 5111.7368, 147.3186), // 148.8186 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_31`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(887.7341, 5020.2563, 147.3241), // 148.8241 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_32`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(926.0585, 4799.6274, 140.6448), // 142.1448 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_33`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(1035.5425, 4537.0054, 140.6428), // 142.1428 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_34`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(1155.7412, 4307.2178, 140.6406), // 142.1406 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_35`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(1299.833, 4089.0493, 147.4765), // 148.9765 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_36`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(1299.8333, 4089.0474, 147.4732), // 148.9732 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_37`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(1314.86, 4035.6516, 147.3199), // 148.8199 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_38`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(1340.401, 3789.0227, 147.322), // 148.8220 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_39`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(1346.6495, 3673.312, 147.329), // 148.8290 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_40`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(1309.4807, 3519.3328, 147.316), // 148.8160 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_41`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(1159.226, 3510.1929, 147.3293), // 148.8293 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_42`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(1008.2269, 3509.417, 147.3243), // 148.8243 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_43`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(1008.0709, 3328.917, 147.3232), // 148.8232 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_44`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(1014.2304, 3225.0874, 147.3165), // 148.8165 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_45`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(865.2888, 3201.2664, 147.3161), // 148.8161 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_46`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(689.2264, 3233.7427, 147.3025), // 148.8025 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_47`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(582.6334, 3251.0476, 147.323), // 148.8230 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_48`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(473.6233, 3263.4954, 147.3234), // 148.8234 - 1.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_1_49`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(461.8389, 3298.1833, 147.3197), // 148.8197 - 1.5
    },

    // Маршрут автобус 2
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_2_1`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(445.2413, 3291.9673, 147.8282), // 148.3282 - 0.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_2_2`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(401.1383, 3279.3486, 147.8011), // 148.3011 - 0.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_2_3`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(368.9702, 3301.0527, 147.8187), // 148.3187 - 0.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_2_4`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(366.2954, 3360.7864, 147.8123), // 148.3123 - 0.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_2_5`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(417.0984, 3367.8333, 147.8195), // 148.3195 - 0.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_2_6`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(528.9196, 3333.5688, 147.8164), // 148.3164 - 0.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_2_7`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(567.3483, 3364.2141, 147.8251), // 148.3251 - 0.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_2_8`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(607.9689, 3375.5354, 147.8168), // 148.3168 - 0.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_2_9`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(638.9578, 3426.1873, 147.8174), // 148.3174 - 0.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_2_10`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(565.5615, 3453.5154, 147.8185), // 148.3185 - 0.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_2_11`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(603.3677, 3503.5898, 147.8168), // 148.3168 - 0.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_2_12`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(648.2963, 3594.4358, 147.8183), // 148.3183 - 0.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_2_13`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(699.5151, 3607.9517, 147.8247), // 148.3247 - 0.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_2_14`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(771.7465, 3605.5645, 147.8184), // 148.3184 - 0.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_2_15`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(957.5002, 3630.5547, 147.8197), // 148.3197 - 0.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_2_16`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(1118.6755, 3635.4226, 147.8199), // 148.3199 - 0.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_2_17`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(1321.5784, 3647.9094, 147.8137), // 148.3137 - 0.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_2_18`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(1351.668, 3712.3433, 147.818), // 148.318 - 0.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_2_19`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(1341.0842, 3822.082, 147.8264), // 148.3264 - 0.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_2_20`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(1317.4994, 4049.3801, 147.806), // 148.306 - 0.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_2_21`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(1143.5466, 4338.0132, 141.1453), // 141.6453 - 0.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_2_22`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(1032.3268, 4552.4526, 141.1399), // 141.6399 - 0.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_2_23`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(888.0529, 5054.2637, 147.8125), // 148.3125 - 0.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_2_24`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(746.2692, 5145.0488, 147.7948), // 148.2948 - 0.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_2_25`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(314.6495, 5144.2173, 147.8139), // 148.3139 - 0.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_2_26`]: {
      type: JobNamespace.EAutobusPointType.follow,
      position: new Vector3Like(-147.7444, 4849.7554, 147.8142), // 148.3142 - 0.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_2_27`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(-353.625, 4380.729, 147.8168), // 148.3168 - 0.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_2_28`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(-289.6249, 3778.0276, 147.8109), // 148.3109 - 0.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_2_29`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(59.042, 3405.1545, 147.8145), // 148.3145 - 0.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_2_30`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(341.1134, 3258.3044, 147.8211), // 148.3211 - 0.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_2_31`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(355.1786, 3307.7351, 147.8174), // 148.3174 - 0.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_2_32`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(414.7147, 3317.8831, 147.8151), // 148.3151 - 0.5
    },
    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_point_2_33`]: {
      type: JobNamespace.EAutobusPointType.stop,
      position: new Vector3Like(445.2413, 3291.9673, 147.8282), // 148.3282 - 0.5
    },

    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_car_model`]: "kamaz6282ebus",
    [`default_impound_time`]: 60000,
    ["expeditor_impound_time"]: 300000,

    [`${JobNamespace.JobsTypes.AUTOBUS_JOB}_job_list`]: {
      1: {
        path: "Маршрут 1",
        price: 15000,
        amount: 49,
      },
      // 2: {
      //   path: 'Маршрут 2',
      //   price: 4700,
      //   amount: 15,
      // },
    },
    [`${JobNamespace.JobsTypes.GARBAGE_TRUCK_JOB}_trunk`]: VehicleModel.trash,
    [`${JobNamespace.JobsTypes.GARBAGE_TRUCK_JOB}_job`]: 8000,
    [`${JobNamespace.JobsTypes.LOADER_JOB}_job`]: 325,
    [`${JobNamespace.JobsTypes.COURIER_JOB}_job_list`]: {
      1: {
        path: "Маршрут 1",
        price: 3800,
        amount: 10,
      },
      // 2: {
      //   path: 'Маршрут 2',
      //   price: 16950,
      //   amount: 15,
      // },
      // 3: {
      //   path: 'Маршрут 3',
      //   price: 25900,
      //   amount: 20,
      // },
    },
  };
}

