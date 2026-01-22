import { motion } from "motion/react";
import { useLanguage } from "@/app/i18n/LanguageContext";

interface SentimentIndexProps {
  crypto: string;
  value: string;
  status: string;
  progress: number;
  index: number;
}

export function SentimentIndex({ crypto, value, status, progress, index }: SentimentIndexProps) {
  const { t } = useLanguage();
  
  const getStatusColor = () => {
    if (status.includes('涨') || status.includes('Bullish')) {
      return '#39FF14';
    } else if (status.includes('跌') || status.includes('Bearish')) {
      return '#FF3131';
    }
    return '#8E9297';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ 
        boxShadow: "0 0 30px rgba(57, 255, 20, 0.2)",
        scale: 1.02
      }}
      className="relative bg-[#1a1a1a] border border-[#2D3139] p-6 overflow-hidden group"
    >
      {/* Title */}
      <div className="text-xs font-mono text-[#8E9297] mb-3 tracking-wider">
        {crypto} {t.sentiment.index}
      </div>

      {/* Value */}
      <div className="text-4xl font-mono font-bold text-[#E8E8E8] mb-4 tracking-tight">
        {value}
      </div>

      {/* Status Tags */}
      <div className="flex items-center gap-2 mb-6">
        <span className="text-xs font-mono text-[#8E9297]">{status.split('/')[0].trim()}</span>
        <span className="text-[#2D3139]">/</span>
        <span 
          className="text-xs font-mono"
          style={{ color: getStatusColor() }}
        >
          {status.split('/')[1]?.trim() || status.split('/')[0].trim()}
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-full h-1 bg-[#2a2f3e] overflow-hidden mb-3">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ delay: index * 0.1 + 0.3, duration: 1, ease: "easeOut" }}
          className="h-full"
          style={{
            background: `linear-gradient(to right, ${getStatusColor()}, ${getStatusColor()}aa)`,
            boxShadow: `0 0 10px ${getStatusColor()}66`
          }}
        />
      </div>

      {/* Footer labels */}
      <div className="flex items-center justify-between text-xs font-sans text-[#8E9297]">
        <span>{t.sentiment.risk.split('/')[0].trim()}</span>
        <span className="text-[#2D3139]">/</span>
        <span>{t.sentiment.risk.split('/')[1]?.trim()}</span>
      </div>

      {/* Hover effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-[#39FF1408] to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
        animate={{
          x: ['-100%', '100%'],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "linear"
        }}
      />
    </motion.div>
  );
}