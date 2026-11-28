import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Home from "./pages/Home";
import CategoryMenu from "./pages/CategoryMenu";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/menu/:category"
          element={<CategoryMenu />}
        />
      </Routes>
    </BrowserRouter>
  );
}