import React from 'react';
import { AlertCircle } from 'lucide-react';

const ErrorMessage = ({ message }) => {
  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
      <AlertCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
      <div>
        <h3 className="text-red-800 font-semibold">Error</h3>
        <p className="text-red-700 mt-1">{message}</p>
      </div>
    </div>
  );
};

export default ErrorMessage;