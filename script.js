const form = document.getElementById('patientForm');
const msg = document.getElementById('msg');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  const paciente = {
    nome: nome.value,
    nascimento: nascimento.value,
    cpf: cpf.value,
    sexo: sexo.value,
    telefone: telefone.value,
    email: email.value,
    endereco: {
      rua: rua.value,
      cidade: cidade.value,
      estado: estado.value
    },
    clinico: {
      sangue: sangue.value,
      alergias: alergias.value,
      observacoes: observacoes.value
    }
  };

  let pacientes = JSON.parse(localStorage.getItem('pacientes')) || [];
  pacientes.push(paciente);
  localStorage.setItem('pacientes', JSON.stringify(pacientes));

  msg.textContent = 'Paciente cadastrado com sucesso!';
  form.reset();
});