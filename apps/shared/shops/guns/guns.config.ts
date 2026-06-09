import { itemsImagesConfig, itemsInfo, itemsPrices } from '@shared/inventory/inventory.config';
import { EItemType } from '@shared/inventory/inventory.const';
import { ShopCategories, ShopCategoriesNames } from '../shop.consts';

export const gunConfig = {
  market: {
    categories: [
      {
        label: ShopCategoriesNames[ShopCategories.all],
        category: ShopCategories.all,
        icon: 'gun/all.svg',
      },
      {
        label: ShopCategoriesNames[ShopCategories.pistol],
        category: ShopCategories.pistol,
        icon: 'gun/pistols.svg',
      },
      {
        label: ShopCategoriesNames[ShopCategories.shotguns],
        category: ShopCategories.shotguns,
        icon: 'gun/shotguns.svg',
      },
      {
        label: ShopCategoriesNames[ShopCategories.assault_rifle],
        category: ShopCategories.assault_rifle,
        icon: 'gun/automates.svg',
      },
      {
        label: ShopCategoriesNames[ShopCategories.rifles],
        category: ShopCategories.rifles,
        icon: 'gun/rifles.svg',
      },
      {
        label: ShopCategoriesNames[ShopCategories.amo],
        category: ShopCategories.amo,
        icon: 'gun/ammo.svg',
      },
      {
        label: ShopCategoriesNames[ShopCategories.other],
        category: ShopCategories.other,
        icon: 'gun/other.svg',
      },
    ],
    logo: 'gun-store-logo.png',
    colorSchema: { main: '#BF2026' },
  },
  // items: [
  //   ...[
  //     EItemType.weapon_knife,
  //     EItemType.weapon_bat,
  //     EItemType.weapon_crowbar,
  //     EItemType.weapon_knuckle,
  //     EItemType.weapon_pistol50,
  //     EItemType.weapon_pistolxm3,
  //     EItemType.weapon_combatpistol,
  //     EItemType.weapon_pistol_mk2,
  //     EItemType.weapon_ceramicpistol,
  //     EItemType.weapon_snspistol_mk2,
  //     EItemType.weapon_heavypistol,
  //     EItemType.weapon_snspistol,
  //     EItemType.weapon_vintagepistol,
  //     EItemType.weapon_revolver,
  //     EItemType.weapon_musket,
  //     EItemType.weapon_pumpshotgun_mk2,
  //     EItemType.weapon_pumpshotgun,
  //     EItemType.weapon_sawnoffshotgun,
  //     EItemType.weapon_combatpdw,
  //     EItemType.weapon_tecpistol,
  //     EItemType.weapon_smg_mk2,
  //     EItemType.weapon_microsmg,
  //     EItemType.weapon_machinepistol,
  //     EItemType.weapon_minismg,
  //     EItemType.weapon_specialcarbine,
  //     EItemType.weapon_carbinerifle,
  //     EItemType.weapon_tacticalrifle,
  //     EItemType.weapon_bullpuprifle,
  //     EItemType.weapon_assaultrifle,
  //     EItemType.weapon_militaryrifle,
  //     EItemType.weapon_compactrifle,
  //     EItemType.bulletprof_vest,
  //   ].map((v) => ({
  //     image: itemsImagesConfig[v],
  //     emitId: v,
  //     title: itemsInfo[v]["title"],
  //     price: itemsPrices[v],
  //     description: itemsInfo[v]["description"],
  //     category: itemsShopCategory[v],
  //   })),
  //   ...[
  //     EItemType.ammo_pistol,
  //     EItemType.ammo_shotgun,
  //     EItemType.ammo_rifle,
  //   ].map((v) => ({
  //     image: itemsImagesConfig[v],
  //     emitId: v,
  //     title: itemsInfo[v]["title"],
  //     price: itemsPrices[v],
  //     description: itemsInfo[v]["description"],
  //     category: itemsShopCategory[v],
  //     count: 50,
  // })),
  // ],
};
