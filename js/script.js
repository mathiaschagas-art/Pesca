async function listarClientes() {

    const resposta = await fetch("listar.php");

    if (!resposta.ok) {
        alert("Erro ao buscar clientes.");
        return;
    }

    const clientes = await resposta.json();

    const tabela = document.getElementById("tabelaClientes");

    tabela.innerHTML = "";

    clientes.forEach(cliente => {

        const linha = document.createElement("tr");

        const valores = [
            cliente.id,
            cliente.nome,
            cliente.email,
            cliente.telefone
        ];

        valores.forEach(valor => {

            const coluna = document.createElement("td");

            coluna.textContent = valor;

            linha.appendChild(coluna);

        });

        const colunaAcoes = document.createElement("td");

        const botaoEditar = document.createElement("button");

        botaoEditar.textContent = "Editar";

        botaoEditar.onclick = () => editarCliente(cliente);

        const botaoExcluir = document.createElement("button");

        botaoExcluir.textContent = "Excluir";

        botaoExcluir.onclick = () => excluirCliente(cliente.id);

        colunaAcoes.append(botaoEditar, botaoExcluir);

        linha.appendChild(colunaAcoes);

        tabela.appendChild(linha);

    });

}
async function listarProdutos() {
    const resposta = await fetch("listar_produtos.php");
    if (!resposta.ok) {
        alert("Erro ao buscar produtos.");
        return;
    }

    const produtos = await resposta.json();

     const tabela = document.getElementById("tabelaProdutos");
     tabela.innerHTML = "";
    produtos.forEach(produto => {
        const linha = document.createElement("tr");
        const valores = [
            produto.id,
            produto.nome,
            produto.preco,
            produto.quantidade
        ];
        valores.forEach(valor => {
            const coluna = document.createElement("td");
            coluna.textContent = valor;
            linha.appendChild(coluna);
        });

        const colunaAcoes = document.createElement("td");
        const botaoEditar = document.createElement("button");
        botaoEditar.textContent = "Editar";
        botaoEditar.onclick = () => editarProduto(produto);

        const botaoExcluir = document.createElement("button");
        botaoExcluir.textContent = "Excluir";
        botaoExcluir.onclick = () => excluirProduto(produto.id);

        colunaAcoes.append(botaoEditar, botaoExcluir);

        linha.appendChild(colunaAcoes);

        tabela.appendChild(linha);

    });

}

document.getElementById("formCliente")
.addEventListener("submit", async function(event) {

    event.preventDefault();

    const id = document.getElementById("id").value;

    const dados = new URLSearchParams({

        id: id,

        nome: document.getElementById("nome").value,

        email: document.getElementById("email").value,

        telefone: document.getElementById("telefone").value

    });

    const arquivo = id ? "atualizar.php" : "salvar.php";

    try {

        const resposta = await fetch(arquivo, {

            method: "POST",

            body: dados

        });

        const resultado = await resposta.json();

        if (!resposta.ok || !resultado.sucesso) {
            alert(resultado.mensagem || "Erro ao salvar.");
            return;
        }

        alert(resultado.mensagem);

        limparFormulario();

        listarClientes();

    } catch (erro) {

        alert("Não foi possível comunicar com o servidor.");

    }

});

function editarCliente(cliente) {

    document.getElementById("id").value = cliente.id;

    document.getElementById("nome").value = cliente.nome;

    document.getElementById("email").value = cliente.email;

    document.getElementById("telefone").value = cliente.telefone;

    document.getElementById("btnSalvar").textContent = "Atualizar";

}

async function excluirCliente(id) {

    const confirmar = confirm("Deseja realmente excluir?");

    if (!confirmar) {
        return;
    }

    const dados = new URLSearchParams({ id: id });

    try {

        const resposta = await fetch("excluir.php", {

            method: "POST",

            body: dados

        });

        const resultado = await resposta.json();

        if (!resposta.ok || !resultado.sucesso) {
            alert(resultado.mensagem || "Erro ao excluir.");
            return;
        }

        alert(resultado.mensagem);

        listarClientes();

    } catch (erro) {

        alert("Erro ao comunicar com o servidor.");

    }

}

function limparFormulario() {

    document.getElementById("formCliente").reset();

    document.getElementById("id").value = "";

    document.getElementById("btnSalvar").textContent = "Salvar";

}

listarClientes();