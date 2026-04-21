"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LineChart,
  Line,
  CartesianGrid,
} from "recharts";
import { Sale } from "@/types";
import { getProductChartData, getDailyChartData, formatCurrency } from "@/utils/sales";
import { BarChart2, TrendingUp } from "lucide-react";

interface ChartsProps {
  sales: Sale[];
}

const COLORS = ["#4ade80", "#34d399", "#22d3ee", "#60a5fa", "#a78bfa", "#f472b6"];

const CustomTooltipProduct = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div style={{
        background: "#1e2435",
        border: "1px solid #2e3650",
        borderRadius: "10px",
        padding: "10px 14px",
        fontSize: "0.82rem",
        fontFamily: "DM Sans, sans-serif",
      }}>
        <p style={{ color: "#8892aa", marginBottom: "4px" }}>{label}</p>
        <p style={{ color: "#4ade80", fontWeight: 700 }}>{formatCurrency(payload[0].value)}</p>
      </div>
    );
  }
  return null;
};

const CustomTooltipLine = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div style={{
        background: "#1e2435",
        border: "1px solid #2e3650",
        borderRadius: "10px",
        padding: "10px 14px",
        fontSize: "0.82rem",
        fontFamily: "DM Sans, sans-serif",
      }}>
        <p style={{ color: "#8892aa", marginBottom: "4px" }}>{label}</p>
        <p style={{ color: "#60a5fa", fontWeight: 700 }}>{formatCurrency(payload[0].value)}</p>
      </div>
    );
  }
  return null;
};

export default function Charts({ sales }: ChartsProps) {
  const productData = getProductChartData(sales);
  const dailyData = getDailyChartData(sales);

  const empty = (
    <div style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      height: "160px",
      color: "var(--text-muted)",
      fontSize: "0.85rem",
    }}>
      Sem dados suficientes
    </div>
  );

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
      {/* Bar Chart - por produto */}
      <div className="card p-5 md:p-6">
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "20px" }}>
          <BarChart2 size={16} color="var(--accent)" />
          <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "0.95rem", color: "var(--text-primary)" }}>
            Receita por Produto
          </h3>
        </div>
        {productData.length === 0 ? empty : (
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={productData} margin={{ left: -10, right: 0, top: 4, bottom: 0 }}>
              <XAxis
                dataKey="name"
                tick={{ fontSize: 10, fill: "#8892aa", fontFamily: "DM Sans" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 10, fill: "#8892aa", fontFamily: "DM Sans" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `R$${v >= 1000 ? (v / 1000).toFixed(0) + "k" : v}`}
              />
              <Tooltip content={<CustomTooltipProduct />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {productData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Line Chart - por dia */}
      <div className="card p-5 md:p-6">
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "20px" }}>
          <TrendingUp size={16} color="var(--info)" />
          <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "0.95rem", color: "var(--text-primary)" }}>
            Evolução Diária
          </h3>
        </div>
        {dailyData.length < 2 ? empty : (
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={dailyData} margin={{ left: -10, right: 8, top: 4, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#252b3b" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 10, fill: "#8892aa", fontFamily: "DM Sans" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 10, fill: "#8892aa", fontFamily: "DM Sans" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `R$${v >= 1000 ? (v / 1000).toFixed(0) + "k" : v}`}
              />
              <Tooltip content={<CustomTooltipLine />} />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#60a5fa"
                strokeWidth={2.5}
                dot={{ fill: "#60a5fa", r: 4, strokeWidth: 0 }}
                activeDot={{ r: 6, fill: "#93c5fd" }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
