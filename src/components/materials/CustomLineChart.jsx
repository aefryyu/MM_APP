// CustomLineChart.jsx
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function CustomLineChart({ data }) {
    return (
        <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip
                    content={({ payload, label }) => {
                        if (!payload || payload.length === 0) return null;
                        const total = payload[0].value;
                        return (
                            <div className="bg-white p-2 rounded shadow text-xs">
                                <div>{label}</div>
                                <div>Total: Rp {total.toLocaleString()}</div>
                                {payload[0].payload.items.map((item, idx) => (
                                    <div key={idx}>{item.name}: Rp {item.amount.toLocaleString()}</div>
                                ))}
                            </div>
                        );
                    }}
                />
                <Line
                    type="monotone"
                    dataKey="totalAmount"
                    stroke="#4F46E5"
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                />
            </LineChart>
        </ResponsiveContainer>
    );
}
