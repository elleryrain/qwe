export class CameraService {
  static isControlCallbackUsed: boolean = false;
  static callback = () => {
    [1, 2, 24, 25].forEach((actionId) => {
      mp.game.controls.disableControlAction(0, actionId, true);
    });
  };
  static startCameraControlInverval() {
    this.isControlCallbackUsed = true;

    mp.events.add("render", this.callback);
  }
  static stopCameraControlInterval() {
    this.isControlCallbackUsed = false;
    mp.events.remove("render", this.callback);
  }

  static toggleControlInverval() {
    if (this.isControlCallbackUsed) {
      this.stopCameraControlInterval();
      return;
    }
    this.startCameraControlInverval();
  }
}
