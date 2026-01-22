import { motion, AnimatePresence } from "motion/react";
import { useLanguage } from "@/app/i18n/LanguageContext";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

export function AIMarketInsight() {
  const { t } = useLanguage();
  const [isExpanded, setIsExpanded] = useState(false);

  const fullText = `当前市场处于关键观察阶段，多项风险指标显示市场进入谨慎区域。美联储维持鹰派立场，市场预期2025年将有2-3次降息操作，流动性进一步收紧压力显现。日元套利交易风险升高，USD/JPY汇率波动加大，国际资本重新配置风险资产，美元指数（DXY）回落至104-105合理区间，缓解了对冲币市场压力。有利于全球风险资产反弹。以太坊巨鲸净流入$2,456.78M，SOL巨鲸净流出$1,834.21M，显示资金向主流币种集中。24小时内大额转账频繁，显示机构操盘正在进行...`;

  const truncatedText = fullText.slice(0, 200) + "...";

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-br from-[#0A0C0E] to-[#14171A] border border-[#2D3139] p-6 mb-6 relative overflow-hidden"
    >
      {/* Animated background effect */}
      <div className="absolute inset-0 opacity-5">
        <motion.div
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className="w-full h-full"
          style={{
            backgroundImage: "linear-gradient(45deg, #39FF14 25%, transparent 25%, transparent 75%, #39FF14 75%, #39FF14), linear-gradient(45deg, #39FF14 25%, transparent 25%, transparent 75%, #39FF14 75%, #39FF14)",
            backgroundSize: "20px 20px",
            backgroundPosition: "0 0, 10px 10px",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.8, 1, 0.8],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-2 h-2 rounded-full bg-[#39FF14]"
              style={{ boxShadow: "0 0 8px rgba(57, 255, 20, 0.8)" }}
            />
            <h3
              className="text-lg font-mono text-[#39FF14] font-medium"
              style={{ textShadow: "0 0 10px rgba(57, 255, 20, 0.5)" }}
            >
              AI 数据分析观点
            </h3>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded bg-[#39FF14]/5 backdrop-blur-sm border border-[#39FF14]/20">
            <span className="text-xs font-mono text-[#8E9297]">
              更新时间:
            </span>
            <span className="text-xs font-mono text-[#E8E8E8]">
              17:50
            </span>
          </div>
        </div>

        {/* Analysis Text */}
        <div className="mb-4">
          <AnimatePresence mode="wait">
            {isExpanded ? (
              <motion.p
                key="full"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="text-sm font-mono text-[#8E9297] leading-relaxed"
              >
                {fullText}
              </motion.p>
            ) : (
              <motion.p
                key="truncated"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="text-sm font-mono text-[#8E9297] leading-relaxed"
              >
                {truncatedText}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Animated Arrow - Full Width */}
        <div className="relative h-1 mb-3">
          <motion.div
            className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-[#ff4444] via-[#ff6666] to-transparent"
            style={{
              boxShadow: "0 0 8px rgba(255, 68, 68, 0.6)",
            }}
          />
          <motion.div
            animate={{
              x: [0, 100, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute left-0 top-1/2 -translate-y-1/2"
          >
            <svg
              width="20"
              height="10"
              viewBox="0 0 20 10"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0 5L20 5M20 5L15 1M20 5L15 9"
                stroke="#ff4444"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>
        </div>

        {/* Expand/Collapse Button - Right Aligned */}
        <div className="text-right">
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              console.log('Button clicked, isExpanded:', isExpanded);
              setIsExpanded(!isExpanded);
            }}
            className="inline-flex items-center gap-2 text-sm font-mono text-[#39FF14] hover:text-[#39FF14]/80 transition-colors cursor-pointer"
            type="button"
          >
            <span>{isExpanded ? "收起全文" : "展开全文"}</span>
            <motion.div
              animate={{
                rotate: isExpanded ? 180 : 0,
              }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown className="w-4 h-4" />
            </motion.div>
          </button>
        </div>
      </div>

      {/* Cyberpunk corner decorations */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#39FF14]/30" />
      <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#39FF14]/30" />
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#39FF14]/30" />
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#39FF14]/30" />
    </motion.div>
  );
}