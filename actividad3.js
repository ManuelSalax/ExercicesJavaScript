function sumar() {
      let a = parseInt(document.getElementById("n1").value);
      let b = parseInt(document.getElementById("n2").value);

      if (isNaN(a) || isNaN(b)) {
        document.getElementById("resultado").textContent = "⚠️ Ingresa dos números válidos";
      } else {
        document.getElementById("resultado").textContent = "La suma es: " + (a + b);
    }
}