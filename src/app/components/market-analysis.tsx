import { motion } from "motion/react";
import { useLanguage } from "@/app/i18n/LanguageContext";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export function MarketAnalysis() {
  const { t } = useLanguage();
  const [isExpanded, setIsExpanded] = useState(false);
  
  // Get current time formatted
  const now = new Date();
  const updateTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

  // Check if content is long (more than 200 characters)
  const isLongContent = t.marketAnalysis.content.length > 200;
  const displayContent = isExpanded || !isLongContent 
    ? t.marketAnalysis.content 
    : t.marketAnalysis.content.slice(0, 200) + '...';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-[#1a1a1a] border border-[#2D3139] p-6 my-6"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-mono font-medium text-[#39FF14] tracking-wide" style={{ textShadow: '0 0 8px rgba(57, 255, 20, 0.4)' }}>
          {t.marketAnalysis.title}
        </h3>
        <span className="text-xs font-mono text-[#8E9297]">
          {t.marketAnalysis.updateTime}: {updateTime}
        </span>
      </div>
      <p className="text-sm font-sans text-[#E8E8E8] leading-relaxed">
        {displayContent.split(t.marketAnalysis.riskOn).map((part, index, array) => (
          index < array.length - 1 ? (
            <span key={index}>
              {part}
              <span className="text-[#39FF14] font-medium" style={{ textShadow: '0 0 6px rgba(57, 255, 20, 0.3)' }}>
                {t.marketAnalysis.riskOn}
              </span>
            </span>
          ) : part
        ))}
      </p>
      
      {isLongContent && (
        <motion.button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-4 flex items-center gap-2 text-xs font-mono text-[#39FF14] hover:text-[#39FF14] transition-colors group"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span>{isExpanded ? t.marketAnalysis.collapse : t.marketAnalysis.expand}</span>
          {isExpanded ? (
            <ChevronUp className="w-4 h-4 group-hover:translate-y-[-2px] transition-transform" />
          ) : (
            <ChevronDown className="w-4 h-4 group-hover:translate-y-[2px] transition-transform" />
          )}
        </motion.button>
      )}
    </motion.div>
  );
}