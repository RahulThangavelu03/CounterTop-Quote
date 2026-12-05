function CountertopEditor({ selectedCorner, onCornerSelect }: { selectedCorner: CornerStyle; onCornerSelect: (corner: CornerStyle) => void }) {   

    return (
        <div>

            <div className="corner-selector">

                <button className={selectedCorner === 'Standard' ? 'active' : ''} onClick={() => onCornerSelect('Standard')}>Standard</button>
                <button className={selectedCorner === 'Rounded' ? 'active' : ''} onClick={() => onCornerSelect('Rounded')}>Rounded</button>
                <button className={selectedCorner === 'Beveled' ? 'active' : ''} onClick={() => onCornerSelect('Beveled')}>Beveled</button>
            </div>



        </div>
            )

}

export default CountertopEditor;