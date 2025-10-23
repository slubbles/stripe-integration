import React, { useState } from 'react';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import ProductSelection from './components/ProductSelection';
import CheckoutForm from './components/CheckoutForm';
import './App.css';

// This will be loaded from your backend
let stripePromise = null;

// 🔧 Auto-detect backend URL based on environment
const getBackendUrl = () => {
  // Check if we have a manual override in .env
  if (process.env.REACT_APP_BACKEND_URL) {
    return process.env.REACT_APP_BACKEND_URL;
  }
  
  // Auto-detect: If running in Codespaces, use the codespace URL
  const currentUrl = window.location.hostname;
  if (currentUrl.includes('app.github.dev')) {
    // Replace -3000 with -3001 in the hostname for backend
    const backendHost = currentUrl.replace('-3000.app.github.dev', '-3001.app.github.dev');
    return window.location.protocol + '//' + backendHost;
  }
  
  // Default to localhost for local development
  return 'http://localhost:3001';
};

const BACKEND_URL = getBackendUrl();
console.log('🔗 Backend URL:', BACKEND_URL);

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [clientSecret, setClientSecret] = useState('');
  const [loading, setLoading] = useState(false);

  // Load Stripe publishable key from backend
  React.useEffect(() => {
    fetch(`${BACKEND_URL}/config`)
      .then(res => res.json())
      .then(data => {
        stripePromise = loadStripe(data.publishableKey);
        console.log('✅ Stripe loaded successfully!');
      })
      .catch(err => console.error('Error loading Stripe key:', err));
  }, []);

  // 📚 LESSON: Creating a Payment Intent
  // When user clicks "Proceed to Payment", we:
  // 1. Call our backend to create a Payment Intent
  // 2. Backend returns a "client secret"
  // 3. We use that secret to show the payment form
  const handleProceedToPayment = async (product) => {
    setSelectedProduct(product);
    setLoading(true);

    try {
      // Call our backend to create a Payment Intent
      const response = await fetch(`${BACKEND_URL}/create-payment-intent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: product.price, // Amount in cents
          currency: 'usd',
        }),
      });

      const data = await response.json();
      
      if (data.error) {
        alert('Error: ' + data.error);
        setLoading(false);
        return;
      }

      // Store the client secret - this allows the frontend to complete payment
      setClientSecret(data.clientSecret);
      console.log('✅ Payment Intent created, ready for payment!');
    } catch (error) {
      console.error('❌ Error:', error);
      alert('Failed to initialize payment. Check if backend is running!');
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentSuccess = () => {
    alert('🎉 Payment successful! Thank you for your purchase!');
    // Reset the flow
    setSelectedProduct(null);
    setClientSecret('');
  };

  const handleBackToProducts = () => {
    setSelectedProduct(null);
    setClientSecret('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            ☕ Coffee Shop Checkout
          </h1>
          <p className="text-gray-600">
            Learn Stripe Integration - Portfolio Project
          </p>
        </header>

        {!clientSecret ? (
          // Show product selection
          <ProductSelection 
            onSelectProduct={handleProceedToPayment}
            loading={loading}
          />
        ) : (
          // Show payment form
          <div className="max-w-2xl mx-auto">
            {stripePromise && clientSecret && (
              <Elements stripe={stripePromise} options={{ clientSecret }}>
                <CheckoutForm
                  product={selectedProduct}
                  onSuccess={handlePaymentSuccess}
                  onBack={handleBackToProducts}
                />
              </Elements>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
