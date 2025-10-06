import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Bai1 from "./components/Bai1";
import Bai2 from "./components/Bai2";
import Bai3 from "./components/Bai3";

const AppRouter = () => {
  return (
    <Router>
      <nav style={{ margin: "10px" }}>
        <Link to="/bai1">Bài 1</Link> | <Link to="/bai2">Bài 2</Link> |{" "}
        <Link to="/bai3">Bài 3</Link>
      </nav>

      <Routes>
        <Route path="/bai1/*" element={<Bai1 />} />
        <Route path="/bai2/*" element={<Bai2 />} />
        <Route path="/bai3/*" element={<Bai3 />} /> {}
      </Routes>
    </Router>
  );
};

export default AppRouter;

