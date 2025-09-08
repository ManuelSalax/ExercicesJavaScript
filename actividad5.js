    function verificar() {
      let edad = document.getElementById("edad").value;
      let res = document.getElementById("resultado");

      if (edad === "") {
        res.textContent = "⚠️ Ingresa tu edad";
      } else if (edad >= 18) {
        res.textContent = "✅ Eres mayor de edad";
      } else {
        res.textContent = "❌ Eres menor de edad";
      }
    }