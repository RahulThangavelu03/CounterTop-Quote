
type CountertopDrawingProps = {
    length: number;
    width: number;
};

function CountertopDrawing({length, width}: CountertopDrawingProps) {





const isValid = length > 0 && width > 0;

const scale = isValid ? Math.min(400 / width, 200 / length) : 0;

const rectWidth = isValid ? width * scale : 0;
const rectHeight = isValid ? length * scale : 0;

const x = isValid ? (500 - rectWidth) / 2 : 0;
const y = isValid ? (300 - rectHeight) / 2 : 0;



    return(

<div>


<svg viewBox="0 0 500 300">
  <rect
    x={x}
    y={y}
    width={rectWidth}
    height={rectHeight}
    fill="#d6d3d1"
    stroke="black"
    strokeWidth="3"
  />
</svg>

</div>

    )


}
export default CountertopDrawing