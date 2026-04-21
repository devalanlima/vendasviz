"use client";

import React from "react";

interface StatCardProps {
  label: string;
  value: string;
  sub?: string;
  icon: React.ReactNode;
  accent?: boolean;
}

export default function StatCard({ label, value, sub, icon, accent }: StatCardProps) {
  return (
    <div className="stat-card">
      <div className="flex items-start justify-between mb-4">
        <p style={{ color: "var(--text-secondary)", fontSize: "0.8rem", fontFamily: "Syne, sans-serif", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" }}>
          {label}
        </p>
        <div style={{
          background: accent ? "var(--accent-glow)" : "rgba(255,255,255,0.04)",
          border: `1px solid ${accent ? "rgba(74,222,128,0.2)" : "var(--border)"}`,
          borderRadius: "10px",
          padding: "8px",
          color: accent ? "var(--accent)" : "var(--text-secondary)",
        }}>
          {icon}
        </div>
      </div>
      <p style={{
        fontSize: "clamp(1.4rem, 4vw, 2rem)",
        fontFamily: "Syne, sans-serif",
        fontWeight: 800,
        color: accent ? "var(--accent)" : "var(--text-primary)",
        lineHeight: 1.1,
        marginBottom: "6px",
      }}>
        {value}
      </p>
      {sub && (
        <p style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>{sub}</p>
      )}
    </div>
  );
}
