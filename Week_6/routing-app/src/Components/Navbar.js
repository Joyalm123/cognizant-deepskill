import React from 'react';
import { NavLink } from 'react-router-dom';

function Navbar() {
    return (
        <nav className="navbar">
            <h2>Cognizant Learning Portal</h2>
            <ul>
                <li><NavLink to="/" end>Home</NavLink></li>
                <li><NavLink to="/courses">Courses</NavLink></li>
                <li><NavLink to="/about">About Us</NavLink></li>
            </ul>
        </nav>
    );
}

export default Navbar;
