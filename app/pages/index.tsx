import portfolioData from '../data/portfolio.json';
import { groupBySector } from '../utils/groupBySector';
import { getPortfolioSummary } from '../utils/summary';
import SummaryCard from '../components/SummaryCard';
import SectorTable from '../components/SectorTable';

export default function Home() {
  const grouped = groupBySector(portfolioData);
  const summary = getPortfolioSummary(portfolioData);

  return (
    <div className="min-h-screen p-6 bg-background text-foreground">
      <h1 className="text-3xl font-bold mb-6">Portfolio Dashboard</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <SummaryCard title="Invested" value={summary.invested} />
        <SummaryCard title="Current" value={summary.current} />
        <SummaryCard title="Gain/Loss" value={summary.gain} isGain={summary.gain >= 0} />
        <SummaryCard title="Gain %" value={parseFloat(summary.gainPercent.toFixed(2))} isGain={summary.gain >= 0} />
      </div>

      {/* Sector Tables */}
      {Object.keys(grouped).map(sector => (
        <SectorTable key={sector} sector={sector} items={grouped[sector]} />
      ))}
    </div>
  );
}
