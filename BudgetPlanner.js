import React, { useState } from 'react';
import '../styles/BudgetPlanner.css';
import AIPlanner from '../components/AIPlanner';

const BudgetPlanner = () => {
  const [budget, setBudget] = useState({
    total: 1000,
    accommodation: 400,
    food: 300,
    transport: 200,
    activities: 100
  });

  const [expenses, setExpenses] = useState([
    { id: 1, category: 'food', amount: 45, description: 'Lunch at Mama Chen\'s Kitchen', date: '2024-08-05' },
    { id: 2, category: 'food', amount: 12, description: 'Coffee at Blue Bottle', date: '2024-08-05' },
    { id: 3, category: 'transport', amount: 25, description: 'Uber to downtown', date: '2024-08-04' },
    { id: 4, category: 'activities', amount: 15, description: 'Museum entry', date: '2024-08-04' }
  ]);

  const [newExpense, setNewExpense] = useState({
    category: 'food',
    amount: '',
    description: '',
    date: new Date().toISOString().split('T')[0]
  });

  const [activeTab, setActiveTab] = useState('overview');

  const categories = [
    { id: 'accommodation', name: 'Accommodation', icon: '🏨', color: '#FF6B6B' },
    { id: 'food', name: 'Food & Drinks', icon: '🍽️', color: '#4ECDC4' },
    { id: 'transport', name: 'Transport', icon: '🚗', color: '#45B7D1' },
    { id: 'activities', name: 'Activities', icon: '🎯', color: '#96CEB4' }
  ];

  const getSpentByCategory = (category) => {
    return expenses
      .filter(expense => expense.category === category)
      .reduce((total, expense) => total + expense.amount, 0);
  };

  const totalSpent = expenses.reduce((total, expense) => total + expense.amount, 0);
  const remainingBudget = budget.total - totalSpent;

  const addExpense = (e) => {
    e.preventDefault();
    if (newExpense.amount && newExpense.description) {
      const expense = {
        id: Date.now(),
        ...newExpense,
        amount: parseFloat(newExpense.amount)
      };
      setExpenses([...expenses, expense]);
      setNewExpense({
        category: 'food',
        amount: '',
        description: '',
        date: new Date().toISOString().split('T')[0]
      });
    }
  };

  const removeExpense = (id) => {
    setExpenses(expenses.filter(expense => expense.id !== id));
  };

  const updateBudget = (category, amount) => {
    setBudget({ ...budget, [category]: amount });
  };

  const getProgressPercentage = (category) => {
    const spent = getSpentByCategory(category);
    const budgetAmount = budget[category];
    return budgetAmount > 0 ? (spent / budgetAmount) * 100 : 0;
  };

  const getBudgetStatus = (category) => {
    const percentage = getProgressPercentage(category);
    if (percentage >= 100) return 'over-budget';
    if (percentage >= 80) return 'warning';
    return 'good';
  };

  return (
    <div className="budget-planner">
      <div className="budget-header">
        <h1>Budget Planner</h1>
        <p>Track your travel expenses and stay within budget</p>
      </div>

      {/* Summary Cards */}
      <div className="budget-summary">
        <div className="summary-card">
          <div className="card-icon">💰</div>
          <div className="card-content">
            <h3>${budget.total}</h3>
            <p>Total Budget</p>
          </div>
        </div>
        <div className="summary-card">
          <div className="card-icon">📊</div>
          <div className="card-content">
            <h3>${totalSpent}</h3>
            <p>Total Spent</p>
          </div>
        </div>
        <div className="summary-card">
          <div className="card-icon">💳</div>
          <div className="card-content">
            <h3>${remainingBudget}</h3>
            <p>Remaining</p>
          </div>
        </div>
        <div className="summary-card">
          <div className="card-icon">📈</div>
          <div className="card-content">
            <h3>{Math.round((totalSpent / budget.total) * 100)}%</h3>
            <p>Budget Used</p>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="budget-tabs">
        <button
          className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button
          className={`tab ${activeTab === 'expenses' ? 'active' : ''}`}
          onClick={() => setActiveTab('expenses')}
        >
          Expenses
        </button>
        <button
          className={`tab ${activeTab === 'ai-planner' ? 'active' : ''}`}
          onClick={() => setActiveTab('ai-planner')}
        >
          🤖 AI Planner
        </button>
        <button
          className={`tab ${activeTab === 'settings' ? 'active' : ''}`}
          onClick={() => setActiveTab('settings')}
        >
          Budget Settings
        </button>
      </div>

      <div className="budget-content">
        {activeTab === 'overview' && (
          <div className="overview-tab">
            <div className="category-overview">
              {categories.map(category => (
                <div key={category.id} className="category-card">
                  <div className="category-header">
                    <span className="category-icon">{category.icon}</span>
                    <h3>{category.name}</h3>
                  </div>
                  <div className="category-amounts">
                    <span className="spent">${getSpentByCategory(category.id)}</span>
                    <span className="budget">/ ${budget[category.id]}</span>
                  </div>
                  <div className="progress-bar">
                    <div
                      className={`progress ${getBudgetStatus(category.id)}`}
                      style={{
                        width: `${Math.min(getProgressPercentage(category.id), 100)}%`,
                        backgroundColor: category.color
                      }}
                    ></div>
                  </div>
                  <div className="category-status">
                    {getProgressPercentage(category.id) >= 100 ? (
                      <span className="over-budget">Over budget!</span>
                    ) : getProgressPercentage(category.id) >= 80 ? (
                      <span className="warning">Almost at limit</span>
                    ) : (
                      <span className="good">On track</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="recent-expenses">
              <h3>Recent Expenses</h3>
              {expenses.slice(-5).reverse().map(expense => {
                const category = categories.find(cat => cat.id === expense.category);
                return (
                  <div key={expense.id} className="expense-item">
                    <span className="expense-icon">{category?.icon}</span>
                    <div className="expense-details">
                      <span className="expense-description">{expense.description}</span>
                      <span className="expense-date">{expense.date}</span>
                    </div>
                    <span className="expense-amount">${expense.amount}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'expenses' && (
          <div className="expenses-tab">
            <div className="add-expense-form">
              <h3>Add New Expense</h3>
              <form onSubmit={addExpense}>
                <div className="form-row">
                  <select
                    value={newExpense.category}
                    onChange={(e) => setNewExpense({ ...newExpense, category: e.target.value })}
                  >
                    {categories.map(category => (
                      <option key={category.id} value={category.id}>
                        {category.icon} {category.name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    placeholder="Amount"
                    value={newExpense.amount}
                    onChange={(e) => setNewExpense({ ...newExpense, amount: e.target.value })}
                    required
                  />
                </div>
                <input
                  type="text"
                  placeholder="Description"
                  value={newExpense.description}
                  onChange={(e) => setNewExpense({ ...newExpense, description: e.target.value })}
                  required
                />
                <input
                  type="date"
                  value={newExpense.date}
                  onChange={(e) => setNewExpense({ ...newExpense, date: e.target.value })}
                />
                <button type="submit" className="btn btn-primary">Add Expense</button>
              </form>
            </div>

            <div className="expenses-list">
              <h3>All Expenses</h3>
              {expenses.length === 0 ? (
                <p>No expenses recorded yet.</p>
              ) : (
                expenses.map(expense => {
                  const category = categories.find(cat => cat.id === expense.category);
                  return (
                    <div key={expense.id} className="expense-row">
                      <span className="expense-icon">{category?.icon}</span>
                      <div className="expense-info">
                        <span className="expense-description">{expense.description}</span>
                        <span className="expense-meta">
                          {category?.name} • {expense.date}
                        </span>
                      </div>
                      <span className="expense-amount">${expense.amount}</span>
                      <button
                        onClick={() => removeExpense(expense.id)}
                        className="remove-expense"
                      >
                        ×
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {activeTab === 'ai-planner' && (
          <AIPlanner />
        )}

        {activeTab === 'settings' && (
          <div className="settings-tab">
            <h3>Budget Settings</h3>
            <div className="budget-settings">
              <div className="setting-item">
                <label>Total Budget</label>
                <input
                  type="number"
                  value={budget.total}
                  onChange={(e) => setBudget({ ...budget, total: parseFloat(e.target.value) || 0 })}
                />
              </div>
              {categories.map(category => (
                <div key={category.id} className="setting-item">
                  <label>{category.icon} {category.name}</label>
                  <input
                    type="number"
                    value={budget[category.id]}
                    onChange={(e) => updateBudget(category.id, parseFloat(e.target.value) || 0)}
                  />
                </div>
              ))}
            </div>

            <div className="budget-tips">
              <h4>💡 Budget Tips</h4>
              <ul>
                <li>Allocate 40-50% of your budget to accommodation</li>
                <li>Food typically takes up 25-30% of travel budget</li>
                <li>Set aside 10-15% for unexpected expenses</li>
                <li>Use local transportation to save on transport costs</li>
                <li>Look for free activities and walking tours</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BudgetPlanner;
