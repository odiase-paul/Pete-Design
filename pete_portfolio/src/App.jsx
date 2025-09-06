import { Route, Routes } from "react-router-dom";
import "./App.css";
import NavBar from "./components/NavBar/NavBar";
import LandingPage from "./components/LandingPage/LandingPage";
import Projects from "./components/Projects/Projects";
import Testing from "./components/Testing";
import ReachMe from "./components/ReachMe/ReachMe";

function App() {
  return (
    <div>
      <Routes>
        {/* <Route path="/" element={<Testing />} /> */}

        <Route path="/" element={<NavBar />}>
          <Route index element={<LandingPage />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/reach-me" element={<ReachMe />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
