# Dra. Ana Soares da Costa — Advocacia de Imigração

Landing page profissional para advogada de imigração portuguesa, especializada em ajudar famílias brasileiras a migrar para Portugal.

## 🚀 Stack

- **Vite** + **React 19** + **TypeScript**
- **Tailwind CSS v4** — design system com paleta gold/sage/ink
- **Lucide React** — ícones SVG modernos
- Deploy via Bolt / Vercel / Netlify

## ✨ Funcionalidades

- ✅ Hero com foto, CTA e estatísticas (25+ anos, 3.500+ famílias)
- ✅ Cards de serviços (D7, D8, D2, Trabalho, Cidadania, Família)
- ✅ Triagem de elegibilidade interativa (quiz multi-passo)
- ✅ Depoimentos com rating
- ✅ FAQ expansível
- ✅ Agendamento com seleção de serviço + calendário + métodos de pagamento
- ✅ Responsivo (mobile-first)
- ✅ Animações suaves (fade-up, scale-in)
- ✅ Modo escuro no hero/footer
- ✅ WhatsApp integrado

## 🛠️ Desenvolvimento

```bash
npm install
npm run dev
```

## 🏗️ Build

```bash
npm run build
```

## 📁 Estrutura

```
src/
├── components/
│   ├── Header.tsx        # Navbar sticky com menu mobile
│   ├── Hero.tsx          # Seção principal com foto e CTA
│   ├── Services.tsx      # Grid de serviços com hover
│   ├── About.tsx         # Sobre + highlights
│   ├── EligibilityQuiz.tsx # Quiz interativo em 5 passos
│   ├── Testimonials.tsx  # Depoimentos com estrelas
│   ├── FAQ.tsx           # Accordion de perguntas
│   ├── Booking.tsx       # Agendamento + pagamento
│   └── Footer.tsx        # Footer completo
├── App.tsx               # Layout principal
├── index.css              # Tailwind + design tokens + utilitários
└── main.tsx               # Entry point
```

## 🔗 Links

- Site original (Bolt): https://advogada-br-pt.bolt.host
- WhatsApp: +351 917 666 929
