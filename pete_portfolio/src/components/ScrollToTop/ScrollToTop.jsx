import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const location = useLocation();

  useEffect(() => {
    const container = document.getElementById("app-shell");
    if (container) {
      container.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [location.pathname, location.search, location.hash]);

  return null;
};

export default ScrollToTop;
