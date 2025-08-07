// Formata o  CEP (#####-###)
function formatarCEP(value) {
  value = value.replace(/\D/g, "");
  if (value.length > 5) {
    value = value.substring(0, 5) + "-" + value.substring(5, 8);
  }
  return value;
}

// formatar o CEP durante digitação
document.getElementById('cep').addEventListener('input', function (e) {
  e.target.value = formatarCEP(e.target.value);
  document.getElementById('mensagem').innerHTML = ""; // limpa mensagens
});

// Evento quando sair do CEP
document.getElementById('cep').addEventListener('blur', async function (e) {
  const cep = e.target.value.replace(/\D/g, "");

  if (cep.length !== 8) {
    document.getElementById('mensagem').innerHTML = '<span class="error">CEP inválido.</span>';
    return;
  }

  try {
    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const data = await response.json();

    if (data.erro) {
      document.getElementById('mensagem').innerHTML = '<span class="error">CEP não encontrado.</span>';
      return;
    }

    // Preenche os campos
    document.getElementById('logradouro').value = data.logradouro || "";
    document.getElementById('bairro').value = data.bairro || "";
    document.getElementById('cidade').value = data.localidade || "";
    document.getElementById('uf').value = data.uf || "";

    document.getElementById('mensagem').innerHTML = '<span class="success">Endereço encontrado com sucesso!</span>';
  } catch (error) {
    document.getElementById('mensagem').innerHTML = '<span class="error">Erro ao consultar o CEP.</span>';
  }
});

