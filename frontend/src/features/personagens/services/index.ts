import { api } from "../api/API.starwars";
// import type { any } from "../types/position.types";

export async function people(): Promise<any[]> {
    const response = await api.get<any[]>("/people");
    return response.data;
}