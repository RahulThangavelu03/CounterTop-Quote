import type { Point,CountertopDrawingProps } from "./types";

function CountertopDrawing({length, width,depth,selectedShape ,selectedSink}: CountertopDrawingProps) {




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
    depth < width &&
    (
      selectedShape === 'L'
        ? depth < length
        : 2 * depth < length
    )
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




// Single sink
const sinkWidth = rectWidth * 0.35;
const sinkHeight = rectHeight * 0.35;

const sinkX = x + (rectWidth - sinkWidth) / 2;
const sinkY = y + (rectHeight - sinkHeight) / 2;

// Double sinks
const doubleSinkWidth = rectWidth * 0.30;
const doubleSinkHeight = rectHeight * 0.35;
const sinkGap = rectWidth * 0.05;

// Total width of both sinks and the gap
const totalSinkWidth = doubleSinkWidth * 2 + sinkGap;

// Center the complete group
const firstSinkX = x + (rectWidth - totalSinkWidth) / 2;
const secondSinkX = firstSinkX + doubleSinkWidth + sinkGap;

const doubleSinkY = y + (rectHeight - doubleSinkHeight) / 2;


let points : Point[] = [];

let scaledPoints : Point[] = [];

let polygonPoints = '';

//L shape position calculations

if (isValid && selectedShape === 'L') {

points =[{x:0,y:0},{x:length,y:0},{x:length,y:depth},{x:depth,y:depth},{x:depth,y:width},{x:0,y:width}]




 scaledPoints = points.map(point => ({
  x: point.x * scale + offsetX,
  y: point.y * scale + offsetY
}));


polygonPoints = scaledPoints
  .map((point) => {
    return `${point.x},${point.y}`;
  })
  .join(' ');

}



if (isValid && selectedShape === 'U') {






points = [
  { x: 0, y: 0 },
  { x: length, y: 0 },
  { x: length, y: width },
  { x: length - depth, y: width },
  { x: length - depth, y: depth },
  { x: depth, y: depth },
  { x: depth, y: width },
  { x: 0, y: width }
];

scaledPoints = points.map(point => ({

  x: point.x * scale + offsetX,
  y: point.y * scale + offsetY  

  


}));

polygonPoints = scaledPoints.map((point) => {
  return `${point.x},${point.y}`;   

}).join(' ');



}



// L-shaped sink dimensions
const lSinkWidth = length * scale * 0.30;
const lSinkHeight = depth! * scale * 0.45;

// Center within the top horizontal arm
const lSinkX = x + (rectWidth - lSinkWidth) / 2;
const lSinkY = y + (depth! * scale - lSinkHeight) / 2;

// Double sink dimensions
const lDoubleSinkWidth = length * scale * 0.22;
const lDoubleSinkHeight = depth! * scale * 0.25;

const lSinkGap = length * scale * 0.04;

const lTotalSinkWidth =
  lDoubleSinkWidth * 2 + lSinkGap;

const lFirstSinkX =
  x + (rectWidth - lTotalSinkWidth) / 2;

const lSecondSinkX =
  lFirstSinkX + lDoubleSinkWidth + lSinkGap;

const lDoubleSinkY =
  y + (depth! * scale - lDoubleSinkHeight) / 2;




  // U-shaped sink area (between the two arms)
const uSinkAreaWidth = (length - 2 * depth!) * scale;
const uSinkHeight = depth! * scale;

// Single sink
const uSinkWidth = uSinkAreaWidth * 0.65;
const uSinkX = x + depth! * scale + (uSinkAreaWidth - uSinkWidth) / 2;
const uSinkY = y + (uSinkHeight - uSinkHeight * 0.45) / 2;
const uSingleSinkHeight = uSinkHeight * 0.45;

// Double sinks
const uDoubleSinkWidth = uSinkAreaWidth * 0.30;
const uSinkGap = uSinkAreaWidth * 0.06;
const uTotalSinkWidth = uDoubleSinkWidth * 2 + uSinkGap;

const uFirstSinkX =
  x + depth! * scale + (uSinkAreaWidth - uTotalSinkWidth) / 2;

const uSecondSinkX = uFirstSinkX + uDoubleSinkWidth + uSinkGap;
const uDoubleSinkY = uSinkY;



return (


    <div className="drawing-canvas">

    {!isValid && (
      <div className="drawing-placeholder">
        <div className="placeholder-icon">◇</div>
        <h3>Your countertop preview</h3>
        <p>Select a shape and enter valid dimensions to see your design.</p>
      </div>
    )}
    <svg viewBox="0 0 500 300">
      {isValid && selectedShape === 'Rectangle' && (

        <>

        <rect
  x={x}
  y={y}
  width={rectWidth}
  height={rectHeight}
  fill="#d6d3d1"
  stroke="black"
  strokeWidth="3"
/>
        

          
        


{/* Single Sink */}
{selectedSink === 'Single' && (
  <rect
    x={sinkX}
    y={sinkY}
    width={sinkWidth}
    height={sinkHeight}
    fill="#dbeafe"
    stroke="#2563eb"
    strokeWidth="2"
    rx="8"
  />
)}

{/* Double Sink */}
{selectedSink === 'Double' && (
  <>
    <rect
      x={firstSinkX}
      y={doubleSinkY}
      width={doubleSinkWidth}
      height={doubleSinkHeight}
      fill="#dbeafe"
      stroke="#2563eb"
      strokeWidth="2"
      rx="8"
    />

    <rect
      x={secondSinkX}
      y={doubleSinkY}
      width={doubleSinkWidth}
      height={doubleSinkHeight}
      fill="#dbeafe"
      stroke="#2563eb"
      strokeWidth="2"
      rx="8"
    />
  </>
)}
    
{/* Length */}
        <text x={x+rectWidth/2} y={y - 10} textAnchor="middle">
  {length} inches
</text>


{/* Width */}
<text
  x={x - 10}
  y={y + rectHeight / 2}
  textAnchor="middle"
  transform={`rotate(-90, ${x - 10}, ${y + rectHeight / 2})`}
>
  {width} inches
</text>


</>      )}

      {isValid && selectedShape === 'L' && (
        
        <>
  <polygon
    points={polygonPoints}
    fill="#d6d3d1"
    stroke="black"
    strokeWidth="3"
  />


{/* Length */}
          <text x={x+rectWidth/2} y={y - 10} textAnchor="middle">
  {length} inches
</text>

{/* Width */}

  <text
  x={x - 10}
  y={y + rectHeight / 2}
  textAnchor="middle"
  transform={`rotate(-90, ${x - 10}, ${y + rectHeight / 2})`}
>
  {width} inches
</text>

{/* depth */}
 






<text
  x={x + (depth! * scale) * 0.25}
  y={y + (depth! * scale) * 0.75}
  textAnchor="middle"
  dominantBaseline="middle"
  fontSize="12"
  fill="#111827"
>
  {depth} inches
</text>


{/* L Shape - Single Sink */}
{selectedSink === 'Single' && (
  <rect
    x={lSinkX}
    y={lSinkY}
    width={lSinkWidth}
    height={lSinkHeight}
    fill="#dbeafe"
    stroke="#2563eb"
    strokeWidth="2"
    rx="4"
  />
)}

{/* L Shape - Double Sink */}
{selectedSink === 'Double' && (
  <>
    <rect
      x={lFirstSinkX}
      y={lDoubleSinkY}
      width={lDoubleSinkWidth}
      height={lDoubleSinkHeight}
      fill="#dbeafe"
      stroke="#2563eb"
      strokeWidth="2"
      rx="4"
    />

    <rect
      x={lSecondSinkX}
      y={lDoubleSinkY}
      width={lDoubleSinkWidth}
      height={lDoubleSinkHeight}
      fill="#dbeafe"
      stroke="#2563eb"
      strokeWidth="2"
      rx="4"
    />
  </>
)}

  </>
)}

{isValid && selectedShape === 'U' && (

  <>
  <polygon
    points={polygonPoints}
    fill="#d6d3d1"
    stroke="black"
    strokeWidth="3"
  />

  
          <text x={x+rectWidth/2} y={y - 10} textAnchor="middle">
  {length} inches
</text>

  <text
  x={x - 10}
  y={y + rectHeight / 2}
  textAnchor="middle"
  transform={`rotate(-90, ${x - 10}, ${y + rectHeight / 2})`}
>
  {width} inches
</text>


{/* Left arm depth */}
<text
  x={x + (depth! * scale) / 2}
  y={y + (rectHeight + depth! * scale) / 2}
  textAnchor="middle"
  dominantBaseline="middle"
  fontSize="14"
  fill="#111827"
  fontWeight="normal"
  transform={`rotate(-90, ${x + (depth! * scale) / 2}, ${y + (rectHeight + depth! * scale) / 2})`}
>
  {depth} inches
</text>

{/* Right arm depth */}
<text
  x={x + rectWidth - (depth! * scale) / 2}
  y={y + (rectHeight + depth! * scale) / 2}
  textAnchor="middle"
  dominantBaseline="middle"
  fontSize="14"
  fill="#111827"
  fontWeight="normal"
  transform={`rotate(-90, ${x + rectWidth - (depth! * scale) / 2}, ${y + (rectHeight + depth! * scale) / 2})`}
>
  {depth} inches
</text>

{selectedSink === 'Single' && (
  <rect
    x={uSinkX}
    y={uSinkY}
    width={uSinkWidth}
    height={uSingleSinkHeight}
    fill="#dbeafe"
    stroke="#2563eb"
    strokeWidth="2"
    rx="2"
  />
)}

{selectedSink === 'Double' && (
  <>
    <rect
      x={uFirstSinkX}
      y={uDoubleSinkY}
      width={uDoubleSinkWidth}
      height={uSingleSinkHeight}
      fill="#dbeafe"
      stroke="#2563eb"
      strokeWidth="2"
      rx="2"
    />

    <rect
      x={uSecondSinkX}
      y={uDoubleSinkY}
      width={uDoubleSinkWidth}
      height={uSingleSinkHeight}
      fill="#dbeafe"
      stroke="#2563eb"
      strokeWidth="2"
      rx="2"
    />
  </>
)}

  </>
)}





    </svg>
  </div>
);


}
export default CountertopDrawing