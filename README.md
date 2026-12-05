# Logbook

Web app (PWA) per tracciare gli allenamenti in palestra e ricordare i macro.
Funziona da telefono, anche offline, e salva tutto sul dispositivo (localStorage).

## Cosa fa
- **Home**: saluto, livello/aderenza/record, tracking mattutino (peso, sonno, qualità, ciclo, dettatura vocale), prossima sessione, progressi, score aderenza, macro di oggi.
- **Tracking (Oggi)**: dati oggettivi, attività, biofeedback (sonno, fame, digestione, stress, focus, energie, libido, articolazioni), storico 30 giorni.
- **Allenamento** (pulsante centrale): settimana, prossima scheda (⋯ = anteprima), ultima sessione, obiettivo mensile, calendario logbook, invio video al coach.
- **Programma**: 4 schede (Upper P., Lower, Upper, Lower P.) con esercizi, serie, range di ripetizioni, RIR e jump set; contatore "Settimana N".
- **Allenamento live**: per ogni serie inserisci ripetizioni e peso (frecce su/giù), RPE, nota personale, segnalazione di fastidio, timer di recupero con suono e vibrazione.
  - 💡 suggerisce il carico (stesso peso +1 rep, o +incremento kg quando completi il range).
  - ⇆ copia i valori della serie precedente.
  - Icona freccia: confronto con la stessa serie dell'ultima volta (↑ meglio, = uguale, ↓ peggio).
- **Riepilogo**: punteggio, Super PR / PR Carico / PR Reps, livello e XP, durata, n° sessione, streak settimanale, ritmo ultimi 14 giorni.
- **Tracking**: grafico del 1RM stimato e del carico max per esercizio, storico, serie a settimana.
- **Report**: storico di tutti gli allenamenti.
- **Nutrizione**: promemoria dei macro per tipo di giornata (Giorno A · ON: 1723 kcal, P 120, C 198, G 50), integratori quotidiani con spunta, extra integrazione.

## Uso
Apri `index.html` da un server web (es. GitHub Pages) e dal browser del telefono scegli
"Aggiungi a schermata Home" per installarla come app.

In locale: `python3 -m http.server` nella cartella e apri http://localhost:8000.

Backup: tocca l'avatar in alto a destra → Esporta / Importa backup.
