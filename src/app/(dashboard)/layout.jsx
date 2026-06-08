import Sidebar from "@/components/layout/Sidebar";

export default function DashboardLayout({ children }) {
  return (
      <div className="h-screen overflow-hidden bg-[#f6f7fb]">
        <div className="flex h-full">
          <Sidebar />

          <main className="h-full flex-1 overflow-hidden">
            <div className="h-full overflow-y-auto p-[10px]">
              {children}
            </div>
          </main>
        </div>
      </div>
  );
}