import { PtoPayoutResult } from '../logic/ptoPayoutCalculations';

interface BreakdownTableProps { result: PtoPayoutResult; }

export default function BreakdownTable({ result }: BreakdownTableProps) {
    return (
        <div className="card">
            <h3 style={{ margin: '0 0 1rem' }}>Payout Breakdown & State Policy</h3>
            <table>
                <thead>
                    <tr>
                        <th>Component</th>
                        <th>Low Estimate</th>
                        <th>High Estimate</th>
                    </tr>
                </thead>
                <tbody>
                    {result.breakdown.map((row, i) => (
                        <tr key={i}>
                            <td>{row.label}</td>
                            <td>{row.valueLow}</td>
                            <td>{row.valueHigh}</td>
                        </tr>
                    ))}
                    <tr>
                        <td colSpan={3} style={{ fontSize: '0.85rem', color: '#64748b', paddingTop: '0.75rem' }}>
                            {result.statePolicyIndicator}
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}
