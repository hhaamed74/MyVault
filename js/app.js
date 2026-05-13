let salary = 2500;

/* المصروفات */

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

/* الأقساط */

let installments = JSON.parse(localStorage.getItem("installments")) || [];

/* عرض البيانات */

function renderExpenses() {
  let expensesList = document.getElementById("expensesList");

  expensesList.innerHTML = "";

  let totalExpenses = 0;

  let totalInstallments = 0;

  /* دمج البيانات */

  let allData = [];

  /* المصروفات */

  expenses.forEach((expense) => {
    totalExpenses += expense.amount;

    allData.push({
      type: "مصروف",
      name: expense.name,
      amount: expense.amount,
      date: expense.date,
    });
  });

  /* الأقساط */

  installments.forEach((item) => {
    totalInstallments += item.amount;

    allData.push({
      type: "قسط",
      name: item.name,
      amount: item.amount,
      date: item.date,
    });
  });

  /* الفلتر */

  let sortValue = document.getElementById("sortSelect").value;

  if (sortValue === "new") {
    allData.sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  if (sortValue === "old") {
    allData.sort((a, b) => new Date(a.date) - new Date(b.date));
  }

  if (sortValue === "high") {
    allData.sort((a, b) => b.amount - a.amount);
  }

  if (sortValue === "low") {
    allData.sort((a, b) => a.amount - b.amount);
  }

  /* العرض */

  allData.forEach((item) => {
    expensesList.innerHTML += `

      <div class="expense">

        <div>

          <h3>
            ${item.name}
          </h3>

          <p>
            ${item.amount} ريال
          </p>

          <small>

            ${item.type}
            -
            ${item.date}

          </small>

        </div>

      </div>

    `;
  });

  /* الحسابات */

  let finalTotal = totalExpenses + totalInstallments;

  let remaining = salary - finalTotal;

  /* تحديث الكروت */

  document.getElementById("expensesValue").innerText = finalTotal + " ريال";
  document.getElementById("installmentsValue").innerText =
    totalInstallments + " ريال";

  document.getElementById("remainingValue").innerText = remaining + " ريال";
}

/* تشغيل */
document
  .getElementById("sortSelect")
  .addEventListener("change", renderExpenses);
