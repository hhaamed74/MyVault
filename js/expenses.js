let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function saveExpenses() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

function renderExpenses() {
  let expensesList = document.getElementById("expensesList");

  expensesList.innerHTML = "";

  let sortValue = document.getElementById("sortSelect").value;

  /* الترتيب */

  if (sortValue === "new") {
    expenses.sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  if (sortValue === "old") {
    expenses.sort((a, b) => new Date(a.date) - new Date(b.date));
  }

  if (sortValue === "high") {
    expenses.sort((a, b) => b.amount - a.amount);
  }

  if (sortValue === "low") {
    expenses.sort((a, b) => a.amount - b.amount);
  }

  /* العرض */

  expenses.forEach((expense, index) => {
    expensesList.innerHTML += `

      <div class="expense">

        <div>

          <h3>
            ${expense.name}
          </h3>

          <p>
            ${expense.amount} ريال
          </p>

          <small>
            ${expense.date}
          </small>

        </div>

        <button
          class="delete-btn"
          onclick="deleteExpense(${index})"
        >
          حذف
        </button>

      </div>

    `;
  });
}

function addExpense() {
  let name = document.getElementById("expenseName").value;

  let amount = Number(document.getElementById("expenseAmount").value);

  let date = document.getElementById("expenseDate").value;

  if (name === "" || amount === 0 || date === "") {
    alert("اكتب البيانات");

    return;
  }

  expenses.push({
    name,
    amount,
    date,
  });

  saveExpenses();

  renderExpenses();

  document.getElementById("expenseName").value = "";

  document.getElementById("expenseAmount").value = "";

  document.getElementById("expenseDate").value = "";
}

function deleteExpense(index) {
  expenses.splice(index, 1);

  saveExpenses();

  renderExpenses();
}

document
  .getElementById("sortSelect")
  .addEventListener("change", renderExpenses);

renderExpenses();
