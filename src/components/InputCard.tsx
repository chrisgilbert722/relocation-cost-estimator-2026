import { RelocationInput } from '../logic/relocationCalculations';

interface InputCardProps { inputs: RelocationInput; setInputs: React.Dispatch<React.SetStateAction<RelocationInput>>; }

export default function InputCard({ inputs, setInputs }: InputCardProps) {
    return (
        <div className="card">
            <div className="input-grid">
                <div className="input-group"><label>Move Distance</label>
                    <select value={inputs.moveDistance} onChange={e => setInputs(prev => ({ ...prev, moveDistance: e.target.value }))}>
                        <option value="local">Local (under 50 miles)</option>
                        <option value="short">Short (50–250 miles)</option>
                        <option value="medium">Medium (250–1,000 miles)</option>
                        <option value="long">Long (1,000–2,500 miles)</option>
                        <option value="cross-country">Cross-Country (2,500+ miles)</option>
                    </select>
                </div>
                <div className="input-group"><label>Household Size</label>
                    <select value={inputs.householdSize} onChange={e => setInputs(prev => ({ ...prev, householdSize: e.target.value }))}>
                        <option value="studio">Studio / Minimal</option>
                        <option value="1-bedroom">1 Bedroom</option>
                        <option value="2-bedroom">2 Bedrooms</option>
                        <option value="3-bedroom">3 Bedrooms</option>
                        <option value="4-plus">4+ Bedrooms</option>
                    </select>
                </div>
                <div className="input-group"><label>Moving Service Level</label>
                    <select value={inputs.serviceLevel} onChange={e => setInputs(prev => ({ ...prev, serviceLevel: e.target.value }))}>
                        <option value="diy">DIY (Truck Rental)</option>
                        <option value="partial">Partial Service</option>
                        <option value="full-service">Full Service</option>
                        <option value="premium">Premium / White Glove</option>
                    </select>
                </div>
                <div className="input-group"><label>Temporary Housing Needs</label>
                    <select value={inputs.tempHousing} onChange={e => setInputs(prev => ({ ...prev, tempHousing: e.target.value }))}>
                        <option value="none">None</option>
                        <option value="1-week">1 Week</option>
                        <option value="2-weeks">2 Weeks</option>
                        <option value="1-month">1 Month</option>
                        <option value="2-months">2 Months</option>
                    </select>
                </div>
                <div className="input-group"><label>Travel Expenses</label>
                    <select value={inputs.travelExpenses} onChange={e => setInputs(prev => ({ ...prev, travelExpenses: e.target.value }))}>
                        <option value="minimal">Minimal</option>
                        <option value="moderate">Moderate</option>
                        <option value="significant">Significant</option>
                        <option value="extensive">Extensive</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
