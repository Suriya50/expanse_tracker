import React, { useState } from 'react';
import ExpenseSummaryModal from './ExpenseSummaryModal';

const AddExpenseFormWithModal = () => {
  const [formData, setFormData] = useState({
    amount: '',
    description: '',
    date: ''
  });
  
  const [expenses, setExpenses] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Add individual expense
  const handleAddExpense = (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.amount || !formData.description || !formData.date) {
      alert('Please fill all fields');
      return;
    }
    
    if (parseFloat(formData.amount) <= 0) {
      alert('Amount must be greater than 0');
      return;
    }
    
    // Add to expenses list
    setExpenses(prev => [...prev, { ...formData, id: Date.now() }]);
    
    // Reset form
    setFormData({
      amount: '',
      description: '',
      date: ''
    });
    
    alert('Expense added successfully!');
  };

  // Open summary modal
  const handleOpenSummary = () => {
    setIsModalOpen(true);
  };

  // Close modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  // Handle confirm action
  const handleConfirmSummary = () => {
    alert(`Total expenses: ₹${calculateTotal().toFixed(2)}\nProceeding to payment...`);
    setIsModalOpen(false);
    // You can add navigation or payment logic here
  };

  // Calculate total
  const calculateTotal = () => {
    return expenses.reduce((sum, exp) => sum + (parseFloat(exp.amount) || 0), 0);
  };

  // Delete an expense
  const handleDeleteExpense = (id) => {
    setExpenses(prev => prev.filter(exp => exp.id !== id));
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Form Section */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Add Additional Expense</h2>
        <p className="text-sm text-gray-500 mb-4">Fill in the details below</p>

        <form onSubmit={handleAddExpense}>
          {/* Amount Field */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Amount <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">₹</span>
              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                placeholder="0.00"
                className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                step="0.01"
              />
            </div>
          </div>

          {/* Description Field */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="e.g., Bus fare, Dinner, Movie tickets"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>

          {/* Date Field */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Date <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              type="submit"
              className="flex-1 bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition"
            >
              + Add Expense
            </button>
          </div>
        </form>
      </div>

      {/* Expenses List Section */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-800">Expenses List</h3>
          <button
            onClick={handleOpenSummary}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            Expenses Summary
          </button>
        </div>

        {expenses.length === 0 ? (
          <div className="text-center py-8 text-gray-400">
            <p>No expenses added yet</p>
            <p className="text-sm">Use the form above to add expenses</p>
          </div>
        ) : (
          <div className="space-y-2">
            {expenses.map((expense) => (
              <div key={expense.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-800">{expense.description}</p>
                  <p className="text-xs text-gray-400">{expense.date}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-gray-800">₹{parseFloat(expense.amount).toFixed(2)}</span>
                  <button
                    onClick={() => handleDeleteExpense(expense.id)}
                    className="text-red-400 hover:text-red-600 transition"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
            
            {/* Running Total */}
            <div className="mt-4 pt-3 border-t border-gray-200">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-gray-700">Running Total:</span>
                <span className="text-xl font-bold text-blue-600">₹{calculateTotal().toFixed(2)}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modal Component */}
      <ExpenseSummaryModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onConfirm={handleConfirmSummary}
        expenses={expenses}
      />
    </div>
  );
};

export default AddExpenseFormWithModal;