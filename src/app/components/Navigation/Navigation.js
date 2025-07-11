"use client";

import React, { useState, useEffect } from "react";
import NavItem from "./NavItem";

const Navigation = (props) => {
  const [activePage, setActivePage] = useState(props.pageActive || "Home");

  // Cursor effect
  useEffect(() => {
    const updateCursor = (e) => {
      const x = e.clientX || (e.touches && e.touches[0]?.clientX);
      const y = e.clientY || (e.touches && e.touches[0]?.clientY);

      if (x && y) {
        document.documentElement.style.setProperty("--cursorX", `${x}px`);
        document.documentElement.style.setProperty("--cursorY", `${y}px`);
      }
    };

    document.addEventListener("mousemove", updateCursor);
    document.addEventListener("touchmove", updateCursor);

    return () => {
      document.removeEventListener("mousemove", updateCursor);
      document.removeEventListener("touchmove", updateCursor);
    };
  }, []);

  // Scroll + set active page handlers
  const handleNavigation = (e, targetId, pageName) => {
    e.preventDefault();
    const target = document.querySelector(`#${targetId}`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
      setActivePage(pageName);
    }
  };

  return (
    <div className={`navigation ${props.type}`}>
      <div className="nav">
        <div className="nav-container">
          <NavItem
            name="Home"
            route={props.type === "desktop" ? "" : "/"}
            type={props.type}
            icon="Home"
            active={activePage}
            onClick={props.type === "desktop" ? (e) => handleNavigation(e, "landing-page", "Home") : null}
          />
          <NavItem
            name="About"
            route={props.type === "desktop" ? "" : "/about"}    
            type={props.type}
            icon="About"
            active={activePage}
            onClick={props.type === "desktop" ? (e) => handleNavigation(e, "about-page", "About") : null}
          />
          <NavItem
            name="Experience"
            route={props.type === "desktop" ? "" : "/experience"}
            type={props.type}
            icon="Experience"
            active={activePage}
            onClick={props.type === "desktop" ? (e) => handleNavigation(e, "experience-page", "Experience") : null}
          />
          <NavItem
            name="Projects" 
            route={props.type === "desktop" ? "" : "/projects"}
            type={props.type}
            icon="Projects"
            active={activePage}
            onClick={props.type === "desktop" ? (e) => handleNavigation(e, "projects-page", "Projects") : null}
          />
        </div>
      </div>
    </div>
  );
};

export default Navigation;
