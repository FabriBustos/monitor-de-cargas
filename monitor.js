// Una lectura pendiente bloquea el siguiente ciclo, incluso si cambia el intervalo.
function lectorExclusivo(leer, mostrar) {
  let ocupado = false;
  return async function actualizar() {
    if (ocupado) return false;
    ocupado = true;
    try {
      mostrar(await leer());
      return true;
    } finally {
      ocupado = false;
    }
  };
}

function crearMonitor(limite) {
  let pendiente = false;
  let total = 0;
  return {
    registrar(valor) {
      if (!Number.isFinite(valor)) throw new TypeError('Lectura inválida');
      const nueva = valor > limite && !pendiente;
      if (nueva) { pendiente = true; total++; }
      return { valor, nueva, pendiente, total };
    },
    aceptar() { pendiente = false; }
  };
}

if (typeof module !== 'undefined') module.exports = { lectorExclusivo, crearMonitor };
