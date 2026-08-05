import { ArrowRight, BadgeCheck, Briefcase, Globe, Landmark, FileText, IdCard, Users } from 'lucide-react'
import { Link } from 'react-router-dom'

const services = [
  {
    icon: Landmark,
    title: 'Visto D7',
    description: 'Para quem tem rendimentos estáveis sem precisar de trabalhar. Aposentados, investidores com renda de aluguéis, dividendos ou pensões.',
    items: ['NIF português e conta bancária', 'Comprovativo de morada', 'Seguro de saúde', 'Caminho para cidadania após 5 anos'],
    time: '3 a 6 meses',
  },
  {
    icon: Globe,
    title: 'Visto D8',
    description: 'Para quem trabalha remotamente para empresas fora de Portugal. Freelancers, nómadas digitais e trabalhadores remotos.',
    items: ['Comprovativo de trabalho remoto', 'NIF e conta bancária', 'Residência temporária renovável', 'Beneficia de regime fiscal favorável'],
    time: '2 a 4 meses',
  },
  {
    icon: Briefcase,
    title: 'Visto D2',
    description: 'Para quem quer abrir ou investir num negócio em Portugal. Empreendedores, startups e investidores.',
    items: ['Plano de negócio viável', 'Comprovativo de meios financeiros', 'NIF e registo de atividade', 'Residência para si e família'],
    time: '4 a 8 meses',
  },
  {
    icon: FileText,
    title: 'Visto de Trabalho',
    description: 'Para entrar em Portugal e procurar emprego legalmente. Profissionais qualificados que querem trabalhar em Portugal.',
    items: ['Qualificações demonstráveis', 'Registo criminal limpo', 'Permite procurar emprego', 'Após contrato, muda para visto de trabalho'],
    time: 'Até 180 dias',
  },
  {
    icon: IdCard,
    title: 'Cidadania Portuguesa',
    description: 'Para brasileiros com vínculo legal a Portugal. Ascendência portuguesa ou 5 anos de residência legal.',
    items: ['Conhecimento básico de português (A2)', 'Passaporte português', 'Dupla nacionalidade permitida', 'Livre circulação na UE'],
    time: '12 a 36 meses',
  },
  {
    icon: Users,
    title: 'Reagrupamento Familiar',
    description: 'Para trazer a sua família para Portugal. Cônjuge, filhos menores e ascendentes a cargo.',
    items: ['Vínculo familiar comprovado', 'Autorização de residência', 'Acesso ao SNS', 'Autorização de trabalho'],
    time: '2 a 4 meses',
  },
]

export default function Services() {
  return (
    <section id="services" className="bg-white py-20">
      <div className="container-x">
        <div className="text-center">
          <span className="eyebrow">Serviços</span>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-ink-900 sm:text-4xl">
            Vistos pensados para brasileiros
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-ink-600">
            Cada visto tem um perfil ideal. Veja qual se encaixa na sua história.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group card p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-gold-500/25"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink-900 text-gold-400 transition-colors group-hover:bg-gold-500 group-hover:text-ink-950">
                <service.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-serif text-xl text-ink-900">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">{service.description}</p>
              <ul className="mt-4 space-y-2">
                {service.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-ink-700">
                    <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs text-ink-400">Prazo: {service.time}</span>
                <Link
                  to="/contato"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-gold-600"
                >
                  Saiba mais <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
