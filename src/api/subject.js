import { API_URL } from "../constants";

export const fetchActiveSubjects = async () => {
    try {
        const response = await fetch(`${API_URL}/subjects`);

        if (!response.ok) throw new Error("Failed to load platform disciplines.");

        const json = await response.json();
        return json.data.subjects;
    } catch (err) {
        console.error("API Error", err);
        return [];
    }
}