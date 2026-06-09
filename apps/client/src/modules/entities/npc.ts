interface INpcColshapeVisual {
  marker: any;
  label: any;
  blip?: any;
  npcId: string;
  npcPed?: any;
}

interface INpcColshape {
  id: string;
  position: Vector3;
  radius: number;
  dimension: number;
  npcId: string; // уникальный идентификатор NPC
  npcModel?: string; // моделька педа, например "s_m_m_doctor_01"
  npcHeading?: number;
  markerColor?: [number, number, number, number];
  labelText?: string;
  labelColor?: [number, number, number, number];
  labelFontSize?: number;
  labelOffsetCenter?: { x: number; y: number; z: number };
  blip?: {
    sprite: number;
    color: number;
    name?: string;
    scale?: number;
    shortRange?: boolean;
  };
}

export class NpcColshapeVisualFactory {
  private visuals = new Map<string, INpcColshapeVisual>();

  create(data: INpcColshape): void {
    if (this.visuals.has(data.id)) return;

    // 1. Спавним педа при создании
    let npcPed = undefined;
    if (data.npcModel) {
      npcPed = mp.peds.new(
        mp.game.joaat(data.npcModel),
        new mp.Vector3(data.position.x, data.position.y, data.position.z),
        data.npcHeading || 0,
        data.dimension || 0
      );
    }

    // 2. Маркер-Зона
    const markerColor = data.markerColor || [125, 255, 90, 120];
    const marker = mp.markers.new(1, data.position, data.radius, {
      color: markerColor,
      visible: true,
      dimension: data.dimension,
    });

    // 3. Лейбл (текст)
    const labelPos = new mp.Vector3(
      data.position.x + (data.labelOffsetCenter?.x || 0),
      data.position.y + (data.labelOffsetCenter?.y || 0),
      data.position.z + (data.labelOffsetCenter?.z || 2)
    );
    const labelColor = data.labelColor || [255, 255, 255, 190];
    const labelText = data.labelText || `NPC ${data.npcId}`;
    const labelFontSize = data.labelFontSize || 16;
    const label = mp.labels.new(labelText, labelPos, {
      los: false,
      color: labelColor,
      drawDistance: 30,
      font: labelFontSize,
    });

    // 4. Блип
    const visual: INpcColshapeVisual = {
      marker,
      label,
      npcId: data.npcId,
      npcPed,
    };
    if (data.blip) {
      const blip = mp.blips.new(data.blip.sprite, data.position, {
        name: data.blip.name || labelText,
        color: data.blip.color || 25,
        scale: data.blip.scale || 1,
        shortRange:
          typeof data.blip.shortRange === "boolean"
            ? data.blip.shortRange
            : true,
      });
      visual.blip = blip;
    }

    this.visuals.set(data.id, visual);
  }

  createBatch(npcColshapes: INpcColshape[]): void {
    npcColshapes.forEach((cs) => this.create(cs));
  }

  destroy(id: string): void {
    const visual = this.visuals.get(id);
    if (!visual) return;
    if (visual.marker) visual.marker.destroy();
    if (visual.label) visual.label.destroy();
    if (visual.blip) visual.blip.destroy();
    if (visual.npcPed) visual.npcPed.destroy();
    this.visuals.delete(id);
  }

  destroyAll(): void {
    for (const [id] of this.visuals) {
      this.destroy(id);
    }
  }

  get(id: string): INpcColshapeVisual | undefined {
    return this.visuals.get(id);
  }

  getAll(): INpcColshapeVisual[] {
    return Array.from(this.visuals.values());
  }
}
