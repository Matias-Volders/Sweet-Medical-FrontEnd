import "./Paginacion.css";

const Paginacion = ({currentPage, totalPaginas, onPageChange}) => {
    return (

        <div className="paginacion" role="navigation" aria-label="Paginación">
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                aria-label="Página anterior"
            >
                ←
            </button>

            {Array.from({length: totalPaginas}, (_, i) => i + 1).map((num) =>
                <button
                key={num}
                onClick = {() => onPageChange(num) }
                className={ num === currentPage ? "active" : "" }
                aria-label={`Página ${num}`}
                aria-current={num === currentPage ? "page" : undefined}
                >
                    {num}
                </button>
            )}

            <button
                 onClick={() => onPageChange(currentPage + 1)}
                 disabled={currentPage === totalPaginas}
                 aria-label="Página siguiente"
                 >
                    →
            </button>
            <span aria-live="polite">Pagina {currentPage} de {totalPaginas}</span>
        </div>
    );
};

export default Paginacion;
