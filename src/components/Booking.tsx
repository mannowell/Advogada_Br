import { Calendar, CreditCard, Wallet, Landmark, BanknoteIcon } from 'lucide-react'

const paymentMethods = [
  { icon: CreditCard, label: 'Cartão de Crédito Brasileiro', detail: 'parcelado' },
  { icon: BanknoteIcon, label: 'Transferência Bancária Brasil', detail: 'Pix' },
  { icon: Wallet, label: 'Boleto Bancário', detail: 'Vence em 3 dias' },
  { icon: CreditCard, label: 'Cartão Internacional', detail: 'Stripe' },
  { icon: Landmark, label: 'Transferência IBAN', detail: 'N26 / Revolut / Millennium' },
]

export default function Booking() {
  return (
    <section id="contact" className="bg-white py-20">
      <div className="container-x max-w-2xl">
        <div className="text-center">
          <span className="eyebrow">Agende sua Consulta</span>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-ink-900 sm:text-4xl">
            Pronto para dar o primeiro passo?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-ink-600">
            Agende uma consulta ou fale agora mesmo no WhatsApp. Respondemos em minutos.
          </p>
        </div>

        <div className="card overflow-hidden p-6 sm:p-8 mt-10">
          {/* Step 1: Service Selection */}
          <div>
            <div className="mb-4 flex items-center justify-between">
              <span className="label-field">Tipo de Consulta</span>
              <span className="text-xs text-ink-400">Passo 1 de 3</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { label: 'Consulta de Avaliação', desc: 'Análise completa do seu perfil', price: '€150' },
                { label: 'Revisão de Processo', desc: 'Já iniciou? Nós revisamos', price: '€200' },
                { label: 'Consultoria Familiar', desc: 'Para toda a família', price: '€250' },
                { label: 'Pack Cidadania', desc: 'Processo completo', price: '€500' },
              ].map((item) => (
                <button
                  key={item.label}
                  className="flex items-start gap-4 rounded-xl border border-ink-200 p-4 text-left transition-all hover:border-gold-400"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-100 text-gold-600">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-serif text-base font-semibold text-ink-900">{item.label}</p>
                    <p className="text-xs text-ink-500">{item.desc}</p>
                    <p className="mt-1 text-sm font-semibold text-gold-600">{item.price}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Calendar (simplified) */}
          <div className="mt-8 border-t border-ink-100 pt-6">
            <span className="label-field">Escolha o melhor dia e hora para si</span>
            <p className="text-xs text-ink-400 mb-4">Domingos e dias passados não estão disponíveis.</p>
            <div className="rounded-xl border border-ink-200 bg-ink-50 p-6 text-center">
              <p className="text-sm text-ink-500 mb-4">Calendário interativo — selecione uma data</p>
              <div className="grid grid-cols-7 gap-1">
                {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map((d) => (
                  <div key={d} className="py-1 text-xs font-semibold text-ink-400">{d}</div>
                ))}
                {Array.from({ length: 35 }).map((_, i) => (
                  <div
                    key={i}
                    className={`rounded-lg py-2 text-sm transition-colors ${
                      i >= 2 && i <= 20
                        ? 'cursor-pointer hover:bg-gold-100 hover:text-gold-800'
                        : 'text-ink-200'
                    } ${i === 5 ? 'bg-gold-500 text-white' : ''}`}
                  >
                    {i + 1}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="mt-8 border-t border-ink-100 pt-6">
            <span className="label-field">Pagamento em segundos</span>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {paymentMethods.map((method) => (
                <div
                  key={method.label}
                  className="flex items-center gap-3 rounded-lg border border-ink-200 p-3 transition-colors hover:border-gold-400"
                >
                  <method.icon className="h-5 w-5 shrink-0 text-gold-600" />
                  <div>
                    <p className="text-sm font-medium text-ink-900">{method.label}</p>
                    <p className="text-xs text-ink-400">{method.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-8 flex flex-col gap-3">
            <button
              className="btn-primary w-full"
              onClick={() =>
                window.open(
                  `https://wa.me/351917666929?text=${encodeURIComponent('Olá Dra. Ana! 👋 Quero agendar uma consulta. Pode ajudar-me?')}`,
                  '_blank'
                )
              }
            >
              <Calendar className="h-4 w-4" /> Agendar Consulta
            </button>
            <a
              href="https://wa.me/351917666929"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp w-full inline-flex justify-center"
            >
              Prefiro falar no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
