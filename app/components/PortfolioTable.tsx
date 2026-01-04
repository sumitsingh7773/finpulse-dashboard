"use client";
import { groupBySector, calculateSectorTotals } from "../utils/groupBySector";
import React, { useEffect, useState, useMemo } from "react";
import portfolioData from "../data/mappedData.json";

type Stock = {
  No: number;
  Particulars: string;
  NSE_BSE?: string | number;
  Qty?: number;
  Investment?: number;
  CMP?: number;
  PERatio?: number;
  PresentValue?: number;
  GainLoss?: number;
};

export default function PortfolioTable() {
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const initialStocks = portfolioData.filter(
      (s: Stock) => typeof s.No === "number"
    );
    setStocks(initialStocks);
  }, []);

  useEffect(() => {
    if (!stocks.length) return;

    const fetchAllData = async () => {
      const updated = await Promise.all(
        stocks.map(async (s) => {
          if (!s.NSE_BSE || typeof s.NSE_BSE === "number") return s;
          const ticker = `${s.NSE_BSE.toUpperCase()}.NS`;
          try {
            const res = await fetch(`/api/stocks?ticker=${ticker}`);
            if (!res.ok) throw new Error("API failed");

            const data = await res.json();
            const presentValue = (s.Qty || 0) * (data.CMP || 0);
            const gainLoss = presentValue - (s.Investment || 0);

            return {
              ...s,
              CMP: data.CMP || 0,
              PERatio: data.PERatio || 0,
              PresentValue: presentValue,
              GainLoss: gainLoss,
            };
          } catch {
            return s;
          }
        })
      );
      setStocks(updated);
    };

    fetchAllData();
    const interval = setInterval(fetchAllData, 15000);
    return () => clearInterval(interval);
  }, [stocks.length]);

  const filtered = useMemo(
    () =>
      stocks.filter((s) =>
        (s.Particulars || "").toLowerCase().includes(search.toLowerCase())
      ),
    [search, stocks]
  );

  const total = useMemo(
    () => filtered.reduce((sum, s) => sum + (s.PresentValue || 0), 0),
    [filtered]
  );

  const formatNumber = (num: number) =>
    num.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center text-indigo-700">
        FinPulse Portfolio Dashboard
      </h1>

      <input
        type="text"
        placeholder="Search stock..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-4 p-3 border rounded w-full focus:outline-indigo-500 focus:ring focus:ring-indigo-200"
      />

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 shadow-sm">
          <thead className="bg-indigo-100 text-gray-800 uppercase text-sm">
            <tr>
              <th className="p-3 border">Stock Name</th>
              <th className="p-3 border">Qty</th>
              <th className="p-3 border">CMP</th>
              <th className="p-3 border">Present Value</th>
              <th className="p-3 border">Gain/Loss</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s, i) => (
              <tr
                key={i}
                className={`hover:bg-indigo-50 ${
                  i % 2 === 0 ? "bg-white" : "bg-gray-50"
                }`}
              >
                <td className="p-2 border font-medium">{s.Particulars}</td>
                <td className="p-2 border">{s.Qty}</td>
                <td className="p-2 border">{formatNumber(s.CMP || 0)}</td>
                <td className="p-2 border">{formatNumber(s.PresentValue || 0)}</td>
                <td
                  className={`p-2 border font-semibold ${
                    (s.GainLoss || 0) >= 0 ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {formatNumber(s.GainLoss || 0)}
                </td>
              </tr>
            ))}

            <tr className="bg-indigo-200 font-bold">
              <td className="p-3 border" colSpan={3}>
                TOTAL
              </td>
              <td className="p-3 border">{formatNumber(total)}</td>
              <td className="p-3 border"></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
