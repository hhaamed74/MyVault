let passwords = JSON.parse(localStorage.getItem("passwords")) || [];

function savePasswords() {
  localStorage.setItem("passwords", JSON.stringify(passwords));
}

function renderPasswords() {
  let passwordsList = document.getElementById("passwordsList");

  passwordsList.innerHTML = "";

  let searchValue = document.getElementById("searchInput").value.toLowerCase();

  let filteredPasswords = passwords.filter((item) =>
    item.site.toLowerCase().includes(searchValue),
  );

  filteredPasswords.forEach((item, index) => {
    passwordsList.innerHTML += `

      <div class="expense">

        <div>

          <h3>
            ${item.site}
          </h3>

          <p>
            ${item.email}
          </p>

          <small
            id="pass-${index}"
          >
            ••••••••
          </small>

        </div>

        <div class="actions">

          <button
            onclick="togglePassword(${index})"
          >
            إظهار
          </button>

          <button
            onclick="copyPassword('${item.password}')"
          >
            نسخ
          </button>

          <button
            class="delete-btn"
            onclick="deletePassword(${index})"
          >
            حذف
          </button>

        </div>

      </div>

    `;
  });
}

function addPassword() {
  let site = document.getElementById("siteName").value;

  let email = document.getElementById("siteEmail").value;

  let password = document.getElementById("sitePassword").value;

  if (site === "" || email === "" || password === "") {
    alert("اكتب البيانات");

    return;
  }

  passwords.push({
    site,
    email,
    password,
  });

  savePasswords();

  renderPasswords();

  document.getElementById("siteName").value = "";

  document.getElementById("siteEmail").value = "";

  document.getElementById("sitePassword").value = "";
}

function togglePassword(index) {
  let passwordText = document.getElementById(`pass-${index}`);

  if (passwordText.innerText === "••••••••") {
    passwordText.innerText = passwords[index].password;
  } else {
    passwordText.innerText = "••••••••";
  }
}

function copyPassword(password) {
  navigator.clipboard.writeText(password);

  alert("تم النسخ");
}

function deletePassword(index) {
  passwords.splice(index, 1);

  savePasswords();

  renderPasswords();
}

document
  .getElementById("searchInput")
  .addEventListener("input", renderPasswords);

renderPasswords();
