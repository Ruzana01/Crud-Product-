import { useState } from 'react';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import FoodList from './components/FoodList/FoodList';
import Welcome from './components/Section/Welcome/Welcome';
import Order from './components/Section/Order/Order';
import Product from './components/Section/Product/Product';
import Feedback from './components/Section/Feedback/Feedback';
import Download from './components/Section/Download/Download';
import Modal from './components/Modal/Modal';
import './App.css';

function App() {
  const [selectedCard, setSelectedCard] = useState(null);

  return (
    <div className="App">
      <Header />
      
      <main className="main">
        <Welcome />
        <FoodList onCardClick={setSelectedCard} />
        <Order />
        <Product />
        <Feedback />
        <Download />
      </main>

      <Footer />
      
      <Modal card={selectedCard} onClose={() => setSelectedCard(null)} />
    </div>
  );
}

export default App;