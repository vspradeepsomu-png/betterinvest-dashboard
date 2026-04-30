"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type Point = { month: string; revenue: number };

type RevenueChartProps = {
  data: Point[];
};

const currency = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);

export function RevenueChart({ data }: RevenueChartProps) {
  return (
    <div className="h-80 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="revenueLine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7c5cff" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#1f2430" strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="month"
            stroke="#5b6273"
            tick={{ fill: "#9aa3b2", fontSize: 12 }}
            tickLine={false}
            axisLine={{ stroke: "#1f2430" }}
          />
          <YAxis
            stroke="#5b6273"
            tick={{ fill: "#9aa3b2", fontSize: 12 }}
            tickLine={false}
            axisLine={{ stroke: "#1f2430" }}
            tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
          />
          <Tooltip
            cursor={{ stroke: "#2a3142", strokeWidth: 1 }}
            contentStyle={{
              backgroundColor: "#11141b",
              border: "1px solid #1f2430",
              borderRadius: 8,
              color: "#e6e8ee",
            }}
            labelStyle={{ color: "#9aa3b2" }}
            formatter={(value: number) => [currency(value), "Revenue"]}
          />
          <Line
            type="monotone"
            dataKey="revenue"
            stroke="url(#revenueLine)"
            strokeWidth={2.5}
            dot={{ r: 3, stroke: "#7c5cff", strokeWidth: 2, fill: "#11141b" }}
            activeDot={{ r: 5, stroke: "#a895ff", strokeWidth: 2, fill: "#11141b" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
