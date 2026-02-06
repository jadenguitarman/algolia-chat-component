import { useState } from 'react';
import { InstantSearch } from 'react-instantsearch';
import { searchClient, indexName } from './algoliaConfig';
import { ProductGrid } from './components/ProductGrid';
import { ChatInterface } from './components/ChatInterface';
import { CartDialog } from './components/CartDialog';
import { CartProvider, useCart } from './contexts/CartContext';
import "instantsearch.css/themes/satellite.css";
import './index.css';

const AppContent = () => {
  const { cartCount } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="main-layout">
      <div className="header" style={{ position: 'fixed', width: '100%', top: 0, zIndex: 100 }}>
        <div className="logo">Algolia Agentic Demo</div>
        <div
          className="cart-counter"
          onClick={() => setIsCartOpen(true)}
          style={{ cursor: 'pointer' }}
        >
          Cart: {cartCount}
        </div>
      </div>

      <CartDialog isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      <div className="chat-pane" style={{ marginTop: '70px' }}>
        <ChatInterface />
      </div>
      <div className="results-pane" style={{ marginTop: '70px' }}>
        <ProductGrid />
      </div>
    </div>
  );
};

function App() {
  return (
    <CartProvider>
      <InstantSearch searchClient={searchClient} indexName={indexName} routing={false}>
        <AppContent />
      </InstantSearch>
    </CartProvider>
  );
}

export default App;
