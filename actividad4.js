function mostrar() {
      let compañeros = ["Laura","Pedro","Ana","Carlos","Sofía"];
      let lista = document.getElementById("lista");
      lista.innerHTML = "";
      compañeros.forEach(c => {
        let li = document.createElement("li");
        li.textContent = c;
        lista.appendChild(li);
      });
}
