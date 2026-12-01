import { Route, Routes } from "react-router-dom";
import "./App.css";
import NavBar from "./components/NavBar/NavBar";
import LandingPage from "./components/LandingPage/LandingPage";
import Projects from "./components/Projects/Projects";
import ReachMe from "./components/ReachMe/ReachMe";
import Samples from "./components/Projects/Samples";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
import StatusPage from "./components/Common/StatusPage";
import Events from "./components/Events/Events";

function App() {
  return (
    <div>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<NavBar />}>
          <Route index element={<LandingPage />} />
          <Route path="/reach-me" element={<ReachMe />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<Samples />} />
          <Route path="/events" element={<Events />} />
          <Route
            path="*"
            element={
              <StatusPage
                eyebrow="//404"
                title="Page Not Found"
                description="The page you're looking for doesn't exist or has been moved."
              />
            }
          />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
