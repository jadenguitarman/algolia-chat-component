import { Hits, Configure, SearchBox } from 'react-instantsearch';
import { useCart } from '../contexts/CartContext';

const Hit = ({ hit }: { hit: any }) => {
  const { addToCart } = useCart();

  return (
    <div className="hit-card">
      <img src={`https://fxqklbpngldowtbkqezm.supabase.co/storage/v1/object/public/product-images/${hit.asin}.jpg`} alt={hit.name} className="hit-image" />
      <div className="hit-content">
        <p className="hit-brand">{hit.brand}</p>
        <h3 className="hit-name">{hit.name}</h3>
        <div className="hit-price">${hit.price}</div>
        {hit.reviews?.rating && <div className="hit-rating">★ {hit.reviews.rating}</div>}
        <button
          className="btn btn-primary"
          style={{ marginTop: '0.5rem' }}
          onClick={() => addToCart({ ...hit, objectID: hit.objectID })}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export const ProductGrid = () => {
  return (
    <>
      <SearchBox placeholder="Search products directly..." className="search-box" />
      <Configure hitsPerPage={8} />
      <div className="filters">
        {/* Hidden filters or visual ones if needed, but chat controls them mostly */}
      </div>
      <Hits hitComponent={Hit} classNames={{ list: "product-grid" }} />
    </>
  );
};
