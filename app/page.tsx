"use client";

import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Sale, SaleFormData } from "@/types";
import {
  getTotalRevenue,
  getTotalItems,
  getBestProduct,
  formatCurrency,
  generateId,
} from "@/utils/sales";
import StatCard from "@/components/StatCard";
import SaleForm from "@/components/SaleForm";
import SalesList from "@/components/SalesList";
import Charts from "@/components/Charts";
import { TrendingUp, ShoppingCart, Star, Trash2 } from "lucide-react";
import { useState } from "react";

export default function Dashboard() {
  const [sales, setSales, isLoaded] = useLocalStorage<Sale[]>("vendasviz_sales", []);
  const [confirmClear, setConfirmClear] = useState(false);

  function handleAdd(data: SaleFormData) {
    const newSale: Sale = {
      id: generateId(),
      product: data.product.trim(),
      value: parseFloat(parseFloat(data.value).toFixed(2)),
      quantity: parseInt(data.quantity),
      date: data.date,
      createdAt: Date.now(),
    };
    setSales((prev) => [...prev, newSale]);
  }

  function handleDelete(id: string) {
    setSales((prev) => prev.filter((s) => s.id !== id));
  }

  function handleClearAll() {
    if (confirmClear) {
      setSales([]);
      setConfirmClear(false);
    } else {
      setConfirmClear(true);
      setTimeout(() => setConfirmClear(false), 3000);
    }
  }

  const totalRevenue = getTotalRevenue(sales);
  const totalItems = getTotalItems(sales);
  const bestProduct = getBestProduct(sales);

  if (!isLoaded) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--bg)" }}>
        <div style={{ width: "32px", height: "32px", border: "2px solid var(--border-light)", borderTopColor: "var(--accent)", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      <header style={{
        borderBottom: "1px solid var(--border)",
        background: "rgba(15, 17, 23, 0.8)",
        backdropFilter: "blur(12px)",
        position: "sticky",
        top: 0,
        zIndex: 50,
        padding: "0 20px",
      }}>
        <div style={{
          maxWidth: "1280px",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "60px",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{
              width: "32px", height: "32px",
              background: "var(--accent-glow)",
              border: "1px solid rgba(74,222,128,0.3)",
              borderRadius: "8px",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <TrendingUp size={16} color="var(--accent)" />
            </div>
            <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "1.1rem", letterSpacing: "-0.01em" }}>
              Vendas<span style={{ color: "var(--accent)" }}>Viz</span>
            </span>
          </div>

          {sales.length > 0 && (
            <button
              onClick={handleClearAll}
              className="btn-danger"
              style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.78rem" }}
            >
              <Trash2 size={12} />
              {confirmClear ? "Confirmar?" : "Limpar tudo"}
            </button>
          )}
        </div>
      </header>

      <main style={{ maxWidth: "1280px", margin: "0 auto", padding: "24px 16px 48px" }}>
        <div style={{ marginBottom: "28px" }}>
          <h1 style={{
            fontFamily: "Syne, sans-serif",
            fontWeight: 800,
            fontSize: "clamp(1.6rem, 5vw, 2.4rem)",
            lineHeight: 1.1,
            marginBottom: "6px",
            letterSpacing: "-0.02em",
          }}>
            Dashboard de Vendas
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>
            Registre suas vendas e acompanhe seu desempenho em tempo real.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "16px",
          marginBottom: "24px",
        }}>
          <StatCard
            label="Receita Total"
            value={formatCurrency(totalRevenue)}
            sub={sales.length === 0 ? "Nenhuma venda ainda" : `${sales.length} ${sales.length === 1 ? "transação" : "transações"}`}
            icon={<TrendingUp size={18} />}
            accent
          />
          <StatCard
            label="Itens Vendidos"
            value={String(totalItems)}
            sub={totalItems === 0 ? "—" : `em ${sales.length} ${sales.length === 1 ? "venda" : "vendas"}`}
            icon={<ShoppingCart size={18} />}
          />
          <StatCard
            label="Mais Vendido"
            value={bestProduct?.name ?? "—"}
            sub={bestProduct ? `${bestProduct.total} ${bestProduct.total === 1 ? "unidade" : "unidades"}` : "Adicione vendas"}
            icon={<Star size={18} />}
          />
        </div>

        {sales.length > 0 && (
          <div style={{ marginBottom: "24px" }}>
            <Charts sales={sales} />
          </div>
        )}

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "16px",
          alignItems: "start",
        }}>
          <SaleForm onAdd={handleAdd} />
          <SalesList sales={sales} onDelete={handleDelete} />
        </div>
      </main>

      <footer style={{
        borderTop: "1px solid var(--border)",
        padding: "16px 20px",
        textAlign: "center",
        color: "var(--text-muted)",
        fontSize: "0.78rem",
        fontFamily: "DM Sans, sans-serif",
      }}>
        VendasViz · Dados salvos localmente no seu navegador
      </footer>
    </div>
  );
}
