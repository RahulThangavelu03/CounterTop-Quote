
import type { SinkSelectorProps, SinkType } from './types';

function SinkSelector({ selectedSink, onSinkSelect }: SinkSelectorProps) {
  const sinks: { value: SinkType; label: string }[] = [
    { value: 'None', label: 'No Sink' },
    { value: 'Single', label: 'Single Sink' },
    { value: 'Double', label: 'Double Sink' },
  ];

  return (
    <div className="selector-group">
      <div className="selector-label">Sink</div>

      <div className="selector-buttons">
        {sinks.map((sink) => (
          <button
            key={sink.value}
            type="button"
            className={selectedSink === sink.value ? 'selected' : ''}
            onClick={() => onSinkSelect(sink.value)}
          >
            {sink.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SinkSelector;
