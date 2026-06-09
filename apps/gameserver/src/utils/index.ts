// // import { CarFabric } from '@server/fabrics/fabCars';
// // import { ColshaperFab } from '@server/fabrics/fabColshape';
// import moment from "moment";

// /**
//  * Расстояние между двумя точками
//  * @param vector1 координаты первой точки
//  * @param vector2 координаты второй точки
//  * @returns
//  */
// export function distance2d(vector1: Vector3, vector2: Vector3): number {
//   return Math.sqrt(
//     Math.pow(vector1.x - vector2.x, 2) + Math.pow(vector1.y - vector2.y, 2)
//   );
// }

// export function isFloat(payment: number) {
//   if (typeof payment !== "number" || isNaN(payment) === true) return false;
//   if (payment % 1 === 0) return false;
//   return true;
// }

// export function minMaxBetween(n: number, min: number, max: number) {
//   return Math.max(Math.min(n, max), min);
// }

// export function deepClone(obj, hash = new WeakMap()) {
//   if (obj === null || typeof obj !== "object") {
//     return obj;
//   }

//   if (hash.has(obj)) {
//     return hash.get(obj);
//   }

//   let clone;
//   if (Array.isArray(obj)) {
//     clone = [];
//   } else if (obj instanceof Date) {
//     clone = new Date(obj);
//   } else if (obj instanceof RegExp) {
//     clone = new RegExp(obj);
//   } else {
//     clone = Object.create(Object.getPrototypeOf(obj));
//   }

//   hash.set(obj, clone);

//   for (const key of Object.keys(obj)) {
//     clone[key] = deepClone(obj[key], hash);
//   }

//   return clone;
// }

// export function debounceFor(callback: () => void, time: number): Promise<void> {
//   return new Promise((res) => {
//     const timeout = setTimeout(() => {
//       callback();

//       clearTimeout(timeout);

//       res();
//     }, time);
//   });
// }

// export function findPlayerByStaticId(id: string): IPlayer {
//   return altServer.Player.all.find(
//     (plr: IPlayer) => `${plr.staticId}`.toLowerCase() === `${id}`.toLowerCase()
//   ) as IPlayer;
// }

// export function findPlayerByPersonId(personId: number): IPlayer {
//   return altServer.Player.all.find(
//     (plr: IPlayer) => plr.personId === personId
//   ) as IPlayer;
// }

// export function findPlayerByAccountId(accountId: number): IPlayer {
//   return altServer.Player.all.find(
//     (plr: IPlayer) => plr.accountId === accountId
//   ) as IPlayer;
// }

// export function findPlayerById(playerId: number) {
//   return altServer.Player.all.find((plr) => plr.id === playerId);
// }

// export function findPlayersInRadius(player: IPlayer, distance = 10): IPlayer[] {
//   return altServer.Player.all.filter(
//     (nearPlayer) => distance2d(nearPlayer.pos, player.pos) <= distance
//   ) as IPlayer[];
// }

// // nearest entity
// // export function findNearestEntityInRadius(player: IPlayer, distance = 10, type: 'car' | 'house' | 'serverColshape') {
// //   if (typeof type !== 'string') {
// //     return null;
// //   }
// //   if (type === 'car') {
// //     let nearestCar = null;
// //     let nearestDist = distance;
// //     for (let car of CarFabric.getExistCars()) {
// //       let distFromPlrToCar = distance2d(car.entity.pos, player.pos);
// //       if (distFromPlrToCar <= distance && nearestDist > distFromPlrToCar) {
// //         nearestCar = distFromPlrToCar;
// //         nearestCar = car;
// //       }
// //     }
// //   } else if (type === 'house') {
// // let nearestCar = null;
// // let nearestDist = distance;
// // for (let house of HousesService.houses.values()) {
// //   let distFromPlrToCar = distance2d(house.enterPosition, player.pos);
// //   if (distFromPlrToCar <= distance && nearestDist > distFromPlrToCar) {
// //     nearestCar = distFromPlrToCar;
// //     nearestCar = house;
// //   }
// // }
// //   }
// // }

// export function getMoscowDate() {
//   return moment().utcOffset(180).toDate();
// }

export function debounceFor(callback: () => void, time: number): Promise<void> {
  return new Promise((res) => {
    const timeout = setTimeout(() => {
      callback();

      clearTimeout(timeout);

      res();
    }, time);
  });
}

