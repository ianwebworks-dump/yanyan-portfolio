import "./styles/_main.scss";
import "./styles/components/_navigation.scss";
import "./styles/components/_pages.scss";
import AboutHeader from "./components/Pages/AboutHeader";
import AboutContent from "./components/Pages/AboutContent"; 
import ExperienceContent from "./components/Pages/ExperienceContent";
import ProjectSideNav from "./components/Pages/ProjectSideNav";
import ProjectContent from "./components/Pages/ProjectContent";
import Navigation from "./components/Navigation/Navigation";
import SocialNavigation from "./components/Navigation/SocialNavigation";
import React from "react";

export default function Home() {
  return (
    <React.Fragment>
      <Navigation type="desktop" />
      <div className="main">
        <div className="i-col100 i-container" id="landing-page">
          <div className="header">
            <div className="content">
              <div className="greetings"> Hi, my name is </div>
              <div className="pangalan"> Christian Historillo.</div>
              <div className="trabaho"> I craft things for the web.</div>
              <div className="brief-background">
                I thrive on turning ideas into digital reality - with a blend of
                creativity and technical prowess, I craft seamless web
                experiences that captivate and engage users.
              </div>
              <div className="mobile-enquiry">
                <div className="">
                  <a href="mailto:ian.webworks@gmail.com">Get In Touch </a>
                </div>
              </div>
            </div>
            <div className="get-in-touch">
              <span className="contact-me-text"> Contact me - </span>
              <span className="email-add">
                {" "}
                <a href="mailto:ian.webworks@gmail.com">
                  ian.webworks@gmail.com
                </a>
              </span>
            </div>
          </div>
          
          {/* About Page */}
          <div className="i-col100 i-container-aboutpage hide-mobile" id="about-page">
            <AboutHeader />
            <AboutContent />
          </div>
        
          {/* Experience Page */}
          <div className="i-col100 i-container-aboutpage hide-mobile" id="experience-page">
            <ExperienceContent />
          </div>

          {/* Projects Page */}
          <div className="i-col100 i-container-aboutpage projects-page hide-mobile" id="projects-page">
            <ProjectSideNav />
            <ProjectContent />
          </div>

          <Navigation type="mobile" />
          <SocialNavigation />
        </div>
      </div>
    </React.Fragment>
  );
}
