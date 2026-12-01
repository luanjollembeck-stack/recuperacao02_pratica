import type { Personagem } from "../types/personagens.types"

export function Card({ name, height, gender, number}: Personagem) {
    return(
        <div>
            <p>{number}</p>
            <p>{name}</p>
            <p>{height}</p>
            <p>{gender}</p>
        </div>
    )
}