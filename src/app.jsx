import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './app.css';

import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import { Login } from './Login/login';
import { Forest } from './Forest/forest';
import { About } from './About/about';

export default function App() {
  return (
    <BrowserRouter>    
        <div className="body bg-dark text-light">
        <header className="container-fluid">
            <nav className="navbar navbar-expand navbar-dark">
            <div className="navbar-brand">
                BarkMarks<sup>&reg;</sup>
            </div>
            <menu className="navbar-nav">
                <li className="nav-item">
                <NavLink className="nav-link" to="/">
                    Login
                </NavLink>
                </li>
                <li className="nav-item">
                <NavLink className="nav-link" to="play">
                    Forest
                </NavLink>
                </li>
                <li className="nav-item">
                <NavLink className="nav-link" to="about">
                    About
                </NavLink>
                </li>
            </menu>
            </nav>
        </header>

        <Routes>
            <Route path="/" element={<Login />} exact />
            <Route path="play" element={<Forest />} />
            <Route path="about" element={<About />} />
            <Route path="*" element={<NotFound />} />
        </Routes>

        <footer>
            <hr></hr>
            <p>Braden Porter</p>
            <a href="https://github.com/birdman0728">GitHub</a>
        </footer>
        </div>
    </BrowserRouter>
  );
}

function NotFound() {
  return <main className="container-fluid bg-secondary text-center">404: Return to sender. Address unknown.</main>;
}