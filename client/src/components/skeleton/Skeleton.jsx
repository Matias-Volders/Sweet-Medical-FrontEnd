import './Skeleton.css'
function Skeleton() {
    return (
        <div className="skeleton-card" aria-hidden="true">
            <div className="skeleton-title"></div>
            <div className="skeleton-badge"></div>
            <div className="skeleton-line"></div>
            <div className="skeleton-line short"></div>
            <div className="skeleton-button"></div>
        </div>
    );
}

export default Skeleton;