"use client";

import { Sale } from "@/types";
import { formatCurrency, formatDateFull } from "@/utils/sales";
import { Trash2, ShoppingBag } from "lucide-react";

interface SalesListProps {
  sales: Sale[];
  onDelete: (id: string) => void;
}

export default function SalesList({ sales, onDelete }: SalesListProps) {
  const sorted = [...sales].sort((a, b) => b.createdAt - a.createdAt);

  return (
    <div className="card p-5 md:p-6" style={{ height: "100%" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
        <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1.1rem", color: "var(--text-primary)" }}>
          Histórico
        </h2>
        {sales.length > 0 && (
          <span className="tag">{sales.length} {sales.length === 1 ? "venda" : "vendas"}</span>
        )}
      </div>

      {sorted.length === 0 ? (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "48px 0", color: "var(--text-muted)", gap: "12px" }}>
          <ShoppingBag size={36} strokeWidth={1.2} />
          <p style={{ fontSize: "0.9rem", textAlign: "center" }}>
            Nenhuma venda registrada ainda.<br />
            <span style={{ color: "var(--text-secondary)" }}>Adicione sua primeira venda!</span>
          </p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "8px", maxHeight: "380px", overflowY: "auto" }} className="scrollbar-thin">
          {sorted.map((sale) => (
            <div
              key={sale.id}
              className="fade-in"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "12px 14px",
                background: "var(--bg)",
                border: "1px solid var(--border)",
                borderRadius: "10px",
                gap: "12px",
              }}
            >
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{
                  fontFamily: "Syne, sans-serif",
                  fontWeight: 600,
                  fontSize: "0.9rem",
                  color: "var(--text-primary)",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}>
                  {sale.product}
                </p>
                <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "2px" }}>
                  {formatDateFull(sale.date)} · {sale.quantity}x {formatCurrency(sale.value)}
                </p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", flexShrink: 0 }}>
                <p style={{
                  fontFamily: "Syne, sans-serif",
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  color: "var(--accent)",
                }}>
                  {formatCurrency(sale.value * sale.quantity)}
                </p>
                <button
                  onClick={() => onDelete(sale.id)}
                  className="btn-danger"
                  title="Excluir venda"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
