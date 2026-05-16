import { Route, Routes } from "react-router";
import MainLayout from "./shared/layouts/main-layout/MainLayout";
import ButtonExample from "./modules/demos/pages/ButtonDemo";
import DataTableDemo from "./modules/demos/pages/DataTableDemo";
import { Toaster } from "./shared/components/ui/Toaster";

export const App = () => {
  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<h1>Hello World</h1>} />
          <Route path="components">
            <Route path="button" element={<ButtonExample />} />
            <Route path="data-table" element={<DataTableDemo />} />
          </Route>
        </Route>
      </Routes>
      <Toaster />
    </>
  );
};

export default App;
