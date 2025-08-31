import React, { useState } from 'react';
import { X, CreditCard, Loader } from 'lucide-react';

const PaymentModal = ({ isOpen, onClose, onPayment, amount }) => {
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const handlePayment = async () => {
    setIsProcessing(true);
    try {
      await onPayment();
    } catch (error) {
      console.error('Payment failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-surface rounded-lg p-xl max-w-md w-full mx-4 shadow-card">
        {/* Header */}
        <div className="flex items-center justify-between mb-lg">
          <h3 className="text-xl font-semibold text-text-primary">Session Payment</h3>
          <button
            onClick={onClose}
            className="p-1 hover:bg-bg rounded-md transition-colors"
          >
            <X className="w-5 h-5 text-text-secondary" />
          </button>
        </div>

        {/* Payment Details */}
        <div className="space-y-lg">
          <div className="bg-bg/50 rounded-lg p-md">
            <div className="flex justify-between items-center mb-sm">
              <span className="text-text-secondary text-sm">Voice Session Cost:</span>
              <span className="text-text-primary font-semibold">${amount.toFixed(6)} USDC</span>
            </div>
            <div className="flex justify-between items-center mb-sm">
              <span className="text-text-secondary text-sm">Network:</span>
              <span className="text-accent text-sm">Base</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-text-secondary text-sm">Estimated Gas:</span>
              <span className="text-text-primary text-sm">~$0.001</span>
            </div>
          </div>

          <div className="border-t border-surface pt-md">
            <div className="flex justify-between items-center">
              <span className="text-text-primary font-semibold">Total:</span>
              <span className="text-accent font-bold">${(amount + 0.001).toFixed(6)}</span>
            </div>
          </div>

          {/* Payment Buttons */}
          <div className="space-y-md">
            <button
              onClick={handlePayment}
              disabled={isProcessing}
              className="w-full bg-primary hover:bg-primary/80 text-white font-semibold py-md px-lg rounded-lg transition-all duration-200 flex items-center justify-center space-x-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? (
                <>
                  <Loader className="w-4 h-4 animate-spin" />
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <CreditCard className="w-4 h-4" />
                  <span>Pay with Connected Wallet</span>
                </>
              )}
            </button>
            
            <button
              onClick={onClose}
              className="w-full bg-surface hover:bg-surface/80 text-text-primary py-md px-lg rounded-lg transition-all duration-200"
            >
              Cancel
            </button>
          </div>

          <p className="text-xs text-text-secondary text-center">
            Payment will be processed on Base network using USDC
          </p>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;