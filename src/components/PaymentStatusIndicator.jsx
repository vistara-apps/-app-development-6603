import React from 'react';
import { CheckCircle, XCircle, Clock, DollarSign } from 'lucide-react';

export function PaymentStatusIndicator({ status, amount }) {
  const getStatusConfig = () => {
    switch (status) {
      case 'pending':
        return {
          icon: Clock,
          color: 'text-yellow-400',
          bgColor: 'bg-yellow-400/10',
          text: 'Payment Pending'
        };
      case 'success':
        return {
          icon: CheckCircle,
          color: 'text-green-400',
          bgColor: 'bg-green-400/10',
          text: 'Payment Successful'
        };
      case 'failed':
        return {
          icon: XCircle,
          color: 'text-red-400',
          bgColor: 'bg-red-400/10',
          text: 'Payment Failed'
        };
      default:
        return {
          icon: DollarSign,
          color: 'text-accent',
          bgColor: 'bg-accent/10',
          text: 'Ready for Payment'
        };
    }
  };

  const config = getStatusConfig();
  const IconComponent = config.icon;

  return (
    <div className={`
      flex items-center gap-2 px-3 py-2 rounded-lg border
      ${config.bgColor} ${config.color} border-current/20
    `}>
      <IconComponent className="w-4 h-4" />
      <span className="text-sm font-medium">{config.text}</span>
      {amount && (
        <span className="text-xs opacity-75">({amount} USDC)</span>
      )}
    </div>
  );
}