import { useEffect, useState } from "react";
import { fetchFlats } from "../../api/fetchFlats";
import Card from "../../components/card/Card";

const Flats = () => {
    const [flats, setFlats] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);

    useEffect(() => {
        fetchFlats("Bangalore", null, 1, null)
            .then((data) => {
                setFlats(data);
                setHasMore(data && data.length > 0);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    const loadMore = () => {
        setLoadingMore(true);
        fetchFlats("Bangalore", null, page + 1, null)
            .then((data) => {
                if (data && data.length > 0) {
                    setFlats((prev) => [...prev, ...data]);
                    setPage((prev) => prev + 1);
                } else {
                    setHasMore(false);
                }
                setLoadingMore(false);
            })
            .catch(() => setLoadingMore(false));
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="px-2 md:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {flats.map((item) => (
                    <Card key={item.id} {...item} />
                ))}
            </div>
            {hasMore && flats.length > 0 && (
                <div className="flex justify-center mt-6 pb-8">
                    <button
                        onClick={loadMore}
                        className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:opacity-50"
                        disabled={loadingMore}
                    >
                        {loadingMore ? "Loading..." : "Load More"}
                    </button>
                </div>
            )}
        </div>
    );
};

export default Flats;
