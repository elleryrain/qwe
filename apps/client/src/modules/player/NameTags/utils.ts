import { TDrawSprite } from '@shared/nameTags/nameTags.types';
import { DrawTagService } from './services/draw-tag.service';

export function drawSprite(spriteData: TDrawSprite) {
  const { dict, fontSize, fontType, img, imgPosition, text } = spriteData;
  if (!native.hasStreamedTextureDictLoaded(dict)) {
    native.requestStreamedTextureDict(dict, true);
  }
  if (native.hasStreamedTextureDictLoaded(dict)) {
    const textWidth = DrawTagService.getStringWidth(text, fontSize, fontType);
    if (imgPosition == 'Left') {
      for (let i = 0; i < 3; ++i) {
        native.drawSprite(dict, img, 0 - textWidth - i * 0.04, 0 + 0.02, 0.04, 0.04, 0, 255, 255, 255, 100, false, 0);
      }
    } else if (imgPosition == 'Right') {
      for (let i = 0; i < 3; ++i) {
        native.drawSprite(dict, img, 0 + textWidth + i * 0.04, 0 + 0.02, 0.04, 0.04, 0, 255, 255, 255, 100, false, 0);
      }
    } else if (imgPosition == 'Up') {
      const count = 3;
      const shift = 0.04 * (count / 2) - 0.02;
      for (let i = 0; i < count; ++i) {
        native.drawSprite(dict, img, 0 + i * 0.04 - shift, 0 - 0.02, 0.04, 0.04, 0, 255, 255, 255, 100, false, 0);
      }
    }
  }
}
