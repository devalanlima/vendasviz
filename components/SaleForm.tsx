"use client";

import { useState } from "react";
import { SaleFormData } from "@/types";
import { getTodayString } from "@/utils/sales";
import { Plus } from "lucide-react";

interface SaleFormProps {
  onAdd: (data: SaleFormData) => void;
}

const emptyForm: SaleFormData = {
  product: "",
  value: "",
  quantity: "1",
  date: getTodayString(),
};

export default function SaleForm({ onAdd }: SaleFormProps) {
  const [form, setForm] = useState<SaleFormData>(emptyForm);
  const [error, setError] = useState("");

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.product.trim()) return setError("Informe o nome do produto.");
    if (!form.value || isNaN(parseFloat(form.value)) || parseFloat(form.value) <= 0)
      return setError("Informe um valor válido.");
    if (!form.quantity || parseInt(form.quantity) < 1)
      return setError("Quantidade deve ser ao menos 1.");

    onAdd(form);
    setForm({ ...emptyForm, date: form.date });
  }

  return (
    <div className="card">
      <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1.1rem", marginBottom: "20px", color: "var(--text-primary)" }}>
        Registrar Venda
      </h2>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        <div>
          <label style={{ display: "block", fontSize: "0.78rem", color: "var(--text-secondary)", marginBottom: "6px", fontFamily: "Syne, sans-serif", fontWeight: 600, letterSpacing: "0.04em" }}>
            PRODUTO
          </label>
          <input
            name="product"
            value={form.product}
            onChange={handleChange}
            placeholder="Ex: Camiseta, Caneca, Serviço..."
            className="input-field"
            autoComplete="off"
          />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
          <div>
            <label style={{ display: "block", fontSize: "0.78rem", color: "var(--text-secondary)", marginBottom: "6px", fontFamily: "Syne, sans-serif", fontWeight: 600, letterSpacing: "0.04em" }}>
              VALOR UNIT. (R$)
            </label>
            <input
              name="value"
              type="number"
              min="0.01"
              step="0.01"
              value={form.value}
              onChange={handleChange}
              placeholder="0,00"
              className="input-field"
            />
          </div>
          <div>
            <label style={{ display: "block", fontSize: "0.78rem", color: "var(--text-secondary)", marginBottom: "6px", fontFamily: "Syne, sans-serif", fontWeight: 600, letterSpacing: "0.04em" }}>
              QTDE
            </label>
            <input
              name="quantity"
              type="number"
              min="1"
              step="1"
              value={form.quantity}
              onChange={handleChange}
              className="input-field"
            />
          </div>
        </div>

        <div>
          <label style={{ display: "block", fontSize: "0.78rem", color: "var(--text-secondary)", marginBottom: "6px", fontFamily: "Syne, sans-serif", fontWeight: 600, letterSpacing: "0.04em" }}>
            DATA
          </label>
          <input
            name="date"
            type="date"
            value={form.date}
            onChange={handleChange}
            className="input-field"
          />
        </div>

        {error && (
          <p style={{ color: "var(--danger)", fontSize: "0.82rem", marginTop: "-4px" }}>{error}</p>
        )}

        <button type="submit" className="btn-primary" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", marginTop: "4px" }}>
          <Plus size={16} />
          Adicionar Venda
        </button>
      </form>
    </div>
  );
}
