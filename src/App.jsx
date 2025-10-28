import {  Routes, Route, Navigate, Router } from "react-router-dom";
import { NavbarComponent } from "./Components/Navbar/Navbar";
import { AboutComponent } from "./Components/About/About";
import { SkillsComponent } from "./Components/Skills/skills";
import { ProjectComponent } from "./Components/Projects/projects";
import { FooterComponent } from "./Components/Footer/footer";
import { HomeComponent } from "./Components/Home/Home";
import { CheckAuthComponent } from "./Components/Common/Check-auth";
import { ContactMe } from "./Components/Contact-me/contact";

function App() {
  return (
    <div className="bg-[#450693] h-auto min-h-screen flex flex-col">
        
      <NavbarComponent />
      <CheckAuthComponent/>
        <Routes>
          <Route path="/" element={
            <>
            <HomeComponent/>
            <AboutComponent/>
            <SkillsComponent/>
            <ProjectComponent/>
            <FooterComponent/>
            </>
            } />
          <Route path="/about" element={
            <>
            <AboutComponent />
            <FooterComponent/>
            </>
            } />
          <Route path="/skills" element={
            <>
            <SkillsComponent />
            <FooterComponent/>
            </>
            } />
          <Route path="/project" element={
            <>
            <ProjectComponent />
            <FooterComponent/>  
            </>
        } />
            <Route path="*" element={<Navigate to="/" replace />} />
            <Route path="/contact" element={<ContactMe/>}/>
        </Routes>

    </div>

  );
}

export default App;

