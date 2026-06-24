# Vitalis — Saúde Global em Tempo Real 🌍💙

PWA de saúde com globo 3D interativo que monitora os principais virus em circulação no planeta agora, combinado com ferramentas diárias de bem-estar pessoal (hidratação, sono, humor, mindfulness, suplementos, conquistas e desafios).

Construído com tecnologias modernas de animação, shaders e renderização 3D para entregar uma experiência visual premium em um único bundle otimizado.

---

## ✨ Features

### Globo 3D em tempo real
- **Globo terrestre com shader GLSL** próprio (continentes proceduralmente gerados por FBM noise + grid de latitude/longitude).
- **Atmosfera com fresnel** (glow cyan).
- **Hotspots pulsantes** dos principais surtos globais com coordenadas reais.
- **Órbitas decorativas**, auto-rotação e paralaxe sutil com scroll.
- Pronto para **WebGPU** (arquitetura permite migração via `@react-three/webgpu`).

### Monitoramento epidemiológico
- **16+ patógenos** catalogados: Influenza H1N1/H3N2, SARS-CoV-2 (JN.1), VSR, Norovirus, Dengue, Malaria, Zika, Chikungunya, Mpox, Sarampo, Tuberculose, HIV, Hepatite B, HPV, Ebola.
- Painel detalhado com **casos globais, variação 24h, incubação, transmissão, sintomas, prevenção e regiões mais afetadas**.
- Filtros por severidade (`critico`, `alto`, `moderado`) e tendência (`em alta`).

### Ferramentas diárias (engajamento real)
- **Hidratação** — 8 copos com progresso animado.
- **Sono** — slider de horas + classificação de qualidade.
- **Humor** — registro rápido com notas privadas (localStorage).
- **Check-in diário** — checklist de energia, hidratação, movimento, mente.
- **Suplementos** — checklist matinal com XP por conclusão.
- **Exercícios de respiração** — padrões 4-7-8, Box e Coerente com orb animado.
- **Desafios diários** com XP, streak e barra de progresso.
- **Conquistas** — tiers bronze/prata/ouro com persistência local.
- **Streak e XP** — gamificação contínua.

### Visual & UX
- **Tema escuro elegante** com gradientes cyan/violet/rose.
- **Cursor personalizado sutil** com `mix-blend-mode: difference`.
- **Scroll suave via Lenis** + integração com **GSAP ScrollTrigger**.
- **Animações GSAP** + **Framer Motion** (reveals, parallax, transições).
- **Glassmorphism** com backdrop-filter e bordas suaves.
- **Loader inicial** com gradiente animado.

### PWA
- **Manifest** completo com shortcuts (Virus / Respirar / Ferramentas).
- **Service Worker** com estratégia cache-first para estáticos e network-first para HTML.
- **Install prompt** nativo (Android/iOS Safari supported).
- **Offline-ready**: funciona sem conexão após primeira visita.
- **Ícones** 192/512/maskable gerados.

---

## 🧱 Stack

| Camada | Tecnologia |
|---|---|
| Framework | **Next.js 14** (App Router) |
| 3D | **React Three Fiber** + **Three.js** |
| Shaders | **GLSL** custom (vertex/fragment inline) |
| Animações | **GSAP** + **Framer Motion** |
| Scroll | **Lenis** (smooth scrolling) |
| Estilo | **TailwindCSS** (utility-first) |
| Tipografia | **Inter / Space Grotesk / JetBrains Mono** |
| PWA | Service Worker próprio + Web App Manifest |
| WebGPU | Arquitetura compatível (drop-in com `@react-three/webgpu`) |

---

## 🚀 Como rodar localmente

```bash
# 1. Instalar dependências
npm install

# 2. Rodar em modo dev
npm run dev

# 3. Build de produção
npm run build

# 4. Servir build local
npm run start
```

Acesse `http://localhost:3000`.

---

## ☁️ Deploy na Vercel

### Opção A — Vercel CLI
```bash
npm i -g vercel
vercel
# Para produção:
vercel --prod
```

### Opção B — GitHub + Vercel
1. Suba o código para um repositório no GitHub.
2. Acesse [vercel.com/new](https://vercel.com/new) → importe o repositório.
3. Vercel detecta Next.js automaticamente. **Não é necessário** configurar nada.
4. Clique em **Deploy**.

> Dica: o service worker será servido automaticamente pois já configuramos os headers em `next.config.mjs`.

---

## 📁 Estrutura

```
health-globe/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── Globe.tsx
│   ├── shaders/globeShader.ts
│   ├── Hero.tsx
│   ├── LiveStats.tsx
│   ├── VirusPanel.tsx
│   ├── DailyTools.tsx
│   ├── BreathingExercise.tsx
│   ├── MoodTracker.tsx
│   ├── Achievements.tsx
│   ├── HealthFeed.tsx
│   ├── Footer.tsx
│   ├── Navbar.tsx
│   ├── Loader.tsx
│   ├── SmoothScroll.tsx
│   ├── CustomCursor.tsx
│   └── InstallPrompt.tsx
├── lib/
│   ├── virusData.ts
│   ├── healthTips.ts
│   └── utils.ts
├── hooks/useStreak.ts
├── public/
│   ├── manifest.json
│   ├── sw.js
│   ├── favicon.svg
│   └── icons/{icon-192,icon-512,maskable-512}.png
├── package.json
├── next.config.mjs
├── tailwind.config.ts
├── postcss.config.js
├── tsconfig.json
└── README.md
```

---

## 🎨 Customização

- **Cores**: edite `tailwind.config.ts` (`colors.cyan.glow`, `violet.glow`, `rose.glow`) e `app/globals.css`.
- **Virus**: edite `lib/virusData.ts` — adicione/remova cepas com coordenadas reais.
- **Dicas**: edite `lib/healthTips.ts`.
- **Shaders**: `components/shaders/globeShader.ts` — vertex/fragment inline.
- **Cursor**: `components/CustomCursor.tsx` — ajuste lag, cores, hover state.

---

## ⚠️ Aviso importante

Os dados epidemiológicos apresentados são **demonstrativos** para fins de UX/visualização.
Para orientação médica real, consulte sempre fontes oficiais como **OMS, CDC, Fiocruz e vigilância local**.

---

## 📜 Licença

MIT — use, modifique, distribua livremente.
