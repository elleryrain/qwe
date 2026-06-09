import { clientRPC } from "@client/modules/rpc";
import { IRenderPosition, ITagRenderData } from "../types/tag.types";

export class DrawTagService {
  private static readonly NAME_TAG_FONT = 4;
  private static readonly NAME_BONE_INDEX = 98;
  private static readonly NAME_OFFSET_Z = 0.55;
  private static readonly PADDING = 0.004;
  private static readonly RECT_HEIGHT = 0.025;
  private static readonly RECT_COLOR = { r: 254, g: 154, b: 1, a: 200 };
  private static readonly TEXT_COLOR = { r: 255, g: 255, b: 255, a: 255 };
  private static readonly RECT_TEXT_COLOR = { r: 0, g: 0, b: 0, a: 255 };

  static getStringWidth(text: string, scale: number, fontType: number): number {
    mp.game.ui.setTextEntryForWidth("CELL_EMAIL_BCON");
    mp.game.ui.addTextComponentSubstringPlayerName(text);
    mp.game.ui.setTextFont(fontType);
    mp.game.ui.setTextScale(scale, scale);
    return mp.game.ui.getTextScreenWidth(true);
  }

  static calculateTag(
    targetPlayer: PlayerMp,
    dist: number,
    drawDist: number,
    isKnown: boolean
  ) {
    try {
      const tagData = this.prepareTagData(
        targetPlayer,
        dist,
        drawDist,
        isKnown
      );
      if (!tagData) return;

      const renderPosition = this.calculateRenderPosition(
        targetPlayer,
        tagData.scale
      );
      mp.console.logInfo(
        `wasdasd TAGSDGHJSDFHSGDSDFJSJBAAKSDASKDJ: ${JSON.stringify(tagData, null, 2)}`,
        true,
        true
      );
      mp.console.logInfo(
        `render position: ${JSON.stringify(renderPosition, null, 2)}`
      );
      this.drawTag(renderPosition, tagData);
    } catch (error) {
      mp.console.logInfo(
        `❌ | NameTags/index.ts | calculateTag | error: ${error}`
      );
    }
  }

  static calculateScale(dist: number, drawDist: number): number {
    return 1 - (0.2 * dist) / drawDist;
  }

  static prepareTagData(
    targetPlayer: PlayerMp,
    dist: number,
    drawDist: number,
    isKnown: boolean
  ): ITagRenderData | null {
    const playerName = targetPlayer.getVariable("NAME") as string;
    if (!playerName) return null;

    const isChatting = Boolean(targetPlayer.getVariable("CHATTING"));
    const scale = this.calculateScale(dist, drawDist);
    const staticId = targetPlayer.getVariable("staticId") as string;
    const fontSize = 0.5 * scale;
    return {
      name: playerName.replace(/_/g, " "),
      isChatting,
      staticId,
      id: targetPlayer.remoteId,
      fontSize,
      scale,
      isKnown,
    };
  }

  static calculateRenderPosition(
    targetPlayer: PlayerMp,
    scale: number
  ): IRenderPosition {
    // mp.console.logInfo(`HASH ${String(mp.game.joaat("GET_PED_BONE_COORDS"))}`);
    // const boneCoords = mp.game.invokeVector3(
    //   "0x17C07FC640E86B4E",
    //   targetPlayer.handle,
    //   31086,
    //   0.0,
    //   0.0,
    //   0.0
    // );

    const boneCoords = targetPlayer.getBoneCoords(31086, 0, 0, 0);
    // const boneCoords = mp.players.local.position
    // mp.console.logInfo(
    //   `[PED boneCoords]: ${JSON.stringify(boneCoords, null, 2)}`
    // );
    const entity = targetPlayer.vehicle
      ? targetPlayer.vehicle.handle
      : targetPlayer.handle;
    mp.console.logInfo(`entity: ${entity}`);
    const frameTime = mp.game.gameplay.getFrameTime(); // или mp.game.getFrameTime()
    const velocity = mp.game.entity.getVelocity(entity);
    return {
      basePos: new mp.Vector3(
        boneCoords.x,
        boneCoords.y,
        boneCoords.z + this.NAME_OFFSET_Z
      ),
      velocity,
      frameTime,
    };
  }

  private static calculateWorldPosition(position: IRenderPosition): Vector3 {
    return new mp.Vector3(
      position.basePos.x + position.velocity.x * position.frameTime,
      position.basePos.y + position.velocity.y * position.frameTime,
      position.basePos.z + position.velocity.z * position.frameTime
    );
  }

  private static drawTag(position: IRenderPosition, data: ITagRenderData) {
    const renderPos = this.calculateWorldPosition(position);
    mp.gui.chat.push(
      `renderPos: ${typeof renderPos.x} ${JSON.stringify(renderPos, null, 2)}`
    );
    mp.game.graphics.setDrawOrigin(renderPos.x, renderPos.y, renderPos.z, 0);
    //ТЕСТ-----
    // mp.game.ui.setTextEntry("STRING");
    // mp.game.ui.addTextComponentSubstringPlayerName("Hello!");
    // mp.game.ui.drawText(0, 0, 1);
    // mp.game.graphics.clearDrawOrigin();
    //-------
    mp.console.logInfo("Отработано setDrawOrigin");
    try {
      this.drawNameIfKnown(data);
      this.drawStaticId(data);
    } finally {
      mp.game.graphics.clearDrawOrigin();
      mp.gui.chat.push("clear draw origin");
    }
  }

  private static drawNameIfKnown(data: ITagRenderData) {
    if (!data.isKnown) return;

    const nameWidth = this.getStringWidth(
      data.name,
      data.fontSize,
      this.NAME_TAG_FONT
    );
    const offsetX = -nameWidth / 2;
    this.setupNameTextStyle(data.fontSize);

    mp.game.ui.addTextComponentSubstringPlayerName(data.name);
    mp.game.ui.endTextCommandDisplayText(offsetX, 0, 0);
  }

  private static drawStaticId(data: ITagRenderData) {
    const staticText = String(data.staticId);

    const staticIdWidth =
      this.getStringWidth(staticText, data.fontSize, this.NAME_TAG_FONT) +
      this.PADDING * 2;
    let rectX = 0;
    if (data.isKnown) {
      const nameWidth = this.getStringWidth(
        data.staticId,
        data.fontSize,
        this.NAME_TAG_FONT
      );
      rectX = nameWidth + staticIdWidth * 1.5;
    } else {
      rectX = 0;
    }

    this.drawIdBackground(rectX, staticIdWidth);
    mp.console.logInfo("Отработано drawIdBackground");
    this.drawIdText(rectX, staticText, data.fontSize);
    mp.console.logInfo("Отработано drawIdText");
  }

  private static drawIdBackground(x: number, width: number): void {
    mp.game.graphics.drawRect(
      x,
      this.RECT_HEIGHT / 2 + 0.005,
      width,
      this.RECT_HEIGHT,
      this.RECT_COLOR.r,
      this.RECT_COLOR.g,
      this.RECT_COLOR.b,
      this.RECT_COLOR.a,
      false
    );
  }

  private static drawIdText(x: number, text: string, fontSize: number): void {
    this.setupIdTextStyle(fontSize);

    mp.game.ui.addTextComponentSubstringPlayerName(text);
    // mp.game.ui.endTextCommandDisplayText(x, 0, 0);
    mp.game.ui.drawText(0, 0, 1);
  }

  private static setupNameTextStyle(fontSize: number): void {
    mp.game.ui.setTextEntry("STRING");
    mp.game.ui.setTextFont(this.NAME_TAG_FONT);
    mp.game.ui.setTextScale(fontSize, fontSize);
    mp.game.ui.setTextProportional(true);
    mp.game.ui.setTextCentre(false);
    mp.game.ui.setTextColour(
      this.TEXT_COLOR.r,
      this.TEXT_COLOR.g,
      this.TEXT_COLOR.b,
      this.TEXT_COLOR.a
    );
    mp.game.ui.setTextOutline();
  }

  private static setupIdTextStyle(fontSize: number): void {
    mp.game.ui.setTextEntry("STRING");
    mp.game.ui.setTextFont(this.NAME_TAG_FONT);
    mp.game.ui.setTextScale(fontSize, fontSize);
    mp.game.ui.setTextProportional(true);
    mp.game.ui.setTextCentre(true);
    mp.game.ui.setTextColour(
      this.RECT_TEXT_COLOR.r,
      this.RECT_TEXT_COLOR.g,
      this.RECT_TEXT_COLOR.b,
      this.RECT_TEXT_COLOR.a
    );
  }
}
