import { useState,useEffect } from 'react';

import ShapeSelector from './ShapeSelector';

import DimensionInputs from './DimensionInputs';
import MaterialSelector from './MaterialSelector';



import CountertopDrawing from './CountertopDrawing';

type Shape = 'Rectangle' | 'L' | 'U';

type Material = 'Granite' | 'Quartz' | 'Marble';



function CountertopEditor() {


const [selectedShape, setSelectedShape] = useState<Shape | null>(null);

const [length, setLength] = useState<number | null>(null);
const [width, setWidth] = useState<number | null>(null);
const[depth, setDepth] = useState<number | null>(null);

const [selectedMaterial, setSelectedMaterial] = useState<Material>('Granite');

const [price, setPrice] = useState<number>(0);



const materialPrices = {
  Granite: 45,
  Quartz: 65,
  Marble: 75
};


const calculatePrice = () => {

  console.log(`Calculating price with length: ${length}, width: ${width}, depth: ${depth}, selectedShape: ${selectedShape}, selectedMaterial: ${selectedMaterial}`);
 
  
  if (length === null || width === null  || selectedMaterial === null) {
    return setPrice(0);
  }

  if(depth === null && selectedShape !== 'Rectangle'){
    return setPrice(0);
  }

  let areaInSquareInches = 0;

  if (selectedShape === 'Rectangle') {
    areaInSquareInches = length * width;
  } 
  else if (selectedShape === 'L' && depth !== null) {
    areaInSquareInches =
      length * depth + width * depth - depth * depth;
  } 
  else if (selectedShape === 'U' && depth !== null) {
    areaInSquareInches =
      length * depth + 2 * width * depth - 2 * depth * depth;
  } 
  else {
    return 0;
  }

  const areaInSquareFeet = areaInSquareInches / 144;
  const pricePerSquareFoot = materialPrices[selectedMaterial];

console.log(`areaInSquareFeet: ${areaInSquareFeet}, pricePerSquareFoot: ${pricePerSquareFoot}`);

  setPrice(areaInSquareFeet * pricePerSquareFoot);

  console.log(`inside: $${(areaInSquareFeet * pricePerSquareFoot).toFixed(2)}`);
};



useEffect(() => {
  calculatePrice();
}, [length,width,depth,selectedShape,selectedMaterial]);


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