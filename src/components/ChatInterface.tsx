import React, { useState } from 'react';
import { useInstantSearch } from 'react-instantsearch';
import { Chat } from 'react-instantsearch';
import { useCart } from '../contexts/CartContext';

class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean, error: Error | null }> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 20, color: 'red', border: '1px solid red' }}>
          <h3>Chat Widget Crashed</h3>
          <pre>{this.state.error?.message}</pre>
          <pre>{this.state.error?.stack}</pre>
        </div>
      );
    }

    return this.props.children;
  }
}

/* Custom Product Item Component */
const ProductItem = ({ item }: { item: any }) => {
  const { addToCart } = useCart();

  return (
    <div className="chat-product-item">
      <img
        src={`https://fxqklbpngldowtbkqezm.supabase.co/storage/v1/object/public/product-images/${item.asin}.jpg`}
        alt={item.name}
        className="chat-product-image"
      />
      <div className="chat-product-details">
        <h4 className="chat-product-name">{item.name}</h4>
        <div className="chat-product-price">${item.price}</div>
        <button
          className="btn btn-primary"
          style={{ padding: '0.25rem', fontSize: '0.75rem' }}
          onClick={() => addToCart({ ...item, objectID: item.objectID })}
        >
          Add
        </button>
      </div>
    </div>
  );
};

export const ChatInterface: React.FC = () => {
  const { setIndexUiState } = useInstantSearch();
  const { addToCart, removeFromCart } = useCart();
  const [pendingAction, setPendingAction] = useState<{ action: string, productID: string, productName?: string, productData?: any } | null>(null);

  const tools = React.useMemo(() => ({
    set_search_filters: {
      description: 'Filter the search results based on user requirements like price, color, or query.',
      parameters: {
        type: 'object',
        properties: {
          query: { type: 'string', description: 'The search query' },
          maxPrice: { type: 'number', description: 'Maximum price filter' },
          color: { type: 'string', description: 'Color filter' },
          category: { type: 'string', description: 'Category filter (e.g. "Women > Clothing")' }
        },
        required: []
      },
      call: async ({ query, maxPrice, color, category }: any): Promise<string> => {
        setIndexUiState((prev) => {
          const newUiState = { ...prev };
          if (query !== undefined) {
            newUiState.query = query;
          }

          // Handle numeric filters via configure
          const existingNumericFilters = (prev.configure?.numericFilters as string[]) || [];
          let nextNumericFilters = existingNumericFilters.filter(f => !f.startsWith('price.value<='));

          if (maxPrice) {
            nextNumericFilters.push(`price.value<=${maxPrice}`);
          }

          newUiState.configure = {
            ...prev.configure,
            numericFilters: nextNumericFilters
          };

          // Handle color refinement
          if (color) {
            newUiState.refinementList = {
              ...newUiState.refinementList,
              'color.original_name': [color]
            };
          }

          // Handle category refinement (hierarchical menu)
          if (category) {
            newUiState.hierarchicalMenu = {
              ...newUiState.hierarchicalMenu,
              'hierarchical_categories.lvl0': [category] // Simplification: assuming lvl0 or mapping
            }
          }

          return newUiState;
        });
        return "Filters updated successfully.";
      }
    },
    manage_cart: {
      description: 'Add or remove a product from the shopping cart. Must provide objectID.',
      parameters: {
        type: 'object',
        properties: {
          action: { type: 'string', enum: ['add', 'remove'] },
          productID: { type: 'string', description: 'The unique objectID of the product' },
          productName: { type: 'string' }
        },
        required: ['action', 'productID']
      },
      call: async ({ action, productID, productName }: any): Promise<string> => {
        // In a real app, ideally we'd fetch the product data here if it's an 'add'
        // For this demo, we assume the agent might provide context or we handle it in confirm
        setPendingAction({ action, productID, productName });
        return "I have set up the action. Please approve it in the UI above.";
      }
    }
  }), [setIndexUiState]);

  const confirmAction = () => {
    if (pendingAction) {
      if (pendingAction.action === 'add') {
        // Mocking product data for agent adds if not fully provided, 
        // ideally we'd look it up or the agent sends it.
        // For now, simpler implementation:
        addToCart({
          objectID: pendingAction.productID,
          name: pendingAction.productName || 'Product from Chat',
          price: 0, // Agent doesn't pass price easily in this simplified tool definition
          image: ''
        });
      } else if (pendingAction.action === 'remove') {
        removeFromCart(pendingAction.productID);
      }
      setPendingAction(null);
    }
  };

  return (
    <div className="chat-container" style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* ... existing confirmation toast ... */}
      {pendingAction && (
        <div className="confirmation-toast">
          <div className="confirmation-title">Confirm Action</div>
          <div className="confirmation-body">
            {pendingAction.action.toUpperCase()} {pendingAction.productName || pendingAction.productID}
          </div>
          <div className="confirmation-actions">
            <button className="btn btn-primary" onClick={confirmAction}>
              Confirm
            </button>
            <button className="btn btn-secondary" onClick={() => setPendingAction(null)}>
              Cancel
            </button>
          </div>
        </div>
      )}

      <ErrorBoundary>
        <Chat
          agentId={import.meta.env.VITE_ALGOLIA_AGENT_ID}
          tools={tools}
          // translations={{
          //   prompt: { placeholder: 'Ask me anything...' } // Placeholder invalid in current types
          // }}
          classNames={{
            container: 'ais-Chat-container--open',
          }}
          itemComponent={ProductItem}
        />
      </ErrorBoundary>
    </div>
  );
};
