
import type { ShapeSelectorProps, Shape } from './types';

function ShapeSelector({ selectedShape, onShapeSelect }: ShapeSelectorProps) {
  const shapes: Shape[] = ['Rectangle', 'L', 'U'];

  return (
    <div className="selector-group">
      <div className="selector-label">Shape</div>

      <div className="selector-buttons">
        {shapes.map((shape) => (
          <button
            key={shape}
            type="button"
            className={selectedShape === shape ? 'selected' : ''}
            onClick={() => onShapeSelect(shape)}
          >
            {shape}
          </button>
        ))}
      </div>
    </div>
  );
}

export default ShapeSelector;
