type CountertopDrawingProps  = {
  width: number | null;
  length: number | null;
  depth: number | null;
  selectedShape: 'Rectangle' | 'L' | 'U' | null;
 
};


type Point = {
  x: number;  
  y: number;
}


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


let points : Point[] = [];

let scaledPoints : Point[] = [];

let polygonPoints = '';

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



return (
  <div>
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
  x={x + (length + depth) * scale / 2}
  y={y + depth * scale - 10}
  textAnchor="middle"
>
  {depth} inches
</text>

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
  x={x + depth * scale + 25}
  y={y + rectHeight / 2}
  textAnchor="middle"
  transform={`rotate(-90, ${x + depth * scale + 15}, ${y + rectHeight / 2})`}
>
  {depth} inches
</text>

{/* Right arm depth */}
<text
  x={x + (length - depth) * scale - 25}
  y={y + rectHeight / 2}
  textAnchor="middle"
  transform={`rotate(-90, ${x + (length - depth) * scale - 15}, ${y + rectHeight / 2})`}
>
  {depth} inches
</text>

  </>
)}
    </svg>
  </div>
);


}
export default CountertopDrawing