import { Card } from "../components/cardsPeople"
import { usePerson } from "../hooks/usePerson"

export default function peoplePage() {

    const { data } = usePerson()

    console.log(data)

    return (
        <div>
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
    )
}