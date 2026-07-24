import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './Components/Navbar';
import Courses from './Components/Courses';
import CourseDetail from './Components/CourseDetail';
import './App.css';

function Home() { return <div><h2>Welcome to Deepskill Portal</h2><p>Select a course to view details.</p></div>; }
function About() { return <div><h2>About Deepskilling Track</h2><p>Designed for Cognizant Java FSE and React developers.</p></div>; }

function App() {
    return (
        <BrowserRouter>
            <div className="App">
                <Navbar />
                <div className="content">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/courses" element={<Courses />} />
                        <Route path="/courses/:id" element={<CourseDetail />} />
                    </Routes>
                </div>
            </div>
        </BrowserRouter>
    );
}

export default App;
