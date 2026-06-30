# Bicho Sadio — Landing Page

Landing page institucional da **Clínica Veterinária Bicho Sadio** — Altamira/PA.
Estilo **streetwear / Supreme** (preto + tipografia condensada de alto impacto)
com a identidade visual da clínica (âmbar / laranja / vermelho, pegada pet).
Feita em **React + Vite**.

## Seções / Recursos

- **Hero** com wordmark gigante "BICHO SADIO", claim e CTAs (Agendar, Emergência 24h, Como chegar)
- Barra utilitária: **Salvar contato** (.vcf), **Ligar**, **QR Code** (modal) e **Compartilhar**
- **Letreiro** animado (marquee) com os destaques da clínica
- **Serviços & Produtos** em grade estilo "drop": Vacinas, Antiparasitários, Rações, Camas Pet
- **Fale com a gente**: lista de canais (Localização, WhatsApp, Tour 360, Recepção, Vendas, Plantão, Avaliação) + **Chave PIX (CNPJ)** que copia em 1 toque
- **Rodapé** com wordmark em gradiente, redes sociais (Instagram, TikTok, E-mail, Facebook), endereço e contatos
- Layout responsivo (mobile-first), animações suaves e modo de movimento reduzido

## Como rodar

```bash
npm install      # instala dependências (já feito)
npm run dev      # ambiente de desenvolvimento  -> http://localhost:5173
npm run build    # gera a versão de produção em /dist
npm run preview  # testa a versão de produção
```

## ⚠️ Antes de publicar — preencha os dados reais

Todos os links, telefones e textos ficam em **um único arquivo**:

> `src/data/clinic.js`

Procure pelos comentários marcados com `⚠️` e troque pelos valores reais:

| O quê | Onde |
|------|------|
| Telefone (Ligar) | `clinic.phone` |
| E-mail | `clinic.email` |
| Chave PIX (CNPJ) | `clinic.pixKey` |
| Números de WhatsApp (geral, recepção, vendas, plantão) | `links[...]` |
| Link do Tour 360 | `links` → `tour` |
| Link de avaliação Google | `links` → `avaliar` |
| @ Instagram / TikTok / Facebook | `socials[...]` |

As fotos dos produtos hoje usam emojis ilustrativos. Para usar imagens reais,
coloque os arquivos em `public/` e troque o card em `src/components/ProductCard.jsx`.

## Publicação

O conteúdo de `dist/` é estático — pode ser hospedado em **Vercel**, **Netlify**,
**GitHub Pages** ou qualquer servidor. Recomendado: `vercel` ou `netlify deploy`.
