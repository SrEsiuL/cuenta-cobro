function Data({ formData, onDataChange, subtotal }) {
  return (
    <>
      <div className="date">
        <p>Ciudad:</p>
        <input type="text" placeholder='Ciudad' style={{width:'40%'}}/>
        <p>Fecha:</p>
        <input type="date" placeholder='Fecha' style={{width:'40%'}}/> 
      </div>

      <div className="info">
        <p>CUENTA DE COBRO No.
        <input type="text" /><br />
        LLEGUE EXPRESS SAS<br />
        NIT. 901743443-6<br />
        DEBE A:</p>
      </div>
      <br />

      <div className="more-info">
        <p style={{width:'100%'}}>
          <input type="text" placeholder='nombre' style={{width:'90%'}} className='nombre' 
            value={formData.nombre}
            onChange={(e) => onDataChange('nombre', e.target.value)} />
          <br />
          CC:<input type="text" placeholder='cédula' style={{width:'40%'}} className='cc' 
            value={formData.documento} 
            onChange={(e) => onDataChange('documento', e.target.value)} />
          expedida en:
          <input type="text" placeholder='lugar de expedición' style={{width:'40%'}} className='lugar' 
            value={formData.lugarExpedicion} 
            onChange={(e) => onDataChange('lugarExpedicion', e.target.value)} />
          <br />
          La suma de<input type="text" className='valor' style={{width:'40%'}} value={subtotal} readOnly />
          por concepto de <input type="text" placeholder='concepto' style={{width:'34%'}} className='concepto'/>
        </p>
      </div>
    </>
  );
}

export default Data;