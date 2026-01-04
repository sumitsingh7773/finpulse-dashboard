import { NextResponse } from "next/server";
import YahooFinance from "yahoo-finance2";

const yahooFinance = new YahooFinance();

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const ticker = searchParams.get("ticker");

    if (!ticker) {
      return NextResponse.json({ CMP: 0, PERatio: 0 });
    }

    const quote = await yahooFinance.quote(ticker);

    if (!quote) {
      return NextResponse.json({ CMP: 0, PERatio: 0 });
    }

    return NextResponse.json({
      CMP: quote.regularMarketPrice ?? 0,
      PERatio: quote.trailingPE ?? 0,
    });
  } catch (error) {
    console.error("API fetch error:", error);
    return NextResponse.json({ CMP: 0, PERatio: 0 });
  }
}
