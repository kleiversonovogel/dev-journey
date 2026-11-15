// Seleciona o formulário (usado para acessar os inputs pelo id: frm.inModelo, frm.inPreco...)
const frm = document.querySelector("form")
// Seleciona a tag <pre>, onde os resultados serão exibidos
const resp = document.querySelector("pre")
// Array global que guarda os carros cadastrados (cada carro é um objeto {modelo, preco})
const carros = []

// Evento "submit": dispara ao clicar em "Adicionar" (ou apertar Enter no formulário)
frm.addEventListener("submit", (e) => {
    // Impede o comportamento padrão do form (recarregar a página)
    e.preventDefault()

    // Lê o modelo digitado (string)
    const modelo = frm.inModelo.value
    // Lê o preço digitado e converte de string para number
    const preco = Number(frm.inPreco.value)

    // Cria um objeto com os dados e adiciona no final do array
    carros.push({ modelo, preco })

    // Limpa os campos para o próximo cadastro
    frm.inModelo.value = ""
    frm.inPreco.value = ""
    // Devolve o cursor para o campo de modelo
    frm.inModelo.focus()

    // Dispara um clique no botão "Listar Todos" para atualizar a lista na tela
    frm.btListar.dispatchEvent(new Event("click"))
})

// Evento "click" do botão "Listar Todos"
frm.btListar.addEventListener("click", () => {
    // Se o array está vazio, avisa o usuário e interrompe a função
    if (carros.length == 0) {
        alert("Não há carros na lista.")
        return
    }

    // reduce percorre o array acumulando uma string:
    // começa com "" e, a cada carro, concatena "modelo - R$ preço" + quebra de linha
    const lista = carros.reduce((acumulador, carro) =>
        acumulador + carro.modelo + " - R$: " + carro.preco.toFixed(2) + "\n", "")

    // Mostra o título, uma linha de 40 hífens (repeat) e a lista
    resp.innerText = `Lista de Carros Cadastrados\n${"-".repeat(40)}\n${lista}`
})

// Evento "click" do botão "Filtrar por Preço"
frm.btFiltrar.addEventListener("click", () => {
    // Pede o valor máximo ao usuário e converte para number
    const maximo = Number(prompt("Valor Máximo: "))

    // Se for 0, ou NaN (não é número, ex.: cancelou ou digitou letras), sai da função
    if (maximo == 0 || isNaN(maximo)) {
        return
    }

    // filter cria um novo array só com os carros cujo preço é <= ao máximo
    const carrosFiltrados = carros.filter(carro => carro.preco <= maximo)

    // Se nenhum carro passou no filtro, avisa e sai
    if (carrosFiltrados.length == 0) {
        alert("Não há carros com preço até esse valor.")
        return
    }

    // Monta a lista com um laço for...of (alternativa ao reduce usado acima)
    let lista = ""
    for (const carro of carrosFiltrados) {
        lista += `${carro.modelo} - R$${carro.preco.toFixed(2)}\n`
    }

    // Exibe o resultado do filtro na tela
    resp.innerText = `Carros até R$${maximo.toFixed(2)}\n${"-".repeat(40)}\n${lista}`
})