// A grey box. Example: <Skeleton height={20} width="60%" />
function Skeleton({ height = 16, width = '100%', style }) {
    return <div className="skeleton" style={{ height, width, marginBottom: 12, ...style }} />;
}

// Several grey text lines
export function TextSkeleton({ lines = 6 }) {
    return (
        <div className="container" style={{ paddingTop: 30 }}>
            <Skeleton height={30} width="40%" style={{ marginBottom: 24 }} />
            {Array.from({ length: lines }).map((_, i) => (
                <Skeleton key={i} height={16} width={i === lines - 1 ? '60%' : '100%'} />
            ))}
        </div>
    );
}

// Placeholder shaped like an event card
export function EventCardSkeleton() {
    return (
        <div className="col-lg-4 col-md-4 col-sm-3">
            <div className="alumnieventsinner">
                <Skeleton height={200} style={{ borderRadius: 0 }} />
                <div style={{ padding: 15 }}>
                    <Skeleton height={22} width="80%" />
                    <Skeleton height={14} width="35%" />
                </div>
            </div>
        </div>
    );
}

export default Skeleton;