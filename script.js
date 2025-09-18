const API_URL = "https://crudcrud.com/api/a521c160b6e743e39e755adfa8874c7b/clientes"; 

const form = document.getElementById("clienteForm");
const listaClientes = document.getElementById("listaClientes");

// Listar clientes ao carregar a página
window.addEventListener("DOMContentLoaded", carregarClientes);

// Função para cadastrar cliente
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();

  if (!nome || !email) {
    alert("Preencha todos os campos!");
    return;
  }

  try {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nome, email }),
    });

    form.reset();
    carregarClientes();
  } catch (error) {
    console.error("Erro ao cadastrar cliente:", error);
  }
});

// Função para listar clientes
async function carregarClientes() {
  listaClientes.innerHTML = "";

  try {
    const resposta = await fetch(API_URL);
    const clientes = await resposta.json();

    clientes.forEach((cliente) => {
      const li = document.createElement("li");
      li.innerHTML = `
        <strong>${cliente.nome}</strong> - ${cliente.email}
        <button onclick="excluirCliente('${cliente._id}')">Excluir</button>
      `;
      listaClientes.appendChild(li);
    });
  } catch (error) {
    console.error("Erro ao carregar clientes:", error);
  }
}

// Função para excluir cliente
async function excluirCliente(id) {
  try {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    carregarClientes();
  } catch (error) {
    console.error("Erro ao excluir cliente:", error);
  }
}