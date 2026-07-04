import {
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface DataPoint {
  name: string;
  value: number;
  color: string;
}

interface PieChartProps {
  data: DataPoint[];
  height?: number;
  innerRadius?: number;
  outerRadius?: number;
}

const defaultColors = [
  "#0F172A", "#475569", "#94A3B8", "#10B981",
  "#F59E0B", "#6366F1", "#EC4899", "#06B6D4",
];

export function PieChart({
  data,
  height = 250,
  innerRadius = 50,
  outerRadius = 90,
}: PieChartProps) {
  return (
    <div style={{ width: "100%", height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RechartsPieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={innerRadius}
            outerRadius={outerRadius}
            paddingAngle={2}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={entry.color || defaultColors[index % defaultColors.length]}
              />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              borderRadius: "8px",
              border: "1px solid #e2e8f0",
              boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.06)",
              fontSize: "13px",
            }}
            formatter={(value: number) => [`${value}%`, ""]}
          />
        </RechartsPieChart>
      </ResponsiveContainer>
    </div>
  );
}
