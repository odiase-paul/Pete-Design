import { Link } from "react-router-dom";

/**
 * Shared fallback view for upcoming gallery sections and unmatched routes.
 */
const StatusPage = ({ eyebrow, title, description }) => {
  return (
    <div className="min-h-[60vh] flex flex-col justify-center items-center text-white text-center px-6 pt-28 pb-10 font-helvetica">
      <p className="text-xs tracking-widest text-dark-gray uppercase mb-3">
        {eyebrow}
      </p>
      <h1 className="text-[min(8vw,3.5rem)] font-semibold uppercase mb-4">
        {title}
      </h1>
      <p className="font-raleway text-gray-text max-w-md mb-8 text-[min(4.5vw,1rem)]">
        {description}
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link
          to="/projects"
          className="px-6 py-3 border-b-2 border-dark-gray bg-dull-bg hover:bg-gradient-to-r from-light-left to-light-right rounded-t-2xl transition-colors duration-300 font-medium"
        >
          View Projects
        </Link>
        <Link
          to="/"
          className="px-6 py-3 border-b-2 border-gray-800 bg-gray-right hover:bg-gradient-to-r from-light-left to-light-right rounded-t-2xl transition-colors duration-300 font-medium"
        >
          Back Home
        </Link>
      </div>
    </div>
  );
};

export default StatusPage;
