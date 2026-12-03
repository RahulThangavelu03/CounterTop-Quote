type DimensionInputsProps = {
  width: number | null;
  length: number | null;
  depth: number | null;
  selectedShape: 'Rectangle' | 'L' | 'U' | null;
  onWidthChange: (value: number | null) => void;
  onLengthChange: (value: number | null) => void;
  onDepthChange: (value: number | null) => void;
};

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
    <div>
      <label>Length (inches)</label>
      <input
        type="number"
        min={0}
        value={length??''}
        onChange={(e) => onLengthChange(e.target.value === '' ? null : Number(e.target.value))}
      />

      <label>Width (inches)</label>
      <input
        type="number"
        min={0}
        value={width?? ''}
        onChange={(e) => onWidthChange(e.target.value === '' ? null : Number(e.target.value))}
      />
   

    {selectedShape !== 'Rectangle' && selectedShape !== null && (
  <>
    <label>Depth (inches)</label>
    <input
      type="number"
      min={0}
      value={depth ?? ''}
      onChange={(e) =>
        onDepthChange(e.target.value === '' ? null : Number(e.target.value))
      }
    />
  </>
)}
  </div>
  );
}

export default DimensionInputs;