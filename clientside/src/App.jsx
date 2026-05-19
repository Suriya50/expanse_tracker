import React, { useState, useEffect } from 'react';
import { supabase } from './lib/supabase';
import Login from './components/Login';
import UserProfile from './components/UserProfile';
import AddExpenseForm from './components/AddExpenseForm';
import GroupCard from './components/GroupCard';
import ExpenseSummaryModal from './components/ExpenseSummaryModal';

function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [expenses, setExpenses] = useState([]);
  const [showModal, setShowModal] = useState(false);

  // Check authentication status on load
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Load expenses from localStorage (temporary)
  useEffect(() => {
    if (session) {
      const saved = localStorage.getItem(`expenses_${session.user.id}`);
      if (saved) {
        setExpenses(JSON.parse(saved));
      }
    }
  }, [session]);

  // Save expenses to localStorage
  useEffect(() => {
    if (session) {
      localStorage.setItem(`expenses_${session.user.id}`, JSON.stringify(expenses));
    }
  }, [expenses, session]);

  const handleAddExpense = (newExpense) => {
    setExpenses(prev => [{ ...newExpense, id: Date.now() }, ...prev]);
  };

  const handleDeleteExpense = (id) => {
    setExpenses(prev => prev.filter(expense => expense.id !== id));
  };

  const handleOpenSummary = () => {
    if (expenses.length === 0) {
      alert('No expenses to summarize. Please add some expenses first!');
      return;
    }
    setShowModal(true);
  };

  const calculateTotal = () => {
    return expenses.reduce((sum, exp) => sum + (parseFloat(exp.amount) || 0), 0);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!session) {
    return <Login />;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-bold text-gray-800">Expense Manager</h1>
            
            <div className="flex items-center gap-4">
              <button
                onClick={handleOpenSummary}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                Summary ({expenses.length})
              </button>
              
              <UserProfile />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Left Column - Group Card */}
          <div>
            <h2 className="text-lg font-semibold text-gray-700 mb-4">Your Group</h2>
            <GroupCard
              groupName="CSK Cricket Team"
              icon={null}
              summaryText="Ticket fees"
              summaryValue="₹500 per person"
            />
            
            {/* Recent Expenses */}
            {expenses.length > 0 && (
              <div className="mt-6 bg-white rounded-xl shadow-md p-4">
                <h3 className="font-semibold text-gray-700 mb-3">Recent Expenses</h3>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {expenses.slice(0, 5).map((expense) => (
                    <div key={expense.id} className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-gray-800">{expense.description}</p>
                        <p className="text-xs text-gray-400">{expense.date}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-gray-800">₹{parseFloat(expense.amount).toFixed(2)}</span>
                        <button
                          onClick={() => handleDeleteExpense(expense.id)}
                          className="text-red-400 hover:text-red-600 transition text-xs"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Expense Form */}
          <div>
            <h2 className="text-lg font-semibold text-gray-700 mb-4">Add Expense</h2>
            <AddExpenseForm onAddExpense={handleAddExpense} />
          </div>
        </div>
        
        {/* Footer Total */}
        {expenses.length > 0 && (
          <div className="mt-8 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl shadow-sm">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-600">Total Expenses</p>
                <p className="text-2xl font-bold text-blue-600">₹{calculateTotal().toFixed(2)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Number of Transactions</p>
                <p className="text-2xl font-bold text-indigo-600">{expenses.length}</p>
              </div>
              <button
                onClick={handleOpenSummary}
                className="bg-white hover:bg-gray-50 text-blue-600 px-4 py-2 rounded-lg text-sm font-medium shadow-sm border border-blue-200"
              >
                View Full Summary →
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Modal */}
      <ExpenseSummaryModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onConfirm={() => setShowModal(false)}
        expenses={expenses}
      />
    </div>
  );
}

export default App;