
import {useState} from 'react';


 type Shape = 'Rectangle' | 'L' | 'U'; 

function ShapeSelector({ selectedShape, onShapeSelect }: { selectedShape: Shape | null; onShapeSelect: (shape: Shape) => void }) {

  





const handleShapeSelect = (shape: Shape) =>{
    onShapeSelect(shape);
    console.log(`Selected shape: ${shape}`);
}


    return (
        <div id="shape-selector">
            <div>Shape</div>

            <div id="shape-buttons">

<button className={selectedShape === 'Rectangle' ? 'selected' : ''} onClick={() => handleShapeSelect('Rectangle')}>Rectangle</button>
<button className={selectedShape === 'L' ? 'selected' : ''} onClick={() => handleShapeSelect('L')}>L</button>
<button className={selectedShape === 'U' ? 'selected' : ''} onClick={() => handleShapeSelect('U')}>U</button>

            </div>
          
        </div>
    );
}

export default ShapeSelector;