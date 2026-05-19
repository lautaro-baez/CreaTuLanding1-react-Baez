import React from 'react';
import { ShoppingCart, ChevronRight } from 'lucide-react';

const ItemListContainer = ({ greeting }) => {
    const products = [
        { id: 1, name: "Baguette Clásica", price: "$1.500", img: "/baguette.png" },
        { id: 2, name: "Medialunas (Docena)", price: "$4.200", img: "/medialunas.png" },
        { id: 3, name: "Pan de Campo", price: "$2.500", img: "/pan_de_campo.png" },
        { id: 4, name: "Pan Flauta", price: "$1.800", img: "/pan_flauta.png" },
        { id: 5, name: "Pan Árabe (Pack x6)", price: "$2.200", img: "/pan-arabe.png" },
        { id: 6, name: "Vigilantes (Docena)", price: "$4.000", img: "/vigilantes.png" }
    ];

    return (
        <main>
        <div className="hero">
            <img 
            src="/fondo_panaderia.png" 
            alt="Fondo de Panadería" 
            className="hero-bg" 
            />
            <div className="hero-content">
            <h1 className="hero-title">{greeting}</h1>
            <p className="hero-subtitle">Masa madre, ingredientes seleccionados y horneado artesanal todos los días.</p>
            </div>
        </div>
        <div className="main-content">
        <h2 className="section-header">
            Catálogo de Productos
            <ChevronRight className="section-header-icon" />
            </h2>
            <div className="grid-products">
            {products.map((prod) => (
                <div className="card" key={prod.id}>
                <div className="card-img-container">
                    <img 
                    src={prod.img} 
                    alt={prod.name} 
                    className="card-img" 
                    />
                </div>
                <div className="card-info">
                    <h3 className="card-title">{prod.name}</h3>
                    <p className="card-price">{prod.price}</p>
                    <button className="btn-agregar">
                    <ShoppingCart className="btn-icon" />
                    Agregar al carrito
                    </button>
                </div>
                </div>
            ))}
            </div>
        </div>
        </main>
    );
};

export default ItemListContainer;
