import PeteDesignSample from "./PeteDesignSample";
import PeteDesign from "./PeteDesign";
import WhoIAm from "./WhoIAm";
import PeteDesignImage from "./PeteDesignImage";
import MyTools from "./MyTools";
import Experience from "./Experience";
import About from "./About";

const LandingPage = () => {
  return (
    <>
      <PeteDesign />
      <PeteDesignImage />
      <About />
      <WhoIAm />
      <PeteDesignSample />
      <Experience />
      <MyTools />
    </>
  );
};

export default LandingPage;
