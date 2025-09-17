import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, Share, Star, User } from 'lucide-react';
import { CustomButton } from '@/components/ui/custom-button';
import { useStore } from '@/store/useStore';
import { toast } from 'sonner';
import MobileNavigation from '@/components/layout/MobileNavigation';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useStore();
  const [product, setProduct] = useState<any>(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  useEffect(() => {
    if (id && products.length > 0) {
      const foundProduct = products.find(p => p.id === parseInt(id));
      if (foundProduct) {
        setProduct(foundProduct);
      } else {
        // Fetch from API if not in store
        fetchProduct(id);
      }
    }
  }, [id, products]);

  const fetchProduct = async (productId: string) => {
    try {
      const response = await fetch(`https://dummyjson.com/products/${productId}`);
      const data = await response.json();
      setProduct(data);
    } catch (error) {
      console.error('Error fetching product:', error);
      toast.error('Failed to load product');
      navigate('/home');
    }
  };

  const handleAddToCart = () => {
    if (product) {
      addToCart(product);
      toast.success('Added to cart!');
    }
  };

  const handleWishlistToggle = () => {
    if (product) {
      if (isInWishlist(product.id)) {
        removeFromWishlist(product.id);
        toast.success('Removed from wishlist');
      } else {
        addToWishlist(product);
        toast.success('Added to wishlist');
      }
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product?.title,
        text: product?.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard');
    }
  };

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const inWishlist = isInWishlist(product.id);
  const discountedPrice = product.discountPercentage 
    ? product.price * (1 - product.discountPercentage / 100)
    : product.price;

  // Mock reviews data
  const mockReviews = [
    {
      id: 1,
      name: 'Eleanor Collins',
      email: 'eleanor.collins@gmail.com',
      rating: 3,
      comment: 'Would not recommend...',
      avatar: '/src/assets/user-avatar.jpg'
    },
    {
      id: 2,
      name: 'Lucas Gordon',
      email: 'lucas.gordon@gmail.com',
      rating: 3,
      comment: 'Very satisfied!',
      avatar: '/src/assets/user-avatar.jpg'
    }
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-card border-b border-border px-4 py-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-accent rounded-full transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-foreground" />
          </button>
          <button
            onClick={handleShare}
            className="p-2 hover:bg-accent rounded-full transition-colors"
          >
            <Share className="w-6 h-6 text-foreground" />
          </button>
        </div>
      </div>

      {/* Product Image */}
      <div className="relative bg-card-pink">
        <div className="aspect-square overflow-hidden">
          <img
            src={product.images?.[selectedImageIndex] || product.thumbnail}
            alt={product.title}
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Wishlist Button */}
        <button
          onClick={handleWishlistToggle}
          className={`absolute top-4 right-4 p-3 rounded-full shadow-lg transition-all ${
            inWishlist 
              ? 'bg-primary text-primary-foreground' 
              : 'bg-card text-muted-foreground hover:text-primary'
          }`}
        >
          <Heart className={`w-6 h-6 ${inWishlist ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* View Similar Button */}
      <div className="px-4 py-4 bg-card border-b border-border">
        <button className="px-6 py-2 border-2 border-primary text-primary rounded-full hover:bg-primary hover:text-primary-foreground transition-colors">
          View Similar
        </button>
      </div>

      {/* Product Info */}
      <div className="p-4 space-y-6">
        {/* Title and Rating */}
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-2">
            {product.title}
          </h1>
          <p className="text-muted-foreground mb-4">
            {product.description}
          </p>
          
          <div className="flex items-center space-x-2 mb-4">
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.floor(product.rating)
                      ? 'text-yellow-400 fill-current'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-foreground font-medium">
              {product.rating}/5
            </span>
          </div>
        </div>

        {/* Brand */}
        <div className="bg-secondary rounded-lg p-4">
          <span className="text-sm text-muted-foreground">Sold by : </span>
          <span className="font-semibold text-foreground">
            {product.brand || 'Essence'}
          </span>
        </div>

        {/* Price and Add to Cart */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="text-3xl font-bold text-foreground">
              ${discountedPrice.toFixed(2)}
            </span>
            {product.discountPercentage && (
              <span className="text-lg text-muted-foreground line-through">
                ${product.price.toFixed(2)}
              </span>
            )}
          </div>
          <CustomButton onClick={handleAddToCart} className="px-8">
            Add to Bag
          </CustomButton>
        </div>

        {/* Highlights */}
        <div>
          <h3 className="text-xl font-bold text-foreground mb-4">Highlights</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div>
                <p className="font-semibold text-foreground">Width</p>
                <p className="text-muted-foreground">15.14</p>
              </div>
              <div>
                <p className="font-semibold text-foreground">Warranty</p>
                <p className="text-muted-foreground">1 week</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <p className="font-semibold text-foreground">Height</p>
                <p className="text-muted-foreground">13.08</p>
              </div>
              <div>
                <p className="font-semibold text-foreground">Shipping</p>
                <p className="text-muted-foreground">In 3-5 business days</p>
              </div>
            </div>
          </div>
        </div>

        {/* Ratings & Reviews */}
        <div>
          <h3 className="text-xl font-bold text-foreground mb-4">Ratings & Reviews</h3>
          <div className="space-y-4">
            {mockReviews.map((review) => (
              <div key={review.id} className="bg-card border border-border rounded-xl p-4">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="font-semibold text-foreground">{review.name}</p>
                        <p className="text-xs text-muted-foreground">{review.email}</p>
                      </div>
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < review.rating
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-muted-foreground">{review.comment}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <MobileNavigation />
    </div>
  );
};

export default ProductDetails;