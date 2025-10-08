import React from "react";
import Header from "./components/Header";
import About from "./components/About";
import ProjectSection from "./components/ProjectSection";
import SkillSection from "./components/SkillSection";
import EducationSection from "./components/EducationSection";
import Contact from "./components/Contact";

export default function App() {
  return (
    <div className="app">
      <Header />
      <About />
      <ProjectSection />
      <SkillSection />
      <EducationSection />
      <Contact />
    </div>
  );
}
