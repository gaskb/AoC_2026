# Advent of Code (Node.js)

Struttura base per risolvere l'Advent of Code in Node.js (ESM nativo, zero dipendenze esterne).

## Struttura

```text
.
├── input/              # File di input (es. 01.txt, 01_test.txt)
├── src/
│   ├── main.js         # Runner principale
│   ├── utils.js        # Utility condivise (lettura file, griglie, math, array)
│   ├── 00_template.js  # Template da copiare per ogni nuovo giorno
│   └── 01.js           # Soluzione giorno 01
└── tests/
    └── utils.test.js   # Test unitari con node:test
```

## Utilizzo

Esegui il giorno corrente (default `01`):

```bash
npm start
```

Esegui un giorno specifico (input reale o di test):

```bash
npm start -- 01
npm start -- 01 --test
```

Modalità watch (riesegue automaticamente al salvataggio):

```bash
npm run start:dev -- 01 --test
```

Esegui i test delle utility:

```bash
npm test
```

## Aggiungere un nuovo giorno

Usa lo script automatico (crea `src/XX.js`, `input/XX.txt` e `input/XX_test.txt` senza sovrascrivere file già esistenti):

```bash
npm run new-day -- 02
```

Poi avvia con `npm start -- 02 --test` o `npm start -- 02`.

> **Nota**: `.gitignore` ignora automaticamente gli input reali (`input/*.txt`) mantenendo tracciabili solo i file di test (`input/*_test*.txt`).
