"use client";

import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

import {
  Chart as ChartJS,
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
} from "chart.js";
import { Doughnut, Bar, Line } from "react-chartjs-2";
import { useGetFounderAnalyticsQuery } from "@/store/features/founder/founderDashboardApi";
import { RoleGuard } from "@/components/RoleGuard/RoleGaurd";
import { ROLES } from "@/constant/role";

ChartJS.register(
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
);

const Dashboard = () => {
  const { data } = useGetFounderAnalyticsQuery();

  const analytics = data?.data;

  return (
    <RoleGuard allowedRoles={[ROLES.FOUNDER]}>
      <div className="flex-1 flex-col p-6 space-y-6">
        <div className="bg-primary-foreground px-6 py-8 rounded-lg">
          <h1 className="text-lg font-semibold mb-2">Founder Dashboard</h1>
          <p className="text-gray-600">
            Overview of all your startups&apos; performance
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {["todo", "in_progress", "completed"].map((status) => {
            const stat = analytics?.taskStats.find((s) => s.name === status);
            const value = stat?.value || 0;
            const totalTasks =
              analytics?.taskStats.reduce((sum, s) => sum + s.value, 0) || 1;
            const percentage = Math.round((value / totalTasks) * 100);

            const statusConfig = {
              todo: {
                variant: "destructive" as const,
                label: "To Do",
                progressColor: "bg-red-500",
              },
              in_progress: {
                variant: "default" as const,
                label: "In Progress",
                progressColor: "bg-blue-500",
              },
              completed: {
                variant: "success" as const,
                label: "Completed",
                progressColor: "bg-green-500",
              },
            }[status];

            return (
              <Card
                key={status}
                className="p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex justify-between items-center">
                    <h3 className="text-sm font-medium">
                      {statusConfig.label}
                    </h3>
                    <Badge variant={statusConfig.variant}>
                      {value > 0 ? `${value} tasks` : "Empty"}
                    </Badge>
                  </div>

                  <p className="text-3xl font-bold">{value}</p>

                  {value > 0 && (
                    <div className="space-y-2">
                      <Progress
                        value={percentage}
                        className={`h-2 ${statusConfig.progressColor}`}
                      />
                      <p className="text-xs text-muted-foreground">
                        {percentage}% of total tasks
                      </p>
                    </div>
                  )}
                </div>
              </Card>
            );
          })}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Task Status</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <Doughnut
              data={{
                labels: analytics?.taskStats.map((item) =>
                  item.name
                    .split("_")
                    .map((s) => s[0].toUpperCase() + s.slice(1))
                    .join(" ")
                ),
                datasets: [
                  {
                    data: analytics?.taskStats.map((item) => item.value),
                    backgroundColor: [
                      "hsl(0, 72%, 51%)", // Red for todo
                      "hsl(221, 83%, 53%)", // Blue for in-progress
                      "hsl(142, 71%, 45%)", // Green for completed
                    ],
                    borderWidth: 0,
                  },
                ],
              }}
              options={{
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: "right",
                    labels: {
                      usePointStyle: true,
                      padding: 16,
                    },
                  },
                  tooltip: {
                    callbacks: {
                      label: (context) => {
                        const total = context.dataset.data.reduce(
                          (a, b) => a + b,
                          0
                        );
                        const value = context.raw as number;
                        const percentage = Math.round((value / total) * 100);
                        return `${context.label}: ${value} (${percentage}%)`;
                      },
                    },
                  },
                },
                cutout: "70%",
              }}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Team Performance</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <Bar
              data={{
                labels: analytics?.teamStats.map((member) => member.name),
                datasets: [
                  {
                    label: "Assigned",
                    data: analytics?.teamStats.map((member) => member.assigned),
                    backgroundColor: "hsl(221, 83%, 53%)",
                  },
                  {
                    label: "Completed",
                    data: analytics?.teamStats.map(
                      (member) => member.completed
                    ),
                    backgroundColor: "hsl(142, 71%, 45%)",
                  },
                ],
              }}
              options={{
                maintainAspectRatio: false,
                responsive: true,
                scales: {
                  y: {
                    beginAtZero: true,
                    grid: {
                      display: false,
                    },
                  },
                  x: {
                    grid: {
                      display: false,
                    },
                  },
                },
                plugins: {
                  legend: {
                    position: "top",
                  },
                },
              }}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Activity Timeline</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <Line
              data={{
                labels: analytics?.activityTimeline.map((item) =>
                  new Date(item.date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })
                ),
                datasets: [
                  {
                    label: "Tasks Created",
                    data: analytics?.activityTimeline.map(
                      (item) => item.created
                    ),
                    borderColor: "hsl(221, 83%, 53%)",
                    backgroundColor: "hsla(221, 83%, 53%, 0.1)",
                    tension: 0.3,
                    fill: true,
                  },
                  {
                    label: "Tasks Completed",
                    data: analytics?.activityTimeline.map(
                      (item) => item.completed
                    ),
                    borderColor: "hsl(142, 71%, 45%)",
                    backgroundColor: "hsla(142, 71%, 45%, 0.1)",
                    tension: 0.3,
                    fill: true,
                  },
                ],
              }}
              options={{
                maintainAspectRatio: false,
                responsive: true,
                scales: {
                  y: {
                    beginAtZero: true,
                    grid: {
                      display: false,
                    },
                  },
                  x: {
                    grid: {
                      display: false,
                    },
                  },
                },
                plugins: {
                  legend: {
                    position: "top",
                  },
                  tooltip: {
                    mode: "index",
                    intersect: false,
                  },
                },
              }}
            />
          </CardContent>
        </Card>
      </div>
    </RoleGuard>
  );
};

export default Dashboard;
