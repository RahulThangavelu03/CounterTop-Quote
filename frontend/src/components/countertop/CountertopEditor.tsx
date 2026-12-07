import { useState} from 'react';
import { useNavigate } from 'react-router-dom';
import { createJob } from '../../api';

import ShapeSelector from './ShapeSelector';

import DimensionInputs from './DimensionInputs';
import MaterialSelector from './MaterialSelector';

import EdgeSelector from './EdgeSelector';


import CountertopDrawing from './CountertopDrawing';

import CornerSelector from './CornerSelector';

import SinkSelector from './SinkSelector';

import PriceBreakdown from './PriceBreakdown';

import  type { Shape,Material,EdgeProfile,CornerStyle,SinkType } from './types';



function CountertopEditor() {


const [selectedShape, setSelectedShape] = useState<Shape | null>(null);

const [length, setLength] = useState<number | null>(null);
const [width, setWidth] = useState<number | null>(null);
const[depth, setDepth] = useState<number | null>(null);

const [selectedMaterial, setSelectedMaterial] = useState<Material>('Granite');

const [selectedEdge, setSelectedEdge] = useState<EdgeProfile>('Eased');



const [selectedCorner, setSelectedCorner] = useState<CornerStyle>('Standard');

const [selectedSink, setSelectedSink] = useState<SinkType>('None');

const navigate = useNavigate();

const [customerName, setCustomerName] = useState('');
const [saving, setSaving] = useState(false);
const [error, setError] = useState('');





const materialPrices = {
  Granite: 45,
  Quartz: 65,
  Marble: 75
};


const edgePrices = {
  Eased: 0,
  Bullnose: 12,
  Ogee: 20
};



const cornerPrices = {
  Standard: 0,
  Rounded: 8,
  Beveled: 12
};



const sinkPrices = {
  None: 0,
  Single: 150,
  Double: 250,
};







const calculatePrice = () => {
  // Default values when dimensions are invalid
  let materialCost = 0;
  let edgeCost = 0;
  let cornerCost = 0;
  let sinkCost = 0;

  if (
    length === null ||
    width === null ||
    length <= 0 ||
    width <= 0 ||
    selectedShape === null
  ) {
    return { materialCost, edgeCost, cornerCost, sinkCost, totalPrice: 0 };
  }

  let areaInSquareInches = 0;
  let cornerCount = 0;

  if (selectedShape === 'Rectangle') {
    areaInSquareInches = length * width;
    cornerCount = 4;
  } else if (selectedShape === 'L' && depth !== null) {
    areaInSquareInches = length * depth + width * depth - depth * depth;
    cornerCount = 6;
  } else if (selectedShape === 'U' && depth !== null) {
    areaInSquareInches = length * depth + 2 * width * depth - 2 * depth * depth;
    cornerCount = 8;
  } else {
    return { materialCost, edgeCost, cornerCost, sinkCost, totalPrice: 0 };
  }

  const areaInSquareFeet = areaInSquareInches / 144;

  materialCost = areaInSquareFeet * materialPrices[selectedMaterial];

  cornerCost = cornerCount * cornerPrices[selectedCorner];

  const edgeLengthInInches =
    selectedShape === 'U'
      ? 2 * length + 4 * width - 2 * depth!
      : 2 * (length + width);

      console.log("selectedEdge =========",selectedEdge)

      console.log("ooooooooooooo",edgePrices[selectedEdge])



  edgeCost = (edgeLengthInInches / 12) * edgePrices[selectedEdge];

  

  sinkCost = sinkPrices[selectedSink];

  const totalPrice = materialCost + edgeCost + cornerCost + sinkCost;

  return { materialCost, edgeCost, cornerCost, sinkCost, totalPrice };
};


let pricing = calculatePrice();

const handleSave = async () => {
  if (!customerName.trim()) {
    setError('Please enter a customer name.');
    return;
  }

  if (
    !selectedShape ||
    !length ||
    !width ||
    length <= 0 ||
    width <= 0 ||
    (selectedShape !== 'Rectangle' && (!depth || depth <= 0))
  ) {
    setError('Please enter valid countertop dimensions.');
    return;
  }

  if (
  selectedShape === 'L' &&
  depth !== null &&
  (depth >= length || depth >= width)
) {
  setError('L shape depth must be smaller than length and width.');
  return;
}

if (
  selectedShape === 'U' &&
  depth !== null &&
  (depth >= width || 2 * depth >= length)
) {
  setError('U shape depth is too large for these dimensions.');
  return;
}

  setSaving(true);
  setError('');

  try {
    const savedJob = await createJob({
      customerName: customerName.trim(),
      material: selectedMaterial,
      shape: selectedShape,
      length,
      width,
      depth,
      edgeProfile: selectedEdge,
      cornerStyle: selectedCorner,
      sinkType: selectedSink,
      materialCost: pricing.materialCost,
      edgeCost: pricing.edgeCost,
      cornerCost: pricing.cornerCost,
      sinkCost: pricing.sinkCost,
      totalPrice: pricing.totalPrice,
    });

    navigate(`/jobs/${savedJob.id}`);
  } catch (err) {
    setError(err instanceof Error ? err.message : 'Failed to save estimate.');
  } finally {
    setSaving(false);
  }
};






  console.log("materialCost : ", pricing.materialCost,
  "edgeCost :", pricing.edgeCost,
  "cornerCost :", pricing.cornerCost,
  "sinkCost :", pricing.sinkCost,
  "totalPrice :" ,pricing.totalPrice)


  function HandleNameChange(value:string){


    setCustomerName(value)
    setError("")


  }
  

return (
  <div className="editor-page">
    <div className="page-heading">
      <div>
        <p className="eyebrow">COUNTERTOP ESTIMATOR</p>
        <h1>Design your countertop</h1>
        <p className="page-description">
          Configure dimensions, materials and finishes to calculate your estimate.
        </p>
      </div>
    </div>

    <div className="customer-card">
      <div className="form-group">
        <label htmlFor="customerName">Customer Name</label>
        <input
          id="customerName"
          type="text"
          value={customerName}
          onChange={(e) => HandleNameChange(e.target.value)}
          placeholder="Enter customer name"
        />
      </div>
    </div>

    <div id="editor-container">
      <div id="editor-sidebar">
        <div className="section-heading">Configuration</div>

        <ShapeSelector
          selectedShape={selectedShape}
          onShapeSelect={setSelectedShape}
        />

        {selectedShape !== null && (
          <DimensionInputs
            width={width}
            length={length}
            depth={depth}
            onWidthChange={setWidth}
            onLengthChange={setLength}
            onDepthChange={setDepth}
            selectedShape={selectedShape}
          />
        )}

        <MaterialSelector
          selectedMaterial={selectedMaterial}
          onMaterialChange={setSelectedMaterial}
        />

        <EdgeSelector
          selectedEdge={selectedEdge}
          onEdgeSelect={setSelectedEdge}
        />

        <CornerSelector
          selectedCorner={selectedCorner}
          onCornerSelect={setSelectedCorner}
        />

        <SinkSelector
          selectedSink={selectedSink}
          onSinkSelect={setSelectedSink}
        />

        <PriceBreakdown
          materialCost={pricing.materialCost}
          edgeCost={pricing.edgeCost}
          cornerCost={pricing.cornerCost}
          sinkCost={pricing.sinkCost}
          totalPrice={pricing.totalPrice}
        />
      </div>

      <div id="editor-drawing">
        <div className="drawing-heading">
          <div>
            <h2>Countertop Preview</h2>
            <p>Live visualization of your configuration</p>
          </div>
          <span className="live-indicator">Live preview</span>
        </div>

        <CountertopDrawing
          length={length}
          width={width}
          depth={depth}
          selectedShape={selectedShape}
          selectedSink={selectedSink}
        />
      </div>
    </div>

    <div className="save-section">
      {error && <p className="error">{error}</p>}

      <button
        className="save-button"
        onClick={handleSave}
        disabled={saving}
      >
        {saving ? 'Saving...' : 'Save Estimate'}
      </button>
    </div>
  </div>
);
}
export default CountertopEditor;
