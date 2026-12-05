function SinkSelector({ selectedSink, onSinkSelect }: { selectedSink: SinkType; onSinkSelect: (sink: SinkType) => void }) {
    return (
        <div className="sink-selector">

            <div className="sink-buttons">
            <button className={selectedSink === 'None' ? 'selected' : ''} onClick={() => onSinkSelect('NoSink')}>No Sink</button>
            <button className={selectedSink === 'Single' ? 'selected' : ''} onClick={() => onSinkSelect('Single')}>Single Sink</button>
            <button className={selectedSink === 'Double' ? 'selected' : ''} onClick={() => onSinkSelect('Double')}>Double Sink</button>
        </div>
        </div>
    );
}

export default SinkSelector;