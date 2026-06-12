async function buscarEndereço(cep) {
    console.log(`Buscando endereço de CEP ${cep}...`);

    const resposta = await fetch(`http://viacep.com.br/ws/${cep}/json/`);
    const endereço = await resposta.json();

    console.log(`Endereço encontrado: ${endereço.logradouro}, ${endereço.localidade}, ${endereço.uf}`);
    return endereço;
}

buscarEndereço('74020020');