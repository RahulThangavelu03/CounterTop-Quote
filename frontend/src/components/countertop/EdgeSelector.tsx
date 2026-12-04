function EdgeSelector({ selectedEdge, onEdgeSelect }: { selectedEdge: EdgeProfile; onEdgeSelect: (edge: EdgeProfile) => void }) {


    return (

<div id="edge-selector">

<div className="edge-buttons">

    <button className={selectedEdge === 'Eased' ? 'selected' : ''} onClick={() => onEdgeSelect('Eased')}>Eased</button>
      <button className={selectedEdge === 'Bullnose' ? 'selected' : ''} onClick={() => onEdgeSelect('Bullnose')}>Bullnose</button>
        <button className={selectedEdge === 'Ogee' ? 'selected' : ''} onClick={() => onEdgeSelect('Ogee')}>Ogee</button>
</div>



</div>

    )

}

export default EdgeSelector;