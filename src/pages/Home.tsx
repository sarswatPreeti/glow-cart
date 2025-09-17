import { useEffect, useState } from 'react';
import { Search, Filter, Bell, ShoppingBag } from 'lucide-react';
import { useStore } from '@/store/useStore';
import ProductCard from '@/components/ui/product-card';
import MobileNavigation from '@/components/layout/MobileNavigation';
import { toast } from 'sonner';

const Home = () => {
  const { 
    products, 
    filteredProducts, 
    searchQuery, 
    isLoading, 
    setProducts, 
    setLoading, 
    searchProducts,
    user 
  } = useStore();
  
  const [localSearchQuery, setLocalSearchQuery] = useState(searchQuery);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://dummyjson.com/products?limit=30');
      const data = await response.json();
      
      // Filter for cosmetic-like products
      const cosmeticKeywords = ['beauty', 'skin', 'face', 'lip', 'eye', 'cream', 'serum', 'lotion', 'makeup', 'cosmetic', 'powder', 'foundation', 'mascara', 'lipstick'];
      
      const cosmeticProducts = data.products.filter((product: any) => {
        const title = product.title.toLowerCase();
        const description = product.description.toLowerCase();
        const category = product.category.toLowerCase();
        
        return cosmeticKeywords.some(keyword => 
          title.includes(keyword) || 
          description.includes(keyword) || 
          category.includes(keyword) ||
          category.includes('beauty') ||
          category.includes('fragrances')
        );
      });

      // If we don't have enough cosmetic products, add some general products and rename them
      if (cosmeticProducts.length < 10) {
        const additionalProducts = data.products.slice(0, 20 - cosmeticProducts.length).map((product: any) => ({
          ...product,
          title: generateCosmeticName(),
          category: 'beauty',
          description: 'Premium cosmetic product for your beauty routine. High-quality formula with natural ingredients.'
        }));
        cosmeticProducts.push(...additionalProducts);
      }

      setProducts(cosmeticProducts);
    } catch (error) {
      console.error('Error fetching products:', error);
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const generateCosmeticName = () => {
    const names = [
      'Essence Mascara',
      'Eyeshadow Palette',
      'Powder Canister',
      'Liquid Foundation',
      'Lip Gloss',
      'Blush Compact',
      'Eyeliner Pencil',
      'Concealer Stick',
      'Bronzer Palette',
      'Highlighter',
    ];
    return names[Math.floor(Math.random() * names.length)];
  };

  const handleSearch = (query: string) => {
    setLocalSearchQuery(query);
    searchProducts(query);
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-card border-b border-border px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="bg-yellow-400 px-3 py-1 rounded-md">
            <span className="text-black font-bold text-lg">VIORRA</span>
          </div>
          <div className="flex items-center space-x-3">
            <button className="p-2 hover:bg-accent rounded-lg transition-colors">
              <Bell className="w-6 h-6 text-foreground" />
            </button>
            <button className="p-2 hover:bg-accent rounded-lg transition-colors">
              <ShoppingBag className="w-6 h-6 text-foreground" />
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search for all products"
            value={localSearchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-secondary border-2 border-border rounded-full text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>
      </div>

      {/* Products Section */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Best Products</h2>
            <p className="text-muted-foreground">
              {filteredProducts.length} products
            </p>
          </div>
          <button className="flex items-center space-x-2 px-4 py-2 bg-card border border-border rounded-lg hover:bg-accent transition-colors">
            <span className="text-foreground font-medium">Apply Filter</span>
            <Filter className="w-4 h-4 text-foreground" />
          </button>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-card rounded-2xl p-4 animate-pulse">
                <div className="aspect-square bg-secondary rounded-xl mb-4"></div>
                <div className="h-4 bg-secondary rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-secondary rounded w-1/2 mb-2"></div>
                <div className="h-4 bg-secondary rounded w-1/3"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {!isLoading && filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No products found</p>
            <p className="text-muted-foreground">Try adjusting your search</p>
          </div>
        )}
      </div>

      <MobileNavigation />
    </div>
  );
};

export default Home;