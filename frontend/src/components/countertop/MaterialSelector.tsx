
import type { MaterialSelectorProps, Material } from './types';

function MaterialSelector({
  selectedMaterial,
  onMaterialChange,
}: MaterialSelectorProps) {
  const materials: Material[] = ['Granite', 'Quartz', 'Marble'];

  return (
    <div className="selector-group">
      <div className="selector-label">Material</div>

      <div className="selector-buttons">
        {materials.map((material) => (
          <button
            key={material}
            type="button"
            className={selectedMaterial === material ? 'selected' : ''}
            onClick={() => onMaterialChange(material)}
          >
            {material}
          </button>
        ))}
      </div>
    </div>
  );
}

export default MaterialSelector;
