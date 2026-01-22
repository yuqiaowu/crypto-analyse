import { motion } from "motion/react";
import { Activity } from "lucide-react";
import { useLanguage } from "@/app/i18n/LanguageContext";

interface CryptoCardProps {
  symbol: string;
  name: string;
  price: string;
  change: string;
  rsi: string;
  rate: string;
  sentiment: 'BULLISH' | 'BEARISH';
  sentimentScore: number;
  description: string;
  index: number;
}

export function CryptoCard({ 
  symbol, 
  name, 
  price, 
  change, 
  rsi, 
  rate, 
  sentiment,
  sentimentScore,
  description,
  index
}: CryptoCardProps) {
  const { t } = useLanguage();
  const isPositive = change.startsWith('+');
  const isBullish = sentiment === 'BULLISH';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ 
        scale: 1.05,
        boxShadow: "0 0 30px rgba(57, 255, 20, 0.2)"
      }}
      className="relative bg-[#1a1a1a] border border-[#2D3139] p-4 overflow-hidden group"
    >
      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-20 h-20">
        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-[#8E929733] to-transparent" />
      </div>

      {/* Glitch lines */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#39FF14] to-transparent opacity-50" />
      
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-mono font-bold text-[#E8E8E8] mb-1 tracking-wide">{symbol}</h3>
            <div className="text-xs font-sans text-[#8E9297]">{name}</div>
          </div>
          
          <motion.div
            animate={{ 
              scale: [1, 1.1, 1],
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className={`px-3 py-1 border ${
              isBullish 
                ? 'border-[#39FF14] text-[#39FF14] bg-[#39FF1411]' 
                : 'border-[#FF3131] text-[#FF3131] bg-[#FF313111]'
            } text-xs font-mono uppercase tracking-wider`}
            style={{
              boxShadow: isBullish 
                ? '0 0 8px rgba(57, 255, 20, 0.3)' 
                : '0 0 8px rgba(255, 49, 49, 0.3)'
            }}
          >
            {sentiment}({sentimentScore})
          </motion.div>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-3 mb-6">
          <div className="text-2xl font-mono font-bold text-[#E8E8E8]">{price}</div>
          <div className={`flex items-center gap-1 text-base font-mono ${
            isPositive ? 'text-[#39FF14]' : 'text-[#FF3131]'
          }`}>
            <Activity className="w-4 h-4" />
            {change}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <div className="text-xs font-sans text-[#8E9297] mb-1">{t.crypto.rsi}</div>
            <div className="text-sm font-mono text-[#E8E8E8]">{rsi}</div>
          </div>
          <div>
            <div className="text-xs font-sans text-[#8E9297] mb-1">{t.crypto.rate}</div>
            <div className="text-sm font-mono text-[#E8E8E8]">{rate}</div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full h-2 bg-[#2a2f3e] mb-4 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${sentimentScore}%` }}
            transition={{ delay: index * 0.1 + 0.3, duration: 1, ease: "easeOut" }}
            className={`h-full ${
              isBullish 
                ? 'bg-gradient-to-r from-[#39FF14] to-[#2DD00F]' 
                : 'bg-gradient-to-r from-[#FF3131] to-[#CC0044]'
            }`}
            style={{
              boxShadow: isBullish 
                ? '0 0 10px rgba(57, 255, 20, 0.6)' 
                : '0 0 10px rgba(255, 49, 49, 0.6)'
            }}
          />
        </div>

        {/* Description */}
        <p className="text-xs font-sans text-[#8E9297] leading-relaxed">
          {description}
        </p>
      </div>

      {/* Animated scan line */}
      <motion.div
        className="absolute left-0 w-full h-px bg-gradient-to-r from-transparent via-[#39FF14] to-transparent opacity-0 group-hover:opacity-100"
        animate={{
          y: [0, 300],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "linear"
        }}
      />
    </motion.div>
  );
}