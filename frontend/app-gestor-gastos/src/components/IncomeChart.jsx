import React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import "../styles/incomeChart.css";

const COLORS = ["#4282DC", "#42D0A0", "#9DD341", "#FFD54F", "#AB47BC"];

const InlineLegend = ({ payload = [] }) => {
  return (
    <div className="legend-inline">
      {payload.map((entry, idx) => (
        <div key={idx} className="legend-item">
          <span
            className="legend-dot"
            style={{ backgroundColor: entry.color }}
          />
          <span className="legend-label">{entry.value}</span>
        </div>
      ))}
    </div>
  );
};

const IncomeChart = ({ transactions }) => {
  // Filtramos solo ingresos
  const incomes = transactions.filter((t) => t.type === "income");

  // Agrupar por categoría
  const data = Object.values(
    incomes.reduce((acc, t) => {
      if (!acc[t.category]) {
        acc[t.category] = { name: t.category, value: 0 };
      }
      acc[t.category].value += t.amount;
      return acc;
    }, {})
  );

  // Si no hay datos aún
  if (data.length === 0) {
    return <p style={{ textAlign: "center" }}>Sin datos de ingresos aún 💸</p>;
  }

  return (
    <div style={{ textAlign: "center" }}>
      <h3>Ingresos por Categoría</h3>
      <div style={{ width: "100%", height: 220 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="100%"      // centra abajo
              startAngle={180}
              endAngle={0}   // hace el semicírculo
              innerRadius={60}
              outerRadius={100}
              fill="#8884d8"
              paddingAngle={5}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend
              content={<InlineLegend />}
              verticalAlign="top"
              align="center"
              wrapperStyle={{ marginTop: -10 }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default IncomeChart;
