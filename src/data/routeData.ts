export interface Citation {
  label: string;
  url: string;
}

export interface StepImage {
  /** Freely-licensed image URL (Wikimedia Commons) */
  src: string;
  /** Descriptive alt text */
  alt: string;
  /** Attribution line: author + license */
  credit: string;
  /** Link to the source / license page */
  creditUrl: string;
}

export interface RouteStep {
  id: number;
  name: string;
  /** Human-readable place used as the card subtitle */
  region: string;
  /** Timeline context as written in the historical record */
  dateLabel: string;
  /** Approximate year used to position the step on the 1986-1990 timeline */
  year: number;
  /** [latitude, longitude] */
  coords: [number, number];
  /** Zoom level Leaflet flies to when this step is active */
  zoom: number;
  /** "location" steps get a map marker; "resource" steps are informational */
  kind: "location" | "resource";
  /** Short geographic framing shown near the title */
  coordinatesContext: string;
  /** Primary narrative paragraph */
  narrative: string;
  /** Additional historical note / emphasis */
  notes: string;
  /** Fallback caption shown if no image (or the image fails to load) */
  mediaCaption: string;
  /** Historical / geographic photograph for the card */
  image?: StepImage;
  citations: Citation[];
}

/** Wikimedia Commons thumbnail helper (stable, auto-scaled). */
const commons = (file: string, alt: string, credit: string): StepImage => ({
  src: `https://commons.wikimedia.org/wiki/Special:FilePath/${file}?width=1200`,
  alt,
  credit,
  creditUrl: `https://commons.wikimedia.org/wiki/File:${file}`,
});

export const routeData: RouteStep[] = [
  {
    id: 1,
    name: "Safrozaroon Border Zone",
    region: "Sefre-Zharawa Mountain Corridor",
    dateLabel: "Late 1988 / 1989 - Post-Anfal Campaign Window",
    year: 1988,
    coords: [36.18, 45.13],
    zoom: 9,
    kind: "location",
    coordinatesContext:
      "Border mountains connecting the Pshdar District of Iraqi Kurdistan (near Qaladze) to western Iran.",
    narrative:
      "Following Saddam Hussein's systematic destruction of Kurdish towns and the use of chemical warfare during the Anfal campaign, rural border crossings became the only escape valve. The journey through the Safrozaroon mountain corridor had to be completed entirely on foot.",
    notes:
      "The primary threat during this crossing - aside from exposure and starvation - was the millions of unexploded landmines planted along the rugged ridges during the Iran-Iraq War.",
    mediaCaption:
      "The road toward Iran in 1988 — the kind of mountain corridor Kurdish families crossed on foot after Anfal.",
    image: commons(
      "Guide_(Nabaz_Mohamad)_Shows_Contemporary_Photograph_from_1988_Chemical_Attack_along_Road_to_Iranian_Border_-_As_We_Drive_the_Road_-_Outside_Halabja_-_Kurdistan_-_Iraq.jpg",
      "A 1988 photograph of the road to the Iranian border, shown by a guide near Halabja, Iraqi Kurdistan",
      "Adam Jones / Wikimedia Commons (CC BY-SA 3.0)"
    ),
    citations: [
      {
        label:
          "Human Rights Watch - Genocide in Iraq: The Anfal Campaign Against the Kurds (1993)",
        url: "https://www.hrw.org/reports/1993/iraqanfal/",
      },
      {
        label:
          "Kurdistan Memory Programme - The Story of Anfal (filmed survivor testimony)",
        url: "https://kurdistanmemoryprogramme.com/story-of-anfal/",
      },
    ],
  },
  {
    id: 2,
    name: "Sardasht",
    region: "West Azerbaijan Province, Iran",
    dateLabel: "Immediately following the mountain crossing",
    year: 1988,
    coords: [36.155, 45.48],
    zoom: 10,
    kind: "location",
    coordinatesContext: "West Azerbaijan Province, Iran (Border Town).",
    narrative:
      "Sardasht was the first major Iranian urban processing point. Having itself suffered a devastating Iraqi chemical weapons assault earlier in 1987, the local population and Iranian military units were acutely prepared for Kurdish survivors.",
    notes:
      "The Bureau for Aliens and Foreign Immigrants Affairs (BAFIA) operated basic transit points here, checking refugees for chemical gas burns, rendering emergency field medical care, and processing temporary identity papers.",
    mediaCaption:
      "Victims of Sardasht's 1987 chemical attack — a town that later received Kurdish survivors from Iraq.",
    image: commons(
      "Sardasht_victems.jpg",
      "Victims of the 1987 chemical bombing of Sardasht, West Azerbaijan, Iran",
      "Homaaaa / Wikimedia Commons (Public domain)"
    ),
    citations: [
      {
        label:
          "Chemical Bombing of Sardasht, 1987 - historical overview",
        url: "https://en.wikipedia.org/wiki/Chemical_bombing_of_Sardasht",
      },
      {
        label:
          "Iraqi Chemical Attacks Against Iran - reference record",
        url: "https://en.wikipedia.org/wiki/Iraqi_chemical_attacks_against_Iran",
      },
    ],
  },
  {
    id: 3,
    name: "Warmeh (Urmia / Ourmieh)",
    region: "West Azerbaijan Province, Iran",
    dateLabel: "Days to weeks later - Staging Ground",
    year: 1988,
    coords: [37.55, 45.07],
    zoom: 9,
    kind: "location",
    coordinatesContext: "Capital city of West Azerbaijan Province, Iran.",
    narrative:
      "Known locally in Kurdish as \"Warmeh\", this major city served as the strategic and political nerve center for Iraqi Kurdish political factions - chiefly the Kurdistan Democratic Party (KDP) and the Patriotic Union of Kurdistan (PUK).",
    notes:
      "Refugees who successfully navigated the border were directed here to establish contact with extended diaspora networks, find temporary shelter outside the formal camps, or connect with cross-border political fixers who could facilitate onward travel deeper into Iran.",
    mediaCaption:
      "An Anfal survivor from Rizgary — among those who reached cities like Urmia to find shelter and political contacts.",
    image: commons(
      "Aska_Hame-Ameen_-_Anfal_Genocide_Survivor_-_Rizgary_-_Kurdistan_-_Iraq.jpg",
      "Portrait of Anfal genocide survivor Aska Hame-Ameen, Rizgary, Iraqi Kurdistan",
      "Adam Jones / Wikimedia Commons (CC BY 3.0)"
    ),
    citations: [
      {
        label:
          "Kurdistan Memory Programme - Film Library (survivor video testimonies)",
        url: "https://kurdistanmemoryprogramme.com/film-library/",
      },
      {
        label:
          "McDowall, D. (2004). A Modern History of the Kurds. I.B. Tauris (catalogue record)",
        url: "https://openlibrary.org/search?q=Modern+History+of+the+Kurds+McDowall",
      },
    ],
  },
  {
    id: 4,
    name: "Tehran",
    region: "Capital City of Iran - The Underground Hub",
    dateLabel: "Mid-Journey",
    year: 1989,
    coords: [35.69, 51.39],
    zoom: 8,
    kind: "location",
    coordinatesContext: "Capital City of Iran.",
    narrative:
      "Moving from the border provinces to the capital city was an essential logistical step. Tehran was the epicenter for black-market document forgery, international smuggling syndicates, and back-channel diplomatic connections.",
    notes:
      "Refugees stayed in discreetly rented apartments or safe houses managed by underground networks while funding was secured and the next phase of the escape route was planned.",
    mediaCaption:
      "Tehran beneath the Alborz Mountains - the underground hub for documents and safe houses.",
    image: commons(
      "Tehran_in_a_clean_day.jpg",
      "The Tehran skyline with the Alborz Mountains behind it",
      "Amir Pashaei / Wikimedia Commons (CC BY-SA 4.0)"
    ),
    citations: [
      {
        label:
          "Journal of Refugee Studies - Oxford Academic (asylum policy & urban self-settlement)",
        url: "https://academic.oup.com/jrs",
      },
    ],
  },
  {
    id: 5,
    name: "Khoy - The Aborted Overland Attempt",
    region: "North-West Iran, near the Turkish border",
    dateLabel: "Intermittent - The Turkish Border Detour",
    year: 1989,
    coords: [38.55, 44.95],
    zoom: 9,
    kind: "location",
    coordinatesContext: "North-West Iran, near the border with Turkey.",
    narrative:
      "Khoy represents a classic smuggling pivot point. Smugglers routinely attempted to take refugees overland through Turkey to reach Europe via Greece or the Balkans. However, due to highly aggressive Turkish military patrols, winter mountain blockades, or sudden crackdowns by border guards, many missions failed.",
    notes:
      "Smugglers would abort the overland push, pulling the refugees back from Khoy and returning them to Tehran to wait for an alternative route.",
    mediaCaption:
      "Kurdish refugees at the Turkish frontier — the overland barrier many smuggling attempts from northwest Iran could not breach.",
    image: commons(
      "Kurdish_refugees_in_camp_sites_along_the_Turkey-Iraq_border,_1991.jpg",
      "Kurdish refugees in camp sites along the Turkey–Iraq border",
      "U.S. National Defense University / Wikimedia Commons (Public domain)"
    ),
    citations: [
      {
        label:
          "Kurdish Refugees - historical overview of flight routes and exile",
        url: "https://en.wikipedia.org/wiki/Kurdish_refugees",
      },
    ],
  },
  {
    id: 6,
    name: "Return to Tehran & Transit to Syria",
    region: "Tehran, Iran to Damascus / Aleppo, Syria",
    dateLabel: "Months after entering Iran",
    year: 1989,
    coords: [35.69, 51.39],
    zoom: 6,
    kind: "location",
    coordinatesContext: "Tehran, Iran to Damascus / Aleppo, Syria.",
    narrative:
      "With the Turkish land route closed, the smuggling syndicates pivoted to the Tehran-Syria pipeline. During the late 1980s, Syrian President Hafez al-Assad was a bitter enemy of Saddam Hussein and a close strategic wartime ally of Iran.",
    notes:
      "Consequently, Damascus maintained an open-door policy for Iraqi Kurdish dissidents, enabling refugees to clear Iranian checkpoints and enter Syrian territory without facing the immediate threat of deportation back to Baghdad.",
    mediaCaption:
      "Kurdish refugees in transit — movement through third countries when the overland route to Europe failed.",
    image: commons(
      "Kurdish_refugees_travel_by_truck,_Turkey,_1991.jpeg",
      "Kurdish refugees traveling by truck between mountain camps and tent cities",
      "U.S. Department of Defense / Wikimedia Commons (Public domain)"
    ),
    citations: [
      {
        label:
          "Iran-Syria Relations - the wartime strategic alliance against Saddam's Iraq",
        url: "https://en.wikipedia.org/wiki/Iran%E2%80%93Syria_relations",
      },
    ],
  },
  {
    id: 7,
    name: "Damascus - The 6-Month Safe House Window",
    region: "Damascus / Aleppo urban safe houses, Syria",
    dateLabel: "Lasted for roughly 6 months",
    year: 1989,
    coords: [33.51, 36.29],
    zoom: 8,
    kind: "location",
    coordinatesContext: "Damascus or Aleppo urban safe houses, Syria.",
    narrative:
      "Refugees spent months in Syria waiting in total isolation and extreme anxiety. They lived in hidden, overcrowded apartments, unable to legally work or venture deep into public spaces.",
    notes:
      "During this half-year window, smuggling syndicates worked to acquire, modify, or forge high-quality international passports (frequently European or Middle Eastern documents featuring lookalike photographs or altered biographical pages) capable of bypassing strict European airline immigration.",
    mediaCaption:
      "An Anfal survivor holding a photograph of a lost loved one — the grief carried through months of hiding in Syria.",
    image: commons(
      "Exhibition_Photo_of_Anfal_Genocide_Survivor_Holding_Photo_of_Loved_One_-_Rizgary_-_Kurdistan_-_Iraq_(Edited_and_Cropped).jpg",
      "Anfal genocide survivor holding a photograph of a loved one, Rizgary, Iraqi Kurdistan",
      "Adam Jones / Wikimedia Commons (CC BY 3.0)"
    ),
    citations: [
      {
        label:
          "MERIP (Middle East Research and Information Project) - coverage of Kurdish refugees & exile networks",
        url: "https://merip.org/?s=Kurdish+refugees",
      },
    ],
  },
  {
    id: 8,
    name: "Flight to London",
    region: "Damascus International Airport to London Heathrow / Gatwick",
    dateLabel: "Late 1980s / Early 1990 - Completion",
    year: 1990,
    coords: [51.47, -0.45],
    zoom: 6,
    kind: "location",
    coordinatesContext:
      "Damascus International Airport to London Heathrow / Gatwick Airport.",
    narrative:
      "Armed with the \"produced\" passport provided by the smuggling network, the refugees boarded a flight from Syria to London. Upon touching down on British soil, the fake identity papers were stripped or handed back to an accompanying transit courier.",
    notes:
      "The individuals immediately presented themselves to UK immigration officers to declare their true identities and claim political asylum as survivors of Ba'athist state terror. This exact pipeline formed the historical foundation of the modern British-Kurdish diaspora.",
    mediaCaption:
      "Kurdish demonstrators at the BBC in London — part of the British-Kurdish community rooted in 1980s–90s asylum arrivals.",
    image: commons(
      "Defend_Afrin_Demonstration_at_BBC_London_(2).jpg",
      "Kurdish demonstrators at a Defend Afrin rally outside the BBC, London",
      "Steve Bell / Wikimedia Commons (CC BY 2.0)"
    ),
    citations: [
      {
        label: "UK Home Office - gov.uk (historical asylum policy & data)",
        url: "https://www.gov.uk/government/organisations/home-office",
      },
      {
        label:
          "Kurds in the United Kingdom - the British-Kurdish diaspora that this pipeline founded",
        url: "https://en.wikipedia.org/wiki/Kurds_in_the_United_Kingdom",
      },
    ],
  },
  {
    id: 9,
    name: "Continue the Story - Learn More",
    region: "Living memory & the British-Kurdish diaspora",
    dateLabel: "Legacy - 1990 to the present day",
    year: 1990,
    coords: [42.0, 25.0],
    zoom: 4,
    kind: "resource",
    coordinatesContext:
      "This route was travelled by thousands. Explore first-hand testimony and the historical record.",
    narrative:
      "The journey traced here was not unique - it was repeated by thousands of Kurdish families whose survival built today's British-Kurdish diaspora. The best way to honour that history is to hear it directly from survivors and to read the documented record of the Anfal campaign and the exodus that followed.",
    notes:
      "Start with the Kurdistan Memory Programme's filmed survivor testimony, then explore the human-rights investigations and refugee histories linked below.",
    mediaCaption:
      "Kurdish Newroz celebration - the enduring culture carried into exile and the diaspora.",
    image: commons(
      "Kurdish_Newroz_celebration%2C_Akre.jpg",
      "A large Kurdish Newroz (New Year) celebration with fire and flags on a hillside",
      "Historyofmiddleeast / Wikimedia Commons (CC0)"
    ),
    citations: [
      {
        label:
          "Kurdistan Memory Programme - Film Library (500+ films of survivor testimony)",
        url: "https://kurdistanmemoryprogramme.com/film-library/",
      },
      {
        label:
          "YouTube - Anfal campaign & Kurdish genocide documentaries (search)",
        url: "https://www.youtube.com/results?search_query=Anfal+campaign+Kurdish+genocide+documentary",
      },
      {
        label:
          "Human Rights Watch - Genocide in Iraq: The Anfal Campaign Against the Kurds (full report)",
        url: "https://www.hrw.org/reports/1993/iraqanfal/",
      },
      {
        label:
          "The 1991 Kurdish Exodus - historical overview of the mass flight from Iraq",
        url: "https://en.wikipedia.org/wiki/1991_Iraqi_uprisings",
      },
    ],
  },
];

/** Timeline bounds locked to the late 1980s narrative window */
export const TIMELINE_START_YEAR = 1986;
export const TIMELINE_END_YEAR = 1990;
