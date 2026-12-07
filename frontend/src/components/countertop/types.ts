// Selection types
export type Shape = 'Rectangle' | 'L' | 'U';

export type Material = 'Granite' | 'Quartz' | 'Marble';

export type EdgeProfile = 'Eased' | 'Bullnose' | 'Ogee';

export type CornerStyle = 'Standard' | 'Rounded' | 'Beveled';

export type SinkType = 'None' | 'Single' | 'Double';


// Selector props
export type ShapeSelectorProps = {
  selectedShape: Shape | null;
  onShapeSelect: (shape: Shape) => void;
};

export type MaterialSelectorProps = {
  selectedMaterial: Material;
  onMaterialChange: (material: Material) => void;
};

export type EdgeSelectorProps = {
  selectedEdge: EdgeProfile;
  onEdgeSelect: (edge: EdgeProfile) => void;
};

export type CornerSelectorProps = {
  selectedCorner: CornerStyle;
  onCornerSelect: (corner: CornerStyle) => void;
};

export type SinkSelectorProps = {
  selectedSink: SinkType;
  onSinkSelect: (sink: SinkType) => void;
};


// Drawing props
export type CountertopDrawingProps = {
  width: number | null;
  length: number | null;
  depth: number | null;
  selectedShape: Shape | null;
  selectedSink: SinkType;
};


// Other component props
export type Point = {
  x: number;
  y: number;
};

export type PriceBreakdownProps = {
  materialCost: number;
  edgeCost: number;
  cornerCost: number;
  sinkCost: number;
  totalPrice: number;
};

//DimensionProps


 export type DimensionInputsProps = {
  width: number | null;
  length: number | null;
  depth: number | null;
  selectedShape: 'Rectangle' | 'L' | 'U' | null;
  onWidthChange: (value: number | null) => void;
  onLengthChange: (value: number | null) => void;
  onDepthChange: (value: number | null) => void;
};
