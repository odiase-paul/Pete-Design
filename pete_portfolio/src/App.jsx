import { Route, Routes } from "react-router-dom";
import "./App.css";
import NavBar from "./components/NavBar/NavBar";
import LandingPage from "./components/LandingPage/LandingPage";
import Projects from "./components/Projects/Projects";
import Testing from "./components/Testing";
import ReachMe from "./components/ReachMe/ReachMe";
import Samples from "./components/Projects/Samples";

function App() {
  return (
    <div>
      <Routes>
        {/* <Route path="/" element={<Testing />} /> */}

        <Route path="/" element={<NavBar />}>
          <Route index element={<LandingPage />} />
          <Route path="/reach-me" element={<ReachMe />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<Samples />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
