let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

const form = document.getElementById("transactionForm");
const description = document.getElementById("description");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const category = document.getElementById("category");
const date = document.getElementById("date");

const transactionList = document.getElementById("transactionList");
const totalIncome = document.getElementById("totalIncome");
const totalExpense = document.getElementById("totalExpense");
const balance = document.getElementById("balance");
const errorMessage = document.getElementById("errorMessage");

// Add Transaction
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const transactionDescription = description.value.trim();
    const transactionAmount = Number(amount.value);

    if (
        transactionDescription === "" ||
        !Number.isFinite(transactionAmount) ||
        transactionAmount <= 0 ||
        !type.value ||
        !category.value ||
        !date.value
    ) {
        errorMessage.textContent = "Please enter all details correctly!";
        return;
    }

    const transaction = {
        id: Date.now(),
        description: transactionDescription,
        amount: transactionAmount,
        type: type.value,
        category: category.value,
        date: date.value
    };

    transactions.push(transaction);

    saveTransactions();
    displayTransactions();

    form.reset();
    errorMessage.textContent = "";
});

// Save in LocalStorage
function saveTransactions() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Display Transactions
function displayTransactions() {
    transactionList.innerHTML = "";

    if (transactions.length === 0) {
        transactionList.innerHTML =
            "<p>No transactions yet. Add your first transaction!</p>";
    }

    transactions.forEach((item) => {
        const div = document.createElement("div");

        div.className = `transaction ${item.type}`;

        div.innerHTML = `
            <div>
                <h3>${escapeHTML(item.description)}</h3>
                <p>${escapeHTML(item.category)} | ${escapeHTML(item.date)}</p>
            </div>

            <div>
                <strong>
                    ${item.type === "income" ? "+" : "-"}₹${item.amount.toFixed(2)}
                </strong>
                <button type="button" class="delete-btn"
                    data-id="${item.id}">Delete</button>
            </div>
        `;

        transactionList.appendChild(div);
    });

    updateSummary();
}

// Prevent HTML injection in descriptions
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

// Update Summary
function updateSummary() {
    const income = transactions
        .filter(item => item.type === "income")
        .reduce((sum, item) => sum + item.amount, 0);

    const expense = transactions
        .filter(item => item.type === "expense")
        .reduce((sum, item) => sum + item.amount, 0);

    totalIncome.textContent = `₹${income.toFixed(2)}`;
    totalExpense.textContent = `₹${expense.toFixed(2)}`;
    balance.textContent = `₹${(income - expense).toFixed(2)}`;
}

// Delete Transaction
transactionList.addEventListener("click", function(event) {
    if (event.target.classList.contains("delete-btn")) {
        const id = Number(event.target.dataset.id);

        transactions = transactions.filter(item => item.id !== id);

        saveTransactions();
        displayTransactions();
    }
});

// Initial Display
displayTransactions();