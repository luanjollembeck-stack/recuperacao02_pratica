import { api } from "../api/API.starwars";

export async function people(): Promise<any[]> {
    const response = await api.get<any[]>("/people");
    return response.data;
}