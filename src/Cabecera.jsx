import Logo from '/logo.png'

function Cabecera(){
    return(
        <>
            {/* #region cabecera */}
            <div className="cabecera">
            <img src={Logo} className="logo" alt="Vite logo" />
            <hr className='green' />
            <hr className='red' />
            <hr className='yellow' />
            </div>
            {/* #endregion cabecera */}
        </>
    )
}

export default Cabecera