import { Heart } from 'lucide-react';
import { useStore } from '@/store/useStore';
import ProductCard from '@/components/ui/product-card';
import MobileNavigation from '@/components/layout/MobileNavigation';

const Wishlist = () => {
  const { wishlist } = useStore();

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-card border-b border-border px-4 py-4">
        <h1 className="text-2xl font-bold text-foreground">Wishlist</h1>
        <p className="text-muted-foreground">
          {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'}
        </p>
      </div>

      <div className="p-4">
        {wishlist.length > 0 ? (
          <div className="grid grid-cols-2 gap-4">
            {wishlist.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center mb-6">
              <Heart className="w-12 h-12 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-2">
              Your wishlist is empty
            </h2>
            <p className="text-muted-foreground mb-6 max-w-sm">
              Start adding products you love to see them here
            </p>
          </div>
        )}
      </div>

      <MobileNavigation />
    </div>
  );
};

export default Wishlist;