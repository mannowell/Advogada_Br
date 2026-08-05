import { useState, useEffect, useCallback } from 'react'
import { ShieldCheck, LogOut, Trash2, CheckCircle, Clock, Users, CalendarCheck, RefreshCw } from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:3010' : '')

interface Lead {
  id: string
  nome: string
  email: string
  telefone: string
  visto: string
  respostas: Record<string, string>
  criadoEm: string
}

interface Agendamento {
  id: string
  nome: string
  email: string
  telefone: string
  tipoConsulta: string
  data: string
  hora: string
  metodoPagamento: string
  valor: number
  statusPagamento: 'pendente' | 'pago'
  criadoEm: string
}

function formatarData(iso: string) {
  if (!iso) return '—'
  const d = new Date(iso)
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })
}

function LoginView({ onLogin }: { onLogin: (token: string) => void }) {
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [loading, setLoading] = useState(false)

  const entrar = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setErro('')
    try {
      const r = await fetch(`${API_URL}/api/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ senha }),
      })
      if (!r.ok) throw new Error('senha')
      const data = await r.json()
      onLogin(data.token)
    } catch {
      setErro('Senha incorreta. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-ink-50 py-20">
      <div className="container-x max-w-md">
        <div className="card p-8">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-ink-900 text-gold-400">
            <ShieldCheck className="h-7 w-7" />
          </div>
          <h2 className="mt-4 text-center font-serif text-2xl font-semibold text-ink-900">Painel da Dra. Ana</h2>
          <p className="mt-1 text-center text-sm text-ink-500">Acesso restrito — triagens, agendamentos e pagamentos.</p>

          <form onSubmit={entrar} className="mt-6 space-y-4">
            <div>
              <label className="label-field">Senha de acesso</label>
              <input
                type="password"
                className="input-field"
                placeholder="••••••••"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                required
              />
            </div>
            {erro && <p className="text-sm text-red-600">{erro}</p>}
            <button type="submit" disabled={loading} className="btn-primary w-full">
              {loading ? 'Entrando...' : 'Entrar'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default function AdminPage() {
  const [token, setToken] = useState<string | null>(() => sessionStorage.getItem('adminToken'))
  const [leads, setLeads] = useState<Lead[]>([])
  const [agendamentos, setAgendamentos] = useState<Agendamento[]>([])
  const [aba, setAba] = useState<'triagens' | 'agendamentos'>('triagens')
  const [erro, setErro] = useState('')

  const carregar = useCallback(async () => {
    if (!token) return
    try {
      const headers = { 'x-admin-token': token }
      const [r1, r2] = await Promise.all([
        fetch(`${API_URL}/api/leads`, { headers }),
        fetch(`${API_URL}/api/agendamentos`, { headers }),
      ])
      if (r1.status === 401 || r2.status === 401) {
        sessionStorage.removeItem('adminToken')
        setToken(null)
        return
      }
      setLeads(await r1.json())
      setAgendamentos(await r2.json())
    } catch {
      setErro('Não foi possível ligar à API. Verifica o túnel da porta 3010.')
    }
  }, [token])

  useEffect(() => {
    carregar()
  }, [carregar])

  const fazerLogin = (novoToken: string) => {
    sessionStorage.setItem('adminToken', novoToken)
    setToken(novoToken)
  }

  const sair = () => {
    sessionStorage.removeItem('adminToken')
    setToken(null)
  }

  const apagarLead = async (id: string) => {
    await fetch(`${API_URL}/api/leads/${id}`, { method: 'DELETE', headers: { 'x-admin-token': token! } })
    setLeads(leads.filter((l) => l.id !== id))
  }

  const mudarPagamento = async (a: Agendamento) => {
    const novoStatus = a.statusPagamento === 'pago' ? 'pendente' : 'pago'
    await fetch(`${API_URL}/api/agendamentos/${a.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', 'x-admin-token': token! },
      body: JSON.stringify({ statusPagamento: novoStatus }),
    })
    setAgendamentos(agendamentos.map((x) => (x.id === a.id ? { ...x, statusPagamento: novoStatus } : x)))
  }

  const apagarAgendamento = async (id: string) => {
    await fetch(`${API_URL}/api/agendamentos/${id}`, { method: 'DELETE', headers: { 'x-admin-token': token! } })
    setAgendamentos(agendamentos.filter((x) => x.id !== id))
  }

  if (!token) return <LoginView onLogin={fazerLogin} />

  const pendentes = agendamentos.filter((a) => a.statusPagamento === 'pendente').length

  return (
    <section className="bg-ink-50 py-16">
      <div className="container-x max-w-4xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="eyebrow">Painel Admin</span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-ink-900">Bem-vinda, Dra. Ana 👋</h2>
          </div>
          <div className="flex gap-2">
            <button onClick={carregar} className="btn-ghost !py-2 !px-4 text-sm">
              <RefreshCw className="h-4 w-4" /> Atualizar
            </button>
            <button onClick={sair} className="btn-ghost !py-2 !px-4 text-sm">
              <LogOut className="h-4 w-4" /> Sair
            </button>
          </div>
        </div>

        {erro && <p className="mt-4 rounded-xl bg-red-50 p-4 text-sm text-red-700">{erro}</p>}

        {/* Stats */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="card flex items-center gap-4 p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-100 text-gold-600">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <p className="font-serif text-2xl font-semibold text-ink-900">{leads.length}</p>
              <p className="text-xs text-ink-500">Triagens recebidas</p>
            </div>
          </div>
          <div className="card flex items-center gap-4 p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sage-100 text-sage-600">
              <CalendarCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="font-serif text-2xl font-semibold text-ink-900">{agendamentos.length}</p>
              <p className="text-xs text-ink-500">Agendamentos</p>
            </div>
          </div>
          <div className="card flex items-center gap-4 p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <p className="font-serif text-2xl font-semibold text-ink-900">{pendentes}</p>
              <p className="text-xs text-ink-500">Pagamentos pendentes</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex gap-2">
          <button
            onClick={() => setAba('triagens')}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
              aba === 'triagens' ? 'bg-ink-900 text-white' : 'bg-white text-ink-600 hover:bg-ink-100'
            }`}
          >
            Triagens ({leads.length})
          </button>
          <button
            onClick={() => setAba('agendamentos')}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
              aba === 'agendamentos' ? 'bg-ink-900 text-white' : 'bg-white text-ink-600 hover:bg-ink-100'
            }`}
          >
            Agendamentos ({agendamentos.length})
          </button>
        </div>

        {/* Triagens */}
        {aba === 'triagens' && (
          <div className="card mt-4 divide-y divide-ink-100 overflow-hidden">
            {leads.length === 0 && <p className="p-6 text-sm text-ink-500">Ainda não há triagens recebidas.</p>}
            {leads.map((l) => (
              <div key={l.id} className="flex flex-wrap items-start justify-between gap-3 p-5">
                <div>
                  <p className="font-semibold text-ink-900">{l.nome}</p>
                  <p className="text-sm text-ink-500">
                    {l.email} {l.telefone && `· ${l.telefone}`}
                  </p>
                  {l.visto && (
                    <p className="mt-1 inline-flex rounded-full bg-gold-100 px-2.5 py-0.5 text-xs font-semibold text-gold-700">
                      {l.visto}
                    </p>
                  )}
                  <p className="mt-1 text-xs text-ink-400">Recebida em {formatarData(l.criadoEm)}</p>
                </div>
                <button
                  onClick={() => apagarLead(l.id)}
                  className="rounded-full p-2 text-ink-400 transition-colors hover:bg-red-50 hover:text-red-600"
                  title="Apagar"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Agendamentos */}
        {aba === 'agendamentos' && (
          <div className="card mt-4 divide-y divide-ink-100 overflow-hidden">
            {agendamentos.length === 0 && <p className="p-6 text-sm text-ink-500">Ainda não há agendamentos.</p>}
            {agendamentos.map((a) => (
              <div key={a.id} className="flex flex-wrap items-start justify-between gap-3 p-5">
                <div>
                  <p className="font-semibold text-ink-900">
                    {a.nome} <span className="font-normal text-ink-500">· {a.tipoConsulta}</span>
                  </p>
                  <p className="text-sm text-ink-500">
                    {a.email} {a.telefone && `· ${a.telefone}`}
                  </p>
                  <p className="mt-1 text-sm text-ink-600">
                    📅 {a.data || '—'} {a.hora && `às ${a.hora}`} · 💳 {a.metodoPagamento || '—'} · 💶 €{a.valor}
                  </p>
                  <p className="text-xs text-ink-400">Agendado em {formatarData(a.criadoEm)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      a.statusPagamento === 'pago'
                        ? 'bg-sage-100 text-sage-700'
                        : 'bg-orange-100 text-orange-700'
                    }`}
                  >
                    {a.statusPagamento === 'pago' ? 'Pago ✅' : 'Pendente ⏳'}
                  </span>
                  <button
                    onClick={() => mudarPagamento(a)}
                    className="rounded-full border border-ink-200 px-3 py-1 text-xs font-semibold text-ink-700 transition-colors hover:border-sage-500 hover:text-sage-700"
                  >
                    {a.statusPagamento === 'pago' ? 'Marcar pendente' : 'Marcar pago'}
                  </button>
                  <button
                    onClick={() => apagarAgendamento(a.id)}
                    className="rounded-full p-2 text-ink-400 transition-colors hover:bg-red-50 hover:text-red-600"
                    title="Apagar"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <p className="mt-6 flex items-center gap-2 text-xs text-ink-400">
          <CheckCircle className="h-4 w-4 text-sage-500" />
          Os dados são guardados na VPS e ficam disponíveis mesmo depois de fechar o navegador.
        </p>
      </div>
    </section>
  )
}
