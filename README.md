# Car Configurator App

Applicazione mobile del configuratore auto, realizzata con **Expo**, **React Native** e **TypeScript**. Comunica con il backend Laravel tramite API REST per autenticazione e consultazione delle configurazioni personali. È eseguibile su Android, iOS e web. L'obiettivo è quello di avere un'app a portata di mano per visualizzare al volo le configurazioni salvate. La creazione della configurazione, il catalogo veicoli e l'area amministrativa sono presenti sul frontend web.

## Stack

- Expo SDK 56, React Native 0.85 e React 19
- Expo Router per il routing file-based e i layout protetti
- TypeScript
- NativeWind + Tailwind CSS per lo styling
- TanStack Query per cache e stato delle richieste API
- Zustand + AsyncStorage per persistenza di sessione e tema
- Axios per le API REST e token Bearer
- React Hook Form + Zod per form e validazione
- React Native Primitives per i componenti UI
- Lucide React Native per le icone e React Native Toast Message per le notifiche
- Expo Print + Expo Sharing per generare e condividere preventivi PDF

## Requisiti

- Node.js **20.19 o superiore** (requisito minimo di Expo SDK 56)
- npm (oppure un package manager compatibile con il lockfile del progetto)
- Backend Laravel avviato e raggiungibile dal dispositivo/emulatore
- Per l'esecuzione nativa: Expo Go su un dispositivo fisico, oppure Android Studio per l'emulatore Android; su macOS è possibile usare anche il simulatore iOS con Xcode

Consulta la [documentazione di Expo SDK 56](https://docs.expo.dev/versions/v56.0.0/) per i requisiti e i workflow della versione usata dal progetto.

## Configurazione ambiente

Crea nella root del progetto un file `.env` con l'URL del backend, senza il suffisso `/api`:

```env
EXPO_PUBLIC_BACKEND_URL=http://localhost:8000
```

L'app compone automaticamente l'endpoint API come `EXPO_PUBLIC_BACKEND_URL/api`.

`localhost` funziona quando l'app e il backend sono eseguiti nello stesso ambiente compatibile. Su dispositivo fisico, usa l'indirizzo IP della macchina in rete locale, ad esempio `http://192.168.1.10:8000`; su emulatore Android, se necessario, usa l'host esposto dall'emulatore (ad esempio `http://10.0.2.2:8000`). Assicurati inoltre che il backend accetti richieste dall'origine/dispositivo di sviluppo.

> Le variabili con prefisso `EXPO_PUBLIC_` sono incluse nel bundle client: non inserire segreti, chiavi private o credenziali nel file `.env`.

## Avvio locale

1. Installa le dipendenze:

   ```bash
   npm install
   ```

2. Crea e configura `.env` come descritto sopra.

3. Avvia il server di sviluppo Expo:

   ```bash
   npm start
   ```

4. Dall'interfaccia di Expo apri l'app su Expo Go, emulatore Android o simulatore iOS. In alternativa usa uno dei comandi diretti:

   ```bash
   npm run android
   npm run ios
   npm run web
   ```

## Script disponibili

```bash
npm start           # avvia Expo e pulisce la cache Metro
npm run android     # avvia/apre l'app su Android
npm run ios         # avvia/apre l'app su iOS (richiede macOS/Xcode)
npm run web         # avvia la versione web
npm run lint        # esegue Expo Lint
npm run reset-project # reset del progetto starter Expo (non usare per lo sviluppo ordinario)
```

## Funzionalità implementate

- Registrazione di un account dall'app mobile, con indicazione al backend dell'origine mobile
- Login, logout e ripristino della password
- Schermata di esito della verifica email, con gestione di link non validi o già usati
- Persistenza locale della sessione e del tema tramite AsyncStorage
- Protezione delle schermate riservate e reindirizzamento automatico tra login e profilo
- Visualizzazione del profilo dell'utente autenticato
- Elenco delle configurazioni salvate, con ricerca, ordinamento e paginazione
- Dettaglio di una configurazione con veicolo, motore, allestimento, colore, optional e totale
- Eliminazione di una configurazione con conferma esplicita
- Generazione e condivisione di un preventivo in PDF
- Tema chiaro/scuro e notifiche toast per le operazioni dell'utente

## Pagine e flussi

| Route | Accesso | Descrizione |
| --- | --- | --- |
| `/` | pubblico | Reindirizza a `/login` oppure a `/me` in base alla sessione. |
| `/login` | pubblico | Accesso all'account. |
| `/register` | pubblico | Creazione di un nuovo account. |
| `/forgot-password` | pubblico | Richiesta del link di recupero password. |
| `/reset-password` | pubblico | Impostazione della nuova password. |
| `/email-verify` | pubblico | Esito della verifica dell'email. |
| `/me` | autenticato | Profilo e gestione delle configurazioni salvate. |
| `+not-found` | pubblico | Schermata per route non trovate. |

## Struttura del progetto

```text
assets/                 icone, logo e immagini dell'app
src/
├── app/                route Expo Router, layout e guardie di autenticazione
│   ├── (auth)/         login, registrazione, recupero/reset password e verifica email
│   └── (protected)/    area autenticata, incluso il profilo `/me`
├── components/         form, componenti di pagina e componenti UI riutilizzabili
├── features/           logica per dominio: autenticazione e configurazioni
├── lib/                client HTTP, ambiente, store tema, toast e utility
app.json                configurazione Expo, piattaforme e plugin nativi
global.css              tema e stile globale NativeWind
```

## Note di sicurezza

- Non pubblicare `.env` su GitHub.
- `EXPO_PUBLIC_BACKEND_URL` deve puntare all'API corretta per l'ambiente in uso e non può contenere segreti.
- Il token di accesso è inviato come Bearer token alle API e viene persistito localmente per mantenere la sessione.
- Credenziali del database, chiavi private e logica di autorizzazione restano esclusivamente nel backend Laravel.
