import { useQuery } from "@tanstack/react-query";
import { people } from "../services/index";

export function usePerson() {
    return useQuery({
        queryKey: ["peopleStarWars"],
        queryFn: people,
    });
}
