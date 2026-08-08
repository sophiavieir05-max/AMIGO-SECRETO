let amigos = [];

function adicionar() {
    let amigoInput = document.getElementById('nome-amigo'); // Corrigido ID e nome da variável
    let nomeAmigo = amigoInput.value.trim(); // Remove espaços extras

    if (nomeAmigo == '') {
        alert('Informe o nome do amigo!');
        return;
    }

    if (amigos.includes(nomeAmigo)) {
        alert('Nome já adicionado!');
        return;
    }

    amigos.push(nomeAmigo);
    
    let lista = document.getElementById('lista-amigos');
    lista.textContent = amigos.join(', '); // Forma mais limpa de listar com vírgula
    
    amigoInput.value = '';
}

function sortear() {
    if (amigos.length < 4) {
        alert('Adicione pelo menos 4 amigos!');
        return;
    }
    
    embaralha(amigos);

    let listasorteio = document.getElementById('lista-sorteio');
    listasorteio.innerHTML = ''; // Limpa sorteios anteriores

    for (let i = 0; i < amigos.length; i++) {
        if (i == amigos.length - 1) {
            // O último tira o primeiro da lista
            listasorteio.innerHTML += amigos[i] + ' --> ' + amigos[0] + '<br>';
        } else {
            // Cada um tira o próximo da lista
            listasorteio.innerHTML += amigos[i] + ' --> ' + amigos[i + 1] + '<br>';
        }
    }
}

function embaralha(lista) {
    for (let indice = lista.length; indice; indice--) { // Corrigido o decremento do loop
        const indiceAleatorio = Math.floor(Math.random() * indice);
        // Corrigido destructuring e erro de digitação (lsita)
        [lista[indice - 1], lista[indiceAleatorio]] = [lista[indiceAleatorio], lista[indice - 1]];
    }
}

function reiniciar() {
    amigos = [];
    document.getElementById('lista-amigos').textContent = '';
    document.getElementById('lista-sorteio').innerHTML = '';
}
