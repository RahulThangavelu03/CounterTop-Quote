function CountertopEditor({ selectedCorner, onCornerSelect }: { selectedCorner: CornerStyle; onCornerSelect: (corner: CornerStyle) => void }) {   

    return (
        <div>

            <div className="corner-selector">

                <button className={selectedCorner === 'Standard' ? 'selected' : ''} onClick={() => onCornerSelect('Standard')}>Standard</button>
                <button className={selectedCorner === 'Rounded' ? 'selected' : ''} onClick={() => onCornerSelect('Rounded')}>Rounded</button>
                <button className={selectedCorner === 'Beveled' ? 'selected' : ''} onClick={() => onCornerSelect('Beveled')}>Beveled</button>
            </div>



        </div>
            )

}

export default CountertopEditor;