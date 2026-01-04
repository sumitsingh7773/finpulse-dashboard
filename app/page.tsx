import PortfolioTable from "./components/PortfolioTable";
import portfolioData from "./data/mappedData.json"; 
import { getPortfolioData, groupBySector, getPortfolioSummary } from './services/portfolioService';
import SummaryCard from './components/SummaryCard';
import SectorTable from './components/SectorTable';

export default function Home() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4"></h1>
      <PortfolioTable stocks={portfolioData} />
    </div>
  );
}
