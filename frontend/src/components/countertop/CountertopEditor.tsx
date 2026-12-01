import { useState } from 'react';

import ShapeSelector from './ShapeSelector';

import DimensionInputs from './DimensionInputs';

import CountertopDrawing from './CountertopDrawing';

type Shape = 'Rectangle' | 'L' | 'U';



function CountertopEditor() {


const [selectedShape, setSelectedShape] = useState<Shape | null>(null);

const [length, setLength] = useState<number>(0);
const [width, setWidth] = useState<number>(0);

  return (
    <div>
      <h1>Countertop Editor</h1>

      <div id="editor-container">
        <div id="editor-sidebar">
          <div>Configuration</div>

        
         
            <ShapeSelector selectedShape={selectedShape} onShapeSelect={setSelectedShape} />
            <DimensionInputs width={width} length={length} onWidthChange={setWidth} onLengthChange={setLength} />
         
          <div>Price Estimate</div>
        </div>

        <div id="editor-drawing">
         <CountertopDrawing length={length} width={width} />
        </div>
      </div>
    </div>
  );
}

export default CountertopEditor;