    import {Usuario} from "./classes.js";
    import { API_URL, validar } from "./utils.js";

  
  const form = document.getElementById("formcliente");
  const lista = document.getElementById("listaClientes");
  const nomeInput = document.getElementById("nome");
  const emailInput = document.getElementById("email");

    form.addEventListener("submit", async (e) => {
    e.preventDefault();
        
  const nome = nomeInput.value;
  const email = emailInput.value;

  if (!validar(nome, email)) {
    alert("preencha todos os campos :P")
    return;
  }

    const ususario = new Usuario(nome, email);
 
   await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(ususario),
  });

  form.reset()
  listarClientes()

  })

async function listarClientes() {
  lista.innerHTML = "";

  const res = await fetch(API_URL);
  const clientes = await res.json();

  clientes.forEach((c) => {
    const li = document.createElement("li");
    li.textContent = `${c.nome} - ${c.email}`;

    const btn = document.createElement("button");
    btn.textContent = "Excluir";
    btn.addEventListener("click", async () => {
      await fetch(`${API_URL}/${c._id}`, { method: "DELETE" });
      listarClientes();
    });

    li.appendChild(btn);
    lista.appendChild(li);
  });
}

listarClientes();