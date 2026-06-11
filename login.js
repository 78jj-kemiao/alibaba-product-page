const loginForm = document.querySelector("#loginForm");
const accountInput = document.querySelector("#accountInput");
const passwordInput = document.querySelector("#passwordInput");
const rememberInput = document.querySelector("#rememberInput");
const accountError = document.querySelector("#accountError");
const passwordError = document.querySelector("#passwordError");
const togglePassword = document.querySelector("#togglePassword");
const loginMessage = document.querySelector("#loginMessage");

const savedAccount = localStorage.getItem("sellerAccount");
if (savedAccount) {
  accountInput.value = savedAccount;
}

function validateLogin() {
  const accountValid = accountInput.value.trim().length > 0;
  const passwordValid = passwordInput.value.trim().length > 0;

  accountError.textContent = accountValid ? "" : "账号不能为空。";
  passwordError.textContent = passwordValid ? "" : "密码不能为空。";

  return accountValid && passwordValid;
}

togglePassword.addEventListener("click", () => {
  const showing = passwordInput.type === "text";
  passwordInput.type = showing ? "password" : "text";
  togglePassword.textContent = showing ? "显示" : "隐藏";
});

accountInput.addEventListener("input", () => {
  accountError.textContent = "";
  loginMessage.hidden = true;
});

passwordInput.addEventListener("input", () => {
  passwordError.textContent = "";
  loginMessage.hidden = true;
});

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!validateLogin()) {
    return;
  }

  if (rememberInput.checked) {
    localStorage.setItem("sellerAccount", accountInput.value.trim());
  } else {
    localStorage.removeItem("sellerAccount");
  }

  sessionStorage.setItem("sellerLoggedIn", "true");
  loginMessage.textContent = "登录成功，正在进入商家后台。";
  loginMessage.hidden = false;

  window.setTimeout(() => {
    window.location.href = "index.html#";
  }, 600);
});
