var produtos = [
    { id: 1, nome: "Floratta Red Blossom", categoria: "perfumes", preco: 149.90, imagem: "perfumes/Floratta Red Blossom.jfif" },
    { id: 2, nome: "Egeo Dolce", categoria: "perfumes", preco: 119.90, imagem: "perfumes/Egeo Dolce.jfif" },
    { id: 3, nome: "Coffee Woman Addictive", categoria: "perfumes", preco: 148.90, imagem: "perfumes/Coffee Woman Addictive.jfif" },
    { id: 4, nome: "Her Code", categoria: "perfumes", preco: 208.90, imagem: "perfumes/Her Code.jfif" },
    { id: 5, nome: "Glamour Midnight", categoria: "perfumes", preco: 99.90, imagem: "perfumes/Glamour Midnight.jfif" },
    { id: 6, nome: "Floratta Fleur d'Éclipse", categoria: "perfumes", preco: 172.90, imagem: "perfumes/Floratta Fleur d'Éclipse.jfif" },
    { id: 7, nome: "Lily Eau de Parfum", categoria: "perfumes", preco: 329.90, imagem: "perfumes/Lily Eau de Parfum.jfif" },
    { id: 8, nome: "Liz Aura", categoria: "perfumes", preco: 134.90, imagem: "perfumes/Liz Aura.webp" },
    { id: 9, nome: "Malbec Eau de Parfum", categoria: "perfumes", preco: 279.90, imagem: "perfumes/Malbec Eau de Parfum.jfif" },
    { id: 10, nome: "Zaad Eau de Parfum", categoria: "perfumes", preco: 349.90, imagem: "perfumes/Zaad Eau de Parfum.jfif" },
    { id: 11, nome: "Clash", categoria: "perfumes", preco: 129.90, imagem: "perfumes/Clash.jfif" },
    { id: 12, nome: "The Blend Bourbon", categoria: "perfumes", preco: 379.90, imagem: "perfumes/The Blend Bourbon.jfif" },
    { id: 13, nome: "Botica 214 African Sunrise", categoria: "perfumes", preco: 198.90, imagem: "perfumes/Botica 214 African Sunrise.jfif" },
    { id: 14, nome: "Rouge Eau de Parfum", categoria: "perfumes", preco: 159.90, imagem: "perfumes/Rouge Eau de Parfum.jfif" },
    { id: 15, nome: "Golden Eau de Parfum", categoria: "perfumes", preco: 171.43, imagem: "perfumes/Golden Eau de Parfum.webp" },
    { id: 16, nome: "Diva Absoluta", categoria: "perfumes", preco: 99.89, imagem: "perfumes/Diva Absoluta.jfif" },
    { id: 17, nome: "Magnific Pink Peônia", categoria: "perfumes", preco: 99.90, imagem: "perfumes/Magnific Pink Peônia.jfif" },
    { id: 18, nome: "Kiss Me Now", categoria: "perfumes", preco: 74.90, imagem: "perfumes/Kiss Me Now.jfif" },
    { id: 19, nome: "Impression In Black", categoria: "perfumes", preco: 169.90, imagem: "perfumes/Impression In Black.jfif" },
    { id: 20, nome: "Club 6 Voyage", categoria: "perfumes", preco: 154.90, imagem: "perfumes/Club 6 Voyage.jfif" },
    { id: 21, nome: "Blusa Cropped Básica", categoria: "roupas", preco: 20.99, imagem: "roupas/Blusa Cropped Básica.webp" },
    { id: 22, nome: "Calça Jeans Feminina", categoria: "roupas", preco: 119.99, imagem: "roupas/Calça Jeans Feminina.webp" },
    { id: 23, nome: "Short Jeans Feminino", categoria: "roupas", preco: 89.90, imagem: "roupas/Short Jeans Feminino.webp" },
    { id: 24, nome: "Vestido Midi Casual", categoria: "roupas", preco: 79.99, imagem: "roupas/Vestido Midi Casual.webp" },
    { id: 25, nome: "Saia Jeans Curta", categoria: "roupas", preco: 29.90, imagem: "roupas/Saia Jeans Curta.webp" },
    { id: 26, nome: "3 Regatas", categoria: "roupas", preco: 59.90, imagem: "roupas/3 Regatas.webp" },
    { id: 27, nome: "Shorts masculino", categoria: "roupas", preco: 59.90, imagem: "roupas/Shorts masculino.webp" },
    { id: 28, nome: "Kit Regatas Caneladas", categoria: "roupas", preco: 69.90, imagem: "roupas/Kit Regatas Caneladas.webp" },
    { id: 29, nome: "Shorts de Linho", categoria: "roupas", preco: 69.90, imagem: "roupas/Shorts de Linho.webp" },
    { id: 30, nome: "Camisa Polo", categoria: "roupas", preco: 79.90, imagem: "roupas/Camisa Polo.webp" },
    { id: 31, nome: "Calça Pantalona", categoria: "roupas", preco: 99.90, imagem: "roupas/Calça Pantalona.webp" },
    { id: 32, nome: "Macaquinho", categoria: "roupas", preco: 89.90, imagem: "roupas/Macaquinho.webp" },
    { id: 33, nome: "Top Estrela do Mar", categoria: "roupas", preco: 49.90, imagem: "roupas/Top Estrela do Mar.webp" },
    { id: 34, nome: "Camisetas Básicas", categoria: "roupas", preco: 49.90, imagem: "roupas/Camisetas Básicas.webp" },
    { id: 35, nome: "Calça Jeans Wide Leg", categoria: "roupas", preco: 119.99, imagem: "roupas/Calça Jeans Wide Leg.webp" },
    { id: 36, nome: "Kit Camisetas Básicas", categoria: "roupas", preco: 49.90, imagem: "roupas/Kit Camisetas Básicas" },
    { id: 37, nome: "Braceletes Dourados", categoria: "acessorios", preco: 35.90, imagem: "acessorios/Braceletes Dourados.webp" },
    { id: 38, nome: "Conjunto Vinho e Ouro", categoria: "acessorios", preco: 39.90, imagem: "acessorios/Conjunto Vinho e Ouro.webp" },
    { id: 39, nome: "Colar de Correntes", categoria: "acessorios", preco: 14.90, imagem: "acessorios/Colar de Correntes.webp" },
    { id: 40, nome: "Brincos com Pérola", categoria: "acessorios", preco: 9.90, imagem: "acessorios/Brincos com Pérola.webp" },
    { id: 41, nome: "Kit Anéis Dourados", categoria: "acessorios", preco: 19.90, imagem: "acessorios/Kit Anéis Dourados.webp" },
    { id: 42, nome: "Bracelete Prateado", categoria: "acessorios", preco: 35.90, imagem: "acessorios/Bracelete Prateado.webp" },
    { id: 43, nome: "Óculos de Sol Retrô", categoria: "acessorios", preco: 29.90, imagem: "acessorios/Óculos de Sol Retrô.webp" },
    { id: 44, nome: "Brincos Dourados", categoria: "acessorios", preco: 19.90, imagem: "acessorios/Brincos Dourados.webp" },
    { id: 45, nome: "Brincos Prateados", categoria: "acessorios", preco: 19.90, imagem: "acessorios/Brincos Prateados.webp" },
    { id: 46, nome: "Kit Brincos Dourados", categoria: "acessorios", preco: 19.90, imagem: "acessorios/Kit Brincos Dourados.webp" },
    { id: 47, nome: "Pulseiras Texturizadas", categoria: "acessorios", preco: 25.90, imagem: "acessorios/Pulseiras Texturizadas.webp" },
    { id: 48, nome: "Brincos", categoria: "acessorios", preco: 19.90, imagem: "acessorios/Brincos.webp" }
];


var carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
var favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

var categoriaAtual = "todos";
var textoBusca = "";



function dinheiro(valor) {
    return "R$ " + valor.toFixed(2).replace(".", ",");
}

function atualizarContador() {
    document.querySelector(".contador").innerText = carrinho.length;
}

function mostrarAviso(mensagem) {
    var aviso = document.getElementById("aviso");
    aviso.innerText = mensagem;
    aviso.classList.add("mostrar");

    setTimeout(function () {
        aviso.classList.remove("mostrar");
    }, 2000);
}

function adicionarAoCarrinho(id) {
    carrinho.push(id);
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    atualizarContador();

    for (var i = 0; i < produtos.length; i++) {
        if (produtos[i].id == id) {
            mostrarAviso(produtos[i].nome + " foi para o carrinho!");
        }
    }
}




function mostrarProdutos() {
    var lista = document.getElementById("lista-produtos");
    var html = "";
    var achou = 0;

    for (var i = 0; i < produtos.length; i++) {
        var p = produtos[i];
        var categoriaOk = (categoriaAtual == "todos" || p.categoria == categoriaAtual);
        var buscaOk = (p.nome.toLowerCase().indexOf(textoBusca) != -1);

        if (categoriaOk && buscaOk) {
            achou++;

            var classeCoracao = "coracao";
            var simboloCoracao = "♡";
            if (favoritos.indexOf(p.id) != -1) {
                classeCoracao = "coracao ativo";
                simboloCoracao = "♥";
            }

            html += '<div class="produto-card">';
            html += '  <div class="produto-imagem">';
            html += '    <img src="' + p.imagem + '" alt="' + p.nome + '" onerror="this.style.display=\'none\'">';
            html += '    <button class="' + classeCoracao + '" onclick="favoritar(' + p.id + ')">' + simboloCoracao + '</button>';
            html += '  </div>';
            html += '  <div class="produto-info">';
            html += '    <span class="produto-categoria">' + p.categoria + '</span>';
            html += '    <h3>' + p.nome + '</h3>';
            html += '    <p class="produto-preco">' + dinheiro(p.preco) + '</p>';
            html += '    <button class="botao-comprar" onclick="adicionarAoCarrinho(' + p.id + ')">Adicionar ao carrinho</button>';
            html += '  </div>';
            html += '</div>';
        }
    }

    lista.innerHTML = html;

    if (achou == 0) {
        document.getElementById("sem-resultado").style.display = "block";
    } else {
        document.getElementById("sem-resultado").style.display = "none";
    }
}

function filtrar(categoria) {
    categoriaAtual = categoria;

    var botoes = document.querySelectorAll(".filtro");
    for (var i = 0; i < botoes.length; i++) {
        botoes[i].classList.remove("ativo");
        if (botoes[i].getAttribute("data-categoria") == categoria) {
            botoes[i].classList.add("ativo");
        }
    }

    mostrarProdutos();
}

function pesquisar() {
    textoBusca = document.getElementById("campo-pesquisa").value.toLowerCase();
    mostrarProdutos();
    document.getElementById("produtos").scrollIntoView();
}

function favoritar(id) {
    var posicao = favoritos.indexOf(id);

    if (posicao == -1) {
        favoritos.push(id);           
    } else {
        favoritos.splice(posicao, 1); 
    }

    localStorage.setItem("favoritos", JSON.stringify(favoritos));
    mostrarProdutos();
}



function contar(id) {
    var quantidade = 0;
    for (var i = 0; i < carrinho.length; i++) {
        if (carrinho[i] == id) {
            quantidade++;
        }
    }
    return quantidade;
}

function mostrarCarrinho() {
    var lista = document.getElementById("lista-carrinho");
    var html = "";
    var total = 0;
    var achou = 0;

    for (var i = 0; i < produtos.length; i++) {
        var p = produtos[i];
        var quantidade = contar(p.id);

        
        if (quantidade > 0) {
            achou++;
            total += p.preco * quantidade;

            html += '<div class="produto-card">';
            html += '  <div class="produto-imagem">';
            html += '    <img src="' + p.imagem + '" alt="' + p.nome + '" onerror="this.style.display=\'none\'">';
            html += '  </div>';
            html += '  <div class="produto-info">';
            html += '    <h3>' + p.nome + '</h3>';
            html += '    <p class="produto-preco">' + dinheiro(p.preco * quantidade) + '</p>';
            html += '    <button class="filtro" onclick="menos(' + p.id + ')">-</button>';
            html += '    <span>' + quantidade + '</span>';
            html += '    <button class="filtro" onclick="mais(' + p.id + ')">+</button>';
            html += '  </div>';
            html += '</div>';
        }
    }

    lista.innerHTML = html;
    document.getElementById("total").innerText = dinheiro(total);

    if (achou == 0) {
        document.getElementById("sem-resultado").style.display = "block";
        document.getElementById("resumo").style.display = "none";
    } else {
        document.getElementById("sem-resultado").style.display = "none";
        document.getElementById("resumo").style.display = "block";
    }
}

// guarda o carrinho e atualiza a tela
function salvar() {
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    atualizarContador();
    mostrarCarrinho();
}

function mais(id) {
    carrinho.push(id);
    salvar();
}

function menos(id) {
    var posicao = carrinho.indexOf(id);
    carrinho.splice(posicao, 1); 
    salvar();
}

function limpar() {
    carrinho = [];
    salvar();
}

function finalizar() {
    var mensagem = "Olá! Quero fazer este pedido:\n\n";
    var total = 0;

    for (var i = 0; i < produtos.length; i++) {
        var p = produtos[i];
        var quantidade = contar(p.id);

        if (quantidade > 0) {
            total += p.preco * quantidade;
            mensagem += quantidade + "x " + p.nome + " - " + dinheiro(p.preco * quantidade) + "\n";
        }
    }

    mensagem += "\nTotal: " + dinheiro(total);

    var numero = "5581987306024";
    window.open("https://wa.me/" + numero + "?text=" + encodeURIComponent(mensagem), "_blank");
}




function mostrarFavoritos() {
    var lista = document.getElementById("lista-favoritos");
    var html = "";
    var achou = 0;

    for (var i = 0; i < produtos.length; i++) {
        var p = produtos[i];

        
        if (favoritos.indexOf(p.id) != -1) {
            achou++;

            html += '<div class="produto-card">';
            html += '  <div class="produto-imagem">';
            html += '    <img src="' + p.imagem + '" alt="' + p.nome + '" onerror="this.style.display=\'none\'">';
            html += '    <button class="coracao ativo" onclick="removerFavorito(' + p.id + ')">♥</button>';
            html += '  </div>';
            html += '  <div class="produto-info">';
            html += '    <h3>' + p.nome + '</h3>';
            html += '    <p class="produto-preco">' + dinheiro(p.preco) + '</p>';
            html += '    <button class="botao-comprar" onclick="adicionarAoCarrinho(' + p.id + ')">Adicionar ao carrinho</button>';
            html += '  </div>';
            html += '</div>';
        }
    }

    lista.innerHTML = html;

    if (achou == 0) {
        document.getElementById("sem-resultado").style.display = "block";
    } else {
        document.getElementById("sem-resultado").style.display = "none";
    }
}

function removerFavorito(id) {
    var posicao = favoritos.indexOf(id);
    favoritos.splice(posicao, 1);
    localStorage.setItem("favoritos", JSON.stringify(favoritos));
    mostrarFavoritos();
}

if (document.getElementById("lista-produtos")) {
    mostrarProdutos();
}

if (document.getElementById("lista-carrinho")) {
    mostrarCarrinho();
}

if (document.getElementById("lista-favoritos")) {
    mostrarFavoritos();
}

atualizarContador();