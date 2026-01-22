import { motion } from "motion/react";
import { useLanguage } from "@/app/i18n/LanguageContext";

interface DetailedStatProps {
  title: string;
  subtitle?: string;
  items: Array<{
    label: string;
    value: string;
    sentiment?: string;
  }>;
  index: number;
}

function DetailedStatCard({ title, subtitle, items, index }: DetailedStatProps) {
  const getSentimentClass = (sentiment: string) => {
    if (sentiment.includes('利多') || sentiment.includes('偏低') || sentiment.includes('鸽派') || 
        sentiment.includes('Bullish') || sentiment.includes('Low') || sentiment.includes('Dovish')) {
      return 'text-[#39FF14] bg-[#39FF1422]';
    }
    return 'text-[#FF3131] bg-[#FF313122]';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ 
        scale: 1.02,
        boxShadow: "0 0 30px rgba(57, 255, 20, 0.2)"
      }}
      className="relative bg-[#1a1a1a] border border-[#2D3139] p-5 overflow-hidden group"
    >
      <h3 className="text-sm font-mono font-medium text-[#E8E8E8] mb-4 pl-1 tracking-wide">{title}</h3>
      {subtitle && (
        <p className="text-xs font-sans text-[#39FF14] mb-3 pl-1 bg-[#39FF1422] inline-block px-2 py-0.5 rounded border border-[#39FF1444]">
          {subtitle}
        </p>
      )}
      
      <div className="space-y-3">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center justify-between">
            <span className="text-xs font-sans text-[#8E9297]">{item.label}</span>
            <div className="flex items-center gap-2">
              <span className="text-sm text-[#E8E8E8] font-mono">{item.value}</span>
              {item.sentiment && (
                <span className={`text-xs font-mono px-2 py-0.5 rounded ${getSentimentClass(item.sentiment)}`}>
                  {item.sentiment}
                </span>
              )}
            </div>
          </div>
        ))}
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

export function DetailedStats() {
  const { t } = useLanguage();
  
  const stats = [
    {
      title: t.detailedStats.fedRate,
      items: [
        { label: t.detailedStats.impliedRate, value: "3.58%" },
        { label: t.detailedStats.range, value: t.detailedStats.restrictive },
        { label: t.detailedStats.price, value: "96.42" },
        { label: t.detailedStats.change5d, value: "-6 bps", sentiment: t.detailedStats.dovishLabel }
      ]
    },
    {
      title: t.detailedStats.jpyCarry,
      items: [
        { label: t.detailedStats.calmRisk, value: "" },
        { label: t.detailedStats.price, value: "158.027" },
        { label: t.detailedStats.range, value: t.detailedStats.stableRange },
        { label: t.detailedStats.change5d, value: "0.03%", sentiment: t.detailedStats.devaluation }
      ]
    },
    {
      title: t.detailedStats.ethWhale,
      items: [
        { label: t.detailedStats.stableCoin24h, value: "2000m", sentiment: t.detailedStats.bullish },
        { label: t.detailedStats.token24h, value: "-200M", sentiment: t.detailedStats.bearish },
        { label: t.detailedStats.stableCoin7d, value: "5000M", sentiment: t.detailedStats.bullish },
        { label: t.detailedStats.token7d, value: "3000M", sentiment: t.detailedStats.bearish }
      ]
    },
    {
      title: t.detailedStats.solWhale,
      items: [
        { label: t.detailedStats.stableCoin24h, value: "2000m", sentiment: t.detailedStats.bullish },
        { label: t.detailedStats.token24h, value: "-200m", sentiment: t.detailedStats.bullish },
        { label: t.detailedStats.stableCoin7d, value: "5000M", sentiment: t.detailedStats.bullish },
        { label: t.detailedStats.token7d, value: "3000M", sentiment: t.detailedStats.bearish }
      ]
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats.map((stat, index) => (
        <DetailedStatCard key={stat.title} {...stat} index={index} />
      ))}
    </div>
  );
}