import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Nav from './components/Nav';
import FirstPage from './pages/FirstPage.jsx';
import DSA from './components/DSA.jsx';
import Webdev from './components/Webdev.jsx';
import Os from './components/Os.jsx';
import Dbms from './components/Dbms.jsx';
import Cn from './components/Cn.jsx';
import Lectures from './pages/Lectures.jsx';
import Notes from './pages/Notes.jsx';
import Login from './pages/Login.jsx';

const App = () => {

  return (
     <>

        <div className="flex min-h-screen bg-slate-300">
          <Nav/>
          
        {/* <Sidebar /> */}
        <main className="flex-1 p-6 overflow-y-auto mt-1.5">
          <Routes>
             <Route path="/" element={<FirstPage />} /> 
             <Route path="/DSA" element={<DSA/>} /> 
             <Route path="/Web_Dev" element={<Webdev/>} /> 
             <Route path="/Operating_System" element={<Os/>} /> 
             <Route path="/Dbms" element={<Dbms/>} /> 
             <Route path="/Computer_network" element={<Cn/>} /> 
             <Route path="/lecture" element={<Lectures/>} /> 
             <Route path="/notes" element={<Notes/>} /> 
             <Route path="/login" element={<Login/>} /> 

          </Routes>
        </main>
      </div>
     
      </>
  );
};

export default App;
