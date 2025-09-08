    function mostrar() {
      let nombre = "Manuel";
      let edad = 22;
      let esEstudiante = true;

      let salida = `
        Nombre: ${nombre} <br>
        Edad: ${edad} <br>
        ¿Es estudiante?: ${esEstudiante ? "Sí" : "No"}
      `;
      
      document.getElementById("resultado").innerHTML = salida;
    }