
import type { CornerSelectorProps, CornerStyle } from './types';

function CornerSelector({
  selectedCorner,
  onCornerSelect,
}: CornerSelectorProps) {
  const corners: CornerStyle[] = ['Standard', 'Rounded', 'Beveled'];

  return (
    <div className="selector-group">
      <div className="selector-label">Corner Finish</div>

      <div className="selector-buttons">
        {corners.map((corner) => (
          <button
            key={corner}
            type="button"
            className={selectedCorner === corner ? 'selected' : ''}
            onClick={() => onCornerSelect(corner)}
          >
            {corner}
          </button>
        ))}
      </div>
    </div>
  );
}

export default CornerSelector;
