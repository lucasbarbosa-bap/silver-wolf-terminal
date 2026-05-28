const produtos = [
    { id: 1, nome: "Cartucho de Aetherium Wars", preco: 1500, img: "https://media1.tenor.com/m/XBkeil0QmaoAAAAC/march-7th-evernight.gif" },
    { id: 2, nome: "Código de trapaça do Punklorde", preco: 3000, img: "https://media.tenor.com/bJMgvNpvryMAAAAM/tongue.gif" },
    { id: 3, nome: "Fita Cassete da Kafka", preco: 500, img: "https://media1.tenor.com/m/5Qosoa3RV7gAAAAC/hsr-kafka.gif" }
]

const btn = document.querySelector('.ver-produtos')

function criarCatalogo () {
produtos.forEach((produto) =>{
    console.log(produto)

    const catalogo = document.getElementById('catalogo')
    const divProduto = document.createElement('div')
    divProduto.classList.add('card-produto')

    const titulo = document.createElement("h2")
    titulo.textContent = produto.nome

    const img = document.createElement('img')
    img.src = produto.img

    const preco = document.createElement('p')
    preco.textContent = 'Preço: ' + produto.preco

    const checkbox = document.createElement("input")
    checkbox.addEventListener('change', calcularCreditos)
    checkbox.type = "checkbox"
    checkbox.dataset.preco = produto.preco

    divProduto.append(checkbox)
    divProduto.appendChild(titulo)
    divProduto.appendChild(img)
    divProduto.appendChild(preco)
    catalogo.appendChild(divProduto)

})
}

criarCatalogo() 

function calcularCreditos() {
    console.log("Produto Marcado!")

    const produtosMarcados = document.querySelectorAll('input:checked')

    let total = 0

    produtosMarcados.forEach((input) => {
        const precoProduto = Number(input.dataset.preco)
        total += precoProduto
    })

    const textoValor = document.querySelector('#valor-total')
    textoValor.textContent = total

    console.log(total)
}


