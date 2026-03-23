  
  // FOREACH NA LISTA DE LINKS
  const itens = document.querySelectorAll(".list li");

  itens.forEach((li) => {
    li.addEventListener("click", () => {
      itens.forEach((el) => el.classList.remove("active"));
      li.classList.add("active");
    });
  });
  

// SIMULAÇÃO DE FORMULÁRIO
const form = document.querySelector("#contato form");
const modal = document.getElementById("modal-enviado");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const mensagem = document.getElementById("mensagem").value.trim();

  if (nome === "" || email === "" || mensagem === "") {
    return;
  }

  modal.showModal();

  // limpa os campos
  form.reset();
});


// TEMA DARK E LIGHT
const btn = document.getElementById("toggle-theme");

// carregar tema salvo
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  btn.textContent = "☀️";
}

btn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");

  btn.textContent = isDark ? "☀️" : "🌙";

  localStorage.setItem("theme", isDark ? "dark" : "light");
});

const toggleMenuMobile = document.querySelector('.toggleMenu-mobile');
const navMobile = document.querySelector('.nav-mobile');

toggleMenuMobile.addEventListener("click", () => {
  navMobile.classList.toggle('active')
});


const linksMobile = document.querySelectorAll('.nav-mobile a');

linksMobile.forEach(link => {
  link.addEventListener('click', () => {
    navMobile.classList.remove('active');
  });
});
