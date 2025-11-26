function register() {
  const emailV = email.value;
  const passV = pass.value;

  localStorage.setItem("user", JSON.stringify({ email: emailV, pass: passV }));
  alert("Usuario registrado");
}

function login() {
  const saved = JSON.parse(localStorage.getItem("user"));

  if (saved && saved.email === email.value && saved.pass === pass.value) {
    alert("Bienvenido");
    document.getElementById("auth").style.display = "none";
    document.getElementById("app").style.display = "block";
  } else {
    alert("Datos incorrectos");
  }
}

function logout() {
  document.getElementById("auth").style.display = "block";
  document.getElementById("app").style.display = "none";
}
