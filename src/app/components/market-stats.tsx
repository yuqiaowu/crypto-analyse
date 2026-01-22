import { motion } from "motion/react";
import { TrendingUp, TrendingDown } from "lucide-react";
import { useLanguage } from "@/app/i18n/LanguageContext";

interface StatItem {
  labelKey: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  subtitleKey?: string;
}

export function MarketStats() {
  const { t } = useLanguage();
  
  const stats: StatItem[] = [
    {
      labelKey: "dxyLabel",
      value: "99.19",
      change: "+0.06%",
      trend: "up",
      subtitleKey: "dollarStrong"
    },
    {
      labelKey: "usTreasury",
      value: "4.23",
      change: "+1.05%",
      trend: "up",
      subtitleKey: "yieldUp"
    },
    {
      labelKey: "vixLabel",
      value: "19.25",
      change: "+27.31%",
      trend: "up",
      subtitleKey: "panic"
    },
    {
      labelKey: "fearGreed",
      value: "28",
      change: "+2.18%",
      trend: "up",
      subtitleKey: "panic"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.labelKey}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ 
            scale: 1.02,
            boxShadow: "0 0 30px rgba(57, 255, 20, 0.2)"
          }}
          className="relative bg-[#1a1a1a] border border-[#2D3139] p-4 overflow-hidden group"
        >
          {/* Background grid effect */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{
              backgroundImage: 'linear-gradient(#39FF14 1px, transparent 1px), linear-gradient(90deg, #39FF14 1px, transparent 1px)',
              backgroundSize: '20px 20px'
            }} />
          </div>

          <div className="relative z-10">
            <div className="flex items-start justify-between mb-2">
              <div className="text-xs font-mono text-[#8E9297] uppercase tracking-wider">{(t.marketStats as any)[stat.labelKey]}</div>
              {stat.trend === 'up' ? (
                <TrendingUp className="w-4 h-4 text-[#39FF14]" style={{ filter: 'drop-shadow(0 0 4px rgba(57, 255, 20, 0.6))' }} />
              ) : (
                <TrendingDown className="w-4 h-4 text-[#FF3131]" style={{ filter: 'drop-shadow(0 0 4px rgba(255, 49, 49, 0.6))' }} />
              )}
            </div>
            
            <div className="flex items-baseline gap-2 mb-1">
              <div className="text-2xl font-mono font-bold text-[#E8E8E8]">{stat.value}</div>
              <div className={`text-sm font-mono ${stat.trend === 'up' ? 'text-[#39FF14]' : 'text-[#FF3131]'}`}>
                {stat.change}
              </div>
            </div>

            {stat.subtitleKey && (
              <div className="text-xs font-sans text-[#8E9297]">{t.marketStats[stat.subtitleKey as keyof typeof t.marketStats]}</div>
            )}
          </div>

          {/* Glow effect on hover */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-[#39FF1411] to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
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
      ))}
    </div>
  );
}