import { useEffect, useState } from "react";

import StatCard from "@/components/admin-dashboard/StatCard";

export interface DashboardStatsData {
  totalHosted: number;
  active: number;
  pending: number;
  completed: number;
}

export const initialDashboardStats: DashboardStatsData = {
  totalHosted: 0,
  active: 0,
  pending: 0,
  completed: 0,
};

function getRandomStartingValue() {
  return Math.floor(Math.random() * 90) + 10;
}

function createStartingStats(): DashboardStatsData {
  return {
    totalHosted: getRandomStartingValue(),
    active: getRandomStartingValue(),
    pending: getRandomStartingValue(),
    completed: getRandomStartingValue(),
  };
}

function DashboardStats() {
  const [stats, setStats] = useState<DashboardStatsData>(createStartingStats);

  useEffect(() => {
    setStats(initialDashboardStats);
  }, []);

  const cards = [
    { key: "totalHosted", title: "Total Hosted", value: stats.totalHosted },
    { key: "active", title: "Active", value: stats.active },
    { key: "pending", title: "Pending", value: stats.pending },
    { key: "completed", title: "Completed", value: stats.completed },
  ] as const;

  return (
    <section aria-label="Dashboard statistics" className="mt-[10px]">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {cards.map((card) => (
          <StatCard key={card.key} title={card.title} value={card.value} />
        ))}
      </div>
    </section>
  );
}

export default DashboardStats;
