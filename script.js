let transactions = JSON.parse(localStorage.getItem('transactions')) || [];
let currentType = 'income';
let currentFilter = 'All';

const categories = ['All','Food','Shopping','Bills','Travel','Salary','Freelance','Other'];

document.getElementById('dateInput').valueAsDate = new Date();

function setType(type) {
  currentType = type;
  document.getElementById('incomeBtn').classList.toggle('active-income', type === 'income');
  document.getElementById('expenseBtn').classList.toggle('active-expense', type === 'expense');
}

function addTransaction() {
  const amount = parseFloat(document.getElementById('amountInput').value);
  const category = document.getElementById('categoryInput').value;
  const date = document.getElementById('dateInput').value;

  if (!amount || amount <= 0) {
    alert('Sahi amount daalo!');
    return;
  }

  const transaction = {
    id: Date.now(),
    type: currentType,
    amount: amount,
    category: category,
    date: date || new Date().toISOString().split('T')[0]
  };

  transactions.unshift(transaction);
  saveTransactions();
  document.getElementById('amountInput').value = '';
  renderAll();
}

function deleteTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);
  saveTransactions();
  renderAll();
}

function saveTransactions() {
  localStorage.setItem('transactions', JSON.stringify(transactions));
}

function setFilter(cat) {
  currentFilter = cat;
  renderFilters();
  renderTransactions();
}

function renderFilters() {
  const filterDiv = document.getElementById('filterChips');
  filterDiv.innerHTML = '';
  categories.forEach(cat => {
    const chip = document.createElement('div');
    chip.className = 'filter-chip' + (currentFilter === cat ? ' active' : '');
    chip.textContent = cat;
    chip.onclick = () => setFilter(cat);
    filterDiv.appendChild(chip);
  });
}

function renderSummary() {
  const income = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const expense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  const balance = income - expense;

  document.getElementById('balanceAmt').textContent = '₹' + balance.toFixed(0);
  document.getElementById('incomeAmt').textContent = '₹' + income.toFixed(0);
  document.getElementById('expenseAmt').textContent = '₹' + expense.toFixed(0);
}

function renderTransactions() {
  const list = document.getElementById('transactionList');
  list.innerHTML = '';

  let filtered = currentFilter === 'All'
    ? transactions
    : transactions.filter(t => t.category === currentFilter);

  if (filtered.length === 0) {
    list.innerHTML = '<div class="empty-state">Koi transaction nahi mila. Upar se add karo!</div>';
    return;
  }

  filtered.forEach(t => {
    const item = document.createElement('div');
    item.className = 'transaction';
    item.innerHTML = `
      <div class="t-left">
        <div class="t-category">${t.category}</div>
        <div class="t-date">${t.date}</div>
      </div>
      <div class="t-right">
        <div class="t-amount ${t.type}">${t.type === 'income' ? '+' : '-'}₹${t.amount}</div>
        <button class="delete-btn" onclick="deleteTransaction(${t.id})">🗑️</button>
      </div>
    `;
    list.appendChild(item);
  });
}

function renderAll() {
  renderSummary();
  renderTransactions();
}

document.getElementById('themeToggle').addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  document.getElementById('themeToggle').textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
  document.getElementById('themeToggle').textContent = '☀️';
}

renderFilters();
renderAll();