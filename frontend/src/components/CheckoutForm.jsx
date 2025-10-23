import React, { useState } from 'react';
import { PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { Card, CardHeader, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { ArrowLeft, CreditCard } from 'lucide-react';

function CheckoutForm({ product, onSuccess, onBack }) {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const formatPrice = (cents) => {
    return `$${(cents / 100).toFixed(2)}`;
  };

  // 📚 LESSON: Handling Payment Submission
  // This is where the magic happens!
  // 1. User enters card details in Stripe Elements
  // 2. We call stripe.confirmPayment()
  // 3. Stripe handles the card processing
  // 4. We get success or error result
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) {
      // Stripe.js hasn't loaded yet
      return;
    }

    setLoading(true);
    setErrorMessage('');

    // Confirm the payment with Stripe
    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        // Return URL after payment completes
        return_url: window.location.origin + '/success',
      },
      redirect: 'if_required', // Only redirect if needed (like 3D Secure)
    });

    if (error) {
      // Payment failed - show error to user
      setErrorMessage(error.message);
      console.error('❌ Payment error:', error);
      setLoading(false);
    } else {
      // Payment succeeded!
      console.log('✅ Payment successful!');
      onSuccess();
      setLoading(false);
    }
  };

  return (
    <Card className="shadow-xl">
      <CardHeader>
        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={onBack}
            disabled={loading}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
          <div className="flex items-center gap-2 text-blue-600">
            <CreditCard className="w-5 h-5" />
            <span className="text-sm font-medium">Secure Payment</span>
          </div>
        </div>
      </CardHeader>

      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-6">
          {/* Order Summary */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-2">Order Summary</h3>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">{product.name}</span>
              <span className="text-xl font-bold text-gray-900">
                {formatPrice(product.price)}
              </span>
            </div>
          </div>

          {/* Payment Element - This is Stripe's pre-built card input */}
          {/* It handles all the complexity of card validation, security, etc. */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Payment Details
            </label>
            <PaymentElement />
          </div>

          {/* Error Message */}
          {errorMessage && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-600">{errorMessage}</p>
            </div>
          )}

          {/* Test Card Info */}
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-xs text-blue-800">
              <strong>Test Mode:</strong> Use card 4242 4242 4242 4242 with any future expiry date and CVC
            </p>
          </div>
        </CardContent>

        <CardFooter>
          <Button
            type="submit"
            disabled={!stripe || loading}
            className="w-full text-lg py-6"
          >
            {loading ? (
              'Processing...'
            ) : (
              `Pay ${formatPrice(product.price)}`
            )}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}

export default CheckoutForm;
