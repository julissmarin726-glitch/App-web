let gastos = JSON.parse(localStorage.getItem("gastos")) || [];
actualizarLista();

function agregarGasto() {
  const monto = document.getElementById("monto").value;
  const desc = document.getElementById("descripcion").value;  // <-- corregido
  const cat = document.getElementById("categoria").value;      // <-- corregido

  if (!monto || !desc) {
    alert("Completa todos los campos");
    return;
  }

  const gasto = {
    monto: Number(monto),
    desc,
    cat
  };

  gastos.push(gasto);
  localStorage.setItem("gastos", JSON.stringify(gastos));

  actualizarLista();

  document.getElementById("monto").value = "";
  document.getElementById("descripcion").value = ""; // <-- corregido
  document.getElementById("categoria").value = "";   // <-- corregido
}

function eliminarGasto(index) {
  const confirmar = confirm("¿Seguro que deseas eliminar este gasto?");
  if (!confirmar) return;

  gastos.splice(index, 1);
  localStorage.setItem("gastos", JSON.stringify(gastos));
  actualizarLista();
}

function actualizarLista() {
  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  let total = 0;

  gastos.forEach((g, i) => {
    total += g.monto;

    lista.innerHTML += `
      <li>
        $${g.monto} - ${g.desc} (${g.cat})
        <button class="btnEliminar" onclick="eliminarGasto(${i})">❌</button>
      </li>
    `;
  });

  document.getElementById("total").textContent = total;
}

