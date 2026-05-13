let installments = JSON.parse(localStorage.getItem("installments")) || [];

function saveInstallments() {
  localStorage.setItem("installments", JSON.stringify(installments));
}

function renderInstallments() {
  let list = document.getElementById("installmentsList");

  list.innerHTML = "";

  installments.forEach((item, index) => {
    list.innerHTML += `

      <div class="expense">

        <div>

          <h3>
            ${item.name}
          </h3>

          <p>
            ${item.amount} ريال
          </p>

          <small>
            ${item.date}
          </small>

        </div>

        <button
          class="delete-btn"
          onclick="deleteInstallment(${index})"
        >
          حذف
        </button>

      </div>

    `;
  });
}

function addInstallment() {
  let name = document.getElementById("installmentName").value;

  let amount = Number(document.getElementById("installmentAmount").value);

  let date = document.getElementById("installmentDate").value;

  if (name === "" || amount === 0 || date === "") {
    alert("اكتب البيانات");

    return;
  }

  installments.push({
    name,
    amount,
    date,
  });

  saveInstallments();

  renderInstallments();
}

function deleteInstallment(index) {
  installments.splice(index, 1);

  saveInstallments();

  renderInstallments();
}

renderInstallments();
