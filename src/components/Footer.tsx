import { ShieldCheck, Mail, Phone, MapPin, Globe, MessageCircle, ExternalLink } from 'lucide-react'

const quickLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'Serviços', href: '#services' },
  { label: 'Sobre', href: '#about' },
  { label: 'Depoimentos', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contato', href: '#contact' },
]

const services = [
  'Visto D7',
  'Visto D8 (Nómada Digital)',
  'Visto D2 (Empreendedor)',
  'Visto de Trabalho',
  'Cidadania Portuguesa',
  'Reagrupamento Familiar',
]

const contacts = [
  { icon: Phone, label: '+351 917 666 929', href: 'tel:+351917666929' },
  { icon: Phone, label: 'WhatsApp', href: 'https://wa.me/351917666929' },
  { icon: Mail, label: 'contato@draanacosta.pt', href: 'mailto:contato@draanacosta.pt' },
  { icon: MapPin, label: 'Lisboa, Portugal · São Paulo, Brasil', href: '#' },
]

export default function Footer() {
  return (
    <footer className="border-t border-ink-800 bg-ink-950 text-ink-200">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="lg:col-span-2">
          <a href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-500 text-ink-950">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <span className="font-serif text-lg font-semibold text-white">Dra. Ana Soares da Costa</span>
              <p className="text-xs uppercase tracking-[0.18em] text-gold-400">Advocacia de Imigração</p>
            </div>
          </a>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-ink-300">
            Há mais de 25 anos a ajudar famílias brasileiras a migrar para Portugal 
            com segurança, clareza e total cumprimento da lei.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            {[Globe, MessageCircle, ExternalLink].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="inline-flex items-center gap-1.5 rounded-full border border-ink-700 bg-ink-900 px-3 py-1.5 text-xs text-ink-200 transition-colors hover:bg-ink-800"
              >
                <Icon className="h-4 w-4 text-gold-400" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">Links</p>
          <nav className="space-y-2.5 text-sm">
            {quickLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block text-ink-300 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Services */}
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">Serviços</p>
          <div className="space-y-3 text-sm">
            {services.map((s) => (
              <a
                key={s}
                href="#services"
                className="flex items-start gap-2.5 text-ink-300 transition-colors hover:text-white"
              >
                <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <span>{s}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-ink-800">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-ink-400 sm:flex-row">
          <p>© 2024 Dra. Ana Soares da Costa. Todos os direitos reservados.</p>
          <p>All rights reserved. | Conselho Regional de Lisboa</p>
        </div>
      </div>
    </footer>
  )
}
