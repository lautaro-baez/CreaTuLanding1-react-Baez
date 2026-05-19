import React from 'react';
import NavBar from './components/NavBar';
import ItemListContainer from './components/ItemListContainer';
import './index.css';

function App() {
  return (
    <div>
      <NavBar />
      
      <ItemListContainer greeting="¡El auténtico sabor artesanal en tu mesa!" />
    </div>
  );
}

export default App;