function sum(a, b) {
  if (a !== Number || b !== Number) {
    console.log('O argumento deveria ser um número.');

    return;
  }

  return a + b;
}

console.log(sum('1', 1))