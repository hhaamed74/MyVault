function saveSettings() {
  let userName = document.getElementById("userName").value;

  let salary = document.getElementById("salaryInput").value;

  localStorage.setItem("userName", userName);

  localStorage.setItem("salary", salary);

  alert("تم الحفظ");
}

/* Dark */

function setDarkMode() {
  document.body.classList.remove("light-mode");

  localStorage.setItem("theme", "dark");
}

/* Light */

function setLightMode() {
  document.body.classList.add("light-mode");

  localStorage.setItem("theme", "light");
}

/* حفظ الثيم */

if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light-mode");
}

/* Export */

function exportData() {
  let data = {
    expenses: JSON.parse(localStorage.getItem("expenses")) || [],

    installments: JSON.parse(localStorage.getItem("installments")) || [],

    passwords: JSON.parse(localStorage.getItem("passwords")) || [],

    vaultItems: JSON.parse(localStorage.getItem("vaultItems")) || [],
  };

  let blob = new Blob([JSON.stringify(data)], { type: "application/json" });

  let a = document.createElement("a");

  a.href = URL.createObjectURL(blob);

  a.download = "myvault-backup.json";

  a.click();
}

/* Import */

function importData() {
  let file = document.getElementById("importFile").files[0];

  let reader = new FileReader();

  reader.onload = function (e) {
    let data = JSON.parse(e.target.result);

    localStorage.setItem("expenses", JSON.stringify(data.expenses));

    localStorage.setItem("installments", JSON.stringify(data.installments));

    localStorage.setItem("passwords", JSON.stringify(data.passwords));

    localStorage.setItem("vaultItems", JSON.stringify(data.vaultItems));

    alert("تم الاسترجاع");

    location.reload();
  };

  reader.readAsText(file);
}

/* Stats */

document.getElementById("expensesCount").innerText = (
  JSON.parse(localStorage.getItem("expenses")) || []
).length;

document.getElementById("installmentsCount").innerText = (
  JSON.parse(localStorage.getItem("installments")) || []
).length;

document.getElementById("passwordsCount").innerText = (
  JSON.parse(localStorage.getItem("passwords")) || []
).length;

document.getElementById("vaultCount").innerText = (
  JSON.parse(localStorage.getItem("vaultItems")) || []
).length;

/* حذف */

function clearAllData() {
  let confirmDelete = confirm("هل تريد حذف كل البيانات؟");

  if (confirmDelete) {
    localStorage.clear();

    location.reload();
  }
}
