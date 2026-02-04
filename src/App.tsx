import { useState } from 'react';
import Header from './components/Header';
import InputCard from './components/InputCard';
import ResultsPanel from './components/ResultsPanel';
import BreakdownTable from './components/BreakdownTable';
import SEOText from './components/SEOText';
import AdContainer from './components/AdContainer';
import Footer from './components/Footer';
import { calculatePtoPayout, PtoPayoutInput } from './logic/ptoPayoutCalculations';

export default function App() {
    const [inputs, setInputs] = useState<PtoPayoutInput>({
        accruedHours: 80,
        payRate: 35,
        state: 'CA',
        employerPolicy: 'unknown',
    });
    const result = calculatePtoPayout(inputs);
    return (
        <div className="container">
            <Header />
            <AdContainer slot="top-banner" format="horizontal" />
            <ResultsPanel result={result} />
            <InputCard inputs={inputs} setInputs={setInputs} />
            <BreakdownTable result={result} />
            <AdContainer slot="mid-content" format="rectangle" />
            <SEOText />
            <Footer />
            <AdContainer slot="sticky-footer" format="horizontal" sticky />
        </div>
    );
}
