const form = document.getElementById("expense-form");
const amount = document.getElementById("amount");
const description = document.getElementById("description");
const category = document.getElementById("category");
const expenseList = document.getElementById("expense-list");

form.addEventListener("submit", addExpense);

function addExpense(e) {
    e.preventDefault();

    const expenseObj = {
        id: Date.now(),
        amount: amount.value,
        description: description.value,
        category: category.value
    };

    localStorage.setItem(
        expenseObj.id,
        JSON.stringify(expenseObj)
    );

    showNewExpenseOnScreen(expenseObj);

    amount.value = "";
    description.value = "";
}

function showNewExpenseOnScreen(expenseObj) {

    const li = document.createElement("li");

    li.textContent =
        `${expenseObj.amount} - ${expenseObj.description} - ${expenseObj.category} `;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete Expense";

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit Expense";

    deleteBtn.onclick = function () {
        localStorage.removeItem(expenseObj.id);
        expenseList.removeChild(li);
    };

    editBtn.onclick = function () {
        amount.value = expenseObj.amount;
        description.value = expenseObj.description;
        category.value = expenseObj.category;

        localStorage.removeItem(expenseObj.id);
        expenseList.removeChild(li);
    };

    li.appendChild(deleteBtn);
    li.appendChild(editBtn);

    expenseList.appendChild(li);
}