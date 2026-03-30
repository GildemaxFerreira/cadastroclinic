const formDoc = document.getElementById("docForm");
const listaDocumentos = document.getElementById("listaDocumentos");

function carregarDocumentos() {
  listaDocumentos.innerHTML = "";
  const documentos = JSON.parse(localStorage.getItem("documentos")) || [];

  documentos.forEach((doc, index) => {
    const row = `
      <tr>
        <td>${doc.cpf}</td>
        <td>${doc.tipo}</td>
        <td>${doc.nome}</td>
        <td>
          <button class="btn-delete" onclick="excluirDocumento(${index})">
            Excluir
          </button>
        </td>
      </tr>
    `;
    listaDocumentos.innerHTML += row;
  });
}

function excluirDocumento(index) {
  let documentos = JSON.parse(localStorage.getItem("documentos")) || [];
  documentos.splice(index, 1);
  localStorage.setItem("documentos", JSON.stringify(documentos));
  carregarDocumentos();
}

formDoc.addEventListener("submit", function(e) {
  e.preventDefault();

  const novoDocumento = {
    cpf: cpfPaciente.value,
    tipo: tipoDocumento.value,
    nome: nomeArquivo.value
  };

  let documentos = JSON.parse(localStorage.getItem("documentos")) || [];
  documentos.push(novoDocumento);
  localStorage.setItem("documentos", JSON.stringify(documentos));

  formDoc.reset();
  carregarDocumentos();
});

carregarDocumentos();