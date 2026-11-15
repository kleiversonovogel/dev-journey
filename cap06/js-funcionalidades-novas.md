# JavaScript — Funcionalidades novas

## Métodos de array

### `reduce()`

Percorre o array e **acumula tudo em um único valor** (número, string, objeto, array...).

```javascript
array.reduce((acumulador, elemento) => novoAcumulador, valorInicial)
```

- `acumulador`: resultado retornado pela iteração anterior.
- `elemento`: item atual.
- `valorInicial`: valor do acumulador na 1ª iteração.
- O que a função retorna vira o `acumulador` da próxima volta.
- O retorno final do `reduce` é o último acumulador.

```javascript
const nums = [1, 2, 3, 4]
const soma = nums.reduce((acc, n) => acc + n, 0)  // 10
```

| Iteração | acc (entrada) | n | retorno |
|----------|---------------|---|---------|
| 1        | 0             | 1 | 1       |
| 2        | 1             | 2 | 3       |
| 3        | 3             | 3 | 6       |
| 4        | 6             | 4 | 10      |

Sem `valorInicial`, o 1º elemento vira o acumulador e a iteração começa no 2º. Em array vazio sem `valorInicial`, dá erro.

Outros usos:

```javascript
// maior valor
[3, 9, 2].reduce((max, n) => n > max ? n : max)  // 9

// contar ocorrências
["a", "b", "a"].reduce((cont, x) => {
    cont[x] = (cont[x] || 0) + 1
    return cont
}, {})  // { a: 2, b: 1 }

// montar string
["x", "y"].reduce((txt, s) => txt + s + "\n", "")  // "x\ny\n"
```

### `filter()`

Retorna um **novo array** com os elementos que passam no teste. O original não muda.

```javascript
[1, 2, 3, 4].filter(n => n % 2 == 0)  // [2, 4]
```

- A função deve retornar `true` (mantém) ou `false` (descarta).
- Se nenhum passar, retorna `[]`.

### `map()`

Retorna um **novo array** com o resultado da função aplicada a cada elemento. Mesmo tamanho do original.

```javascript
[1, 2, 3].map(n => n * 2)  // [2, 4, 6]
```

### `find()` e `findIndex()`

- `find`: retorna o **primeiro elemento** que passa no teste (ou `undefined`).
- `findIndex`: retorna o **índice** dele (ou `-1`).

```javascript
[5, 12, 8].find(n => n > 10)       // 12
[5, 12, 8].findIndex(n => n > 10)  // 1
```

### `some()` e `every()`

- `some`: `true` se **ao menos um** elemento passa no teste.
- `every`: `true` se **todos** passam.

```javascript
[1, 2, 3].some(n => n > 2)   // true
[1, 2, 3].every(n => n > 2)  // false
```

### `forEach()`

Executa a função para cada elemento. **Não retorna nada** (`undefined`).

```javascript
[1, 2].forEach(n => console.log(n))
```

### `push()`, `pop()`, `includes()`, `sort()`

```javascript
const a = [1, 2]
a.push(3)          // adiciona no final → [1, 2, 3]
a.pop()            // remove do final e retorna 3
a.includes(2)      // true
[3, 1, 2].sort((x, y) => x - y)  // [1, 2, 3] (altera o original)
```

## Laços

### `for...of`

Percorre os **valores** de um array (ou string).

```javascript
for (const n of [10, 20]) {
    console.log(n)  // 10, 20
}
```

### `for...in`

Percorre as **chaves** de um objeto (ou índices de um array).

```javascript
for (const chave in { a: 1, b: 2 }) {
    console.log(chave)  // "a", "b"
}
```

## Objetos

### Propriedade abreviada (shorthand)

Se o nome da variável é igual ao da propriedade, pode omitir o valor.

```javascript
const nome = "Ana", idade = 20
const p = { nome, idade }  // { nome: "Ana", idade: 20 }
```

### Desestruturação

Extrai valores de objetos/arrays em variáveis.

```javascript
const { nome, idade } = p
const [primeiro, segundo] = [10, 20]
```

### Spread `...`

Espalha os elementos de um array/objeto.

```javascript
const a = [1, 2]
const b = [...a, 3]        // [1, 2, 3]
const o = { ...p, x: 1 }   // cópia de p + x
```

## Strings e números

```javascript
"-".repeat(5)          // "-----"
"abc".padStart(5, "0") // "00abc"
"abc".padEnd(5, ".")   // "abc.."
"a,b".split(",")       // ["a", "b"]
["a", "b"].join("-")   // "a-b"
(10).toFixed(2)        // "10.00" (retorna string)
isNaN(Number("abc"))   // true
Number.isInteger(5)    // true
```

Template literals (crases) aceitam `${expressão}` e quebras de linha:

```javascript
`Total: ${(2 + 3).toFixed(2)}`
```

## Funções

### Arrow function

```javascript
const dobro = (n) => n * 2        // retorno implícito (sem chaves)
const soma = (a, b) => {          // com chaves, precisa de return
    return a + b
}
```

## DOM e eventos

### Acessar elementos do form pelo `id`

```javascript
const frm = document.querySelector("form")
frm.inNome.value   // input com id="inNome"
```

O `id` no HTML e o nome no JS devem ser idênticos (maiúsculas/minúsculas contam).

### `preventDefault()`

Cancela a ação padrão do evento. No `submit`, evita o recarregamento da página.

```javascript
frm.addEventListener("submit", (e) => {
    e.preventDefault()
})
```

### `dispatchEvent()`

Dispara um evento por código, executando os listeners dele.

```javascript
frm.btListar.dispatchEvent(new Event("click"))
```

### `defer` no `<script>`

```html
<script src="arquivo.js" defer></script>
```

Executa o JS só depois que o HTML inteiro foi carregado. Sem isso, no `<head>`, o `querySelector` retorna `null`.

## Valores especiais

| Valor | Significado |
|-------|-------------|
| `NaN` | resultado de conversão numérica inválida (`Number("abc")`) |
| `null` | ausência intencional de valor (`prompt` cancelado retorna `null`) |
| `undefined` | variável sem valor / propriedade inexistente |
| `Number(null)` | `0` |
