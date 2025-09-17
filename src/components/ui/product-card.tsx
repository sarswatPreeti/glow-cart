import { Heart, Star } from 'lucide-react';
import { useStore } from '@/store/useStore';
import type { Product } from '@/store/useStore';
import { useNavigate } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const navigate = useNavigate();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useStore();
  
  const inWishlist = isInWishlist(product.id);

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

  // Format price
  const formatPrice = (price: number) => {
    return `$${price.toFixed(2)}`;
  };

  return (
    <div 
      className="product-card p-4 cursor-pointer animate-fade-in"
      onClick={handleCardClick}
    >
      {/* Product Image */}
      <div className="relative mb-4">
        <div className="aspect-square rounded-xl overflow-hidden bg-card-pink">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        
        {/* Wishlist Button */}
        <button
          onClick={handleWishlistToggle}
          className={`absolute top-3 right-3 p-2 rounded-full shadow-md transition-all duration-200 ${
            inWishlist 
              ? 'bg-primary text-primary-foreground' 
              : 'bg-card text-muted-foreground hover:text-primary'
          }`}
        >
          <Heart className={`w-4 h-4 ${inWishlist ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Product Info */}
      <div className="space-y-2">
        <h3 className="font-semibold text-foreground text-sm line-clamp-2">
          {product.title}
        </h3>
        
        {/* Rating */}
        <div className="flex items-center space-x-1">
          <div className="flex items-center space-x-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${
                  i < Math.floor(product.rating)
                    ? 'text-yellow-400 fill-current'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground">
            {product.rating.toFixed(1)}/5
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-foreground">
              {formatPrice(product.price)}
            </span>
            {product.discountPercentage && product.discountPercentage > 0 && (
              <span className="text-xs text-muted-foreground line-through">
                {formatPrice(product.price / (1 - product.discountPercentage / 100))}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;