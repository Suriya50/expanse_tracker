import React from 'react';
import AddExpenseForm from '../components/AddExpenseForm';

const ExpenseFormDemo = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
      <div className="container mx-auto">
        {/* Title Section */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Expense Tracker</h1>
          <p className="text-gray-500 mt-2">Add your additional expenses here</p>
        </div>

        {/* Form Component */}
        <AddExpenseForm />

        {/* Design Notes */}
        <div className="max-w-md mx-auto mt-8 p-4 bg-blue-50 rounded-lg border border-blue-100">
          <p className="text-xs text-blue-700">
            📝 <span className="font-semibold">Note:</span> This is a static UI component.
            No database connection yet. Form data is only stored in local state.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ExpenseFormDemo;