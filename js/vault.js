let vaultItems = JSON.parse(localStorage.getItem("vaultItems")) || [];

function saveVault() {
  localStorage.setItem("vaultItems", JSON.stringify(vaultItems));
}

function renderVault() {
  let vaultList = document.getElementById("vaultList");

  vaultList.innerHTML = "";

  let searchValue = document.getElementById("searchInput").value.toLowerCase();

  let filteredItems = vaultItems.filter((item) =>
    item.name.toLowerCase().includes(searchValue),
  );

  filteredItems.forEach((item, index) => {
    vaultList.innerHTML += `

      <div class="vault-card">

        <img
          src="${item.image}"
          alt=""
        />

        <div class="vault-info">

          <h3>
            ${item.name}
          </h3>

          <p>
            ${item.price} ريال
          </p>

          <small>
            ${item.category}
          </small>

          <small>
            ${item.date}
          </small>

        </div>

        <button
          class="delete-btn"
          onclick="deleteItem(${index})"
        >
          حذف
        </button>

      </div>

    `;
  });
}

function addItem() {
  let name = document.getElementById("itemName").value;

  let price = Number(document.getElementById("itemPrice").value);

  let date = document.getElementById("itemDate").value;

  let category = document.getElementById("itemCategory").value;

  let imageInput = document.getElementById("itemImage");

  let file = imageInput.files[0];

  if (!name || !price || !date || !category || !file) {
    alert("اكتب البيانات");

    return;
  }

  let reader = new FileReader();

  reader.onload = function (e) {
    vaultItems.push({
      name,
      price,
      date,
      category,
      image: e.target.result,
    });

    saveVault();

    renderVault();
  };

  reader.readAsDataURL(file);
}

function deleteItem(index) {
  vaultItems.splice(index, 1);

  saveVault();

  renderVault();
}

document.getElementById("searchInput").addEventListener("input", renderVault);

renderVault();
