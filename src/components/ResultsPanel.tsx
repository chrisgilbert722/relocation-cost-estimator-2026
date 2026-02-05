import { RelocationResult } from '../logic/relocationCalculations';
interface ResultsPanelProps { result: RelocationResult; }
const fmt = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
export default function ResultsPanel({ result }: ResultsPanelProps) {
    return (
        <div className="results-panel">
            <h2>Estimated Total Relocation Cost</h2>
            <div className="hero-number">{fmt(result.totalCostLow)} – {fmt(result.totalCostHigh)}</div>
            <div className="hero-label">Total relocation cost estimate</div>
            <div className="secondary-results">
                <div className="secondary-stat"><div className="stat-value">{fmt(result.movingCostLow)} – {fmt(result.movingCostHigh)}</div><div className="stat-label">Moving Costs</div></div>
                <div className="secondary-stat"><div className="stat-value">{fmt(result.travelCostLow)}</div><div className="stat-label">Travel/Housing (Low)</div></div>
                <div className="secondary-stat"><div className="stat-value">{fmt(result.travelCostHigh)}</div><div className="stat-label">Travel/Housing (High)</div></div>
            </div>
        </div>
    );
}
