import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { Coffee, Cookie, IceCream } from 'lucide-react';

// Sample products for our demo
const products = [
  {
    id: 1,
    name: 'Premium Coffee',
    description: 'Artisan roasted coffee beans',
    price: 1200, // $12.00 in cents
    icon: Coffee,
  },
  {
    id: 2,
    name: 'Chocolate Cookie',
    description: 'Freshly baked with premium chocolate',
    price: 500, // $5.00 in cents
    icon: Cookie,
  },
  {
    id: 3,
    name: 'Artisan Ice Cream',
    description: 'Handcrafted vanilla bean ice cream',
    price: 850, // $8.50 in cents
    icon: IceCream,
  },
];

function ProductSelection({ onSelectProduct, loading }) {
  const formatPrice = (cents) => {
    return `$${(cents / 100).toFixed(2)}`;
  };

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
        Select a Product
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((product) => {
          const Icon = product.icon;
          return (
            <Card key={product.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                  <Icon className="w-8 h-8 text-blue-600" />
                </div>
                <CardTitle className="text-center">{product.name}</CardTitle>
                <CardDescription className="text-center">
                  {product.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <p className="text-3xl font-bold text-center text-blue-600">
                  {formatPrice(product.price)}
                </p>
              </CardContent>
              
              <CardFooter className="justify-center">
                <Button
                  onClick={() => onSelectProduct(product)}
                  disabled={loading}
                  className="w-full"
                >
                  {loading ? 'Loading...' : 'Buy Now'}
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>

      <div className="mt-8 p-4 bg-blue-50 rounded-lg">
        <p className="text-sm text-center text-gray-600">
          💳 <strong>Test Card:</strong> 4242 4242 4242 4242 | 
          Exp: Any future date | CVC: Any 3 digits | ZIP: Any 5 digits
        </p>
      </div>
    </div>
  );
}

export default ProductSelection;
