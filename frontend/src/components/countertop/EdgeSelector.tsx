
import type { EdgeSelectorProps, EdgeProfile } from './types';

function EdgeSelector({ selectedEdge, onEdgeSelect }: EdgeSelectorProps) {
  const edges: EdgeProfile[] = ['Eased', 'Bullnose', 'Ogee'];

  return (
    <div className="selector-group">
      <div className="selector-label">Edge Profile</div>

      <div className="selector-buttons">
        {edges.map((edge) => (
          <button
            key={edge}
            type="button"
            className={selectedEdge === edge ? 'selected' : ''}
            onClick={() => onEdgeSelect(edge)}
          >
            {edge}
          </button>
        ))}
      </div>
    </div>
  );
}

export default EdgeSelector;
