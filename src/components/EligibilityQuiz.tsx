import { useState } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle, Send, Loader2 } from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:3010' : '')

const questions = [
  {
    id: 'income',
    question: 'Qual é a sua principal fonte de renda?',
    options: [
      { value: 'passive', label: 'Aposentadoria / pensão / aluguéis (renda passiva)' },
      { value: 'remote', label: 'Trabalho remoto / freelancer / nómada digital' },
      { value: 'business', label: 'Tenho empresa ou quero abrir negócio em Portugal' },
      { value: 'jobseek', label: 'Pretendo procurar emprego em Portugal' },
      { value: 'none', label: 'Ainda não tenho renda fixa' },
    ],
  },
  {
    id: 'amount',
    question: 'Qual o valor aproximado da sua renda mensal?',
    options: [
      { value: 'low', label: 'Até €1.000' },
      { value: 'mid', label: '€1.000 a €2.500' },
      { value: 'high', label: '€2.500 a €4.000' },
      { value: 'veryhigh', label: 'Acima de €4.000' },
      { value: 'variable', label: 'Varia mês a mês' },
    ],
  },
  {
    id: 'family',
    question: 'Vai migrar com família?',
    options: [
      { value: 'alone', label: 'Sozinho(a)' },
      { value: 'couple', label: 'Com cônjuge' },
      { value: 'children', label: 'Com cônjuge e filhos' },
      { value: 'alone_children', label: 'Só com os filhos' },
    ],
  },
  {
    id: 'ancestry',
    question: 'Tem ascendência portuguesa ou já vive legalmente em Portugal há tempo?',
    options: [
      { value: 'ancestry', label: 'Tenho ascendente português (pai/mãe/avó)' },
      { value: 'resident', label: 'Já vivo legalmente em Portugal' },
      { value: 'no', label: 'Não, é a minha primeira vez' },
    ],
  },
  {
    id: 'timing',
    question: 'Quando pretende mudar-se?',
    options: [
      { value: 'soon', label: 'Nos próximos 3 meses' },
      { value: 'medium', label: 'Em 3 a 6 meses' },
      { value: 'later', label: 'Mais de 6 meses' },
      { value: 'undecided', label: 'Ainda não decidi' },
    ],
  },
]

const results: Record<string, { title: string; description: string; details: string; time: string }> = {
  d7: {
    title: 'Visto D7 — Visto de Residência para Aposentados e Rentistas',
    description: 'Para quem tem rendimentos estáveis sem precisar de trabalhar.',
    details: 'Aposentados, investidores com renda de aluguéis, dividendos ou pensões.',
    time: '3 a 6 meses',
  },
  d8: {
    title: 'Visto D8 — Visto para Nómadas Digitais',
    description: 'Para quem trabalha remotamente para empresas fora de Portugal.',
    details: 'Freelancers, nómadas digitais e trabalhadores remotos.',
    time: '2 a 4 meses',
  },
  d2: {
    title: 'Visto D2 — Visto de Empreendedorismo',
    description: 'Para quem quer abrir ou investir num negócio em Portugal.',
    details: 'Empreendedores, startups e investidores com plano de negócio.',
    time: '4 a 8 meses',
  },
  jobseek: {
    title: 'Visto de Procura de Trabalho',
    description: 'Para entrar em Portugal e procurar emprego legalmente.',
    details: 'Profissionais qualificados que querem trabalhar em Portugal.',
    time: 'Até 180 dias',
  },
  citizenship: {
    title: 'Cidadania Portuguesa',
    description: 'Para brasileiros com vínculo legal a Portugal.',
    details: 'Ascendência portuguesa ou 5 anos de residência legal.',
    time: '12 a 36 meses',
  },
}

export default function EligibilityQuiz() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [result, setResult] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [started, setStarted] = useState(false)

  const selectOption = (value: string) => {
    const newAnswers = { ...answers, [questions[step].id]: value }
    setAnswers(newAnswers)

    if (step < questions.length - 1) {
      setStep(step + 1)
    } else {
      // Calculate result
      calculateResult(newAnswers)
    }
  }

  const calculateResult = (answers: Record<string, string>) => {
    if (answers.ancestry === 'ancestry') {
      setResult('citizenship')
    } else if (answers.income === 'passive') {
      setResult('d7')
    } else if (answers.income === 'remote') {
      setResult('d8')
    } else if (answers.income === 'business') {
      setResult('d2')
    } else if (answers.income === 'jobseek') {
      setResult('jobseek')
    } else {
      setResult('d7')
    }
  }

  const restart = () => {
    setStep(0)
    setAnswers({})
    setResult(null)
    setShowForm(false)
    setSent(false)
    setStarted(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!result) return
    setSending(true)

    // 1. Guardar o lead no painel da Dra. Ana
    try {
      await fetch(`${API_URL}/api/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: formData.name,
          email: formData.email,
          telefone: formData.phone,
          visto: results[result].title,
          respostas: answers,
        }),
      })
    } catch {
      // API offline — o WhatsApp continua a funcionar como alternativa
    }

    // 2. Abrir WhatsApp com a recomendação (bónus de conversão)
    const mensagem = [
      'Olá Dra. Ana! 👋 Fiz a triagem no site e recebi esta recomendação:',
      '',
      `*${results[result].title}*`,
      '',
      `Nome: ${formData.name}`,
      `Email: ${formData.email}`,
      formData.phone ? `Telefone/WhatsApp: ${formData.phone}` : '',
    ]
      .filter(Boolean)
      .join('\n')
    window.open(`https://wa.me/351917666929?text=${encodeURIComponent(mensagem)}`, '_blank')
    setSending(false)
    setSent(true)
  }

  // Intro screen
  if (!started) {
    return (
      <section id="quiz" className="bg-ink-50 py-24">
        <div className="container-x max-w-xl text-center">
          <span className="eyebrow">Triagem de Elegibilidade</span>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-ink-900 sm:text-4xl">
            Descubra o visto certo em 2 minutos
          </h2>
          <p className="mt-4 text-ink-600">
            Responda a algumas perguntas simples e receba uma recomendação personalizada.
          </p>
          <button onClick={() => setStarted(true)} className="btn-primary mt-8">
            Começar Triagem <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    )
  }

  // Result screen
  if (result && !showForm) {
    const r = results[result]
    return (
      <section id="quiz" className="bg-ink-50 py-16">
        <div className="container-x max-w-2xl">
          <div className="card overflow-hidden p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <span className="eyebrow">Triagem de elegibilidade concluída</span>
              <button onClick={restart} className="text-sm text-gold-600 hover:text-gold-700">
                Recomeçar
              </button>
            </div>

            <div className="mt-6 flex h-16 w-16 items-center justify-center rounded-full bg-sage-100 text-sage-600">
              <CheckCircle className="h-8 w-8" />
            </div>

            <h3 className="mt-5 font-serif text-2xl text-ink-900">A sua recomendação</h3>
            <p className="mt-2 text-sm text-ink-500">Com base nas suas respostas, o visto mais indicado é:</p>

            <div className="mt-5 rounded-2xl border border-gold-200 bg-gold-50 p-6">
              <p className="font-serif text-xl font-semibold text-gold-800">{r.title}</p>
              <p className="mt-2 text-sm text-ink-700">{r.description}</p>
              <p className="mt-1 text-sm text-ink-500">{r.details}</p>
              <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-700">
                <CheckCircle className="h-4 w-4" />
                Aprovação: {r.time}
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <button onClick={() => setShowForm(true)} className="btn-primary">
                Enviar para a Dra. Ana <Send className="h-4 w-4" />
              </button>
              <a
                href="https://wa.me/351917666929"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                Tirar dúvidas no WhatsApp
              </a>
            </div>
            <p className="mt-4 text-xs text-ink-400">
              Resultado meramente informativo. Consulte a Dra. Ana para uma avaliação completa do seu caso.
            </p>
          </div>
        </div>
      </section>
    )
  }

  // Contact form after result
  if (result && showForm) {
    if (sent) {
      return (
        <section id="quiz" className="bg-ink-50 py-16">
          <div className="container-x max-w-xl text-center">
            <div className="card p-8">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sage-100 text-sage-600 animate-scale-in">
                <CheckCircle className="h-8 w-8" />
              </div>
              <h3 className="mt-5 font-serif text-2xl text-ink-900">Recomendação enviada!</h3>
              <p className="mt-2 text-ink-600">
                A Dra. Ana recebeu o seu resultado e entrará em contacto em breve.
              </p>
              <button onClick={restart} className="btn-ghost mt-6">
                Fazer nova triagem
              </button>
            </div>
          </div>
        </section>
      )
    }

    return (
      <section id="quiz" className="bg-ink-50 py-16">
        <div className="container-x max-w-xl">
          <div className="card p-6 sm:p-8">
            <button onClick={() => setShowForm(false)} className="flex items-center gap-1 text-sm text-ink-500 hover:text-ink-900">
              <ArrowLeft className="h-4 w-4" /> Voltar ao resultado
            </button>

            <div className="mb-6 flex items-center justify-between">
              <span className="eyebrow">Onde enviamos o seu resultado?</span>
            </div>
            <p className="text-sm text-ink-500 mb-6">
              Receba a sua recomendação e fale diretamente com a Dra. Ana.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="label-field">Nome</label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="Seu nome completo"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="label-field">Email</label>
                <input
                  type="email"
                  className="input-field"
                  placeholder="seu@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="label-field">Telefone / WhatsApp</label>
                <input
                  type="tel"
                  className="input-field"
                  placeholder="+351 912 345 678"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
              <button
                type="submit"
                disabled={sending}
                className="btn-primary mt-6 w-full"
              >
                {sending ? (
                  <><Loader2 className="h-4 w-4 animate-spin" /> Enviando...</>
                ) : (
                  <><Send className="h-4 w-4" /> Ver meu resultado</>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>
    )
  }

  // Questions
  const question = questions[step]
  return (
    <section id="quiz" className="bg-ink-50 py-16">
      <div className="container-x max-w-2xl">
        <div className="card overflow-hidden p-6 sm:p-8">
          {/* Progress */}
          <div className="mb-2 flex items-center justify-between text-xs font-medium text-ink-500">
            <span>Passo {step + 1} de {questions.length}</span>
            <span>{Math.round(((step + 1) / questions.length) * 100)}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-ink-100">
            <div
              className="h-full rounded-full bg-gold-500 transition-all duration-500"
              style={{ width: `${((step + 1) / questions.length) * 100}%` }}
            />
          </div>

          <div className="mt-6 animate-fade-in">
            <h3 className="font-serif text-2xl text-ink-900">{question.question}</h3>
          </div>

          <div className="mt-5 space-y-3">
            {question.options.map((option) => (
              <button
                key={option.value}
                onClick={() => selectOption(option.value)}
                className="w-full rounded-xl border border-ink-200 px-4 py-4 text-left text-sm font-medium text-ink-700 transition-all hover:border-gold-400 hover:bg-gold-50 hover:text-gold-800"
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
