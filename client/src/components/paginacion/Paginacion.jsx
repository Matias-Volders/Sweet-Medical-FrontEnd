import "./Paginacion.css";

const Paginacion = ({currentPage, totalPaginas, onPageChange}) => {
    return (

        <div className="paginacion">
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
            >
                ←
            </button>

            {Array.from({length: totalPaginas}, (_, i) => i + 1).map((num) =>
                <button
                key={num}
                onClick = {() => onPageChange(num) }
                className={ num === currentPage ? "active" : "" }
                >
                    {num}
                </button>
            )}

            <button
                 onClick={() => onPageChange(currentPage + 1)}
                 disabled={currentPage === totalPaginas}
                 >
                    →
            </button>
            <span>Pagina {currentPage} de {totalPaginas}</span>
        </div>
    );
};

export default Paginacion;
