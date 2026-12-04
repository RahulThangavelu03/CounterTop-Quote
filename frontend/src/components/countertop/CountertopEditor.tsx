import { useState } from 'react';

import ShapeSelector from './ShapeSelector';

import DimensionInputs from './DimensionInputs';



import CountertopDrawing from './CountertopDrawing';

type Shape = 'Rectangle' | 'L' | 'U';

type Material = 'Granite' | 'Quartz' | 'Marble';



function CountertopEditor() {


const [selectedShape, setSelectedShape] = useState<Shape | null>(null);

const [length, setLength] = useState<number | null>(null);
const [width, setWidth] = useState<number | null>(null);
const[depth, setDepth] = useState<number | null>(null);

const [selectedMaterial, setSelectedMaterial] = useState<Material>('Granite');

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
            
         
          <div>Price Estimate</div>
        </div>

        <div id="editor-drawing">
         <CountertopDrawing length={length} width={width} depth={depth} selectedShape={selectedShape} />
        </div>
      </div>
    </div>
  );
}

export default CountertopEditor;