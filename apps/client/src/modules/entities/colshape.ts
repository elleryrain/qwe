interface IClientColshape {
  id: string;
  position: Vector3;
  radius: number;
  dimension: number;
  markerColor?: [number, number, number, number];
  labelText?: string;
  labelColor?: [number, number, number, number];
  labelFontSize?: number;
  labelOffsetCenter?: { x: number; y: number; z: number };
  blip?: {
    sprite: number; // тип блипа (иконка)
    color: number; // цвет блипа
    name?: string; // текст в миникарте
    scale?: number; // размер блипа
    shortRange?: boolean; // видимость на миникарте только рядом
  };
}

interface IColshapeVisual {
  marker: any;
  label: any;
  blip?: any;
}

export class ColshapeVisualFactory {
  private visuals = new Map<string, IColshapeVisual>();

  create(data: IClientColshape): void {
    if (this.visuals.has(data.id)) {
      return;
    }

    const markerColor = data.markerColor || [255, 0, 0, 100];
    const marker = mp.markers.new(1, data.position, data.radius, {
      color: markerColor,
      visible: true,
      dimension: data.dimension,
    });

    const labelPos = new mp.Vector3(
      data.position.x + (data.labelOffsetCenter ? data.labelOffsetCenter.x : 0),
      data.position.y + (data.labelOffsetCenter ? data.labelOffsetCenter.y : 0),
      data.position.z + (data.labelOffsetCenter ? data.labelOffsetCenter.z : 2)
    );

    const labelColor = data.labelColor || [255, 0, 0, 100];
    const labelText = data.labelText || data.id;
    const labelFontSize = data.labelFontSize || 4;
    const label = mp.labels.new(labelText, labelPos, {
      los: false,
      color: labelColor,
      drawDistance: 30,
      font: labelFontSize,
    });

    const visual: IColshapeVisual = { marker, label };

    if (data.blip) {
      const blip = mp.blips.new(data.blip.sprite, data.position, {
        name: data.blip.name || labelText,
        color: data.blip.color || 1,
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

  createBatch(colshapesData: IClientColshape[]): void {
    colshapesData.forEach((cs) => this.create(cs));
  }

  destroy(id: string): void {
    const visual = this.visuals.get(id);
    if (!visual) return;
    if (visual.marker) visual.marker.destroy();
    if (visual.label) visual.label.destroy();
    if (visual.blip) visual.blip.destroy();
    this.visuals.delete(id);
  }

  destroyAll(): void {
    for (const [id] of this.visuals) {
      this.destroy(id);
    }
  }

  get(id: string): IColshapeVisual | undefined {
    return this.visuals.get(id);
  }

  getAll(): IColshapeVisual[] {
    return Array.from(this.visuals.values());
  }
}
