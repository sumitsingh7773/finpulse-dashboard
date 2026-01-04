import mappedData from '../data/mappedData.json';

export function getPortfolioData() {
  return mappedData;
}

export function groupBySector(data: any[]) {
  return data.reduce((acc, item) => {
    if (!acc[item.sector]) acc[item.sector] = [];
    acc[item.sector].push(item);
    return acc;
  }, {} as Record<string, any[]>);
}

export function getPortfolioSummary(data: any[]) {
  const invested = data.reduce((sum, item) => sum + item.invested, 0);
  const current = data.reduce((sum, item) => sum + item.current, 0);
  const gain = current - invested;
  const gainPercent = (gain / invested) * 100;
  return { invested, current, gain, gainPercent };
}