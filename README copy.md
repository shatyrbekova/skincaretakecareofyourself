# Poro, e-commerce e consulenza skincare

Next.js (App Router) + TypeScript + Tailwind CSS + next-intl. Lingue: it, ru, en.

## Avvio
```
npm install
npm run dev            # http://localhost:3000
npm run check:locales  # verifica che it/ru/en abbiano le stesse chiavi
```

## Lingue
- Testi in `src/locales/{it,ru,en}.json`. Per aggiungere una lingua: nuovo JSON, una voce in `src/i18n/routing.ts` e in `LanguageSwitcher.tsx`.
- Prima visita: lingua del browser se è it, ru o en, altrimenti en. La scelta dell'utente è salvata nel cookie NEXT_LOCALE.

## Fase 1 (fatta)
Configurazione, localizzazione, layout con selettore lingua, home.

## Prossime fasi
Catalogo e filtri, ricerca latino/cirillico, quiz, recensioni con traduzione, email, privacy.

## Caricare su GitHub
1. Crea un repository vuoto su github.com (senza README).
2. Nella cartella del progetto:
```
git init
git add .
git commit -m "Fase 1: localizzazione e layout"
git branch -M main
git remote add origin https://github.com/TUO-UTENTE/NOME-REPO.git
git push -u origin main
```
