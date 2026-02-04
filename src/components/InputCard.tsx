import { PtoPayoutInput } from '../logic/ptoPayoutCalculations';

interface InputCardProps {
    inputs: PtoPayoutInput;
    setInputs: React.Dispatch<React.SetStateAction<PtoPayoutInput>>;
}

export default function InputCard({ inputs, setInputs }: InputCardProps) {
    return (
        <div className="card">
            <div className="input-grid">
                <div className="input-group">
                    <label>Accrued PTO Hours</label>
                    <input type="number" min="0" step="4" value={inputs.accruedHours} onChange={e => setInputs(prev => ({ ...prev, accruedHours: Number(e.target.value) }))} />
                </div>
                <div className="input-group">
                    <label>Hourly Pay Rate ($)</label>
                    <input type="number" min="0" step="1" value={inputs.payRate} onChange={e => setInputs(prev => ({ ...prev, payRate: Number(e.target.value) }))} />
                </div>
                <div className="input-group">
                    <label>State of Employment</label>
                    <select value={inputs.state} onChange={e => setInputs(prev => ({ ...prev, state: e.target.value }))}>
                        <option value="CA">California</option>
                        <option value="CO">Colorado</option>
                        <option value="IL">Illinois</option>
                        <option value="MA">Massachusetts</option>
                        <option value="NY">New York</option>
                        <option value="MT">Montana</option>
                        <option value="NE">Nebraska</option>
                        <option value="ND">North Dakota</option>
                        <option value="LA">Louisiana</option>
                        <option value="TX">Texas</option>
                        <option value="FL">Florida</option>
                        <option value="PA">Pennsylvania</option>
                        <option value="OH">Ohio</option>
                        <option value="GA">Georgia</option>
                        <option value="OTHER">Other State</option>
                    </select>
                </div>
                <div className="input-group">
                    <label>Employer Payout Policy (if known)</label>
                    <select value={inputs.employerPolicy} onChange={e => setInputs(prev => ({ ...prev, employerPolicy: e.target.value }))}>
                        <option value="unknown">Unknown / Not Sure</option>
                        <option value="pays-out">Employer Pays Out PTO</option>
                        <option value="partial">Partial Payout Policy</option>
                        <option value="no-payout">No Payout Policy</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
