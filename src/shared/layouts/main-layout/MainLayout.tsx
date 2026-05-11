import { Outlet } from "react-router";
import AppSidebar from "./app-sidebar/AppSidebar";
import { SidebarInset, SidebarProvider } from "@/shared/components/ui/Sidebar";
// import AppHeader from "./app-header/AppHeader";

const MainLayout = () => {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        {/* <AppHeader /> */}
        <main className="p-6">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
};

export default MainLayout;
