import type { DebugMetric } from '../../learning/types';

type DebugPanelProps = {
  metrics: readonly DebugMetric[];
  note?: string | undefined;
};

export function DebugPanel({ metrics, note }: DebugPanelProps) {
  return (
    <section className="debug-panel" aria-label="Debug metrics">
      <div className="section-kicker">DEBUG · измеряемые значения</div>
      <dl>
        {metrics.map((metric) => (
          <div key={metric.label}>
            <dt>{metric.label}</dt>
            <dd>{metric.value}</dd>
          </div>
        ))}
      </dl>
      {note ? <p className="debug-note">{note}</p> : null}
    </section>
  );
}
