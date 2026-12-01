import type { Personagem } from "../types/personagens.types"

export function Card({ name, height, gender, number }: Personagem) {
    return (
        <div className="">
            <div className="bg-[#0b111e] border border-[#144743] rounded-xl overflow-hidden shadow-md">

                <div className="bg-[#0e2d2d] px-4 py-2 border-b border-[#144743]">
                    <p className="text-xs font-mono font-bold text-[#34d399]">
                        {number}
                    </p>
                </div>

                <div className="p-4">
                    <p className="text-lg font-semibold text-neutral-100 mb-2">
                        {name}
                    </p>
                    <div className="text-sm text-neutral-400 space-y-1">
                        <p>Altura: <span className="text-neutral-200">{height}</span></p>
                        <p>Gênero: <span className="text-neutral-200">{gender}</span></p>
                    </div>
                </div>

            </div>
        </div>
    )
}