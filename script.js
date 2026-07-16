const form = document.getElementById("expenseForm");
const expenseList = document.getElementById("expenseList");

form.addEventListener("submit", addExpense);

function addExpense(e) {

    e.preventDefault();

    const amount = document.getElementById("amount").value;
    const description = document.getElementById("description").value;
    const category = document.getElementById("category").value;

    const expense = {
        id: Date.now(),
        amount,
        description,
        category
    };

    localStorage.setItem(expense.id, JSON.stringify(expense));

    showExpense(expense);

    form.reset();
}

function showExpense(expense) {

    const li = document.createElement("li");

    li.className =
        "list-group-item d-flex justify-content-between align-items-center";

    li.innerHTML = `
        <span>
            ${expense.amount} - ${expense.description} - ${expense.category}
        </span>

        <div>

            <button class="btn btn-warning btn-sm me-2">
                Edit
            </button>

            <button class="btn btn-danger btn-sm">
                Delete
            </button>

        </div>
    `;

    const editBtn = li.querySelector(".btn-warning");
    const deleteBtn = li.querySelector(".btn-danger");

    deleteBtn.addEventListener("click", function () {

        localStorage.removeItem(expense.id);

        expenseList.removeChild(li);

    });

    editBtn.addEventListener("click", function () {

        document.getElementById("amount").value = expense.amount;
        document.getElementById("description").value = expense.description;
        document.getElementById("category").value = expense.category;

        localStorage.removeItem(expense.id);

        expenseList.removeChild(li);

    });

    expenseList.appendChild(li);
}