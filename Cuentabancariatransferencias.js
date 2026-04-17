class CuentaBancaria {
  constructor(numero, titular, saldo) {
    this.numero = numero;
    this.titular = titular;
    this.saldo = saldo;
  }

  depositar(m) {
    this.saldo += m;
  }

  retirar(m) {
    this.saldo -= m;
  }

  transferir(monto, cuentaDestino) {
    this.retirar(monto);
    cuentaDestino.depositar(monto);
  }
}

const c1 = new CuentaBancaria("1", "Juan", 1000);
const c2 = new CuentaBancaria("2", "Ana", 500);

c1.transferir(200, c2);

console.log(c1.saldo);
console.log(c2.saldo);