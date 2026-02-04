import { PtoPayoutResult } from '../logic/ptoPayoutCalculations';

interface ResultsPanelProps { result: PtoPayoutResult; }

const fmt = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export default function ResultsPanel({ result }: ResultsPanelProps) {
    return (
        <div className="results-panel">
            <h2>Estimated PTO Payout Range</h2>
            <div className="hero-number">{fmt(result.payoutLow)} – {fmt(result.payoutHigh)}</div>
            <div className="hero-label">Informational estimate only — not legal advice</div>
            <div className="secondary-results">
                <div className="secondary-stat">
                    <div className="stat-value">{result.hoursValue} hrs</div>
                    <div className="stat-label">Accrued Hours</div>
                </div>
                <div className="secondary-stat">
                    <div className="stat-value">{fmt(result.dollarPerHour)}/hr</div>
                    <div className="stat-label">Hourly Rate</div>
                </div>
                <div className="secondary-stat">
                    <div className="stat-value">{fmt(result.hoursValue * result.dollarPerHour)}</div>
                    <div className="stat-label">Full PTO Value</div>
                </div>
            </div>
        </div>
    );
}
