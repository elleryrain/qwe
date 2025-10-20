export class CursorService {
  public static isCursorVisible = false;
  static toggleCursorState() {
    this.isCursorVisible = !this.isCursorVisible;
    mp.gui.cursor.show(false, this.isCursorVisible);
    console.log(this.isCursorVisible ? "Курсор включён" : "Курсор выключен");
  }
}
