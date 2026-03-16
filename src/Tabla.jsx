import { useState } from "react"; // ya no necesitamos useState aquí, recibimos props

function Tabla({ filas, setFilas }) {
  // Eliminar el estado local, usar las props directamente

  const handleInputChange = (index, campo, valor) => {
    const nuevasFilas = [...filas];
    nuevasFilas[index][campo] = valor;

    const fila = nuevasFilas[index];
    const cantEfectiva = parseFloat(fila.cantEfectiva) || 0;
    const cantFallida = parseFloat(fila.cantFallida) || 0;
    const cantPeriferia = parseFloat(fila.cantPeriferia) || 0;
    const vrEfectiva = parseFloat(fila.vrEfectiva) || 0;
    const vrFallida = parseFloat(fila.vrFallida) || 0;
    const vrPeriferia = parseFloat(fila.vrPeriferia) || 0;

    fila.total = (cantEfectiva * vrEfectiva) + (cantFallida * vrFallida) + (cantPeriferia * vrPeriferia);

    setFilas(nuevasFilas);
  };

  const agregarFila = () => {
    const ultimaFila = filas[filas.length - 1];
    setFilas([
      ...filas,
      {
        dd: '', 
        mm: ultimaFila?.mm || '', 
        aaaa: ultimaFila?.aaaa || '', 
        servicio: ultimaFila?.servicio || '',
        cantEfectiva: '', 
        cantFallida: '',
        cantPeriferia: '',
        vrEfectiva: ultimaFila?.vrEfectiva || 0,
        vrFallida: ultimaFila?.vrFallida || 0,
        vrPeriferia: ultimaFila?.vrPeriferia || 0,

        total: 0
      }
    ]);
  };

  const eliminarFila = (index) => {
    if (filas.length > 1) {
      const nuevasFilas = filas.filter((_, i) => i !== index);
      setFilas(nuevasFilas);
    } else {
      alert('Debe haber al menos una fila.');
    }
  };

  const formatearMoneda = (valor) => {
    const numero = parseFloat(valor) || 0;
    return numero.toLocaleString('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    });
  };

  const calcularSubtotal = () => {
    const suma = filas.reduce((acc, fila) => {
      return acc + (parseFloat(fila.total) || 0);
    }, 0);
    return formatearMoneda(suma);
  };

  return (
    <>
      <div className="tabla-div">
        <table className='tabla' style={{width:'90%'}}>
          <thead>
            <tr>
              <th>DD</th>
              <th>MM</th>
              <th>AAAA</th>
              <th style={{ padding: '0 10px 0 10px' }}>Servicio</th>
              <th>cant. Efectiva</th>              
              <th>cant. fallida</th>
              <th>cant. Periferia</th>
              <th>vr Efectiva</th>
              <th>vr Fallida</th>
              <th>vr Periferia</th>
              <th style={{ padding: '0 15px 0 15px' }}>Total</th>
            </tr>
          </thead>
          <tbody>
            {filas.map((fila, index) => (
              <tr key={index}>
                <td><input type="text" value={fila.dd} onChange={(e) => handleInputChange(index, 'dd', e.target.value)} /></td>
                <td><input type="text" value={fila.mm} onChange={(e) => handleInputChange(index, 'mm', e.target.value)} /></td>
                <td><input type="text" value={fila.aaaa} onChange={(e) => handleInputChange(index, 'aaaa', e.target.value)} /></td>
                <td><input type="text" value={fila.servicio} onChange={(e) => handleInputChange(index, 'servicio', e.target.value)} /></td>
                <td><input type="text" value={fila.cantEfectiva} onChange={(e) => handleInputChange(index, 'cantEfectiva', e.target.value)} /></td>
                <td><input type="text" value={fila.cantFallida} onChange={(e) => handleInputChange(index, 'cantFallida', e.target.value)} /></td>
                <td><input type="text" value={fila.cantPeriferia} onChange={(e) => handleInputChange(index, 'cantPeriferia', e.target.value)} /></td>
                <td><input type="text" value={fila.vrEfectiva} onChange={(e) => handleInputChange(index, 'vrEfectiva', e.target.value)} /></td>
                <td><input type="text" value={fila.vrFallida} onChange={(e) => handleInputChange(index, 'vrFallida', e.target.value)} /></td>
                <td><input type="text" value={fila.vrPeriferia} onChange={(e) => handleInputChange(index, 'vrPeriferia', e.target.value)} /></td>
                <td>
                  <input type="text" value={formatearMoneda(fila.total)} readOnly style={{ textAlign: 'right' }} />
                </td>
                <button onClick={() => eliminarFila(index)} className="delete-row">Eliminar</button>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan="10" style={{ textAlign: 'right', fontWeight: 'bold', border:'none' }}>SUBTOTAL:</td>
              <td style={{ fontWeight: 'bold' }}>
                <input type="text" value={calcularSubtotal()} readOnly style={{ textAlign: 'right' }} />
              </td>
            </tr>
          </tfoot>
        </table>
        <button onClick={agregarFila} className="add-row">Agregar fila</button>
      </div><br />
    </>
  );
}

export default Tabla;
