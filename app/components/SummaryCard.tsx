interface SummaryCardProps {
  title: string;
  value: number;
  isGain?: boolean;
}

const SummaryCard = ({ title, value, isGain }: SummaryCardProps) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-4 flex flex-col items-center">
      <h3 className="text-gray-500 dark:text-gray-300">{title}</h3>
      <p className={`text-2xl font-bold ${isGain === undefined ? '' : isGain ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
        {value.toLocaleString()}
      </p>
    </div>
  );
};

export default SummaryCard;
