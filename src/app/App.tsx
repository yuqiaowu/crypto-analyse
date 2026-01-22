import { CyberHeader } from "@/app/components/cyber-header";
import { MarketStats } from "@/app/components/market-stats";
import { MarketAnalysis } from "@/app/components/market-analysis";
import { DetailedStats } from "@/app/components/detailed-stats";
import { CryptoCard } from "@/app/components/crypto-card";
import { WhaleChart } from "@/app/components/whale-chart";
import { WhaleAnalytics } from "@/app/components/whale-analytics";
import { LiveIndicator } from "@/app/components/live-indicator";
import { SentimentIndex } from "@/app/components/sentiment-index";
import { NewsFeed } from "@/app/components/news-feed";
import { AICopyTrading } from "@/app/components/ai-copy-trading";
import { ProfitCurve } from "@/app/components/profit-curve";
import { LanguageProvider, useLanguage } from "@/app/i18n/LanguageContext";
import { motion } from "motion/react";
import { useState } from "react";

function AppContent() {
  const { t } = useLanguage();
  const [activePage, setActivePage] = useState('liquidity');
  
  const cryptoData = [
    {
      symbol: "BTC",
      name: "Bitcoin",
      price: "$98,430",
      change: "+10.4%",
      rsi: "81.3",
      rate: "-0.04%",
      sentiment: "BULLISH" as const,
      sentimentScore: 75,
      descriptionKey: 'btcDesc' as const
    },
    {
      symbol: "ETH",
      name: "Ethereum",
      price: "$3,420",
      change: "+8.15%",
      rsi: "75.8",
      rate: "-0.02%",
      sentiment: "BULLISH" as const,
      sentimentScore: 73,
      descriptionKey: 'ethDesc' as const
    },
    {
      symbol: "SOL",
      name: "Solana",
      price: "$189",
      change: "+15.2%",
      rsi: "83.1",
      rate: "-0.05%",
      sentiment: "BULLISH" as const,
      sentimentScore: 82,
      descriptionKey: 'solDesc' as const
    },
    {
      symbol: "BNB",
      name: "Binance Coin",
      price: "$645",
      change: "+6.3%",
      rsi: "68.5",
      rate: "-0.01%",
      sentiment: "BULLISH" as const,
      sentimentScore: 68,
      descriptionKey: 'bnbDesc' as const
    },
    {
      symbol: "DOGE",
      name: "Dogecoin",
      price: "$0.15",
      change: "+12.8%",
      rsi: "79.2",
      rate: "-0.03%",
      sentiment: "BULLISH" as const,
      sentimentScore: 71,
      descriptionKey: 'dogeDesc' as const
    }
  ];
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A0C0E] via-[#14171A] to-[#0A0C0E]">
      {/* Background effects */}
      <div className="fixed inset-0 z-0">
        {/* Animated gradient orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#39FF14] rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#00ddff] rounded-full blur-[120px]"
        />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <CyberHeader activePage={activePage} onPageChange={setActivePage} />

        <main className="container mx-auto px-4 py-8">
          {activePage === 'liquidity' ? (
            <>
              {/* AI Data Analysis - First Section */}
              <section className="mb-12">
                <MarketAnalysis />
              </section>

              {/* Market Overview */}
              <section className="mb-12">
                <motion.h2 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-xl font-mono font-medium mb-6 text-[#39FF14] flex items-center gap-3 tracking-wider"
                  style={{ 
                    textShadow: '0 0 10px rgba(57, 255, 20, 0.5), 0 0 20px rgba(57, 255, 20, 0.3)' 
                  }}
                >
                  <span className="inline-block w-1 h-6 bg-[#39FF14] shadow-[0_0_10px_rgba(57,255,20,0.8)]" />
                  {t.sections.liquidityMarket}
                </motion.h2>
                
                <DetailedStats />
                
                <MarketStats />
              </section>

              {/* Crypto Cards */}
              <section className="mb-12">
                <motion.h2 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-xl font-mono font-medium mb-6 text-[#39FF14] flex items-center gap-3 tracking-wider"
                  style={{ 
                    textShadow: '0 0 10px rgba(57, 255, 20, 0.5), 0 0 20px rgba(57, 255, 20, 0.3)' 
                  }}
                >
                  <span className="inline-block w-1 h-6 bg-[#39FF14] shadow-[0_0_10px_rgba(57,255,20,0.8)]" />
                  {t.sections.cryptoSentiment}
                </motion.h2>
                
                {/* Sentiment Index Cards - first row, 2 cards evenly spaced */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <SentimentIndex 
                    crypto="ETH"
                    value="0.01"
                    status={`${t.sentiment.neutral} / ${t.sentiment.bullish}`}
                    progress={50}
                    index={0}
                  />
                  <SentimentIndex 
                    crypto="SOL"
                    value="-0.02"
                    status={`${t.sentiment.neutral} / ${t.sentiment.bearish}`}
                    progress={55}
                    index={1}
                  />
                </div>
                
                {/* Crypto Cards - second row, 5 cards evenly spaced */}
                <div className="grid grid-cols-5 gap-4">
                  {cryptoData.map((crypto, index) => (
                    <CryptoCard 
                      key={crypto.symbol} 
                      {...crypto} 
                      description={t.crypto[crypto.descriptionKey]}
                      index={index + 2} 
                    />
                  ))}
                </div>
              </section>

              {/* Whale Analytics */}
              <section>
                <motion.h2 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-xl font-mono font-medium mb-6 text-[#39FF14] flex items-center gap-3 tracking-wider"
                  style={{ 
                    textShadow: '0 0 10px rgba(57, 255, 20, 0.5), 0 0 20px rgba(57, 255, 20, 0.3)' 
                  }}
                >
                  <span className="inline-block w-1 h-6 bg-[#39FF14] shadow-[0_0_10px_rgba(57,255,20,0.8)]" />
                  {t.sections.whaleAnalytics}
                </motion.h2>
                
                <WhaleAnalytics />
              </section>

              {/* News Feed Section */}
              <section className="mb-12">
                <motion.h2 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 }}
                  className="text-xl font-mono font-medium mb-6 text-[#39FF14] flex items-center gap-3 tracking-wider"
                  style={{ 
                    textShadow: '0 0 10px rgba(57, 255, 20, 0.5), 0 0 20px rgba(57, 255, 20, 0.3)' 
                  }}
                >
                  <span className="inline-block w-1 h-6 bg-[#39FF14] shadow-[0_0_10px_rgba(57,255,20,0.8)]" />
                  {t.news.title}
                </motion.h2>
                <NewsFeed />
              </section>
            </>
          ) : (
            <>
              {/* AI Copy Trading Page */}
              <section className="mb-12">
                <motion.h2 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-sm font-mono font-normal mb-6 text-[#8E9297] flex items-center gap-2 tracking-wide"
                >
                  <span className="inline-block w-0.5 h-4 bg-[#39FF14]/60 shadow-[0_0_6px_rgba(57,255,20,0.4)]" />
                  <span className="opacity-90">4小时线为基准的AI量化策略，已成功运行 <span className="text-[#60a5fa] font-medium">58 天 11</span> 小时</span>
                </motion.h2>
                <AICopyTrading />
              </section>
            </>
          )}

          {/* Footer */}
          <motion.footer 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-16 pt-8 border-t border-[#2D3139] text-center"
          >
            <div className="flex items-center justify-center gap-2 text-[#8E9297] text-sm font-mono">
              <div className="w-2 h-2 bg-[#39FF14] rounded-full animate-pulse shadow-[0_0_8px_rgba(57,255,20,0.6)]" />
              <span>CRYPTO_DATA</span>
              <span>|</span>
              <span>{t.footer.platform}</span>
              <span>|</span>
              <span>© 2025</span>
            </div>
          </motion.footer>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}