import { motion } from "motion/react";
import { useLanguage } from "@/app/i18n/LanguageContext";

interface NewsItem {
  title: string;
  description: string;
  sentiment: 'bearish' | 'bullish' | 'neutral';
}

export function NewsFeed() {
  const { t } = useLanguage();
  
  const newsItems: NewsItem[] = t.news.items.map((item, index) => {
    // Define sentiment based on index
    const sentiments: ('bearish' | 'bullish' | 'neutral')[] = [
      'bearish', 'neutral', 'bearish', 'bearish', 'bearish', 
      'neutral', 'neutral', 'neutral', 'neutral'
    ];
    
    return {
      title: item.title,
      description: item.description,
      sentiment: sentiments[index]
    };
  });

  const getSentimentBadge = (sentiment: string) => {
    switch (sentiment) {
      case 'bearish':
        return (
          <div className="flex gap-2">
            <span className="px-3 py-1 text-xs font-mono bg-[#FF313122] text-[#FF3131] border border-[#FF313144] rounded">
              {t.news.bearish}
            </span>
            <span className="px-3 py-1 text-xs font-mono bg-[#39FF1422] text-[#39FF14] border border-[#39FF1444] rounded">
              {t.news.impulse}
            </span>
          </div>
        );
      case 'bullish':
        return (
          <div className="flex gap-2">
            <span className="px-3 py-1 text-xs font-mono bg-[#39FF1422] text-[#39FF14] border border-[#39FF1444] rounded">
              {t.news.bullish}
            </span>
            <span className="px-3 py-1 text-xs font-mono bg-[#39FF1422] text-[#39FF14] border border-[#39FF1444] rounded">
              {t.news.impulse}
            </span>
          </div>
        );
      case 'neutral':
        return (
          <div className="flex gap-2">
            <span className="px-3 py-1 text-xs font-mono bg-[#8E929722] text-[#8E9297] border border-[#8E929744] rounded">
              {t.news.neutral}
            </span>
            <span className="px-3 py-1 text-xs font-mono bg-[#8E929722] text-[#8E9297] border border-[#8E929744] rounded">
              {t.news.neutral}
            </span>
          </div>
        );
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-[#1a1a1a] border border-[#2D3139] overflow-hidden"
      style={{
        boxShadow: '0 0 20px rgba(57, 255, 20, 0.1)'
      }}
    >
      {/* News List */}
      <div className="divide-y divide-[#2D3139]">
        {newsItems.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05 * index }}
            whileHover={{
              backgroundColor: 'rgba(57, 255, 20, 0.03)',
              transition: { duration: 0.2 }
            }}
            className="px-6 py-4 cursor-pointer group"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-sans text-[#E8E8E8] mb-2 group-hover:text-[#39FF14] transition-colors">
                  {item.title}
                </h4>
                <p className="text-xs font-sans text-[#8E9297] leading-relaxed">
                  {item.description}
                </p>
              </div>
              <div className="flex-shrink-0">
                {getSentimentBadge(item.sentiment)}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}