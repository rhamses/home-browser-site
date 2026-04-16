# Home Browser — Landing Page (Astro)

Landing page da extensão **Home Browser** (Chrome / Edge / Firefox), pronta para **deploy no GitHub Pages**.

## Rodar local

```bash
npm install
npm run dev
```

## Publicar no GitHub Pages

- O workflow já está em `.github/workflows/deploy.yml`.
- No repositório do GitHub, em **Settings → Pages**, selecione **Source: GitHub Actions**.
- Faça push na branch `main` que o deploy acontece automaticamente.

## Ajustar links das lojas

Edite `src/pages/index.astro` e troque `STORE_LINKS` pelos links reais:

- Chrome Web Store
- Microsoft Edge Add-ons
- Firefox Add-ons (AMO)

## Build

```bash
npm run build
npm run preview
```
