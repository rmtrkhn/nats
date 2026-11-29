export const ui = {
  nav: {
    realizacje: "Projekty",
    dziennik: "Dziennik",
    studio: "O studio",
    kontakt: "Kontakt",
    menu: "Menu",
    close: "Zamknij",
  },
  footer: {
    privacy: "Polityka prywatności",
  },
  home: {
    journalSubtitle: "Portfolio",
    issueTitle: "Projekty",
    contactKicker: "Kontakt",
    contactTitle: "Zapraszamy do współpracy",
    offerTitle: "Oferta projektu",
  },
  journal: {
    title: "Dziennik",
    subtitle: "Realizacja",
    prev: "Wstecz",
    next: "Dalej",
    prevPage: "Poprzednia strona",
    nextPage: "Następna strona",
    aria: "Dziennik",
  },
  carousel: {
    roles: {
      idea: "koncepcja",
      plan: "układ",
      light: "światło",
      node: "węzeł",
      material: "materiał",
    },
    hint: (title: string) => `${title}. Strzałki zmieniają kadr, kliknięcie powiększa.`,
    covers: "Projekty",
    named: (title: string) => `Projekt „${title}”`,
    realizacja: "Realizacja",
    wizualizacja: "Wizualizacja",
    open: (title: string) => `Otwórz zdjęcia projektu ${title}`,
    preview: (title: string) => `Zdjęcia projektu ${title}`,
    frames: "Kadry",
    ask: "Zapytaj o ten układ",
    close: "Zamknij",
    back: "Wstecz",
    forward: "Dalej",
  },
  form: {
    ok: "Zapytanie przyjęte. Odpowiedź przyjdzie na podany adres.",
    projectRef: (title: string) => `Wiadomość dotyczy projektu „${title}”.`,
    name: "Imię",
    email: "E-mail",
    message: "Opis projektu",
    requiredNote: "Pola oznaczone * są wymagane.",
    consent:
      "Zgadzam się na przetwarzanie imienia, adresu e-mail i treści wiadomości w celu odpowiedzi na zapytanie.",
    privacy: "Polityka prywatności",
    error: "Nie udało się wysłać. Napisz bezpośrednio na",
    send: "Wyślij",
    sending: "Wysyłanie",
    subject: "NATS — zapytanie",
    subjectProject: (title: string) => `NATS — zapytanie: ${title}`,
    prefilled: (title: string) => `Chcę porozmawiać o projekcie „${title}”.`,
  },
  thanks: {
    kicker: "Kontakt",
    title: "Zapytanie przyjęte.",
    body: "Odpowiedź przyjdzie na adres podany w formularzu.",
    back: "Wróć na stronę główną",
  },
  privacy: {
    kicker: "NATS",
    title: "Polityka prywatności",
    sections: [
      {
        heading: "1. Administrator danych osobowych",
        paragraphs: [
          "Administratorem Twoich danych osobowych jest Nataliia Laptinova / NATS by Nataliia Laptinova, z siedzibą w Warszawie ul. Szwedzka 43, 03-420, NIP: 1133155682 (dalej: „Administrator”).",
          "W sprawach związanych z ochroną danych osobowych możesz skontaktować się pod adresem e-mail: nats.architects@gmail.com.",
        ],
      },
      {
        heading: "2. Zakres, cele i podstawy prawne przetwarzania danych",
        paragraphs: ["Administrator przetwarza Twoje dane osobowe w następujących celach:"],
        list: [
          "Obsługa formularza kontaktowego i korespondencji (imię, adres e-mail, treść wiadomości dotyczącej projektu) — w celu udzielenia odpowiedzi na zapytanie oraz przygotowania wstępnej oferty na Twoje żądanie (art. 6 ust. 1 lit. b RODO — działania przed zawarciem umowy, oraz art. 6 ust. 1 lit. f RODO — prawnie uzasadniony interes Administratora).",
          "Działania marketingowe i analityczne (Meta Pixel) — w celu mierzenia skuteczności kampanii reklamowych w serwisach Facebook i Instagram oraz dopasowania treści reklamowych, wyłącznie na podstawie Twojej dobrowolnej zgody wyrażonej za pośrednictwem banera plików cookies (art. 6 ust. 1 lit. a RODO).",
        ],
      },
      {
        heading: "3. Narzędzia marketingowe — Meta Pixel (Meta Platforms)",
        paragraphs: [
          "Strona korzysta z narzędzia analityczno-reklamowego Meta Pixel, dostarczanego przez Meta Platforms Ireland Limited (4 Grand Canal Square, Grand Canal Harbour, Dublin 2, Irlandia).",
          "Narzędzie to gromadzi informacje o Twojej aktywności na stronie (np. odwiedzone podstrony, kliknięcia, przesłanie formularza kontaktowego) i powiązuje je z Twoim kontem w serwisach Facebook lub Instagram za pomocą plików cookies.",
          "Dane te są wykorzystywane przez Administratora wyłącznie w formie zagregowanej i statystycznej do oceny skuteczności reklam oraz kierowania komunikatów reklamowych do osób zainteresowanych ofertą pracowni.",
          "W związku z korzystaniem z narzędzi Meta dane mogą być przekazywane poza Europejski Obszar Gospodarczy (do USA) do spółki Meta Platforms, Inc. Transfer ten odbywa się w oparciu o ramy ochrony danych UE–USA (EU–US Data Privacy Framework) lub standardowe klauzule umowne zatwierdzone przez Komisję Europejską.",
        ],
        afterList: [
          {
            before: "Szczegółowe informacje na temat przetwarzania danych przez Meta znajdziesz w Polityce prywatności Meta: ",
            href: "https://www.facebook.com/privacy/policy",
            label: "https://www.facebook.com/privacy/policy",
            after: ".",
          },
        ],
      },
      {
        heading: "4. Odbiorcy danych",
        paragraphs: [
          "Twoje dane mogą być powierzane zaufanym podmiotom wspierającym funkcjonowanie strony internetowej oraz komunikacji — w szczególności dostawcy hostingu, usługi formularza kontaktowego, poczty elektronicznej oraz dostawcom narzędzi analityczno-reklamowych (Meta Platforms Ireland Ltd.) — wyłącznie w zakresie niezbędnym do realizacji wskazanych celów.",
        ],
      },
      {
        heading: "5. Okres przechowywania danych",
        list: [
          "Dane z formularza kontaktowego przechowywane są przez okres niezbędny do prowadzenia korespondencji i ewentualnej realizacji współpracy, a następnie do czasu przedawnienia ewentualnych roszczeń.",
          "Dane przetwarzane na podstawie zgody (pliki cookies Meta Pixel) przetwarzane są do momentu wycofania zgody lub usunięcia plików cookies z przeglądarki.",
        ],
      },
      {
        heading: "6. Twoje prawa",
        paragraphs: ["Przysługuje Ci prawo do:"],
        list: [
          "dostępu do swoich danych oraz otrzymania ich kopii,",
          "sprostowania (poprawiania) swoich danych,",
          "usunięcia danych lub ograniczenia ich przetwarzania,",
          "przenoszenia danych oraz wniesienia sprzeciwu wobec ich przetwarzania,",
          "cofnięcia zgody na wykorzystanie marketingowych plików cookies w dowolnym momencie (bez wpływu na zgodność z prawem przetwarzania przed jej cofnięciem),",
          "wniesienia skargi do organu nadzorczego — Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa).",
        ],
      },
      {
        heading: "7. Dobrowolność podania danych",
        paragraphs: [
          "Podanie danych w formularzu kontaktowym jest dobrowolne, lecz niezbędne do uzyskania odpowiedzi. Wyrażenie zgody na marketingowe pliki cookies jest w pełni dobrowolne i nie wpływa na możliwość przeglądania strony.",
        ],
      },
      {
        heading: "8. Pliki cookies",
        paragraphs: ["Strona wykorzystuje dwa rodzaje plików cookies:"],
        list: [
          "Niezbędne (techniczne) — konieczne do prawidłowego wyświetlania strony i działania formularza kontaktowego.",
          "Marketingowe (Meta Pixel) — uruchamiane wyłącznie po kliknięciu przycisku akceptacji w banerze plików cookies. Możesz w każdej chwili zmienić swoje preferencje lub usunąć pliki cookies w ustawieniach swojej przeglądarki internetowej.",
        ],
      },
    ],
    back: "Wróć na stronę główną",
  },
} as const;
