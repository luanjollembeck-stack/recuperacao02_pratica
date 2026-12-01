import { Card } from "../components/cardsPeople"
import { usePerson } from "../hooks/usePerson"

export default function peoplePage() {

    const { data } = usePerson()

    console.log(data)

    return (
        <div>
            <section>

                <header className="w-full bg-[#0B0C16] text-white">

                    <nav className="h-12 px-4 md:px-8 flex items-center justify-between border-b border-white/10">

                        <h1 className="text-sm font-extrabold tracking-[0.2em]">
                            HANGAR <span className="text-cyan-400">42</span>
                        </h1>

                        <div className="flex gap-6 text-[10px] tracking-widest text-gray-400">
                            <a className="hover:text-white transition">
                                CATÁLOGO
                            </a>

                            <a className="hover:text-white transition">
                                CONSULTA DO BALCÃO
                            </a>
                        </div>

                    </nav>

                    <section className="px-4 md:px-8 pt-7 pb-5">

                        <div className="flex items-end justify-between gap-4">

                            <div>
                                <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
                                    Índice de personagens
                                </h2>

                                <p className="text-xs text-gray-400 mt-2">
                                    Altura e gênero para indicar a figura na escala certa.
                                </p>
                            </div>

                            <span className="text-[10px] font-mono font-bold text-emerald-400 whitespace-nowrap">
                                82 personagens
                            </span>

                        </div>

                        <div className="w-full h-px bg-gray-300 mt-5" />

                    </section>

                </header>
            </section>

            <section>
                <div className="grid grid-cols-4 gap-2">
                    {data?.map((person, index) => (
                        <Card
                            number={index + 1}
                            name={person.name}
                            height={person.height}
                            gender={person.gender}
                            key={index}
                        />
                    ))}
                </div>
            </section>
        </div>
    )
}