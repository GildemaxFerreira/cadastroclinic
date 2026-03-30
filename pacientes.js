const lista = document.getElementById('listaPacientes');
const busca = document.getElementById('busca');

function carregarPacientes(filtro = "") {
  lista.innerHTML = "";
  const pacientes = JSON.parse(localStorage.getItem("pacientes")) || [];

  const pacientesFiltrados = pacientes.filter(p =>
    p.nome.toLowerCase().includes(filtro.toLowerCase()) ||
    p.cpf.includes(filtro)
  );

  pacientesFiltrados.forEach((paciente, index) => {
    const row = `
      <tr>
        <td>${paciente.nome}</td>
        <td>${paciente.cpf}</td>
        <td>${paciente.telefone}</td>
        <td>
          <button class="btn-delete" onclick="excluirPaciente(${index})">
            Excluir
          </button>
        </td>
      </tr>
    `;
    lista.innerHTML += row;
  });
}

function excluirPaciente(index) {
  let pacientes = JSON.parse(localStorage.getItem("pacientes")) || [];
  pacientes.splice(index, 1);
  localStorage.setItem("pacientes", JSON.stringify(pacientes));
  carregarPacientes();
}

busca.addEventListener("input", (e) => {
  carregarPacientes(e.target.value);
});

carregarPacientes();