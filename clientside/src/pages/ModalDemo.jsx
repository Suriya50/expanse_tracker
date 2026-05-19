import React from 'react';
import AddExpenseFormWithModal from '../components/AddExpenseFormWithModal';

const ModalDemo = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Expense Tracker</h1>
          <p className="text-gray-500 mt-2">Add expenses and view summary</p>
        </div>

        {/* Main Component */}
        <AddExpenseFormWithModal />

        {/* Info Note */}
        <div className="max-w-2xl mx-auto mt-6 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
          <p className="text-xs text-yellow-700">
            💡 <span className="font-semibold">Tip:</span> Click "Expenses Summary" button to see the modal with 
            total expenses breakdown. Modal can be closed by clicking outside, pressing ESC, or cancel button.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ModalDemo;