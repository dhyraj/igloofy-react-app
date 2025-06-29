import React from "react";

interface Money {
    amount?: number;
    currency?: string;
    [key: string]: any;
}

interface FlatmateCardProps {
    availability?: string;
    rent?: Money;
    furnish?: string; // <-- Accept as string
    contacts?: string[];
    images?: string[];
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
            return "N/A";
    }
}

const FlatmateCard: React.FC<FlatmateCardProps> = ({
    availability,
    rent,
    furnish,
    contacts,
    images,
}) => (
    <div className="bg-white shadow rounded p-4 flex flex-col gap-2">
        <div>
            <span className="font-semibold">Availability:</span>{" "}
            {availability || "N/A"}
        </div>
        <div>
            <span className="font-semibold">Rent:</span>{" "}
            {rent ? `${rent.amount} ${rent.currency}` : "N/A"}
        </div>
        <div>
            <span className="font-semibold">Furnishing:</span>{" "}
            {getFurnishLabel(furnish)}
        </div>
        <div>
            <span className="font-semibold">Contacts:</span>{" "}
            {contacts && contacts.length > 0 ? contacts.join(", ") : "N/A"}
        </div>
        <div className="flex items-center">
            {images && images.length > 0 ? (
                images.map((img, idx) => (
                    <img
                        key={idx}
                        src={img}
                        alt="flatmate"
                        className="inline-block w-12 h-12 object-cover mr-2 rounded"
                    />
                ))
            ) : (
                <span className="text-gray-400">No images</span>
            )}
        </div>
    </div>
);

export default FlatmateCard;
