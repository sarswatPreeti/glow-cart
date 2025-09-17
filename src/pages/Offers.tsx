import { Tag, Percent, Gift } from 'lucide-react';
import MobileNavigation from '@/components/layout/MobileNavigation';

const Offers = () => {
  const offers = [
    {
      id: 1,
      title: 'First Time Buyer',
      description: 'Get 20% off on your first purchase',
      discount: '20% OFF',
      code: 'FIRST20',
      icon: Gift,
      color: 'bg-green-100 text-green-600',
    },
    {
      id: 2,
      title: 'Weekend Special',
      description: 'Extra 15% off on all cosmetics',
      discount: '15% OFF',
      code: 'WEEKEND15',
      icon: Percent,
      color: 'bg-blue-100 text-blue-600',
    },
    {
      id: 3,
      title: 'Beauty Bundle',
      description: 'Buy 3 get 1 free on selected items',
      discount: 'BUY 3 GET 1',
      code: 'BUNDLE3',
      icon: Tag,
      color: 'bg-purple-100 text-purple-600',
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-card border-b border-border px-4 py-4">
        <h1 className="text-2xl font-bold text-foreground">Offers</h1>
        <p className="text-muted-foreground">Special deals just for you</p>
      </div>

      <div className="p-4 space-y-4">
        {offers.map((offer) => {
          const Icon = offer.icon;
          return (
            <div
              key={offer.id}
              className="bg-card rounded-2xl p-6 border border-border hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start space-x-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${offer.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-foreground mb-1">
                    {offer.title}
                  </h3>
                  <p className="text-muted-foreground mb-3">
                    {offer.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="bg-primary/10 px-3 py-1 rounded-full">
                      <span className="text-primary font-semibold text-sm">
                        {offer.discount}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-muted-foreground text-sm">Code:</span>
                      <span className="font-mono font-semibold text-foreground bg-secondary px-2 py-1 rounded">
                        {offer.code}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <MobileNavigation />
    </div>
  );
};

export default Offers;