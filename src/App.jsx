import Cabecera from './Cabecera'
import Tabla from './Tabla'
import Data from './Data'
import Ads from './Ads'
import DataFinal from './DataFinal'
import Footer from './Footer'
import { useState } from 'react'
import './App.css'

function App() {
  // Estado de las filas (ahora en App)
  const [filas, setFilas] = useState([
    {
      dd: '',
      mm: '',
      aaaa: '',
      servicio: '',
      cantEfectiva: '',
      cantFallida: '',
      cantPeriferia: '',
      vrEfectiva: 0,
      vrFallida: 0,
      vrPeriferia: 0,
      total: 0
    }
  ]);

  const [formData, setFormData] = useState({
    nombre: '',
    documento: '',
    lugarExpedicion: '',
    total: '',
  });

  // Función para formatear moneda (podría estar en un utils)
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
  }

  

  const handleDataChange = (campo, valor) => {
    setFormData(prev => ({ ...prev, [campo]: valor }));
  };

  return (
    <>
      <Ads n={1} />
      <div className="App">
        <Cabecera />
        <Data formData={formData} onDataChange={handleDataChange} subtotal={calcularSubtotal()}/>
        <Tabla filas={filas} setFilas={setFilas} />
        <DataFinal formData={formData} onDataChange={handleDataChange} />
        <Footer />
      </div>
      <Ads n={2} />
    </>
  )
}

export default App