function DataFinal({ formData, onDataChange}){
    return (
        <>
            {/* #region datafinal */}
            <div className="datafinal">
            <p style={{width:'100%'}}>
                <b>
                Favor consignar a la cuenta No. <input type='text' style={{width:'40%'}} /> del banco <input type='text' style={{width:'20%'}} />,<br /> 
                a nombre de <input type='text' style={{width:'80%'}} value={formData.nombre} readOnly /> <br />
                No. Documento <input type='text' style={{width:'35%'}} value={formData.documento} readOnly /> de <input type='text' style={{width:'35%'}} value={formData.lugarExpedicion} readOnly /> <br />
                <br />
                <br />
                Firma: <input type='text' value={formData.nombre} readOnly/>
                </b>
            </p>
            </div>
            <div className="print">
                <button onClick={() => window.print()} className="bttnprint">Imprimir</button>
            </div>
            {/* #endregion datafinal*/}
        </>
    )
}

export default DataFinal;