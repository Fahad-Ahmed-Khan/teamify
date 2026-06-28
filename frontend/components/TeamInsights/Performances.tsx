import { useGetTeamPerformaceByFounderQuery } from "@/store/features/founder/founderDashboardApi";
import React, { useMemo } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

// Only register necessary elements
ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

const Performances = () => {
  const { data, isLoading, isError } = useGetTeamPerformaceByFounderQuery();
  const performances = data?.data || [];

  // Memoize chart data to prevent unnecessary recalculations
  const chartData = useMemo(() => ({
    labels: performances.map((member) => member.fullName),
    datasets: [{
      label: 'Completion Rate',
      data: performances.map((member) => member.completionRate * 100),
      backgroundColor: 'hsl(221, 83%, 53%)',
      borderColor: 'hsl(221, 83%, 53%)',
      borderWidth: 1,
    }]
  }), [performances]);

  // Loading and error states
  if (isLoading) {
    return (
      <div className="w-full py-10 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="bg-white p-4 rounded-lg shadow space-y-4">
              <div className="h-8 bg-gray-200 rounded animate-pulse" />
              <div className="h-64 bg-gray-100 rounded animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (isError || !performances.length) {
    return (
      <div className="w-full py-10 flex items-center justify-center">
        <div className="text-center text-muted-foreground">
          {isError ? "Failed to load performance data" : "No performance data available"}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full py-10 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Team Performance</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Chart Section */}
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-lg font-medium mb-4">Completion Rates</h3>
          <div className="h-64">
            <Bar
              data={chartData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                  y: {
                    beginAtZero: true,
                    title: {
                      display: true,
                      text: 'Completion Rate (%)'
                    },
                    ticks: {
                      callback: (value) => `${value}%`
                    }
                  },
                  x: {
                    title: {
                      display: true,
                      text: 'Team Members'
                    }
                  }
                },
                plugins: {
                  tooltip: {
                    callbacks: {
                      label: (context) => `${context.parsed.y.toFixed(1)}%`
                    }
                  }
                }
              }}
            />
          </div>
        </div>

        {/* Task Distribution Section */}
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-lg font-medium mb-4">Task Distribution</h3>
          <div className="space-y-4">
            {performances.map((member) => (
              <div key={member.userId} className="space-y-1">
                <div className="flex justify-between">
                  <span className="font-medium truncate max-w-[160px]">
                    {member.fullName}
                  </span>
                  <span className="text-muted-foreground">
                    {Math.round(member.completionRate * 100)}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div
                    className="bg-blue-600 h-2.5 rounded-full"
                    style={{
                      width: `${Math.round(member.completionRate * 100)}%`,
                    }}
                  />
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>{member.completedTasks} completed</span>
                  <span>{member.totalTasks} total</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default React.memo(Performances);