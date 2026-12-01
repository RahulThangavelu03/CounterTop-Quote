type DimensionInputsProps = {
  width: number;
  length: number;
  onWidthChange: (value: number) => void;
  onLengthChange: (value: number) => void;
};

function DimensionInputs({
  width,
  length,
  onWidthChange,
  onLengthChange
}: DimensionInputsProps) {
  return (
    <div>
      <label>Length (inches)</label>
      <input
        type="number"
        min={0}
        value={length}
        onChange={(e) => onLengthChange(Number(e.target.value))}
      />

      <label>Width (inches)</label>
      <input
        type="number"
        min={0}
        value={width}
        onChange={(e) => onWidthChange(Number(e.target.value))}
      />
    </div>
  );
}

export default DimensionInputs;