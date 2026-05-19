import React from 'react';
import CartWidget from './CartWidget';

const NavBar = () => {
    return (
        <nav className="navbar">
        <div className="navbar-container">
            <div className="navbar-logo">
            Panadería <span>ríz</span>
            </div>
            <div className="navbar-links">
            <a href="#inicio">Inicio</a>
            <a href="#panes">Panes</a>
            <a href="#facturas">Facturas</a>
            <a href="#contacto">Contacto</a>
            </div>
            <div className="navbar-actions">
            <CartWidget />
            </div>
        </div>
        </nav>
    );
};

export default NavBar;
