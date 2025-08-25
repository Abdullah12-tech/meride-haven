import { BrowserRouter, Routes, Route } from "react-router-dom";
import PageLayout from "./components/layout/pageLayout";
import Home from "./pages/Home";
import { Toaster } from "sonner";

function App() {
  return (
    <BrowserRouter>
      <Toaster /> {/* Move this outside of Routes */}
      <Routes>
        <Route element={<PageLayout />}>
          <Route index element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
