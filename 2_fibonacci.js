function fibonacci(n) {
  if (n <= 0 || !Number.isInteger(n)) {
    throw new Error("Порядковий номер має бути цілим числом >= 1");
  }
  if (n === 1 || n === 2) return 1;

  let a = 1;
  let b = 1;
  for (let i = 3; i <= n; i++) {
    const c = a + b;
    a = b;
    b = c;
  }
  return b;
}

console.log("F(1) =", fibonacci(1));
console.log("F(2) =", fibonacci(2));
console.log("F(3) =", fibonacci(3));
console.log("F(6) =", fibonacci(6));
console.log("F(10) =", fibonacci(10));

const n = Number(prompt("Введіть порядковий номер числа Фібоначчі:"));
try {
  alert("F(" + n + ") = " + fibonacci(n));
} catch (e) {
  alert("Помилка: " + e.message);
}
