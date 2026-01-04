import yahooFinance from "yahoo-finance2"
export async function fetchStockData(ticker: string) {
  try {
    const quote = await yahooFinance.quote(ticker);
    return {
      CMP: quote.regularMarketPrice || 0,
      PERatio: quote.trailingPE || 0,
      LatestEarnings: quote.trailingEps || 0,
    };
  } catch (err) {
    console.error("API Error:", err);
    return { CMP: 0, PERatio: 0, LatestEarnings: 0 };
  }
}
