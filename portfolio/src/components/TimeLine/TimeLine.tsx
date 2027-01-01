import { Reveal } from "@/components/ui/Reveal";

type MyJourney = {
    year: string,
    title: string,
    description: string
}
const myJourney: MyJourney[] = [
    {
        year: "2023",
        title: "Início da Formação em Informática no Médio",
        description: "iniciei o ensino médio técnico em Informática, despertando o meu interesse pela tecnologia e uma forte paixão por programação quando estudávamos lógica de programação usando a ferramenta Portugol Studios. E nesse ano ainda não possuía um telemóvel nem um computador próprio.",
    },
    {
        year: "2024",
        title: "Primeiros Passos na Programação e no Desenvolvimento Web",
        description: "No segundo ano (11.ª classe), tive os primeiros contactos com a Linguagem C. Quando consegui o meu próprio telemóvel, passei a estudar essa linguagem de forma autónoma. No final do ano, interessei-me pelo desenvolvimento web e iniciei os meus estudos de HTML por conta própria.",
    },
    {
        year: "2025",
        title: "Evolução no Desenvolvimento Web",
        description: "Continuei os estudos de HTML e comecei a aprender CSS e, posteriormente, JavaScript, desenvolvendo pequenos projetos web. Enquanto ainda estudava Linguagem C na escola, realizei também alguns exercícios práticos nessa linguagem. No entanto, o meu interesse estava cada vez mais direcionado para o desenvolvimento web. Comecei também a explorar ferramentas como Git e GitHub, bem como serviços de hospedagem e deploy, como Netlify e Vercel, aprendendo a publicar e manter os meus projetos acessíveis na internet.",
    },
    {
        year: "2026",
        title: "Projetos e Expansão dos Conhecimentos",
        description: "Desenvolvi projetos pessoais e escolares, incluindo o pré-projeto de um Sistema de Gestão de Notas, na 12.ª classe. Após adquirir o meu primeiro computador, comecei a desenvolver o meu portfólio profissional e aprofundei os meus conhecimentos em desenvolvimento web, iniciando também os estudos de React, Next.js, TypeScript, Tailwind CSS, Node.js, Express e APIs. E como essas competências permitiu-me desenvolver alguns projetos. Explorei um pouco de Redes de Computadores utilizando o Cisco Packet Tracer e tive uma experiência de estágio remoto na área de programação . ",
    }
]
export function TimeLine() {

    return (
        <section id="timeline"
            className="max-w-6xl mx-auto px-4 py-12 space-y-10 sm:px-6 sm:py-16 md:py-20">
            <Reveal>
                <h2 className="text-3xl font-bold mb-8 sm:text-4xl">Minha Jornada</h2>
            </Reveal>
            {myJourney.map((journey, index) => (
                <Reveal key={journey.year}>
                    <div className="relative pl-8 border-l-2 border-border">
                        <div
                            className={`absolute left-[-9px] top-1 rounded-full bg-accent ${index === myJourney.length - 1
                                    ? "w-5 h-5 ring-4 ring-accent/30"
                                    : "w-4 h-4"
                                }`}/>
                        <span className="text-accent font-mono text-sm">
                            {journey.year}
                        </span>

                        <h3 className="text-xl font-bold mt-1">
                            {journey.title}
                        </h3>

                        <p className="text-text-secondary mt-2">
                            {journey.description}
                        </p>
                    </div>
                </Reveal>
            ))}
        </section>
    )
}
