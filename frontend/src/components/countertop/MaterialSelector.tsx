function MaterialSelector({ selectedMaterial, onMaterialChange }: { selectedMaterial: Material; onMaterialChange: (material: Material) => void }) {
  const handleMaterialSelect = (material: Material) => {
    onMaterialChange(material);
    console.log(`Selected material: ${material}`);
  };

  

  return (
    <div id="material-selector">
      <div>Material</div>
      <button
        onClick={() => handleMaterialSelect('Granite')}
        className={selectedMaterial === 'Granite' ? 'selected' : ''}
      >
        Granite
      </button>
      <button
        onClick={() => handleMaterialSelect('Quartz')}
        className={selectedMaterial === 'Quartz' ? 'selected' : ''}
      >
        Quartz
      </button>
      <button
        onClick={() => handleMaterialSelect('Marble')}
        className={selectedMaterial === 'Marble' ? 'selected' : ''}
      >
        Marble
      </button>
      
    </div>
  );
}

export default MaterialSelector;