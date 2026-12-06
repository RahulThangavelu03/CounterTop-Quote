import { useState,useEffect } from 'react';

import ShapeSelector from './ShapeSelector';

import DimensionInputs from './DimensionInputs';
import MaterialSelector from './MaterialSelector';

import EdgeSelector from './EdgeSelector';


import CountertopDrawing from './CountertopDrawing';

import CornerSelector from './CornerSelector';

import SinkSelector from './SinkSelector';

import PriceBreakdown from './PriceBreakdown';

type Shape = 'Rectangle' | 'L' | 'U';

type Material = 'Granite' | 'Quartz' | 'Marble';

type EdgeProfile = 'Eased' | 'Bullnose' | 'Ogee';

type CornerStyle = 'Standard' | 'Rounded' | 'Beveled';


type SinkType = 'None' | 'Single' | 'Double';




function CountertopEditor() {


const [selectedShape, setSelectedShape] = useState<Shape | null>(null);

const [length, setLength] = useState<number | null>(null);
const [width, setWidth] = useState<number | null>(null);
const[depth, setDepth] = useState<number | null>(null);

const [selectedMaterial, setSelectedMaterial] = useState<Material>('Granite');

const [selectedEdge, setSelectedEdge] = useState<EdgeProfile>('Eased');

const [price, setPrice] = useState<number>(0);

const [selectedCorner, setSelectedCorner] = useState<CornerStyle>('Standard');

const [selectedSink, setSelectedSink] = useState<SinkType>('None');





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


useEffect(() => {
  calculatePrice();
}, [length,width,depth,selectedShape,selectedMaterial, selectedEdge, selectedCorner, selectedSink]);




  console.log(`outside: $${(price).toFixed(2)}`);


  console.log("materialCost : ", pricing.materialCost,
  "edgeCost :", pricing.edgeCost,
  "cornerCost :", pricing.cornerCost,
  "sinkCost :", pricing.sinkCost,
  "totalPrice :" ,pricing.totalPrice)



  return (
    <div>
      <h1>Countertop Editor</h1>

      <div id="editor-container">
        <div id="editor-sidebar">
          <div>Configuration</div>

        
         
            <ShapeSelector selectedShape={selectedShape} onShapeSelect={setSelectedShape} />

            {selectedShape !== null && (


            <DimensionInputs width={width} length={length} depth={depth} onWidthChange={setWidth} 
            onLengthChange={setLength} onDepthChange={setDepth} selectedShape={selectedShape}/>
            
            )}
            <MaterialSelector selectedMaterial={selectedMaterial} onMaterialChange={setSelectedMaterial} />

            
            
            <EdgeSelector selectedEdge={selectedEdge} onEdgeSelect={setSelectedEdge} />

            <CornerSelector selectedCorner={selectedCorner} onCornerSelect={setSelectedCorner} />

            <SinkSelector selectedSink={selectedSink} onSinkSelect={setSelectedSink} />
            <PriceBreakdown
  materialCost={pricing.materialCost}
  edgeCost={pricing.edgeCost}
  cornerCost={pricing.cornerCost}
  sinkCost={pricing.sinkCost}
  totalPrice={pricing.totalPrice}
/>
         
          
        </div>

        <div id="editor-drawing">
         <CountertopDrawing length={length} width={width} depth={depth} selectedShape={selectedShape} />
        </div>
      </div>
    </div>
  );
}

export default CountertopEditor;