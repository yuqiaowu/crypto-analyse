import { motion } from "motion/react";
import { useState, useRef } from "react";
import { TrendingUp } from "lucide-react";
import { Check } from "lucide-react";

export function ProfitCurve() {
  const [chartHover, setChartHover] = useState<{ x: number; y: number; date: string; value: string } | null>(null);
  const chartRef = useRef<SVGSVGElement>(null);

  // 生成收益曲线数据（从1/18 12:01到1/20 18:29，约58小时）
  const generateChartData = () => {
    const data = [];
    const startDate = new Date('2026-01-18T12:01:00');
    const baseValue = 10000;
    
    // 生成约58小时的数据点，每30分钟一个点
    for (let i = 0; i < 116; i++) {
      const date = new Date(startDate);
      date.setMinutes(startDate.getMinutes() + i * 30);
      
      // 模拟收益曲线，整体上涨趋势但有波动
      const progress = i / 115;
      const volatility = Math.sin(i * 0.3) * 150 + Math.random() * 100;
      const trend = progress * 939; // 从10000到10939
      const currentValue = baseValue + trend + volatility;
      
      const month = date.getMonth() + 1;
      const day = date.getDate();
      const hours = date.getHours().toString().padStart(2, '0');
      const minutes = date.getMinutes().toString().padStart(2, '0');
      
      data.push({
        date: `${month}/${day} ${hours}:${minutes}`,
        displayDate: `${month}/${day} ${hours}:${minutes}`,
        value: Math.round(currentValue),
        baseline: baseValue,
      });
    }
    
    return data;
  };

  const chartData = generateChartData();
  const maxValue = 11500;
  const minValue = 9500;

  // 计算SVG路径
  const createPath = (data: typeof chartData, key: 'value' | 'baseline') => {
    const width = 1400;
    const height = 500;
    
    return data.map((point, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = height - ((point[key] - minValue) / (maxValue - minValue)) * height;
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');
  };

  const valuePath = createPath(chartData, 'value');
  const baselinePath = createPath(chartData, 'baseline');

  // 创建渐变填充路径
  const createFillPath = (data: typeof chartData) => {
    const width = 1400;
    const height = 500;
    
    const topPath = data.map((point, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = height - ((point.value - minValue) / (maxValue - minValue)) * height;
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');
    
    return `${topPath} L 1400 500 L 0 500 Z`;
  };

  const fillPath = createFillPath(chartData);

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!chartRef.current) return;
    
    const svg = chartRef.current;
    const rect = svg.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const svgX = (x / rect.width) * 1400;
    const dataIndex = Math.min(Math.floor((svgX / 1400) * chartData.length), chartData.length - 1);
    
    if (dataIndex >= 0 && dataIndex < chartData.length) {
      const data = chartData[dataIndex];
      const width = 1400;
      const height = 500;
      const pointX = (dataIndex / (chartData.length - 1)) * width;
      const pointY = height - ((data.value - minValue) / (maxValue - minValue)) * height;
      
      setChartHover({
        x: pointX,
        y: pointY,
        date: data.displayDate,
        value: `$${data.value.toLocaleString()}`
      });
    }
  };

  const handleMouseLeave = () => {
    setChartHover(null);
  };

  // 统计数据
  const stats = {
    initialCapital: "$10,000",
    currentValue: "$10,939",
    totalReturn: "+9.39%"
  };

  // 选择部分时间点显示在X轴上
  const xAxisIndices = [0, 8, 16, 24, 32, 40, 48, 56, 64, 72, 80, 88, 96, 104, 115];
  const xAxisLabels = xAxisIndices.map(i => chartData[i]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-[#0A0C0E] to-[#14171A] border border-[#2D3139] p-6 backdrop-blur-sm"
      style={{
        boxShadow: '0 0 20px rgba(57, 255, 20, 0.05), inset 0 0 20px rgba(0, 0, 0, 0.5)'
      }}
    >
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-6">
          <Check className="w-4 h-4 text-[#39FF14]" style={{ strokeWidth: 3 }} />
          <h3 className="text-base font-mono text-[#E8E8E8] font-medium tracking-wide">
            收益曲线
          </h3>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {/* 初始资金 */}
          <div className="bg-[#1a1a1a] border border-[#2D3139] p-4">
            <div className="text-xs font-mono text-[#8E9297] mb-2">初始资金</div>
            <div className="text-2xl font-mono text-[#E8E8E8] font-medium">
              {stats.initialCapital}
            </div>
          </div>

          {/* 当前净值 */}
          <div className="bg-[#1a1a1a] border border-[#2D3139] p-4">
            <div className="text-xs font-mono text-[#8E9297] mb-2">当前净值</div>
            <div className="text-2xl font-mono text-[#E8E8E8] font-medium">
              {stats.currentValue}
            </div>
          </div>

          {/* 总收益 */}
          <div className="bg-[#1a1a1a] border border-[#2D3139] p-4">
            <div className="text-xs font-mono text-[#8E9297] mb-2">总收益</div>
            <div className="text-2xl font-mono text-[#39FF14] font-medium flex items-center gap-2" style={{ textShadow: '0 0 8px rgba(57, 255, 20, 0.4)' }}>
              <TrendingUp className="w-5 h-5" />
              {stats.totalReturn}
            </div>
          </div>
        </div>
      </div>

      {/* Chart Area */}
      <div className="relative">
        {/* Y轴标签 */}
        <div className="absolute left-0 top-0 bottom-12 w-16 flex flex-col justify-between text-xs font-mono text-[#8E9297]">
          <span>$11.5k</span>
          <span className="invisible">$10k</span>
          <span>$10k</span>
        </div>

        {/* Chart Container */}
        <div className="ml-16">
          <svg
            ref={chartRef}
            viewBox="0 0 1400 500"
            className="w-full overflow-visible"
            style={{ height: '400px', cursor: 'crosshair' }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <defs>
              <linearGradient id="greenGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#39FF14" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#39FF14" stopOpacity="0.0" />
              </linearGradient>
              
              <filter id="greenGlow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            {/* 基准虚线 (在$10k位置) */}
            <line
              x1="0"
              y1={500 - ((10000 - minValue) / (maxValue - minValue)) * 500}
              x2="1400"
              y2={500 - ((10000 - minValue) / (maxValue - minValue)) * 500}
              stroke="#5A5E66"
              strokeWidth="2"
              strokeDasharray="4 4"
              opacity="0.6"
            />

            {/* 渐变填充区域 */}
            <path
              d={fillPath}
              fill="url(#greenGradient)"
              opacity="0.5"
            />

            {/* 收益曲线（绿色发光） */}
            <path
              d={valuePath}
              fill="none"
              stroke="#39FF14"
              strokeWidth="3"
              filter="url(#greenGlow)"
              style={{
                filter: 'drop-shadow(0 0 6px rgba(57, 255, 20, 0.8))'
              }}
            />

            {/* Hover指示器 */}
            {chartHover && (
              <g>
                {/* 垂直线 */}
                <line
                  x1={chartHover.x}
                  y1="0"
                  x2={chartHover.x}
                  y2="500"
                  stroke="#39FF14"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                  opacity="0.5"
                />
                
                {/* 数据点 */}
                <circle
                  cx={chartHover.x}
                  cy={chartHover.y}
                  r="5"
                  fill="#39FF14"
                  filter="url(#greenGlow)"
                />

                {/* 提示框 */}
                <g transform={`translate(${Math.min(Math.max(chartHover.x, 80), 1320)}, ${Math.max(chartHover.y - 60, 40)})`}>
                  <rect
                    x="-70"
                    y="-50"
                    width="140"
                    height="70"
                    fill="#14171A"
                    stroke="#39FF14"
                    strokeWidth="1"
                    rx="4"
                    opacity="0.95"
                  />
                  <text
                    x="0"
                    y="-22"
                    textAnchor="middle"
                    className="text-xs font-mono fill-[#8E9297]"
                    style={{ fontSize: '12px' }}
                  >
                    {chartHover.date}
                  </text>
                  <text
                    x="0"
                    y="-5"
                    textAnchor="middle"
                    className="text-xs font-mono fill-[#8E9297]"
                    style={{ fontSize: '11px' }}
                  >
                    净值：
                  </text>
                  <text
                    x="0"
                    y="14"
                    textAnchor="middle"
                    className="text-sm font-mono fill-[#39FF14] font-medium"
                    style={{ fontSize: '14px', filter: 'drop-shadow(0 0 4px rgba(57, 255, 20, 0.6))' }}
                  >
                    {chartHover.value}
                  </text>
                </g>
              </g>
            )}
          </svg>

          {/* X轴标签 */}
          <div className="flex justify-between mt-2">
            {xAxisLabels.map((data, i) => (
              <span
                key={i}
                className="text-xs font-mono text-[#8E9297]"
              >
                {data.date}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}