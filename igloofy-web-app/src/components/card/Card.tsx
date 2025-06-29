import React, { useState } from "react";

interface Address {
    street?: string;
    landmark?: string;
    locality?: string;
    city?: string;
    [key: string]: any;
}

interface Money {
    amount?: number;
    currency?: string;
}

interface CardProps {
    title?: string;
    availability?: string;
    address?: Address;
    rent?: Money;
    furnish?: string;
    contacts?: string[];
    images?: string[];
    parking?: string | number;
    bathroom?: string | number;
    bedroom?: string | number;
}

function getFurnishLabel(type?: string) {
    switch (type) {
        case "FULLY_FURNISHED":
            return "Fully Furnished";
        case "SEMI_FURNISHED":
            return "Semi Furnished";
        case "UNFURNISHED":
            return "Unfurnished";
        default:
            return "";
    }
}

function capitalize(str?: string) {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

const Card: React.FC<CardProps> = ({
    title,
    availability,
    address,
    rent,
    furnish,
    contacts,
    images,
    parking,
    bathroom,
    bedroom,
}) => {
    const [currentImage, setCurrentImage] = useState(0);
    const hasImages = images && images.length > 0;
    const fallback =
        "https://images.unsplash.com/photo-1613545325278-f24b0cae1224?ixlib=rb-1.2.1&auto=format&fit=crop&w=1770&q=80";

    const handlePrev = (e: React.MouseEvent) => {
        e.preventDefault();
        setCurrentImage((prev) =>
            prev === 0 ? (images?.length ?? 1) - 1 : prev - 1
        );
    };

    const handleNext = (e: React.MouseEvent) => {
        e.preventDefault();
        setCurrentImage((prev) =>
            prev === (images?.length ?? 1) - 1 ? 0 : prev + 1
        );
    };

    return (
        <a href="#" className="block rounded-lg p-4 shadow-xs shadow-indigo-100 bg-white">
            <div className="relative">
                <img
                    alt=""
                    src={hasImages ? images![currentImage] : fallback}
                    className="h-56 w-full rounded-md object-cover"
                />
                {hasImages && images!.length > 1 && (
                    <>
                        <button
                            onClick={handlePrev}
                            className="absolute top-1/2 left-2 -translate-y-1/2 bg-white/70 rounded-full p-1 shadow hover:bg-white"
                            aria-label="Previous image"
                        >
                            &#8592;
                        </button>
                        <button
                            onClick={handleNext}
                            className="absolute top-1/2 right-2 -translate-y-1/2 bg-white/70 rounded-full p-1 shadow hover:bg-white"
                            aria-label="Next image"
                        >
                            &#8594;
                        </button>
                        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                            {images!.map((_, idx) => (
                                <span
                                    key={idx}
                                    className={`inline-block w-2 h-2 rounded-full ${
                                        idx === currentImage
                                            ? "bg-indigo-600"
                                            : "bg-gray-300"
                                    }`}
                                />
                            ))}
                        </div>
                    </>
                )}
            </div>

            <div className="mt-2">
                <dl>
                    {rent && rent.amount && rent.currency && (
                        <div>
                            <dt className="sr-only">Price</dt>
                            <dd className="text-sm text-gray-500">
                                {`${rent.amount} ${rent.currency}`}
                            </dd>
                        </div>
                    )}

                    {address && (address.street || address.locality || address.city) && (
                        <div>
                            <dt className="sr-only">Address</dt>
                            <dd className="font-medium">
                                {[
                                    address.street,
                                    address.locality,
                                    address.city,
                                ]
                                    .filter(Boolean)
                                    .map(capitalize)
                                    .join(", ")}
                            </dd>
                        </div>
                    )}

                    {availability && (
                        <div>
                            <dt className="sr-only">Availability</dt>
                            <dd className="text-xs text-green-700 font-semibold">
                                Available from: {availability}
                            </dd>
                        </div>
                    )}
                </dl>

                <div className="mt-6 flex flex-col sm:flex-row flex-wrap items-start gap-4 text-xs">
                    {typeof parking !== "undefined" && parking !== null && (
                        <div className="sm:inline-flex sm:shrink-0 sm:items-center sm:gap-2">
                            {/* Parking Icon */}
                            <svg
                                className="size-4 text-indigo-700"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"
                                />
                            </svg>
                            <div className="mt-1.5 sm:mt-0">
                                <p className="text-gray-500">Parking</p>
                                <p className="font-medium">{parking}</p>
                            </div>
                        </div>
                    )}

                    {typeof bathroom !== "undefined" && bathroom !== null && (
                        <div className="sm:inline-flex sm:shrink-0 sm:items-center sm:gap-2">
                            {/* Bathroom Icon */}
                            <svg
                                className="size-4 text-indigo-700"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                                />
                            </svg>
                            <div className="mt-1.5 sm:mt-0">
                                <p className="text-gray-500">Bathroom</p>
                                <p className="font-medium">{bathroom}</p>
                            </div>
                        </div>
                    )}

                    {typeof bedroom !== "undefined" && bedroom !== null && (
                        <div className="sm:inline-flex sm:shrink-0 sm:items-center sm:gap-2">
                            {/* Bedroom Icon */}
                            <svg
                                className="size-4 text-indigo-700"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                                />
                            </svg>
                            <div className="mt-1.5 sm:mt-0">
                                <p className="text-gray-500">Bedroom</p>
                                <p className="font-medium">{bedroom}</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </a>
    );
};

export default Card;
