"use client";

import {
  ResponsiveContainer, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell, Legend,
} from "recharts";

const AXIS = "#9ca3af";
const GRID = "rgba(128,128,128,0.2)";
const tip = { background: "#131926", border: "1px solid #1f2937", borderRadius: 12, color: "#f3f4f6", fontSize: 12 };
export const COLORS = ["#6366f1", "#a855f7", "#ec4899", "#f59e0b", "#10b981", "#06b6d4"];

export function ChartCard({ title, children, empty }) {
  return (
    <div className="card p-5">
      <h3 className="mb-4 text-sm font-black uppercase tracking-wider text-muted">{title}</h3>
      <div className="h-72">
        {empty ? <div className="flex h-full items-center justify-center text-sm text-muted">No data yet</div> : children}
      </div>
    </div>
  );
}

const short = (s = "") => (s.length > 14 ? `${s.slice(0, 13)}…` : s);

export function BarChartBox({ data, xKey, yKey, name }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 5, right: 10, left: -15, bottom: 5 }}>
        <CartesianGrid stroke={GRID} vertical={false} />
        <XAxis dataKey={xKey} tick={{ fill: AXIS, fontSize: 11 }} tickFormatter={short} stroke={GRID} />
        <YAxis tick={{ fill: AXIS, fontSize: 11 }} allowDecimals={false} stroke={GRID} />
        <Tooltip contentStyle={tip} cursor={{ fill: "rgba(99,102,241,0.08)" }} />
        <Bar dataKey={yKey} name={name} fill="#6366f1" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function LineChartBox({ data, xKey, yKey, name }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 5, right: 10, left: -15, bottom: 5 }}>
        <CartesianGrid stroke={GRID} vertical={false} />
        <XAxis dataKey={xKey} tick={{ fill: AXIS, fontSize: 11 }} stroke={GRID} />
        <YAxis tick={{ fill: AXIS, fontSize: 11 }} allowDecimals={false} stroke={GRID} />
        <Tooltip contentStyle={tip} />
        <Line type="monotone" dataKey={yKey} name={name} stroke="#a855f7" strokeWidth={3} dot={{ r: 4, fill: "#a855f7" }} />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function PieChartBox({ data, nameKey, valueKey }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie data={data} dataKey={valueKey} nameKey={nameKey} innerRadius={55} outerRadius={90} paddingAngle={3}>
          {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
        </Pie>
        <Tooltip contentStyle={tip} />
        <Legend wrapperStyle={{ fontSize: 12, color: AXIS }} />
      </PieChart>
    </ResponsiveContainer>
  );
}
