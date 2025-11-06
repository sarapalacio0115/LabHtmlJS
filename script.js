let contador = 0;
const contador1 = document.getElementById("contador");
const btnIncrementar = document.getElementById("incrementar");
const btnDecrementar = document.getElementById("decrementar");

function actualizar() {
  contador1.textContent = contador;
 
  if (contador1 >= 10) {
    contador1.classList.add("color-limite");
  } else {
    contador1.classList.remove("color-limite");
  }
}

btnIncrementar.addEventListener("click", () => {
  contador++;
  actualizar();
});

btnDecrementar.addEventListener("click", () => {
  contador--;
  actualizar();
});
