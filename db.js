let db;
const request = indexedDB.open("gastosDB", 1);

request.onupgradeneeded = (e) => {
  db = e.target.result;
  db.createObjectStore("gastos", { keyPath: "id", autoIncrement: true });
};

request.onsuccess = (e) => {
  db = e.target.result;
  cargarGastos();
};

function guardarGastoDB(gasto) {
  const tx = db.transaction("gastos", "readwrite");
  tx.objectStore("gastos").add(gasto);
}

function cargarGastos() {
  const lista = document.getElementById("lista");
  const total = document.getElementById("total");

  lista.innerHTML = "";
  let suma = 0;

  const tx = db.transaction("gastos", "readonly");
  const store = tx.objectStore("gastos");

  store.openCursor().onsuccess = (e) => {
    const cursor = e.target.result;

    if (cursor) {
      const item = cursor.value;
      const li = document.createElement("li");
      li.textContent = `$${item.monto} - ${item.descripcion} (${item.categoria})`;
      lista.appendChild(li);

      suma += Number(item.monto);

      cursor.continue();
    } else {
      total.textContent = suma;
    }
  };
}
