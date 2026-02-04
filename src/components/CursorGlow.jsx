import { useEffect } from "react";

const CursorGlow = () => {

  useEffect(() => {

    const moveCursor = (e) => {
      const cursor = document.querySelector(".cursor-glow");
      if (!cursor) return;

      cursor.style.left = e.clientX + "px";
      cursor.style.top = e.clientY + "px";
    };

    window.addEventListener("mousemove", moveCursor);

    return () => window.removeEventListener("mousemove", moveCursor);

  }, []);

  return <div className="cursor-glow"></div>;
};

export default CursorGlow;
