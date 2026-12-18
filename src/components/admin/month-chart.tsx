'use client';
import { useReducedMotion } from 'motion/react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { formatMonth, formatShortMonth } from '@/lib/format';

type MonthChartProps = {
  data: { month: string; value: number }[];
  // For example "Revenue per month"
  title: string;
  format: (value: number) => string;
  // Yellow bars for a dark panel
  dark?: boolean;
};

const lightColors = { bar: '#14532f', grid: '#e8eee2', text: '#5a6a61', hover: '#edf1e8' };
const darkColors = { bar: '#d8f24b', grid: '#ffffff1f', text: '#ffffffb3', hover: '#ffffff14' };

export function MonthChart({ data, title, format, dark = false }: MonthChartProps) {
  const reducedMotion = useReducedMotion();
  const colors = dark ? darkColors : lightColors;

  return (
    <>
      {/* The chart fills the rest of its panel */}
      <div className="relative mt-8 min-h-72 flex-1 text-xs" aria-hidden>
        <ResponsiveContainer width="100%" height="100%" className="absolute inset-0">
          <BarChart
            data={data}
            margin={{ top: 8, right: 0, left: 0, bottom: 0 }}
            accessibilityLayer={false}
          >
            <CartesianGrid vertical={false} stroke={colors.grid} />
            <XAxis
              dataKey="month"
              tickFormatter={formatShortMonth}
              tick={{ fill: colors.text }}
              tickLine={false}
              axisLine={false}
              tickMargin={10}
            />
            <YAxis
              // Short numbers, like 12k
              tickFormatter={(value) => (value >= 1000 ? `${value / 1000}k` : value)}
              tick={{ fill: colors.text }}
              tickLine={false}
              axisLine={false}
              allowDecimals={false}
              width={42}
            />
            <Tooltip
              cursor={{ fill: colors.hover, stroke: 'none' }}
              content={({ active, payload }) =>
                active &&
                payload?.[0] && (
                  <div className="rounded-2xl bg-card px-4 py-3 text-foreground shadow-lg">
                    <p className="text-muted-foreground">{formatMonth(payload[0].payload.month)}</p>
                    <p className="mt-1 text-base font-medium">{format(payload[0].payload.value)}</p>
                  </div>
                )
              }
            />
            <Bar
              dataKey="value"
              fill={colors.bar}
              radius={[8, 8, 0, 0]}
              maxBarSize={48}
              isAnimationActive={!reducedMotion}
              animationDuration={700}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* The same numbers for screen readers */}
      <div className="sr-only">
        <table>
          <caption>{title}</caption>
          <tbody>
            {data.map((item) => (
              <tr key={item.month}>
                <th scope="row">{formatMonth(item.month)}</th>
                <td>{format(item.value)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
