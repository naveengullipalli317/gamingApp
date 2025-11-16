import { useEffect, useState } from "react";

const Footer = ({ strings }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Delay just a bit for a smooth effect
    const timer = setTimeout(() => setVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <footer
      className={`text-center mt-10 mb-6 transition-all duration-1000 ease-out pointer-events-auto ${
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-5"
      }`}
    >
      <p className="text-[13px] text-white opacity-70 font-[Avenir] hover:opacity-100 transition-all duration-300">
        <a
          href="https://www.youtube.com/channel/UCJG8kzfZrs_POnSkvrknAcw"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline"
        >
          {strings?.youtube}
        </a>
      </p>
    </footer>
  );
};

export default Footer
