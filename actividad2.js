function mostrar() {
      let salida = "";
      for (let i=1; i<=10; i++) {
        salida += i + (i % 2 === 0 ? " es par\n" : " es impar\n");
      }
      document.getElementById("resultado").textContent = salida;
}