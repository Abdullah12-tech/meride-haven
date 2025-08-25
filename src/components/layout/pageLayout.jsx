import { Outlet } from "react-router-dom";
import Header from "../common/Header";
import Sidebar from "../common/Sidebar";

const PageLayout = () => {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar full height */}
      <aside className="w-0 md:w-64 border-r bg-white flex flex-col">
        <Sidebar />
      </aside>

      {/* Right section */}
      <div className="flex flex-col flex-1">
        {/* Header is beside sidebar */}
        <Header />

        {/* Main content area */}
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default PageLayout;
