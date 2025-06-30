import { useEffect, useState } from "react";
import { fetchFlatmates } from "../../api/fetchFlatmates";
import Loading from "../../components/logo/Loading";
import Card from "../../components/card/Card";

const Flatmates = () => {
    const [flatmates, setFlatmates] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);

    useEffect(() => {
        setLoading(true);
        fetchFlatmates("Bengaluru", null, 1, null)
            .then((data) => {
                setFlatmates(data);
                setHasMore(data && data.length > 0);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    const loadMore = () => {
        setLoadingMore(true);
        fetchFlatmates("Bengaluru", null, page + 1, null)
            .then((data) => {
                if (data && data.length > 0) {
                    setFlatmates((prev) => [...prev, ...data]);
                    setPage((prev) => prev + 1);
                } else {
                    setHasMore(false);
                }
                setLoadingMore(false);
            })
            .catch(() => setLoadingMore(false));
    };

    if (loading) return <Loading />;

    return (
        <div className="px-2 md:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {flatmates.map((item) => (
                    <Card key={item.id} {...item} />
                ))}
            </div>
            {hasMore && (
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

export default Flatmates;
