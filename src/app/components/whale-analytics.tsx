import { useState } from 'react';
import { motion } from 'motion/react';
import { WhaleChart } from '@/app/components/whale-chart';
import { useLanguage } from '@/app/i18n/LanguageContext';

type WhaleType = 'ETH' | 'SOL';

export function WhaleAnalytics() {
  const { t } = useLanguage();
  const [activeWhale, setActiveWhale] = useState<WhaleType>('ETH');

  const whaleData = {
    ETH: {
      title: t.sections.ethWhale,
      charts: [
        {
          title: `${t.whale.volume24h}`,
          subtitle: t.whale.decrease,
          type: 'area' as const,
          color: '#39FF14',
          data: [
            { name: '0h', value: 1200 },
            { name: '4h', value: 1800 },
            { name: '8h', value: 2400 },
            { name: '12h', value: 2200 },
            { name: '16h', value: 3100 },
            { name: '20h', value: 3800 },
            { name: '24h', value: 4200 },
          ]
        },
        {
          title: `${t.whale.activeWhales}: 136`,
          subtitle: t.whale.decrease,
          type: 'line' as const,
          color: '#39FF14',
          data: [
            { name: '0h', value: 100 },
            { name: '4h', value: 110 },
            { name: '8h', value: 125 },
            { name: '12h', value: 130 },
            { name: '16h', value: 128 },
            { name: '20h', value: 135 },
            { name: '24h', value: 136 },
          ]
        },
        {
          title: `${t.whale.stableCoinFlow}: 300m`,
          subtitle: t.whale.decrease,
          type: 'area' as const,
          color: '#39FF14',
          data: [
            { name: '0h', value: 150 },
            { name: '4h', value: 180 },
            { name: '8h', value: 220 },
            { name: '12h', value: 250 },
            { name: '16h', value: 270 },
            { name: '20h', value: 290 },
            { name: '24h', value: 300 },
          ]
        },
        {
          title: `${t.whale.tokenFlow}: -7000m`,
          subtitle: t.whale.decrease,
          type: 'line' as const,
          color: '#FF3131',
          data: [
            { name: '0h', value: -1500 },
            { name: '4h', value: -3600 },
            { name: '8h', value: -4500 },
            { name: '12h', value: -5800 },
            { name: '16h', value: -6500 },
            { name: '20h', value: -6900 },
            { name: '24h', value: -7000 },
          ]
        },
        {
          title: `${t.whale.leverage}: $2.57B`,
          subtitle: `${t.whale.longLiquidation}: 200M  ${t.whale.shortLiquidation}: 50M`,
          type: 'composed' as const,
          color: '#39FF14',
          data: [
            { name: 'Jan', value: 4000, volatility: 1800 },
            { name: 'Feb', value: 1698, volatility: 2000 },
            { name: 'Mar', value: 2800, volatility: 2300 },
            { name: 'Apr', value: 2508, volatility: 2500 },
            { name: 'May', value: 3200, volatility: 2550 },
            { name: 'Jun', value: 2900, volatility: 2560 },
            { name: 'Jul', value: 2800, volatility: 2570 },
          ]
        },
        {
          title: `${t.whale.volatility}: 3.81%&1.6m`,
          subtitle: t.whale.decrease,
          type: 'composed' as const,
          color: '#39FF14',
          data: [
            { name: '0h', value: 1200, volatility: 350 },
            { name: '4h', value: 1280, volatility: 360 },
            { name: '8h', value: 1320, volatility: 370 },
            { name: '12h', value: 1400, volatility: 375 },
            { name: '16h', value: 1520, volatility: 378 },
            { name: '20h', value: 1580, volatility: 380 },
            { name: '24h', value: 1600, volatility: 381 },
          ]
        },
      ]
    },
    SOL: {
      title: t.sections.solWhale,
      charts: [
        {
          title: `${t.whale.volume24h}`,
          subtitle: t.whale.decrease,
          type: 'area' as const,
          color: '#39FF14',
          data: [
            { name: '0h', value: 800 },
            { name: '4h', value: 1200 },
            { name: '8h', value: 1600 },
            { name: '12h', value: 1400 },
            { name: '16h', value: 2000 },
            { name: '20h', value: 2500 },
            { name: '24h', value: 2800 },
          ]
        },
        {
          title: `${t.whale.activeWhales}: 89`,
          subtitle: t.whale.decrease,
          type: 'line' as const,
          color: '#39FF14',
          data: [
            { name: '0h', value: 65 },
            { name: '4h', value: 72 },
            { name: '8h', value: 78 },
            { name: '12h', value: 82 },
            { name: '16h', value: 80 },
            { name: '20h', value: 87 },
            { name: '24h', value: 89 },
          ]
        },
        {
          title: `${t.whale.stableCoinFlow}: 180m`,
          subtitle: t.whale.decrease,
          type: 'area' as const,
          color: '#39FF14',
          data: [
            { name: '0h', value: 90 },
            { name: '4h', value: 110 },
            { name: '8h', value: 130 },
            { name: '12h', value: 150 },
            { name: '16h', value: 160 },
            { name: '20h', value: 175 },
            { name: '24h', value: 180 },
          ]
        },
        {
          title: `${t.whale.tokenFlow}: -7000m`,
          subtitle: t.whale.decrease,
          type: 'line' as const,
          color: '#FF3131',
          data: [
            { name: '0h', value: -2000 },
            { name: '4h', value: -3200 },
            { name: '8h', value: -4500 },
            { name: '12h', value: -5300 },
            { name: '16h', value: -6100 },
            { name: '20h', value: -6700 },
            { name: '24h', value: -7000 },
          ]
        },
        {
          title: `${t.whale.leverage}: $2.57B`,
          subtitle: `${t.whale.longLiquidation}: 200M  ${t.whale.shortLiquidation}: 50M`,
          type: 'composed' as const,
          color: '#39FF14',
          data: [
            { name: 'Jan', value: 2400, volatility: 2000 },
            { name: 'Feb', value: 1398, volatility: 1800 },
            { name: 'Mar', value: 3800, volatility: 2200 },
            { name: 'Apr', value: 3908, volatility: 2400 },
            { name: 'May', value: 4800, volatility: 2500 },
            { name: 'Jun', value: 3800, volatility: 2550 },
            { name: 'Jul', value: 4300, volatility: 2570 },
          ]
        },
        {
          title: `${t.whale.volatility}: 3.81%&1.6m`,
          subtitle: t.whale.decrease,
          type: 'composed' as const,
          color: '#39FF14',
          data: [
            { name: '0h', value: 800, volatility: 250 },
            { name: '4h', value: 1100, volatility: 280 },
            { name: '8h', value: 1300, volatility: 320 },
            { name: '12h', value: 1450, volatility: 350 },
            { name: '16h', value: 1520, volatility: 370 },
            { name: '20h', value: 1580, volatility: 380 },
            { name: '24h', value: 1600, volatility: 381 },
          ]
        },
      ]
    }
  };

  const currentData = whaleData[activeWhale];

  return (
    <div className="mb-8">
      {/* Tab Switcher */}
      <div className="flex items-center gap-4 mb-6 ml-4">
        {(['ETH', 'SOL'] as WhaleType[]).map((type) => (
          <motion.button
            key={type}
            onClick={() => setActiveWhale(type)}
            className={`
              relative px-6 py-2 font-mono font-medium tracking-wide
              transition-all duration-300
              ${activeWhale === type 
                ? 'text-[#1a1a1a] bg-[#39FF14]' 
                : 'text-[#8E9297] bg-[#1a1a1a] border border-[#2D3139] hover:border-[#39FF14] hover:text-[#39FF14]'
              }
            `}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10">
              {type === 'ETH' ? t.detailedStats.ethWhale : t.detailedStats.solWhale}
            </span>
            
            {activeWhale === type && (
              <motion.div
                className="absolute inset-0 bg-[#39FF14]"
                layoutId="activeTab"
                style={{
                  boxShadow: '0 0 20px rgba(57, 255, 20, 0.5), 0 0 40px rgba(57, 255, 20, 0.3)',
                  zIndex: -1
                }}
              />
            )}
          </motion.button>
        ))}
      </div>

      {/* Charts Grid */}
      <motion.div
        key={activeWhale}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {currentData.charts.map((chart, index) => (
          <WhaleChart
            key={`${activeWhale}-${index}`}
            title={chart.title}
            subtitle={chart.subtitle}
            type={chart.type}
            color={chart.color}
            data={chart.data}
            index={index}
          />
        ))}
      </motion.div>
    </div>
  );
}