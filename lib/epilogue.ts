// Epilogul demo-ului (cererea omului, 19:30): după Gala, tot cu „Următorul”, juriul vede restul ideii:
// de unde vin banii în fiecare zi, sezonul de 365 de zile, ce urmează. Se arată după cele 3 minute (la întrebări).
// Fiecare cifră are eticheta ei: „exemplu” (calcul ilustrativ), „propunere” (încă nevalidat), „regulă”.
export const EPILOGUE = {
  money: {
    title: "De unde vin banii, în fiecare zi",
    streams: [
      { name: "Taxa FAIMA din fiecare campanie", value: "1.000 € brut din 50.000 € (2%)", label: "exemplu" },
      { name: "Abonamentul Club", value: "pentru brandurile care revin", label: "propunere" },
      { name: "Gala FAIMA", value: "partenerii și sponsorii finalei", label: "propunere" },
      { name: "Rapoartele Radar", value: "ritmul observat al artiștilor, pentru casele de discuri", label: "propunere" },
      { name: "Fanii", value: "0 €, mereu", label: "regulă" },
    ],
    math: [
      { line: "Pilot: 3 briefuri în 30 de zile", value: "3.000 € brut", label: "exemplu" },
      { line: "O campanie pe săptămână, tot anul", value: "52.000 € brut pe an", label: "exemplu" },
    ],
  },
  season: {
    title: "365 de zile până la Gală",
    anchors: [
      { name: "Beach, Please!", value: "5 zile pe an" },
      { name: "NIBIRU", value: "74 de zile pe an" },
      { name: "FAIMA", value: "în fiecare zi" },
    ],
    rhythm: [
      { name: "Un duel pe săptămână", label: "propunere" },
      { name: "Puncte tot anul, clasament live", label: "simulat" },
      { name: "Trofeele la Gala FAIMA, în decembrie", label: "propunere" },
    ],
  },
  next: {
    title: "Ce urmează",
    items: [
      { name: "Pilot de 30 de zile", value: "un brand, o casă de discuri, 3 briefuri" },
      { name: "Fanii live", value: "continuările lor numărate direct în duel" },
      { name: "Italia și Spania", value: "același motor, alte piețe" },
      { name: "Clubul FAIMA", value: "abonament pentru brandurile care revin" },
    ],
    ask: "Cu ce brief începem?",
  },
} as const;
