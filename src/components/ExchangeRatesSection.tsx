import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ExchangeRate {
  code: string;
  name: string;
  symbol: string;
  rate: number;
  change?: number;
  flag: string;
}

const ExchangeRatesSection: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [exchangeRates, setExchangeRates] = useState<ExchangeRate[]>([
    { code: 'USD', name: 'US Dollar', symbol: '$', rate: 1.00, change: 0, flag: '🇺🇸' },
    { code: 'GHS', name: 'Ghanaian Cedi', symbol: '¢', rate: 13.70, change: 0.15, flag: '🇬🇭' },
    { code: 'NGN', name: 'Nigerian Naira', symbol: '₦', rate: 1601.60, change: -12.40, flag: '🇳🇬' },
    { code: 'ZAR', name: 'South African Rand', symbol: 'R', rate: 18.27, change: 0.23, flag: '🇿🇦' },
    { code: 'EUR', name: 'Euro', symbol: '€', rate: 0.85, change: 0.01, flag: '🇪🇺' },
    { code: 'GBP', name: 'British Pound', symbol: '£', rate: 0.74, change: -0.01, flag: '🇬🇧' },
  ]);

  const refreshRates = async () => {
    setIsLoading(true);
    // Simulate API call with realistic rate fluctuations
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setExchangeRates(prevRates => 
      prevRates.map(rate => ({
        ...rate,
        rate: rate.code === 'USD' ? 1.00 : 
              rate.rate + (Math.random() - 0.5) * (rate.rate * 0.02),
        change: (Math.random() - 0.5) * 2
      }))
    );
    setIsLoading(false);
  };

  // Auto-refresh every 30 seconds
  useEffect(() => {
    const interval = setInterval(refreshRates, 30000);
    return () => clearInterval(interval);
  }, []);

  const currentDate = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });

  return (
    <section className="py-6">
      <div className="container mx-auto px-4">
        <div className="bg-card border rounded-lg overflow-hidden animate-fade-in">
          {/* Compact Header */}
          <div className="bg-primary text-primary-foreground px-3 py-2 flex items-center justify-between">
            <h3 className="text-sm font-semibold">Exchange Rates</h3>
            <div className="flex items-center gap-2">
              <span className="text-xs opacity-80">{currentDate}</span>
              <Button
                size="sm"
                variant="ghost"
                onClick={refreshRates}
                disabled={isLoading}
                className="h-6 w-6 p-0 text-primary-foreground hover:bg-primary-foreground/20"
              >
                <RefreshCw className={`h-3 w-3 ${isLoading ? 'animate-spin' : ''}`} />
              </Button>
            </div>
          </div>
          
          {/* Compact Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 divide-x divide-y">
            {exchangeRates.map((rate) => (
              <div
                key={rate.code}
                className="p-2 hover:bg-muted/50 transition-colors group"
              >
                <div className="text-center space-y-1">
                  {/* Flag and Code */}
                  <div className="flex items-center justify-center gap-1">
                    <span className="text-sm">{rate.flag}</span>
                    <span className="text-xs font-medium text-foreground">{rate.code}</span>
                  </div>
                  
                  {/* Rate */}
                  <div className="text-xs font-bold">
                    {rate.symbol}{rate.rate < 1 ? rate.rate.toFixed(2) : rate.rate.toLocaleString()}
                  </div>
                  
                  {/* Change Indicator */}
                  {rate.change !== undefined && rate.change !== 0 && (
                    <div className={`flex items-center justify-center gap-0.5 text-xs ${
                      rate.change > 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {rate.change > 0 ? (
                        <TrendingUp size={10} />
                      ) : (
                        <TrendingDown size={10} />
                      )}
                      <span className="text-[10px]">{Math.abs(rate.change).toFixed(2)}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExchangeRatesSection;
