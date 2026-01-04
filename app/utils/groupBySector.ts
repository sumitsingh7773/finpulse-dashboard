export function groupBySector(data: any[]) {
  const result: Record<string, any[]> = {};
  
  data.forEach(item => {
    const sector = item.sector || 'Unknown';
    if (!result[sector]) {
      result[sector] = [];
    }
    result[sector].push(item);
  });

  return result;
}

export function calculateSectorTotals(groupedData: Record<string, any[]>) {
  const totals: Record<string, number> = {};

  for (const sector in groupedData) {
    totals[sector] = groupedData[sector].reduce((sum, item) => sum + (item.value || 0), 0);
  }

  return totals;
}