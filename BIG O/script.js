function MedirTempo(repetições, função, ...args) {
    const t0 = performance.now();
    for (let i = 0; i < repetições; i++) função(...args);
    const t1 = performance.now();
    return (t1 - t0) / repetições;
}

function Constante() {
    return 42;
}

function BuscaBinaria(lista, alvo) {
    let ini = 0;
    let fim = lista.length - 1;
    while (ini <= fim) {
        let meio = Math.floor((ini + fim) / 2);
        if (lista[meio] === alvo) return true;
        else if (lista[meio] < alvo) ini = meio + 1;
        else fim = meio - 1;
    }
    return false;
}

function BuscaLinear(lista, alvo) {
    for (let i = 0; i < lista.length; i++) {
        if (lista[i] === alvo) return true;
    }
    return false;
}

function MergeSort(lista) {
    if (lista.length <= 1) return lista;
    const meio = Math.floor(lista.length / 2);
    const left = MergeSort(lista.slice(0, meio));
    const right = MergeSort(lista.slice(meio));
    return merge(left, right);
}

function merge(left, right) {
    let result = [], i = 0, j = 0;
    while (i < left.length && j < right.length) {
        if (left[i] < right[j]) result.push(left[i++]);
        else result.push(right[j++]);
    }
    return result.concat(left.slice(i)).concat(right.slice(j));
}

function BubbleSort(lista) {
    const arr = [...lista];
    let n = arr.length;
    let trocou;
    do {
        trocou = false;
        for (let i = 0; i < n - 1; i++) {
            if (arr[i] > arr[i + 1]) {
                [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
                trocou = true;
            }
        }
        n--;
    } while (trocou);
    return arr;
}

function Fibonacci(n) {
    if (n <= 1) return n;
    return Fibonacci(n - 1) + Fibonacci(n - 2);
}

function Permutacoes(arr) {
    if (arr.length <= 1) return [arr];
    const result = [];
    for (let i = 0; i < arr.length; i++) {
        const current = arr[i];
        const remaining = [...arr.slice(0, i), ...arr.slice(i + 1)];
        const perms = Permutacoes(remaining);
        for (const perm of perms) {
            result.push([current, ...perm]);
        }
    }
    return result;
}

const listaGrande = Array.from({length: 10000}, (_, i) => i + 1);
const listaMedia = Array.from({length: 1000}, (_, i) => i + 1);
const listaPequena = Array.from({length: 100}, (_, i) => i + 1);

const tempos = {
    o1: MedirTempo(1000000, Constante),
    logn: MedirTempo(100000, BuscaBinaria, listaGrande, 5000),
    n: MedirTempo(10000, BuscaLinear, listaGrande, 5000),
    nlogn: MedirTempo(10, MergeSort, listaMedia),
    n2: MedirTempo(10, BubbleSort, listaPequena),
    twoN: MedirTempo(1, Fibonacci, 20),
    nFatorial: MedirTempo(1, Permutacoes, [1, 2, 3, 4, 5, 6])
};

const graf = document.getElementById("graf");
new Chart(graf, {
    type: 'bar',
    data: {
        labels: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)', 'O(n²)', 'O(2^n)', 'O(n!)'],
        datasets: [{
            label: 'Tempo médio (ms)',
            data: [tempos.o1, tempos.logn, tempos.n, tempos.nlogn, tempos.n2, tempos.twoN, tempos.nFatorial],
            backgroundColor: ['#4CAF50', '#2196F3', '#FFC107', '#FF9800', '#F44336', '#9C27B0', '#607D8B'],
            borderWidth: 1
        }]
    },
    options: {
        scales: {
            y: {
                beginAtZero: true,
                type: 'logarithmic',
                title: { display: true, text: 'Tempo (ms) - Escala Logarítmica' }
            }
        },
        plugins: {
            title: {
                display: true,
                text: 'Comparação das Complexidades Big O',
                font: { size: 16 }
            }
        }
    }
});