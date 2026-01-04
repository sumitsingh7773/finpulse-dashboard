interface SectorTableProps {
  sector: string;
  items: any[];
}

const SectorTable = ({ sector, items }: SectorTableProps) => {
  const sectorInvested = items.reduce((sum, i) => sum + i.invested, 0);
  const sectorCurrent = items.reduce((sum, i) => sum + i.current, 0);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-4 mb-6">
      <h2 className="text-xl font-semibold mb-2">{sector}</h2>
      <p className="text-gray-500 dark:text-gray-300 mb-2">
        Subtotal: Invested {sectorInvested.toLocaleString()} | Current {sectorCurrent.toLocaleString()}
      </p>
      <table className="w-full text-left border-collapse">
        <thead className="bg-gray-100 dark:bg-gray-700 sticky top-0">
          <tr>
            <th className="p-2">Name</th>
            <th className="p-2">Invested</th>
            <th className="p-2">Current</th>
            <th className="p-2">Gain/Loss</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, idx) => {
            const gain = item.current - item.invested;
            return (
              <tr key={idx} className="odd:bg-gray-50 even:bg-white dark:odd:bg-gray-900 dark:even:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <td className="p-2">{item.name}</td>
                <td className="p-2">{item.invested.toLocaleString()}</td>
                <td className="p-2">{item.current.toLocaleString()}</td>
                <td className={`p-2 ${gain >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                  {gain.toLocaleString()}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default SectorTable;
