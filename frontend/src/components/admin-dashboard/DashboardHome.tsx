import CreatePollButton from "@/components/admin-dashboard/CreatePollButton";
import DashboardStats from "@/components/admin-dashboard/DashboardStats";
import RecentPolls from "@/components/admin-dashboard/RecentPolls";

function DashboardHome() {
  return (
    <main className="mx-auto w-full max-w-7xl px-5 pb-10 sm:px-6 lg:px-8">
      <DashboardStats />
      <div className="mt-4 flex justify-end">
        <CreatePollButton />
      </div>
      <RecentPolls />
    </main>
  );
}

export default DashboardHome;
