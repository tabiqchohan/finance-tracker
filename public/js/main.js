
document.addEventListener('DOMContentLoaded', () => {
    const transactionModal = document.getElementById('transaction-modal');
    const addTransactionBtn = document.getElementById('add-transaction-btn');
    const closeBtn = document.querySelector('.close-btn');
    const transactionForm = document.getElementById('transaction-form');
    const transactionList = document.getElementById('transaction-list');

    let transactions = [];
    let categories = ['Food', 'Travel', 'Bills', 'Shopping', 'Salary'];

    // Populate category dropdown
    const categorySelect = document.getElementById('transaction-category');
    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        categorySelect.appendChild(option);
    });

    // Show/hide modal
    addTransactionBtn.addEventListener('click', () => {
        transactionModal.style.display = 'block';
    });

    closeBtn.addEventListener('click', () => {
        transactionModal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === transactionModal) {
            transactionModal.style.display = 'none';
        }
    });

    // Handle form submission
    transactionForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const newTransaction = {
            id: Date.now(),
            type: document.getElementById('transaction-type').value,
            description: document.getElementById('transaction-description').value,
            amount: parseFloat(document.getElementById('transaction-amount').value),
            category: document.getElementById('transaction-category').value,
            date: document.getElementById('transaction-date').value,
        };
        transactions.push(newTransaction);
        renderTransactions();
        updateDashboard();
        transactionModal.style.display = 'none';
        transactionForm.reset();
    });

    // Render transactions
    function renderTransactions() {
        transactionList.innerHTML = '';
        transactions.forEach(transaction => {
            const transactionEl = document.createElement('div');
            transactionEl.classList.add('transaction');
            transactionEl.innerHTML = `
                <span>${transaction.description}</span>
                <span>${transaction.category}</span>
                <span>$${transaction.amount.toFixed(2)}</span>
                <span>${transaction.date}</span>
            `;
            transactionList.appendChild(transactionEl);
        });
    }

    // Update dashboard
    function updateDashboard() {
        const totalIncome = transactions
            .filter(t => t.type === 'income')
            .reduce((acc, t) => acc + t.amount, 0);
        const totalExpense = transactions
            .filter(t => t.type === 'expense')
            .reduce((acc, t) => acc + t.amount, 0);
        const balance = totalIncome - totalExpense;

        document.getElementById('total-income').textContent = `$${totalIncome.toFixed(2)}`;
        document.getElementById('total-expense').textContent = `$${totalExpense.toFixed(2)}`;
        document.getElementById('balance').textContent = `$${balance.toFixed(2)}`;
    }
});
