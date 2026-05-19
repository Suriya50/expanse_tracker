import React, { useEffect } from 'react';

const ExpenseSummaryModal = ({ isOpen, onClose, onConfirm, expenses }) => {
  // Calculate total from expenses array
  const calculateTotal = () => {
    if (!expenses || expenses.length === 0) return 0;
    return expenses.reduce((sum, expense) => sum + (parseFloat(expense.amount) || 0), 0);
  };

  // Close modal when Escape key is pressed
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  // Prevent scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const totalAmount = calculateTotal();
  const hasExpenses = expenses && expenses.length > 0;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-2xl max-w-md w-full transform transition-all duration-300 animate-in fade-in zoom-in">
          
          {/* Header */}
          <div className="border-b border-gray-200 px-6 py-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-800">Expenses Summary</h2>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="px-6 py-4">
            {hasExpenses ? (
              <>
                {/* Expense List */}
                <div className="mb-4 max-h-60 overflow-y-auto">
                  <p className="text-sm font-medium text-gray-600 mb-2">Expense Breakdown:</p>
                  {expenses.map((expense, index) => (
                    <div key={index} className="flex justify-between py-2 border-b border-gray-100">
                      <div>
                        <p className="text-sm font-medium text-gray-800">{expense.description}</p>
                        <p className="text-xs text-gray-400">{expense.date || 'No date'}</p>
                      </div>
                      <p className="text-sm font-semibold text-gray-800">₹{parseFloat(expense.amount).toFixed(2)}</p>
                    </div>
                  ))}
                </div>

                {/* Total Amount */}
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 mt-2">
                  <div className="flex justify-between items-center">
                    <span className="text-base font-semibold text-gray-700">Total Expenses:</span>
                    <span className="text-2xl font-bold text-blue-600">₹{totalAmount.toFixed(2)}</span>
                  </div>
                </div>
              </>
            ) : (
              <div className="text-center py-8">
                <svg className="w-16 h-16 text-gray-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <p className="text-gray-500">No expenses added yet</p>
                <p className="text-xs text-gray-400 mt-1">Add some expenses to see the summary</p>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="border-t border-gray-200 px-6 py-4 flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition duration-200"
            >
              Cancel
            </button>
            {hasExpenses && (
              <button
                onClick={onConfirm}
                className="flex-1 px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition duration-200"
              >
                Confirm & Continue
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Add animation styles (if not using Tailwind animations) */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes zoomIn {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-in {
          animation-duration: 0.2s;
          animation-timing-function: ease-out;
        }
        .fade-in {
          animation-name: fadeIn;
        }
        .zoom-in {
          animation-name: zoomIn;
        }
      `}</style>
    </>
  );
};

export default ExpenseSummaryModal;