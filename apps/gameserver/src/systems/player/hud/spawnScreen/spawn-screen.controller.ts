import { SpawnScreenService } from "./spawn-screen.service";

export class SpawnScreenController {
  constructor() {
    cefEventsOn("SpawnScreen/selectedPlace", (player: IPlayer, place) => {
      SpawnScreenService.selectedPlace(player, place);
    });
  }
}
