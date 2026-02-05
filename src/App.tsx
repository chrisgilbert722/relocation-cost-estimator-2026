import { useState } from 'react';
import Header from './components/Header';
import InputCard from './components/InputCard';
import ResultsPanel from './components/ResultsPanel';
import BreakdownTable from './components/BreakdownTable';
import SEOText from './components/SEOText';
import AdContainer from './components/AdContainer';
import Footer from './components/Footer';
import { calculateRelocation, RelocationInput } from './logic/relocationCalculations';

export default function App() {
    const [inputs, setInputs] = useState<RelocationInput>({ moveDistance: 'medium', householdSize: '2-bedroom', serviceLevel: 'full-service', tempHousing: '2-weeks', travelExpenses: 'moderate' });
    const result = calculateRelocation(inputs);
    return (
        <div className="container">
            <Header /><AdContainer slot="top-banner" format="horizontal" /><ResultsPanel result={result} /><InputCard inputs={inputs} setInputs={setInputs} /><BreakdownTable result={result} /><AdContainer slot="mid-content" format="rectangle" /><SEOText /><Footer /><AdContainer slot="sticky-footer" format="horizontal" sticky />
        </div>
    );
}
