import { motion } from "motion/react";
import { useLanguage } from "@/app/i18n/LanguageContext";
import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { ProfitCurve } from "@/app/components/profit-curve";
import { AIMarketInsight } from "@/app/components/ai-market-insight";

interface TradePosition {
  symbol: string;
  name: string;
  address: string;
  holdingValue: string;
  currentValue: string;
  buyAmount: string;
  buyPrice: string;
  profit: string;
  profitPercent: string;
  isProfit: boolean;
}

interface HistoryTrade {
  symbol: string;
  type: 'long' | 'short';
  openValue: string;
  openPrice: string;
  closeValue: string;
  closePrice: string;
  quantity: string;
  leverage: string;
  profit: string;
  profitPercent: string;
  isProfit: boolean;
  dateRange: string;
}

export function AICopyTrading() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'current' | 'history' | 'decisions'>('current');
  const [copiedAddress, setCopiedAddress] = useState<string | null>(null);

  // Mock data
  const accountValue = "$10,000";
  const currentValue = "$11,125";
  const todayChange = "+11.25%";
  const netProfit = "+$180.54";
  const totalProfit = "$8,444.38";

  // Chart data points
  const chartData = [
    { date: "12/1", value: 10000, btc: 10000, y: 100 },
    { date: "12/5", value: 10050, btc: 10000, y: 97 },
    { date: "12/10", value: 10100, btc: 10000, y: 94 },
    { date: "12/15", value: 10200, btc: 10000, y: 90 },
    { date: "12/20", value: 10300, btc: 10000, y: 85 },
    { date: "12/25", value: 10400, btc: 10000, y: 80 },
    { date: "1/1", value: 10500, btc: 10000, y: 75 },
    { date: "1/3", value: 10600, btc: 10000, y: 70 },
    { date: "1/6", value: 10700, btc: 10000, y: 65 },
    { date: "1/9", value: 10800, btc: 10000, y: 60 },
    { date: "1/12", value: 10900, btc: 10000, y: 55 },
    { date: "1/15", value: 11000, btc: 10000, y: 50 },
    { date: "1/18", value: 11100, btc: 10000, y: 45 },
    { date: "1/20", value: 11125, btc: 10000, y: 43 },
  ];

  const handleChartMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const svgX = (x / rect.width) * 1200; // Convert to SVG coordinates
    const dataIndex = Math.min(Math.floor((svgX / 1200) * chartData.length), chartData.length - 1);
    
    if (dataIndex >= 0 && dataIndex < chartData.length) {
      const data = chartData[dataIndex];
      setChartHover({
        x: svgX,
        y: 50,
        date: data.date,
        value: `$${data.value.toLocaleString()}`
      });
    }
  };

  const handleChartMouseLeave = () => {
    setChartHover(null);
  };

  const positions: TradePosition[] = [
    {
      symbol: "SOL",
      name: "Solana",
      address: "14.96991777545225 SOL",
      holdingValue: "$130.62",
      currentValue: "$133.78",
      buyAmount: "$130",
      buyPrice: "$140",
      profit: "$-47.24",
      profitPercent: "-2.36%",
      isProfit: false
    },
    {
      symbol: "ETH",
      name: "Ethereum",
      address: "1.11489453333456817 ETH",
      holdingValue: "$3,123.4",
      currentValue: "$3,204.33",
      buyAmount: "$3,100",
      buyPrice: "$3,400",
      profit: "$-90.23",
      profitPercent: "-2.53%",
      isProfit: false
    }
  ];

  const historyTrades: HistoryTrade[] = [
    {
      symbol: "ETH",
      type: "long",
      openValue: "$3,297.26",
      openPrice: "$3,250.00",
      closeValue: "$0.3452",
      quantity: "0.3452",
      leverage: "2.0x",
      profit: "-$17.44",
      profitPercent: "-2.87%",
      isProfit: false,
      dateRange: "⏱ 2026-01-17 00:01:35 - 2026-01-19 04:01:32"
    },
    {
      symbol: "DOGE",
      type: "long",
      openValue: "$0.138",
      openPrice: "$0.135",
      closeValue: "14,513.7681",
      quantity: "14,513.7681",
      leverage: "2.0x",
      profit: "-$42.60",
      profitPercent: "-4.06%",
      isProfit: false,
      dateRange: "⏱ 2026-01-18 00:02:06 - 2026-01-19 00:02:02"
    },
    {
      symbol: "SOL",
      type: "long",
      openValue: "$142.39",
      openPrice: "$140.00",
      closeValue: "14.0459",
      quantity: "14.0459",
      leverage: "2.0x",
      profit: "-$35.54",
      profitPercent: "-3.36%",
      isProfit: false,
      dateRange: "⏱ 2026-01-18 12:01:29 - 2026-01-19 00:02:02"
    },
    {
      symbol: "BNB",
      type: "short",
      openValue: "$939.10",
      openPrice: "$950.00",
      closeValue: "-4.8264",
      quantity: "-4.8264",
      leverage: "2.0x",
      profit: "-$57.19",
      profitPercent: "-2.32%",
      isProfit: false,
      dateRange: "⏱ 2026-01-15 08:01:20 - 2026-01-17 20:01:38"
    },
    {
      symbol: "DOGE",
      type: "long",
      openValue: "$0.138",
      openPrice: "$0.137",
      closeValue: "8,229.5652",
      quantity: "8,229.5652",
      leverage: "3.0x",
      profit: "-$7.71",
      profitPercent: "-1.74%",
      isProfit: false,
      dateRange: "⏱ 2026-01-16 12:01:51 - 2026-01-16 20:02:01"
    }
  ];

  const handleCopyAddress = (address: string) => {
    navigator.clipboard.writeText(address);
    setCopiedAddress(address);
    setTimeout(() => setCopiedAddress(null), 2000);
  };

  return (
    <>
      {/* AI Market Insight - Full Width at Top */}
      <AIMarketInsight />

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-[calc(100vh-200px)]">
        {/* Left Side - Profit Curve */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col h-full"
        >
          <ProfitCurve />
        </motion.div>

        {/* Right Side - Trading Positions */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-[#1a1a1a] border border-[#2D3139] p-6 flex flex-col h-full max-h-[calc(100vh-200px)]"
        >
          {/* Tabs */}
          <div className="flex gap-8 mb-6 border-b border-[#2D3139] flex-shrink-0">
            {(['current', 'history', 'decisions'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 text-sm font-mono transition-colors relative ${
                  activeTab === tab
                    ? 'text-[#39FF14]'
                    : 'text-[#8E9297] hover:text-[#39FF14]'
                }`}
              >
                {t.aiTrading.tabs[tab]}
                {activeTab === tab && (
                  <div
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#39FF14]"
                    style={{ boxShadow: '0 0 8px rgba(57, 255, 20, 0.6)' }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Profit Summary */}
          <div className={`grid gap-4 mb-6 flex-shrink-0 ${
            activeTab === 'history' ? 'grid-cols-3' : 'grid-cols-2'
          }`}>
            <div className="bg-gradient-to-br from-[#0A0C0E] to-[#14171A] border border-[#2D3139] p-4">
              <p className="text-xs font-mono text-[#8E9297] mb-2">
                {activeTab === 'history' ? t.aiTrading.historyStats.totalProfitLoss : t.aiTrading.positionProfitLoss}
              </p>
              <p className={`text-lg font-mono ${activeTab === 'history' || activeTab === 'current' ? 'text-[#ff4444]' : 'text-[#39FF14]'}`} style={activeTab !== 'current' && activeTab !== 'history' ? { textShadow: '0 0 8px rgba(57, 255, 20, 0.4)' } : undefined}>
                {activeTab === 'history' ? '+$1285' : activeTab === 'current' ? '$-137.47' : netProfit}
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-[#0A0C0E] to-[#14171A] border border-[#2D3139] p-4">
              <p className="text-xs font-mono text-[#8E9297] mb-2">
                {activeTab === 'history' ? t.aiTrading.historyStats.winRate : t.aiTrading.remainingFunds}
              </p>
              <p className="text-lg font-mono text-[#E8E8E8]">
                {activeTab === 'history' ? '45.7%' : activeTab === 'current' ? '$8,950.55' : totalProfit}
              </p>
            </div>

            {activeTab === 'history' && (
              <div className="bg-gradient-to-br from-[#0A0C0E] to-[#14171A] border border-[#2D3139] p-4">
                <p className="text-xs font-mono text-[#8E9297] mb-2">
                  {t.aiTrading.historyStats.tradeCount}
                </p>
                <p className="text-lg font-mono text-[#E8E8E8]">
                  116
                </p>
              </div>
            )}
          </div>

          {/* Content based on active tab - with fixed height and scroll */}
          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar min-h-0">
            <div className="space-y-4">
              {activeTab === 'current' && positions.map((position, index) => (
                <motion.div
                  key={position.symbol}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gradient-to-br from-[#0A0C0E] to-[#14171A] border border-[#2D3139] p-4"
                >
                  {/* Header with Symbol and Leverage */}
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h4 className="text-2xl font-mono text-[#E8E8E8] font-bold mb-1">
                        {position.symbol} <span className="text-lg text-[#8E9297] font-normal">{position.name}</span>
                      </h4>
                      <p className="text-xs font-mono text-[#E8E8E8]">
                        {t.aiTrading.holding}: {position.address}
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded text-sm font-mono bg-[#1e3a8a] text-[#60a5fa]">
                      {index === 0 ? '2x' : '3x'} {t.aiTrading.longMultiple}
                    </span>
                  </div>

                  {/* Two Column Layout */}
                  <div className="grid grid-cols-2 gap-6 mb-4">
                    {/* Left Column */}
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs font-mono text-[#8E9297] mb-1">{t.aiTrading.openPrice}</p>
                        <p className="text-lg font-mono text-[#E8E8E8]">{position.currentValue}</p>
                      </div>
                      <div>
                        <p className="text-xs font-mono text-[#8E9297] mb-1">{t.aiTrading.stopLoss}</p>
                        <p className="text-lg font-mono text-[#ff4444]">{position.buyAmount}</p>
                      </div>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs font-mono text-[#8E9297] mb-1">{t.aiTrading.currentPrice}</p>
                        <p className="text-lg font-mono text-[#E8E8E8]">{position.holdingValue}</p>
                      </div>
                      <div>
                        <p className="text-xs font-mono text-[#8E9297] mb-1">{t.aiTrading.takeProfit}</p>
                        <p className="text-lg font-mono text-[#39FF14]">{position.buyPrice}</p>
                      </div>
                    </div>
                  </div>

                  {/* Profit at Bottom */}
                  <div className="flex items-center justify-between pt-4 border-t border-[#2D3139]">
                    <span className="text-sm font-mono text-[#8E9297]">{t.aiTrading.profitLoss}</span>
                    <div className="flex items-center gap-3">
                      <span className={`text-lg font-mono ${position.isProfit ? 'text-[#39FF14]' : 'text-[#ff4444]'}`}>
                        {position.profit}
                      </span>
                      <span className={`text-base font-mono ${position.isProfit ? 'text-[#39FF14]' : 'text-[#ff4444]'}`}>
                        {position.profitPercent}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}

              {activeTab === 'history' && historyTrades.map((trade, index) => (
                <motion.div
                  key={`${trade.symbol}-${index}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gradient-to-br from-[#0A0C0E] to-[#14171A] border border-[#2D3139] p-4 hover:border-[#39FF14] transition-colors"
                >
                  {/* Header */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <h4 className="text-lg font-mono text-[#E8E8E8]">
                        {trade.symbol}
                      </h4>
                      <span className={`px-2 py-0.5 rounded text-xs font-mono ${
                        trade.type === 'long' ? 'bg-[#1e3a8a] text-[#60a5fa]' : 'bg-[#78350f] text-[#fb923c]'
                      }`}>
                        {trade.type === 'long' ? t.aiTrading.long : t.aiTrading.short}
                      </span>
                    </div>
                    
                    <div className="text-right">
                      <p className={`text-sm font-mono ${trade.isProfit ? 'text-[#39FF14]' : 'text-[#ff4444]'}`}>
                        {trade.profit}
                      </p>
                      <p className={`text-xs font-mono ${trade.isProfit ? 'text-[#39FF14]' : 'text-[#ff4444]'}`}>
                        {trade.profitPercent}
                      </p>
                    </div>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 gap-4 mb-3">
                    <div>
                      <p className="text-xs font-mono text-[#8E9297] mb-1">
                        {t.aiTrading.openPrice}: {trade.openPrice}
                      </p>
                      <p className="text-sm font-mono text-[#E8E8E8]">
                        {trade.openValue}
                      </p>
                    </div>
                    
                    <div>
                      <p className="text-xs font-mono text-[#8E9297] mb-1">
                        {t.aiTrading.closePrice}: {trade.closePrice || trade.openPrice}
                      </p>
                      <p className="text-sm font-mono text-[#E8E8E8]">
                        {trade.closeValue}
                      </p>
                    </div>
                    
                    <div>
                      <p className="text-xs font-mono text-[#8E9297] mb-1">
                        {t.aiTrading.quantity}:
                      </p>
                      <p className="text-sm font-mono text-[#E8E8E8]">
                        {trade.quantity}
                      </p>
                    </div>
                    
                    <div>
                      <p className="text-xs font-mono text-[#8E9297] mb-1">
                        {t.aiTrading.leverage}:
                      </p>
                      <p className="text-sm font-mono text-[#E8E8E8]">
                        {trade.leverage}
                      </p>
                    </div>
                  </div>

                  {/* Date Range */}
                  <div className="pt-3 border-t border-[#2D3139]">
                    <p className="text-xs font-mono text-[#8E9297]">
                      {trade.dateRange}
                    </p>
                  </div>
                </motion.div>
              ))}

              {activeTab === 'decisions' && (
                <>
                  {/* Market Analysis Section */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-sm font-mono text-[#39FF14]" style={{ textShadow: '0 0 6px rgba(57, 255, 20, 0.4)' }}>
                        {t.aiTrading.marketAnalysis}
                      </h3>
                      <div className="flex items-center gap-2 px-3 py-1.5 rounded bg-[#39FF14]/5 backdrop-blur-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#39FF14] animate-pulse" style={{ boxShadow: '0 0 6px rgba(57, 255, 20, 0.8)' }}></div>
                        <span className="text-xs font-mono text-[#39FF14]">
                          {t.aiTrading.updateTime}
                        </span>
                        <span className="text-xs font-mono text-[#8E9297]">
                          2026-01-20 00:31:47
                        </span>
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-[#0A0C0E] to-[#14171A] border border-[#2D3139] p-4">
                      <p className="text-xs font-mono text-[#8E9297] leading-relaxed">
                        当前进行【观察模式】。尽管近期比特币突破$98k和以太坊反弹至$3.2k水平显示市场存在积极信号，但从技术和链上数据来看，市场的【风险】也在同步增加。仓位较重（约¥50k）的情况下，继续持有基本仓位（BTC和ETH），但当前风险控制策略为【防守型控制】。风险点包括：BTC在$98k的区间属于强势向上阻力，但从链上资金流看尚无大规模新资金流入。ETH/BTC比值【稳定】，然而RSI进入超买区（大约为71.8TC 27.3），加密货币市场可能面对短期回调。建议调整观察周期，降低风险操作。
                      </p>
                    </div>
                  </div>

                  {/* Actions Section */}
                  <div className="mb-3">
                    <h3 className="text-sm font-mono text-[#39FF14]" style={{ textShadow: '0 0 6px rgba(57, 255, 20, 0.4)' }}>
                      {t.aiTrading.actions} (3)
                    </h3>
                  </div>

                  {/* SOL - HOLD */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-gradient-to-br from-[#0A0C0E] to-[#14171A] border border-[#2D3139] p-4 mb-4"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <h4 className="text-lg font-mono text-[#E8E8E8] font-bold">SOL</h4>
                        <span className="px-2 py-0.5 rounded text-xs font-mono bg-[#1e3a8a] text-[#60a5fa]">
                          {t.aiTrading.hold}
                        </span>
                        <span className="px-2 py-0.5 rounded text-xs font-mono bg-[#1e3a8a] text-[#60a5fa]">
                          2x
                        </span>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-mono text-[#E8E8E8]">{t.aiTrading.position}: $2,000</p>
                      </div>
                    </div>

                    <div className="mb-3">
                      <p className="text-xs font-mono text-[#8E9297] mb-1">{t.aiTrading.marketLogic}</p>
                      <p className="text-xs font-mono text-[#8E9297] leading-relaxed">
                        继续持有，基于趋势和均线分析，市值仍在健康区间（约$71）且均值回归。市值仍在强势区域。
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs font-mono text-[#8E9297] mb-1">{t.aiTrading.takeProfit}:</p>
                        <p className="text-sm font-mono text-[#39FF14]">$140</p>
                      </div>
                      <div>
                        <p className="text-xs font-mono text-[#8E9297] mb-1">{t.aiTrading.stopLoss}:</p>
                        <p className="text-sm font-mono text-[#ff4444]">$130</p>
                      </div>
                    </div>
                  </motion.div>

                  {/* ETH - HOLD */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-gradient-to-br from-[#0A0C0E] to-[#14171A] border border-[#2D3139] p-4 mb-4"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <h4 className="text-lg font-mono text-[#E8E8E8] font-bold">ETH</h4>
                        <span className="px-2 py-0.5 rounded text-xs font-mono bg-[#1e3a8a] text-[#60a5fa]">
                          {t.aiTrading.hold}
                        </span>
                        <span className="px-2 py-0.5 rounded text-xs font-mono bg-[#1e3a8a] text-[#60a5fa]">
                          2x
                        </span>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-mono text-[#E8E8E8]">{t.aiTrading.position}: $3,972.69</p>
                      </div>
                    </div>

                    <div className="mb-3">
                      <p className="text-xs font-mono text-[#8E9297] mb-1">{t.aiTrading.marketLogic}</p>
                      <p className="text-xs font-mono text-[#8E9297] leading-relaxed">
                        已超跌反弹力的向好（价格趋势向好(+50MA)），RSI 29至接近阻力、持有等待进场点。
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs font-mono text-[#8E9297] mb-1">{t.aiTrading.takeProfit}:</p>
                        <p className="text-sm font-mono text-[#39FF14]">$3,600</p>
                      </div>
                      <div>
                        <p className="text-xs font-mono text-[#8E9297] mb-1">{t.aiTrading.stopLoss}:</p>
                        <p className="text-sm font-mono text-[#ff4444]">$3,100</p>
                      </div>
                    </div>
                  </motion.div>

                  {/* DOGE - REJECTED */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-gradient-to-br from-[#0A0C0E] to-[#14171A] border border-[#ff4444] p-4"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <h4 className="text-lg font-mono text-[#E8E8E8] font-bold">DOGE</h4>
                        <span className="px-2 py-0.5 rounded text-xs font-mono bg-[#ff4444]/10 text-[#ff4444]">
                          {t.aiTrading.rejected}
                        </span>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-mono text-[#E8E8E8]">{t.aiTrading.position}: $1,000</p>
                      </div>
                    </div>

                    <div className="mb-3">
                      <p className="text-xs font-mono text-[#8E9297] mb-1">{t.aiTrading.marketLogic}</p>
                      <p className="text-xs font-mono text-[#8E9297] leading-relaxed">
                        赚钱一 (做空20.5897)，价位【均值回】超高，RCI回撤【强势】，资产强度【-12.1%】，无法支撑，日线结构【逻辑可能反转】。
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-3">
                      <div>
                        <p className="text-xs font-mono text-[#8E9297] mb-1">{t.aiTrading.takeProfit}:</p>
                        <p className="text-sm font-mono text-[#39FF14]">$0.135</p>
                      </div>
                      <div>
                        <p className="text-xs font-mono text-[#8E9297] mb-1">{t.aiTrading.stopLoss}:</p>
                        <p className="text-sm font-mono text-[#ff4444]">$0.122</p>
                      </div>
                    </div>

                    {/* Risk Warning */}
                    <div className="pt-3 border-t border-[#ff4444]">
                      <p className="text-xs font-mono text-[#ff4444] mb-1">{t.aiTrading.riskWarning}</p>
                      <p className="text-xs font-mono text-[#ff4444]">
                        Max Exposure Limit Reached (BEARDEFENSIVE (Max 50%))
                      </p>
                    </div>
                  </motion.div>
                </>
              )}
            </div>
          </div>
        </motion.div>

        <style>{`
          .custom-scrollbar::-webkit-scrollbar {
            width: 6px;
          }
          .custom-scrollbar::-webkit-scrollbar-track {
            background: #0A0C0E;
            border-radius: 3px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
            background: #2D3139;
            border-radius: 3px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: #39FF14;
            box-shadow: 0 0 6px rgba(57, 255, 20, 0.4);
          }
          .chart-scrollbar::-webkit-scrollbar {
            display: none;
          }
          .chart-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}</style>
      </div>
    </>
  );
}