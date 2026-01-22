import { motion } from "motion/react";
import { LineChart, Line, AreaChart, Area, BarChart, Bar, ComposedChart, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ChartData {
  name: string;
  value: number;
  volume?: number;
  volatility?: number;
}

interface WhaleChartProps {
  title: string;
  subtitle?: string;
  type: 'line' | 'area' | 'bar' | 'mixed' | 'composed';
  data: ChartData[];
  color?: string;
  index: number;
}

const defaultData: ChartData[] = [
  { name: '00:00', value: 2400 },
  { name: '04:00', value: 1398 },
  { name: '08:00', value: 3800 },
  { name: '12:00', value: 3908 },
  { name: '16:00', value: 4800 },
  { name: '20:00', value: 3800 },
  { name: '24:00', value: 4300 },
];

const mixedData: ChartData[] = [
  { name: 'Jan', value: 4000, volume: 2400 },
  { name: 'Feb', value: 3000, volume: 1398 },
  { name: 'Mar', value: 2000, volume: 3800 },
  { name: 'Apr', value: 2780, volume: 3908 },
  { name: 'May', value: 1890, volume: 4800 },
  { name: 'Jun', value: 2390, volume: 3800 },
  { name: 'Jul', value: 3490, volume: 4300 },
];

export function WhaleChart({ 
  title, 
  subtitle, 
  type, 
  data = defaultData,
  color = '#39FF14',
  index 
}: WhaleChartProps) {
  const chartData = type === 'mixed' ? mixedData : data;

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#1a1f2e] border border-[#39FF14] px-3 py-2">
          <p className="text-[#39FF14] text-sm font-mono">{`${payload[0].value}`}</p>
          {payload[1] && (
            <p className="text-[#FF3131] text-sm font-mono">{`${payload[1].value}`}</p>
          )}
        </div>
      );
    }
    return null;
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
      {/* Title */}
      <div className="mb-4">
        <h3 className="text-base font-mono font-medium text-[#E8E8E8] mb-1 tracking-wide">{title}</h3>
        {subtitle && (
          <p className="text-xs font-sans text-[#8E9297]">{subtitle}</p>
        )}
      </div>

      {/* Chart */}
      <div className="h-48 w-full" style={{ minHeight: '192px' }}>
        <ResponsiveContainer width="100%" height="100%" minHeight={192}>
          {type === 'line' ? (
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a2f3e" />
              <XAxis 
                dataKey="name" 
                stroke="#8E9297" 
                style={{ fontSize: '12px', fontFamily: 'var(--font-mono)' }}
                tick={{ fill: '#8E9297' }}
              />
              <YAxis 
                stroke="#8E9297" 
                style={{ fontSize: '12px', fontFamily: 'var(--font-mono)' }}
                tick={{ fill: '#8E9297' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke={color} 
                strokeWidth={2}
                dot={{ fill: color, r: 4 }}
                activeDot={{ r: 6, fill: color, strokeWidth: 2, stroke: '#0a0e17' }}
              />
            </LineChart>
          ) : type === 'area' ? (
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id={`gradient-${index}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={color} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={color} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a2f3e" />
              <XAxis 
                dataKey="name" 
                stroke="#8E9297" 
                style={{ fontSize: '12px', fontFamily: 'var(--font-mono)' }}
                tick={{ fill: '#8E9297' }}
              />
              <YAxis 
                stroke="#8E9297" 
                style={{ fontSize: '12px', fontFamily: 'var(--font-mono)' }}
                tick={{ fill: '#8E9297' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke={color} 
                strokeWidth={2}
                fill={`url(#gradient-${index})`}
              />
            </AreaChart>
          ) : type === 'mixed' ? (
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a2f3e" />
              <XAxis 
                dataKey="name" 
                stroke="#8E9297" 
                style={{ fontSize: '12px', fontFamily: 'var(--font-mono)' }}
                tick={{ fill: '#8E9297' }}
              />
              <YAxis 
                stroke="#8E9297" 
                style={{ fontSize: '12px', fontFamily: 'var(--font-mono)' }}
                tick={{ fill: '#8E9297' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" fill="#39FF14" />
              <Bar dataKey="volume" fill="#FF3131" />
            </BarChart>
          ) : type === 'composed' ? (
            <ComposedChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a2f3e" />
              <XAxis 
                dataKey="name" 
                stroke="#8E9297" 
                style={{ fontSize: '12px', fontFamily: 'var(--font-mono)' }}
                tick={{ fill: '#8E9297' }}
              />
              <YAxis 
                stroke="#8E9297" 
                style={{ fontSize: '12px', fontFamily: 'var(--font-mono)' }}
                tick={{ fill: '#8E9297' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" fill="#4A4A4A66" />
              <Line 
                type="monotone" 
                dataKey="volatility" 
                stroke="#39FF14" 
                strokeWidth={2}
                dot={{ fill: '#39FF14', r: 4 }}
                activeDot={{ r: 6, fill: '#39FF14', strokeWidth: 2, stroke: '#0a0e17' }}
              />
            </ComposedChart>
          ) : (
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a2f3e" />
              <XAxis 
                dataKey="name" 
                stroke="#8E9297" 
                style={{ fontSize: '12px', fontFamily: 'var(--font-mono)' }}
                tick={{ fill: '#8E9297' }}
              />
              <YAxis 
                stroke="#8E9297" 
                style={{ fontSize: '12px', fontFamily: 'var(--font-mono)' }}
                tick={{ fill: '#8E9297' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" fill={color + '88'} />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* Scan line effect */}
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