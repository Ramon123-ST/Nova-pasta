const API_URL = "http://localhost:8080"; // coloque seu backend aqui

// Carregar horários ao abrir
window.onload = () => {
  carregarHorarios();
  carregarAgendamentos();
};

// ---------------------------
// Criar Agendamento
// ---------------------------
document.getElementById("agendarForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const agendamento = {
    nome: document.getElementById("nome").value,
    telefone: document.getElementById("telefone").value,
    servico: document.getElementById("servico").value,
    data: document.getElementById("data").value,
    hora: document.getElementById("hora").value
  };

  const response = await fetch(`${API_URL}/agendamentos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(agendamento)
  });

  if (response.ok) {
    alert("Agendado com sucesso!");
    carregarHorarios();
    carregarAgendamentos();
  } else {
    alert("Erro ao agendar!");
  }
});

// ---------------------------
// Carregar horários disponíveis
// ---------------------------
async function carregarHorarios() {
  const lista = document.getElementById("listaHorarios");
  lista.innerHTML = "Carregando...";

  const res = await fetch(`${API_URL}/horarios`);
  const horarios = await res.json();

  lista.innerHTML = "";

  horarios.forEach(h => {
    if (h.disponivel) {
      const li = document.createElement("li");
      li.textContent = `${h.data} às ${h.hora}`;
      lista.appendChild(li);
    }
  });
}

// ---------------------------
// Carregar agendamentos
// ---------------------------
async function carregarAgendamentos() {
  const lista = document.getElementById("listaAgendamentos");
  lista.innerHTML = "Carregando...";

  const res = await fetch(`${API_URL}/agendamentos`);
  const agendamentos = await res.json();

  lista.innerHTML = "";

  agendamentos.forEach(a => {
    const li = document.createElement("li");
    li.textContent = `${a.data} - ${a.hora} | ${a.servico}`;

    // Botão cancelar
    const btn = document.createElement("button");
    btn.textContent = "Cancelar";
    btn.classList.add("cancel-btn");

    btn.onclick = () => cancelarAgendamento(a.id);

    li.appendChild(btn);
    lista.appendChild(li);
  });
}

// ---------------------------
// Cancelar
// ---------------------------
async function cancelarAgendamento(id) {
  const resp = await fetch(`${API_URL}/agendamentos/${id}`, {
    method: "DELETE"
  });

  if (resp.ok) {
    alert("Horário cancelado");
    carregarHorarios();
    carregarAgendamentos();
  } else {
    alert("Erro ao cancelar");
  }
}
