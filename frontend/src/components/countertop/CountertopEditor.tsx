import { useState,useEffect } from 'react';

import ShapeSelector from './ShapeSelector';

import DimensionInputs from './DimensionInputs';
import MaterialSelector from './MaterialSelector';

import EdgeSelector from './EdgeSelector';


import CountertopDrawing from './CountertopDrawing';

import CornerSelector from './CornerSelector';

import SinkSelector from './SinkSelector';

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

  console.log(`Calculating price with length: ${length}, width: ${width}, depth: ${depth}, selectedShape: ${selectedShape}, selectedMaterial: ${selectedMaterial}`);
 
  
  if (length === null || width === null || length <= 0 || width <= 0) {
    return setPrice(0);
  }

  if(depth === null && selectedShape !== 'Rectangle'){
    return setPrice(0);
  }

  let areaInSquareInches = 0;

  let cornerCount = 0;

  let cornerCost = 0;

  if (selectedShape === 'Rectangle') {
    areaInSquareInches = length * width;
    cornerCount = 4;
    cornerCost = cornerCount * cornerPrices[selectedCorner];
  } 
  else if (selectedShape === 'L' && depth !== null) {
    areaInSquareInches = length * depth + width * depth - depth * depth;
    cornerCount = 6;
    cornerCost = cornerCount * cornerPrices[selectedCorner];
  } 
  else if (selectedShape === 'U' && depth !== null) {
    areaInSquareInches = length * depth + 2 * width * depth - 2 * depth * depth;
    cornerCount = 8;
    cornerCost = cornerCount * cornerPrices[selectedCorner];

  } 
  else {
    setPrice(0);
    return;
  }

  const areaInSquareFeet = areaInSquareInches / 144;
  const pricePerSquareFoot = materialPrices[selectedMaterial];


console.log(`areaInSquareFeet: ${areaInSquareFeet}, pricePerSquareFoot: ${pricePerSquareFoot}`);

  


//caluculate edge length in inches
let edgeLengthInInches = selectedShape === 'U'? 2 * length + 4 * width - 2 * depth! : 2 * (length + width);

// convert edge length to feet and calculate edge cost
const edgeLengthInFeet = edgeLengthInInches / 12;
const edgeCost = edgeLengthInFeet * edgePrices[selectedEdge];

// calculate sink cost
const sinkCost = sinkPrices[selectedSink];


//total price is material cost + edge cost
setPrice(areaInSquareFeet * pricePerSquareFoot + edgeCost +cornerCost + sinkCost);

console.log(`areaInSquareFeet: ${areaInSquareFeet}, pricePerSquareFoot: ${pricePerSquareFoot}, edgeCost: ${edgeCost}, cornerCost: ${cornerCost}, sinkCost: ${sinkCost}`);

console.log(`Total price: $${(areaInSquareFeet * pricePerSquareFoot + edgeCost + cornerCost + sinkCost).toFixed(2)}`);


  console.log(`inside: $${(areaInSquareFeet * pricePerSquareFoot + edgeCost + cornerCost + sinkCost).toFixed(2)}`);
};



useEffect(() => {
  calculatePrice();
}, [length,width,depth,selectedShape,selectedMaterial, selectedEdge, selectedCorner, selectedSink]);


  console.log(`outside: $${(price).toFixed(2)}`);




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
            
          <div>Price Estimate</div>
          <div>${price.toFixed(2)}</div>
          
        </div>

        <div id="editor-drawing">
         <CountertopDrawing length={length} width={width} depth={depth} selectedShape={selectedShape} />
        </div>
      </div>
    </div>
  );
}

export default CountertopEditor;