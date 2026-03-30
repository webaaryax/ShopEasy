import React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const SalesChart = ({ chartData = [], loading = false }) => {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-5">
        <h3 className="text-xl font-bold text-gray-900">Sales Overview</h3>
        <p className="mt-1 text-sm text-gray-500">
          Paid orders sales trend for recent days.
        </p>
      </div>

      {loading ? (
        <div className="h-80 animate-pulse rounded-2xl bg-gray-100" />
      ) : !chartData.length ? (
        <div className="flex h-80 items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-gray-50">
          <p className="text-sm font-medium text-gray-600">No chart data available</p>
        </div>
      ) : (
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="sales"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default SalesChart;