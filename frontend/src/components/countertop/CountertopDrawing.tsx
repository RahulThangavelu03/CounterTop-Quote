
import type { Point, CountertopDrawingProps } from "./types";

function CountertopDrawing({
  length,
  width,
  depth,
  selectedShape,
  selectedSink,
}: CountertopDrawingProps) {
  // Validate dimensions
  const hasValidDimensions =
    length !== null &&
    width !== null &&
    length > 0 &&
    width > 0;

  const hasValidDepth =
    selectedShape === "Rectangle" ||
    (
      depth !== null &&
      depth > 0 &&
      length !== null &&
      width !== null &&
      depth < width &&
      (
        selectedShape === "L"
          ? depth < length
          : 2 * depth < length
      )
    );

  const isValid =
    hasValidDimensions &&
    selectedShape !== null &&
    hasValidDepth;

  // Show placeholder until dimensions are valid
  if (!isValid) {
    return (
      <div className="drawing-canvas">
        <div className="drawing-placeholder">
          <div className="placeholder-icon">◇</div>
          <h3>Your countertop preview</h3>
          <p>Select a shape and enter valid dimensions to see your design.</p>
        </div>
      </div>
    );
  }

  // Non-null dimensions after validation
  const validLength = length;
  const validWidth = width;
  const validDepth = depth ?? 0;

  // Drawing scale and position
  const scale = Math.min(
    400 / validLength,
    200 / validWidth
  );

  const offsetX = (500 - validLength * scale) / 2;
  const offsetY = (300 - validWidth * scale) / 2;

  const rectWidth = validLength * scale;
  const rectHeight = validWidth * scale;

  const x = (500 - rectWidth) / 2;
  const y = (300 - rectHeight) / 2;

  // Rectangle single sink
  const sinkWidth = rectWidth * 0.35;
  const sinkHeight = rectHeight * 0.35;

  const sinkX = x + (rectWidth - sinkWidth) / 2;
  const sinkY = y + (rectHeight - sinkHeight) / 2;

  // Rectangle double sinks
  const doubleSinkWidth = rectWidth * 0.30;
  const doubleSinkHeight = rectHeight * 0.35;
  const sinkGap = rectWidth * 0.05;

  const totalSinkWidth = doubleSinkWidth * 2 + sinkGap;

  const firstSinkX = x + (rectWidth - totalSinkWidth) / 2;
  const secondSinkX = firstSinkX + doubleSinkWidth + sinkGap;

  const doubleSinkY = y + (rectHeight - doubleSinkHeight) / 2;

  // Polygon points
  let points: Point[] = [];
  let scaledPoints: Point[] = [];
  let polygonPoints = "";

  // L-shaped countertop
  if (selectedShape === "L") {
    points = [
      { x: 0, y: 0 },
      { x: validLength, y: 0 },
      { x: validLength, y: validDepth },
      { x: validDepth, y: validDepth },
      { x: validDepth, y: validWidth },
      { x: 0, y: validWidth },
    ];

    scaledPoints = points.map((point) => ({
      x: point.x * scale + offsetX,
      y: point.y * scale + offsetY,
    }));

    polygonPoints = scaledPoints
      .map((point) => `${point.x},${point.y}`)
      .join(" ");
  }

  // U-shaped countertop
  if (selectedShape === "U") {
    points = [
      { x: 0, y: 0 },
      { x: validLength, y: 0 },
      { x: validLength, y: validWidth },
      { x: validLength - validDepth, y: validWidth },
      { x: validLength - validDepth, y: validDepth },
      { x: validDepth, y: validDepth },
      { x: validDepth, y: validWidth },
      { x: 0, y: validWidth },
    ];

    scaledPoints = points.map((point) => ({
      x: point.x * scale + offsetX,
      y: point.y * scale + offsetY,
    }));

    polygonPoints = scaledPoints
      .map((point) => `${point.x},${point.y}`)
      .join(" ");
  }

  // L-shaped sink dimensions
  const lSinkWidth = validLength * scale * 0.30;
  const lSinkHeight = validDepth * scale * 0.45;

  const lSinkX = x + (rectWidth - lSinkWidth) / 2;
  const lSinkY = y + (validDepth * scale - lSinkHeight) / 2;

  // L-shaped double sinks
  const lDoubleSinkWidth = validLength * scale * 0.22;
  const lDoubleSinkHeight = validDepth * scale * 0.25;
  const lSinkGap = validLength * scale * 0.04;

  const lTotalSinkWidth =
    lDoubleSinkWidth * 2 + lSinkGap;

  const lFirstSinkX =
    x + (rectWidth - lTotalSinkWidth) / 2;

  const lSecondSinkX =
    lFirstSinkX + lDoubleSinkWidth + lSinkGap;

  const lDoubleSinkY =
    y + (validDepth * scale - lDoubleSinkHeight) / 2;

  // U-shaped sink area
  const uSinkAreaWidth =
    (validLength - 2 * validDepth) * scale;

  const uSinkHeight = validDepth * scale;

  // U-shaped single sink
  const uSinkWidth = uSinkAreaWidth * 0.65;

  const uSinkX =
    x + validDepth * scale +
    (uSinkAreaWidth - uSinkWidth) / 2;

  const uSinkY =
    y + (uSinkHeight - uSinkHeight * 0.45) / 2;

  const uSingleSinkHeight = uSinkHeight * 0.45;

  // U-shaped double sinks
  const uDoubleSinkWidth = uSinkAreaWidth * 0.30;
  const uSinkGap = uSinkAreaWidth * 0.06;

  const uTotalSinkWidth =
    uDoubleSinkWidth * 2 + uSinkGap;

  const uFirstSinkX =
    x + validDepth * scale +
    (uSinkAreaWidth - uTotalSinkWidth) / 2;

  const uSecondSinkX =
    uFirstSinkX + uDoubleSinkWidth + uSinkGap;

  const uDoubleSinkY = uSinkY;

  return (
    <div className="drawing-canvas">
      <svg viewBox="0 0 500 300">
        {/* Rectangle */}
        {selectedShape === "Rectangle" && (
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

            {/* Single sink */}
            {selectedSink === "Single" && (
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

            {/* Double sinks */}
            {selectedSink === "Double" && (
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
            <text
              x={x + rectWidth / 2}
              y={y - 10}
              textAnchor="middle"
            >
              {validLength} inches
            </text>

            {/* Width */}
            <text
              x={x - 10}
              y={y + rectHeight / 2}
              textAnchor="middle"
              transform={`rotate(-90, ${x - 10}, ${y + rectHeight / 2})`}
            >
              {validWidth} inches
            </text>
          </>
        )}

        {/* L Shape */}
        {selectedShape === "L" && (
          <>
            <polygon
              points={polygonPoints}
              fill="#d6d3d1"
              stroke="black"
              strokeWidth="3"
            />

            {/* Length */}
            <text
              x={x + rectWidth / 2}
              y={y - 10}
              textAnchor="middle"
            >
              {validLength} inches
            </text>

            {/* Width */}
            <text
              x={x - 10}
              y={y + rectHeight / 2}
              textAnchor="middle"
              transform={`rotate(-90, ${x - 10}, ${y + rectHeight / 2})`}
            >
              {validWidth} inches
            </text>

            {/* Depth */}
            <text
              x={x + validDepth * scale * 0.25}
              y={y + validDepth * scale * 0.75}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="12"
              fill="#111827"
            >
              {validDepth} inches
            </text>

            {/* L Shape - Single Sink */}
            {selectedSink === "Single" && (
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
            {selectedSink === "Double" && (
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

        {/* U Shape */}
        {selectedShape === "U" && (
          <>
            <polygon
              points={polygonPoints}
              fill="#d6d3d1"
              stroke="black"
              strokeWidth="3"
            />

            {/* Length */}
            <text
              x={x + rectWidth / 2}
              y={y - 10}
              textAnchor="middle"
            >
              {validLength} inches
            </text>

            {/* Width */}
            <text
              x={x - 10}
              y={y + rectHeight / 2}
              textAnchor="middle"
              transform={`rotate(-90, ${x - 10}, ${y + rectHeight / 2})`}
            >
              {validWidth} inches
            </text>

            {/* Left arm depth */}
            <text
              x={x + (validDepth * scale) / 2}
              y={y + (rectHeight + validDepth * scale) / 2}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="14"
              fill="#111827"
              fontWeight="normal"
              transform={`rotate(-90, ${x + (validDepth * scale) / 2}, ${y + (rectHeight + validDepth * scale) / 2})`}
            >
              {validDepth} inches
            </text>

            {/* Right arm depth */}
            <text
              x={x + rectWidth - (validDepth * scale) / 2}
              y={y + (rectHeight + validDepth * scale) / 2}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="14"
              fill="#111827"
              fontWeight="normal"
              transform={`rotate(-90, ${x + rectWidth - (validDepth * scale) / 2}, ${y + (rectHeight + validDepth * scale) / 2})`}
            >
              {validDepth} inches
            </text>

            {/* U Shape - Single Sink */}
            {selectedSink === "Single" && (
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

            {/* U Shape - Double Sinks */}
            {selectedSink === "Double" && (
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

export default CountertopDrawing;
