import { CameraService } from "../camera/camera.service";
import { CursorService } from "./cursor.service";

export class CursorKeybindsController {
  constructor() {
    mp.keys.bind(192, false, () => {
      CursorService.toggleCursorState();
      CameraService.toggleControlInverval();
    });
  }
}
(() => {
  new CursorKeybindsController();
})();
