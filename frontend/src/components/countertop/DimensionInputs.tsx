
import type { DimensionInputsProps } from './types';

function DimensionInputs({
  width,
  length,
  depth,
  selectedShape,
  onWidthChange,
  onLengthChange,
  onDepthChange,
}: DimensionInputsProps) {
  return (
    <div className="dimension-inputs">
      <label htmlFor="length">Length (inches)</label>
      <input
        id="length"
        type="number"
        min={0}
        step="any"
        value={length ?? ''}
        onChange={(e) =>
          onLengthChange(
            e.target.value === '' ? null : Number(e.target.value)
          )
        }
      />

      <label htmlFor="width">Width (inches)</label>
      <input
        id="width"
        type="number"
        min={0}
        step="any"
        value={width ?? ''}
        onChange={(e) =>
          onWidthChange(
            e.target.value === '' ? null : Number(e.target.value)
          )
        }
      />

      {selectedShape !== 'Rectangle' && selectedShape !== null && (
        <>
          <label htmlFor="depth">Depth (inches)</label>
          <input
            id="depth"
            type="number"
            min={0}
            step="any"
            value={depth ?? ''}
            onChange={(e) =>
              onDepthChange(
                e.target.value === '' ? null : Number(e.target.value)
              )
            }
          />
        </>
      )}
    </div>
  );
}

export default DimensionInputs;
