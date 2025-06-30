import axios from "axios";
import { API_DOMAIN } from "./constants";

const URL = `${API_DOMAIN}/rh/v1/flatlet/`;

export const fetchFlats = async (
    cityId: string,
    locality: string | null = null,
    page: number,
    sort: string | null = null
) => {
    try {
        const params: Record<string, any> = { page };
        if (sort) {
            params.sort = sort;
        } else {
            params.sort = "-createdAt"; // Default sort order
        }
        if (locality) {
            params.locality = locality;
        }
        params.size = 10;
        const response = await axios.get(`${URL}${cityId}`, { params });
        return response.data;
    } catch (error) {
        console.error("Error fetching flats:", error);
        throw error;
    }
};
