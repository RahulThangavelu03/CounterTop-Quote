type CountertopDrawingProps  = {
  width: number | null;
  length: number | null;
  depth: number | null;
  selectedShape: 'Rectangle' | 'L' | 'U' | null;
 
};



function CountertopDrawing({length, width,depth,selectedShape}: CountertopDrawingProps) {




  const hasValidDimensions =
  length !== null &&
  width !== null &&
  length > 0 &&
  width > 0;

const hasValidDepth =
  selectedShape === 'Rectangle' ||
  (
    depth !== null &&
    depth > 0 &&
    length !== null &&
    width !== null &&
    depth < length &&
    depth < width
  );

  const isValid =
  hasValidDimensions &&
  selectedShape !== null &&
  hasValidDepth;


  const scale = isValid
  ? Math.min(400 / length, 200 / width)
  : 0;



const offsetX = isValid ? (500 - length * scale) / 2 : 0;
const offsetY = isValid ? (300 - width * scale) / 2 : 0;


const rectWidth = isValid ? length * scale : 0;
const rectHeight = isValid ? width * scale : 0;


const x = isValid ? (500 - rectWidth) / 2 : 0;
const y = isValid ? (300 - rectHeight) / 2 : 0;


//const points =[{x:0,y:0},{x:length,y:0},{x:length,y:depth},{x:depth,y:depth},{x:depth,y:width},{x:0,y:width}]





//const scaledPoints = points.map(point => ({
  //x: point.x * scale + offsetX,
  //y: point.y * scale + offsetY
//}));
return (
  <div>
    <svg viewBox="0 0 500 300">
      {isValid && selectedShape === 'Rectangle' && (
        <rect
          x={x}
          y={y}
          width={rectWidth}
          height={rectHeight}
          fill="#d6d3d1"
          stroke="black"
          strokeWidth="3"
        />
      )}
    </svg>
  </div>
);


}
export default CountertopDrawing