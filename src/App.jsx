import { useState, useEffect, useRef } from "react";

const GREEN = "#1a7a3a";
const GREEN_LIGHT = "#e8f5ec";
const GREEN_MID = "#2e9e4f";
const GREEN_DARK = "#145c2b";

const topics = [
  { id: "leaders", icon: "ti-crown", label: "Political Leaders" },
  { id: "foreign", icon: "ti-world", label: "Foreign Policy" },
  { id: "neighbors", icon: "ti-map-pin", label: "Neighboring Countries" },
  { id: "economy", icon: "ti-chart-bar", label: "Economy of Pakistan" },
  { id: "constitution", icon: "ti-file-text", label: "Constitution" },
  { id: "culture", icon: "ti-palette", label: "Diverse Culture" },
  { id: "education", icon: "ti-school", label: "Education" },
];

const data = {
  leaders: {
    title: "Political Leaders of Pakistan",
    subtitle: "Key figures from 1947 to present",
    sections: [
      {
        heading: "Quaid-e-Azam Muhammad Ali Jinnah (1876–1948)",
        color: GREEN,
        points: [
          "First Governor General of Pakistan (Aug 1947 – Sep 1948)",
          "Founded Pakistan on 14 August 1947 through the Two-Nation Theory",
          "Joined Indian National Congress (1906), then All India Muslim League (1913)",
          "Presented 14 Points (1929) in response to the Nehru Report",
          "Championed Lucknow Pact (1916) for Hindu-Muslim unity",
          "Led Muslim League to win all 30 Muslim seats in 1945 Central Legislature elections",
          "Declared Urdu as national language but allowed provincial languages",
          "Charismatic, visionary leader with strong commitment to constitutional methods",
        ],
      },
      {
        heading: "Liaquat Ali Khan (1895–1951)",
        color: "#1a5276",
        points: [
          "First Prime Minister of Pakistan (1947–1951)",
          "Introduced the Objectives Resolution in March 1949",
          "Described the Resolution as 'the most important occasion in the life of this country, next only to independence'",
          "Assassinated on 16 October 1951 in Rawalpindi",
          "Laid constitutional foundations of the new state",
        ],
      },
      {
        heading: "Governor Generals & Early Leaders (1947–1958)",
        color: "#6c3483",
        points: [
          "Khawaja Nazimuddin: 2nd GG (1948–51), 2nd PM (1951–53)",
          "Ghulam Mohammad: 3rd GG (1951–55), dissolved 1st Constituent Assembly in 1954",
          "Iskander Mirza: Last GG (1955–56), 1st President (1956–58)",
          "7 Prime Ministers in 11 years (1947–58) — extreme political instability",
          "Muhammad Ali Bogra Formula (1953) resolved representation deadlock",
        ],
      },
      {
        heading: "Ayub Khan (1958–1969)",
        color: "#784212",
        points: [
          "First military ruler; imposed Martial Law on 7 October 1958",
          "Introduced Basic Democracies system with 40,000 Basic Democrats in each province",
          "Promulgated Constitution of 1962 — Presidential system",
          "Signed Tashkand Pact (1966) with India after 1965 war — caused public resentment",
          "Initiated Green Revolution and industrial development",
          "Resigned under public pressure in March 1969",
        ],
      },
      {
        heading: "Yahya Khan (1969–1971)",
        color: "#922b21",
        points: [
          "Chief Martial Law Administrator after Ayub Khan",
          "Held first General Elections in December 1970 — Awami League won 160 seats, PPP won 81",
          "Failure to transfer power to Awami League caused civil war",
          "East Pakistan separated as Bangladesh on 16 December 1971",
          "Handed power to Z.A. Bhutto on 20 December 1971",
        ],
      },
      {
        heading: "Zulfikar Ali Bhutto (1971–1977)",
        color: "#117a65",
        points: [
          "First civilian CMLA; became President then Prime Minister",
          "Spearheaded unanimous 1973 Constitution — still in force",
          "Nationalized key industries, banks, schools and colleges",
          "New Labour and Health policies introduced",
          "PPP won 1977 elections but opposition alleged rigging → protest movements",
          "Overthrown by General Zia ul-Haq on 5 July 1977; executed in April 1979",
        ],
      },
      {
        heading: "General Zia ul-Haq (1977–1988)",
        color: "#1c2833",
        points: [
          "Longest military rule in Pakistan's history (11 years)",
          "Introduced Islamization: Shariat Courts (1979), Federal Shariat Court (1981), Zakat/Ushr, Hudood Ordinance",
          "Introduced interest-free banking (1981)",
          "8th Constitutional Amendment (1985) increased presidential powers",
          "Held non-party elections in February 1985; withdrew Martial Law December 1985",
          "Died in a plane crash on 17 August 1988",
        ],
      },
      {
        heading: "Democratic Period (1988–1999)",
        color: "#1a5276",
        points: [
          "Benazir Bhutto: First female PM of a Muslim country (1988–90, 1993–96)",
          "Nawaz Sharif: PM (1990–93, 1997–99); introduced 13th Amendment to restore PM's powers",
          "No civilian government completed its five-year term",
          "58-2B clause of 8th Amendment used to repeatedly dismiss elected governments",
          "Complaints of corruption, weak coalitions, and political confrontation",
        ],
      },
      {
        heading: "General Pervez Musharraf (1999–2008)",
        color: "#784212",
        points: [
          "Took over as Chief Executive after dismissing Nawaz government (October 1999)",
          "Introduced New Local Bodies System — devolution to district level",
          "Held referendum (April 2002) and general elections (October 2002)",
          "Joined US-led coalition against terrorism post-9/11",
          "Introduced Legal Framework Order (LFO) 2002",
          "Resigned in August 2008 under pressure from coalition government",
        ],
      },
    ],
  },
  foreign: {
    title: "Foreign Policy of Pakistan",
    subtitle: "Key principles and major relationships",
    sections: [
      {
        heading: "Core Objectives of Foreign Policy",
        color: GREEN,
        points: [
          "Protection of independence, sovereignty and territorial integrity",
          "Primary concern is SECURITY through diplomacy and military arrangements",
          "Good relations with all nations based on mutual interest, cordiality, and non-interference",
          "Peaceful resolution of all disputes and conflicts",
          "Faith in the UN Charter and international law",
          "Pakistan functions at both bilateral and multilateral levels",
          "Member of UN (since 30 September 1947) — Security Council membership 6 times",
        ],
      },
      {
        heading: "Relations with United States",
        color: "#1a3a5c",
        points: [
          "Generally friendly but strained on nuclear issue, arms sales, and Kashmir",
          "Pakistan joined SEATO and CENTO as part of US Cold War alliances",
          "Close ties during Soviet-Afghan War (1979–89)",
          "Tensions after nuclear tests in 1998 — US imposed sanctions",
          "Post-9/11: Pakistan became key US partner in War on Terror",
          "Withdrew support from Taliban and joined international coalition",
        ],
      },
      {
        heading: "Relations with China",
        color: "#922b21",
        points: [
          "China proved most reliable and consistent friend across decades",
          "Pakistan supported China's entry into the UN",
          "Close cooperation in defence, industry, science and technology",
          "Karakoram Highway — major bilateral infrastructure link",
          "CPEC (China-Pakistan Economic Corridor) — flagship BRI project",
          "Joint projects in nuclear energy, weapons, and manufacturing",
        ],
      },
      {
        heading: "Relations with Russia",
        color: "#6c3483",
        points: [
          "Frequent problems during Cold War — Russia favored India",
          "Russia assisted in establishing Karachi Steel Mill",
          "Post-Cold War era: efforts to normalize relations",
          "Russia's pro-India stance on Kashmir remained a point of tension",
          "Recent decades show improved economic and diplomatic engagement",
        ],
      },
      {
        heading: "Organization of Islamic Conference (OIC)",
        color: "#117a65",
        points: [
          "Pakistan among 51 Muslim nations at inaugural session in Rabat (1969)",
          "OIC's second conference hosted in Lahore (1974)",
          "Pakistan pushed for OIC to address political, economic, technical and scientific issues",
          "OIC consistently supported Pakistan on the Kashmir dispute",
          "Pakistan values pan-Islamic solidarity as a foreign policy cornerstone",
        ],
      },
      {
        heading: "Regional Organizations",
        color: "#784212",
        points: [
          "RCD (Regional Cooperation Development): Pakistan, Iran, Turkey signed in July 1964",
          "Renamed as ECO (Economic Cooperation Organisation) in 1985",
          "ECO expanded to include Afghanistan and 5 Central Asian Republics, Azerbaijan",
          "SAARC: South Asian Association for Regional Cooperation",
          "CENTO: Central Treaty Organisation — Cold War era security pact",
        ],
      },
      {
        heading: "UN and Global Issues",
        color: "#1c2833",
        points: [
          "Pakistan active in UN peace-keeping missions worldwide",
          "Strong advocate for anti-colonialism and right of self-determination",
          "Opposed racial discrimination in Rhodesia, South Africa, Namibia",
          "Champion of peaceful use of nuclear technology",
          "Stressed arms control — opposed arms races at all levels",
          "Active participant in global counter-terrorism efforts post-2001",
        ],
      },
    ],
  },
  neighbors: {
    title: "Pakistan & Neighboring Countries",
    subtitle: "Key bilateral relationships and disputes",
    sections: [
      {
        heading: "Relations with India",
        color: "#922b21",
        points: [
          "Most problematic area of Pakistan's foreign policy since 1947",
          "Three major wars: 1947–48, 1965, and 1971",
          "Kashmir remains the core dispute — India declared it 'integral part', Pakistan supports UN resolutions for plebiscite",
          "Indus Waters Treaty (1960) mediated by World Bank — settled canal water dispute",
          "India cut off canal water to Pakistan in 1948 as an economic weapon",
          "Tensions escalated with nuclear tests by both (1998)",
          "Limited conflict at Line of Control (Kargil 1999)",
          "India-Pakistan trade was cut off in 1949 after currency dispute",
          "Both nations are members of SAARC",
        ],
      },
      {
        heading: "The Kashmir Issue",
        color: "#1a3a5c",
        points: [
          "Most important state — Hindu ruler, Muslim majority population",
          "Indian troops landed in Srinagar on 27 October 1947 after ruler signed accession",
          "Pakistan maintains the issue should be resolved under UN Resolutions",
          "People of Kashmir revolted in Poonch — widespread uprising against ruler",
          "India promised a plebiscite but never held one",
          "Insurgency in Indian-held Kashmir since 1989 — India blames Pakistan",
          "OIC, Muslim world, and Pakistan consistently call for self-determination",
        ],
      },
      {
        heading: "Relations with Afghanistan",
        color: "#784212",
        points: [
          "Neighboring state sharing Durand Line border (drawn November 1893, ~1,200 miles)",
          "Afghanistan historically raised 'Pakhtunistan' issue — created problems for Pakistan",
          "Soviet intervention (1979) gave birth to Mujahideen groups and later Taliban",
          "Pakistan hosted millions of Afghan refugees during Soviet-Afghan War",
          "Post-9/11: Pakistan withdrew support from Taliban",
          "Karzai government took over reconstruction — Pakistan supported stability",
          "Ongoing tensions over border crossings and militant sanctuaries",
        ],
      },
      {
        heading: "Relations with Iran",
        color: "#117a65",
        points: [
          "First country to recognize Pakistan after independence",
          "Iran's King was first foreign head of state to visit Pakistan",
          "Joint membership in CENTO, RCD, and ECO",
          "Iran supported Pakistan in wars with India",
          "Stressed liberty for the people of Jammu and Kashmir",
          "Pakistan welcomed the Iranian Revolution (February 1979)",
          "President Rafsanjani visited (March 1997), President Khatami visited (December 2002)",
          "Long historical and cultural ties; share ~590-mile border",
        ],
      },
      {
        heading: "Relations with China",
        color: GREEN,
        points: [
          "~600 km border in Northern Areas — Silk Route is major link",
          "China is Pakistan's most reliable strategic partner",
          "Karakoram Highway connects the two countries",
          "Close defense, economic, and technological cooperation",
          "CPEC: Multi-billion dollar infrastructure corridor",
          "China vetoed anti-Pakistan resolutions in UN Security Council",
          "Joint development of JF-17 Thunder fighter aircraft",
        ],
      },
      {
        heading: "Junagadh, Hyderabad & Princely States",
        color: "#6c3483",
        points: [
          "Over 560 princely states at partition — most joined India through British pressure",
          "Junagadh: Muslim ruler, Hindu majority — Pakistan accepted accession but India took control via referendum",
          "Hyderabad: Geographically surrounded by India — Nizam wanted independence; Indian troops seized it in September 1948",
          "Kashmir: Most critical case — Muslim majority, Hindu ruler; became permanent dispute",
          "Hindu-British conspiracy blocked states from joining Pakistan according to Pakistani view",
        ],
      },
      {
        heading: "Relations with Muslim Neighbors",
        color: "#1c2833",
        points: [
          "Saudi Arabia: Sacred country; strong support on Kashmir and OIC matters",
          "UAE, Kuwait and Gulf States: Close cordial ties; Gwadar port opened new economic era",
          "Turkey: Long history of joint arrangements in CENTO, RCD, ECO",
          "Bangladesh: Recognized by Pakistan in 1974 — relations normalized gradually; both in SAARC and OIC",
        ],
      },
    ],
  },
  economy: {
    title: "Economy of Pakistan",
    subtitle: "Structure, sectors, and challenges",
    sections: [
      {
        heading: "Overview of Pakistan's Economy",
        color: GREEN,
        points: [
          "Population of 245 million (2022) with 10th largest labour force in the world",
          "Population growth rate: 2.0% per annum (Census 2017)",
          "Mixed economy: elements of both free market and command systems",
          "Pakistan experienced fastest growth phases in South Asia despite instability",
          "Free market periods: democratic governments (1988–99, 2008 onwards)",
          "Command economy era: nationalization under Bhutto (1971–77) and dictatorships",
          "Public debt exceeded 60% of GDP — persistent economic challenge",
          "Pakistan has vast reserves of coal, oil, gold, gas but depends on foreign aid",
        ],
      },
      {
        heading: "Agriculture Sector",
        color: "#117a65",
        points: [
          "Largest sector: 22.7% of GDP, employs 37.4% of total labour force",
          "Accounts for 65% of exports and supports industrial raw material supply",
          "Total area: 80 million hectares; cultivable: 23 million hectares",
          "Major crops: cotton, wheat, rice, sugarcane, maize",
          "Minor crops: pulses, oilseeds, jawar, bajra, gram, barley, onions, potatoes, tobacco",
          "Fruits: apple, mango, kinnow, banana, guava",
          "Two major seasons: Rabi (Oct–May: wheat, gram) and Kharif (May–Nov: rice, cotton)",
          "Problems: outdated methods, water logging, salinity, crop diseases, low productivity",
          "Land reforms introduced in 1959, 1972, and 1977 to reduce large holdings",
          "In rural areas, about two-thirds of population lives from agriculture-allied activities",
        ],
      },
      {
        heading: "Industrial Sector",
        color: "#1a3a5c",
        points: [
          "Manufacturing is second largest sector: 21% share in GDP",
          "Employs 14% of total labour force",
          "Divided into large scale manufacturing and SMEs (Small and Medium Enterprises)",
          "Progress in: textiles, sugar, fertilizer, cement, engineering goods, plastics, electrical goods",
          "Pakistan Industrial Development Corporation (PIDC) established 1950",
          "Industrial Development Bank of Pakistan (IDBP) set up 1961",
          "Nationalization under Bhutto (1970s) caused industrial output to suffer",
          "Since 1990s: denationalization and privatization policies adopted",
          "Karachi Steel Mill built with Soviet assistance",
          "Heavy Mechanical Complex (HMC) Taxila built with Chinese cooperation",
        ],
      },
      {
        heading: "Services Sector",
        color: "#6c3483",
        points: [
          "Largest sector: contributes 58% of GDP",
          "Accounts for about 26% of total tax revenues",
          "Sub-sectors: transportation, communication, storage, retail/wholesale trade, insurance, finance, housing, public administration",
          "Major employer and source of employment for urban workers",
          "Strongly linked to agricultural and industrial sectors",
          "Creates linkages with other countries through trade and investment",
          "Growing employment share as people move from agriculture to services",
          "Reduces poverty and improves quality of life",
        ],
      },
      {
        heading: "Major Economic Challenges",
        color: "#922b21",
        points: [
          "Inconsistent government policies have failed the country repeatedly",
          "Elite (capitalists and landlords) joined with military-bureaucracy to oust democratic governments",
          "Linkage with international monetary institutions (IMF/World Bank) since 1980s created debt trap",
          "Excessive dependence on imports and energy sector shortages hurt foreign exchange",
          "Continuous devaluation of Pakistani rupee",
          "Public debt exceeds 60% of GDP",
          "Agriculture shares now ~21% of GDP (was over 50% in 1947)",
          "Industrial and services sectors grew: industry from 8% to 21%, services from 39% to 58%",
        ],
      },
      {
        heading: "Natural Resources",
        color: "#784212",
        points: [
          "Coal: found in Sindh (Thar), Balochistan (Maach, Hernai), Punjab (Makarwal)",
          "Oil: reserves in Jhelum, Mianwali, Attock, Chakwal, Dhodak",
          "Gas: major fields in Sui, Mari, Uch, Khairpur, Jacobabad",
          "Chromite: Zoab (Muslim Bagh), Chaghai, Malakand",
          "Uranium: DG Khan, Hazara, Kohat — vital for atomic power",
          "Gypsum, sulphur, iron ore also available in various regions",
          "Forest cover only 4–5% of total area (standard is 25%)",
          "Indus Basin canal system — world's largest contiguous irrigation system",
        ],
      },
    ],
  },
  constitution: {
    title: "Constitution of Pakistan",
    subtitle: "From Objectives Resolution to 1973 Constitution",
    sections: [
      {
        heading: "Objectives Resolution (1949)",
        color: GREEN,
        points: [
          "Passed by First Constituent Assembly on 12 March 1949 under Liaquat Ali Khan",
          "First constitutional document — foundation of all future constitutions",
          "Key features: Sovereignty belongs to Allah; authority exercised by people as sacred trust",
          "Principles of democracy, freedom, equality, tolerance and social justice per Islamic teachings",
          "Muslims enabled to organize lives per Quran and Sunnah",
          "Minorities to freely practice religion and develop their cultures",
          "Pakistan to be a Federation with autonomous units",
          "Remained Preamble of all constitutions; made substantive part of 1973 Constitution via Article 2-A (1985)",
          "Liaquat Ali Khan called it 'the most important occasion in the life of this country, next only to independence'",
        ],
      },
      {
        heading: "Constitutional Issues (1947–56)",
        color: "#784212",
        points: [
          "Six major issues: Federalism, Representation, Electorate type, National Language, Parliamentary vs Presidential, Islamic vs Secular State",
          "Basic Principles Committee (BPC) formed 12 March 1949 — produced 3 reports",
          "East-West parity dispute: East Pakistan had larger population but was treated as equal to West",
          "Language controversy: Urdu vs Bengali — Language Movement in East Pakistan February 1952",
          "Muhammad Ali Bogra Formula (1953) resolved representation deadlock with bicameral solution",
          "One Unit Scheme (October 1955) merged all West Pakistan provinces into one unit",
          "Second Constituent Assembly formed June–July 1955 after GG Ghulam Mohammad dissolved the first in 1954",
        ],
      },
      {
        heading: "Constitution of 1956",
        color: "#1a3a5c",
        points: [
          "234 articles, 13 parts, 6 schedules — enacted 23 March 1956",
          "Country named 'Islamic Republic of Pakistan' for first time",
          "Parliamentary system: President as Head of State, PM heads government",
          "Unicameral legislature: 300-member National Assembly (150 from each wing — principle of parity)",
          "Federal system with three lists: Federal, Provincial, Concurrent",
          "Independent judiciary with Supreme Court",
          "Both Urdu and Bengali as national languages",
          "No law against Quran and Sunnah; existing laws to be Islamized",
          "Drawbacks: federal list reduced, regional loyalties strengthened by parity",
          "Abrogated on 7 October 1958 — only worked March 1956 to October 1958",
        ],
      },
      {
        heading: "Constitution of 1962",
        color: "#117a65",
        points: [
          "250 articles, 5 schedules — promulgated by Ayub Khan 1 March 1962; enforced 8 June 1962",
          "Presidential system: powerful President — focal point of executive, legislative, and judicial powers",
          "President: Muslim, at least 40 years, elected indirectly for 5-year term",
          "One house: National Assembly with 150 seats + 6 women seats; all indirectly elected",
          "Two provinces: East and West Pakistan; only Central list given",
          "Islamic provisions in 'Principles of Policy' — not in main constitution",
          "Advisory Council for Islamic Ideology established (5–12 members)",
          "Islamic Research Institute created",
          "Political parties initially not allowed; Political Parties Act introduced later in 1962",
          "Abrogated 25 March 1969",
        ],
      },
      {
        heading: "Constitution of 1973",
        color: "#6c3483",
        points: [
          "280 articles, 12 parts — approved unanimously 10 April 1973; enforced 14 August 1973",
          "Parliamentary system: powerful PM, weak President — PM acts on advice of PM",
          "Bicameral Parliament: Senate (upper house, equal provincial representation) + National Assembly (direct elections, population basis)",
          "Original National Assembly strength: 210; now 342",
          "Senate originally 63 members; raised to 87 then 100",
          "Federal system: 4 provinces + federally administered areas; Federal + Concurrent lists; residual powers to provinces",
          "Islam declared State Religion; Objectives Resolution as Preamble (made substantive in 1985)",
          "Urdu declared national language; English retained as official for 15 years",
          "Single citizenship; Rule of Law; Independent Judiciary",
          "High Treason: unconstitutional abrogation of Constitution declared High Treason",
          "Suspended 1977–85 and 1999–2002; operational with amendments 1985–99 and 2002 onwards",
          "Federal Shariat Court added in 1981",
        ],
      },
      {
        heading: "Islamization Steps by Governments",
        color: "#922b21",
        points: [
          "Hudood Ordinance (1977): Islamic punishments for theft, adultery, alcohol",
          "Zakat and Ushr Ordinance (1980): Zakat deducted from bank accounts; Ushr = 10% on agricultural yield",
          "Federal Shariat Courts (1981): Decides issues in light of Quran and Sunnah",
          "Interest-Free Banking (1981): Account holder becomes bank's profit/loss partner",
          "Teaching of Islamiat and Pakistan Studies made compulsory in all universities",
          "Islamic University established in Islamabad; Shariat faculties in universities",
          "New Education Policy (1979) based on Islamic concepts",
          "Ban on anti-Islamic/divisive literature",
          "Nizam-e-Salat: five daily prayers encouraged in offices; Azan on radio and TV",
        ],
      },
    ],
  },
  culture: {
    title: "Diverse Culture of Pakistan",
    subtitle: "Rich provincial and national heritage",
    sections: [
      {
        heading: "Punjabi Culture",
        color: GREEN,
        points: [
          "Punjab means 'Land of Five Rivers' — 56% of Pakistan's total population; 36 districts",
          "Contributes 50–60% of national GDP",
          "Language: Punjabi with dialects — Pothwari, Hindko, Jhangvi, Shahpuri, Majhi, Saraiki",
          "Bhangra is most famous musical genre; Sammi, Dhamal, Lodhi are popular dances",
          "Rich Sufi tradition: Bulleh Shah (Kafi poet), Shah Hussain, Sultan Bahu, Mian Mohammad Baksh, Baba Farid",
          "Famous folk tales: Heer Ranjha (Waris Shah — 'Shakespeare of Punjabi'), Sassi-Punnu, Sohni-Mahiwal",
          "Cuisine: Tandoori chicken, roti/rice-based meals, spicy curries; tea served to guests",
          "Attire: Patiala shalwar; women wear shalwar suits; men wear kurta-pyjama",
          "Sports: Kabaddi, wrestling, football, hockey, horse racing, cricket",
          "Festivals: Basant (kite-flying), Baisakhi, Teej; National Horse and Cattle Show in Lahore",
          "Caste system still present but fading with education",
        ],
      },
      {
        heading: "Sindhi Culture",
        color: "#784212",
        points: [
          "Sindh named after River Indus ('Sindhu' = sea in Sanskrit)",
          "Dravidian civilizations urbanized around 3000 BC → Indus Valley Civilization",
          "British occupied Sindh in 1843; became part of Pakistan in 1947",
          "Sindhi language has 2,400-year history; Indo-Aryan base with Arabic, Persian, Dravidian vocabulary",
          "Dialects: Saraiki, Kutchi, Memoni, Brohi, Dhatki",
          "Ajrak and Sindhi Topi: most iconic cultural symbols (block-printed shawls in red, black, yellow)",
          "Staple diet: rice and wheat-based flatbread (phulka) with one sauced and one dry dish",
          "Sports: Kabaddi, Malakhra, Wanj Watts, Horse Dancing, Horse Racing, Cattle Race",
          "Sufi heritage: Shah Abdul Latif Bhitai — great poet, peace activist, promoter of truth",
          "Agriculturally oriented society; lush Indus Plains; nomadic lifestyle in Thar desert regions",
        ],
      },
      {
        heading: "Pashtun Culture",
        color: "#1a3a5c",
        points: [
          "Origins debated: Aryan, Jewish, Arab, or mixed heritage theories",
          "Famous foods: Tikka, Chapli Kabab, Kabuli Palaw, Kawa (green tea), long naans, Suji ka halwa",
          "Rich poetry tradition: Amir Kror Suri, Khushal Khan Khattak, Rahman Baba",
          "Dance forms: Khattak dance, Masood, Waziri — energetic warrior dances",
          "Attire: Partoog-Korte (shalwar kameez equivalent); Pakul cap; white Kufi in Peshawar region; Karakul cap for tribal chiefs",
          "Women wear long gowns with head covering and elaborate handmade jewelry",
          "Governed by Pashtunwali — tribal code of honor, hospitality, revenge",
          "Conservative society, especially in regions bordering Afghanistan",
        ],
      },
      {
        heading: "Balochi Culture",
        color: "#117a65",
        points: [
          "Rich in traditions and artwork despite barren land and mountains",
          "Famous for Balochi weaving — female-dominated craft",
          "Storytelling is a core cultural tradition; high value placed on artists and storytellers",
          "Men's attire: turban, broad baggy shalwar, knee-length shirt; Women: front-pocket shirt with mirror work and large Dupatta",
          "Music instruments: Nal (flute), Tamboura, Soros",
          "Wedding songs: Nazenk and Salon",
          "Cuisine: rice and millet; Sajji (whole roasted animal) as favourite dish; vegetables, milk, butter",
          "Sports: Chauk, Ji, wrestling, horse racing, shooting; betting games among rich clans",
        ],
      },
      {
        heading: "National Culture & Heritage",
        color: "#6c3483",
        points: [
          "Modern Pakistanis blend of Harappan, Indo-Aryan, Saka, Parthian, Kushan, Arab, Turkic, Mughal heritage",
          "National dress shalwar qamiz originates from Turko-Iranian Central Asian nomads",
          "Pakistani society: 96% Muslim, multilingual, traditional family values",
          "Joint family system giving way to nuclear families in urban centers",
          "Music: Qawwali, Ghazal Gayaki, folk music, modern fusion (Nusrat Fateh Ali Khan — global icon)",
          "Architecture: Pre-Islamic (Mohenjo Daro, Harappa), Islamic-Mughal (Badshahi Mosque, Lahore Fort), Colonial, Post-Colonial (Faisal Mosque, Minar-e-Pakistan)",
          "Literature: Urdu, Sindhi, Punjabi, Pashto, Baluchi, Persian, English",
          "National poet Muhammad Iqbal wrote in Persian and Urdu; Asrar-i-Khudi is most famous work",
          "Faiz Ahmed Faiz — most notable contemporary Urdu poet",
          "Pakistan ranked 46th on A.T. Kearney/FP Globalization Index",
          "Over 4 million Pakistanis abroad — cultural connections with diaspora",
        ],
      },
      {
        heading: "Festivals and Religion",
        color: "#922b21",
        points: [
          "Religious: Eid ul-Fitr (after Ramadan), Eid ul-Adha (sacrifice of animal), Eid Milad-un-Nabi, Ashurah (9–10 Muharram)",
          "National: Pakistan Day (23 March), Independence Day (14 August), Defence Day (6 September)",
          "Birth anniversaries: Quaid-e-Azam (25 Dec), Allama Iqbal (9 Nov)",
          "Labour Day: 1 May (public holiday)",
          "Sikhs visit holy sites in Punjab — shrine of Guru Nanak at Hasan Abdal and birthplace at Nankana Sahib",
          "Hindus, Buddhists, Sikhs, Christians celebrate their own festivals",
          "Sufi fairs and festivals at shrines throughout the year",
        ],
      },
    ],
  },
  education: {
    title: "Education in Pakistan",
    subtitle: "System, challenges, and reforms",
    sections: [
      {
        heading: "Importance of Education",
        color: GREEN,
        points: [
          "Key to individual, societal and national development",
          "Shapes natural qualities and talents of individuals",
          "Provides confidence, goal orientation and civic awareness",
          "Should integrate nation-building and transmit primary values",
          "Indicator of socio-economic development — Islam explicitly values education",
          "Only educated human resources can address challenges of changing times",
          "Provides entitlement to jobs and professions",
          "Promotes character building and socialization",
        ],
      },
      {
        heading: "Education System — Levels",
        color: "#1a3a5c",
        points: [
          "Primary: Classes 1–5 (efforts to make universal; mosque schools also operate at this level)",
          "Middle: Classes 6–8",
          "Secondary (Matric): Classes 9–10",
          "Higher Secondary (Intermediate): Classes 11–12",
          "Degree Level: 2–3 year Bachelor's degree (B.A./B.Sc.)",
          "Postgraduate: M.A., M.Sc., M.Phil., Ph.D.; specialized diplomas",
          "Professional: Medicine, Engineering, Business, Commerce, Law",
          "Adult Education: for those who missed formal education",
          "Distance Education: Allama Iqbal Open University; Virtual University (TV/Internet)",
          "Private sector: English-medium schools, private colleges and universities",
        ],
      },
      {
        heading: "Key Issues in Education",
        color: "#922b21",
        points: [
          "Resource allocation: far below international standards; most funds go to salaries not development",
          "Low literacy rate: official rate 46%; functional literacy even lower; female literacy much lower",
          "Rural areas: literacy is minimal in parts of Balochistan",
          "Enrolment and retention: many children not enrolled; high dropout at primary and high school levels",
          "Ghost schools: many schools exist only on paper",
          "Teacher shortage: qualified teachers scarce at lower levels; high student-teacher ratios",
          "Examination system: tests memory over comprehension; annual vs semester debate ongoing",
          "Politicization: student groups linked to political parties → violence in institutions",
          "Three-tier system: English-medium elite schools, Urdu-medium public schools, Madrassas — creates inequality",
        ],
      },
      {
        heading: "Government Initiatives",
        color: "#117a65",
        points: [
          "Education integrated into all Five Year Plans and Yearly Plans",
          "Education Commission established; new Education Policies introduced over decades",
          "Free and compulsory primary education policy introduced",
          "Islamiat and Pakistan Studies made compulsory for all levels up to graduation (under Zia)",
          "New Education Policy 1979: Islamic character added to syllabus",
          "Military-linked universities: NUST, Bahria University, Air Force University",
          "University education in agriculture (Faisalabad) and engineering emphasized",
          "Research on high-yield seeds shared with farmers",
        ],
      },
      {
        heading: "Types of Education Institutions",
        color: "#6c3483",
        points: [
          "Government schools: majority of schools, Urdu medium, under-resourced",
          "Private schools: English-medium, expensive, limited access for poor",
          "Madrassas (religious schools): provide Islamic education; large student population",
          "Military foundation schools: high-quality technical and professional education",
          "Open/Distance universities: Allama Iqbal Open University; Virtual University",
          "Technical and vocational institutions: TEVTA and similar bodies",
          "Colleges and universities: both public and private sectors",
        ],
      },
      {
        heading: "Challenges and Way Forward",
        color: "#784212",
        points: [
          "Pakistan lags behind many developing countries in education outcomes",
          "Technical education at all levels is the only path to meet modern challenges",
          "Spending on education must be increased significantly",
          "Primary education must be made truly universal",
          "Women's education must be enhanced — key to broader development",
          "Reduce three-tier disparity in school system",
          "Combat ghost schools and teacher absenteeism",
          "Align education with Pakistan's ideological goals and practical economic needs",
          "Modern technology and IT education must be integrated at all levels",
        ],
      },
    ],
  },
};

function Badge({ text, color }) {
  return (
    <span style={{
      display: "inline-block",
      padding: "2px 10px",
      borderRadius: 20,
      fontSize: 11,
      fontWeight: 500,
      background: color + "22",
      color: color,
      border: `1px solid ${color}44`,
      letterSpacing: 0.3,
    }}>{text}</span>
  );
}

function SectionCard({ section, index }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), index * 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      style={{
        opacity: mounted ? 1 : 0,
        transform: mounted ? "translateY(0)" : "translateY(12px)",
        transition: "opacity 0.35s ease, transform 0.35s ease",
        background: "#fff",
        borderRadius: 12,
        border: `1.5px solid ${open ? section.color + "55" : "#e5e7eb"}`,
        overflow: "hidden",
        marginBottom: 10,
        boxShadow: open ? `0 2px 12px ${section.color}18` : "none",
        transition: "opacity 0.35s ease, transform 0.35s ease, border-color 0.2s, box-shadow 0.2s",
      }}
    >
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          padding: "14px 18px",
          background: open ? section.color + "0d" : "transparent",
          border: "none",
          cursor: "pointer",
          textAlign: "left",
          transition: "background 0.2s",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: section.color,
            flexShrink: 0,
            display: "inline-block",
          }} />
          <span style={{ fontWeight: 500, fontSize: 14, color: "#1a1a1a", lineHeight: 1.4 }}>
            {section.heading}
          </span>
        </div>
        <i
          className={`ti ti-chevron-${open ? "up" : "down"}`}
          style={{ fontSize: 16, color: section.color, flexShrink: 0, transition: "transform 0.2s" }}
          aria-hidden="true"
        />
      </button>
      {open && (
        <div style={{ padding: "4px 18px 16px 18px" }}>
          <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
            {section.points.map((p, i) => (
              <li key={i} style={{
                display: "flex",
                gap: 10,
                padding: "5px 0",
                fontSize: 13.5,
                color: "#2d2d2d",
                lineHeight: 1.55,
                borderBottom: i < section.points.length - 1 ? "1px solid #f3f3f3" : "none",
              }}>
                <span style={{ color: section.color, flexShrink: 0, marginTop: 2, fontWeight: 700 }}>›</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function TopicView({ topicId }) {
  const topic = data[topicId];
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(false);
    const t = setTimeout(() => setVisible(true), 40);
    return () => clearTimeout(t);
  }, [topicId]);

  if (!topic) return null;

  return (
    <div style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(16px)",
      transition: "opacity 0.3s ease, transform 0.3s ease",
    }}>
      <div style={{
        background: `linear-gradient(135deg, ${GREEN}15 0%, ${GREEN}06 100%)`,
        border: `1px solid ${GREEN}30`,
        borderRadius: 14,
        padding: "20px 22px 16px",
        marginBottom: 20,
      }}>
        <h2 style={{ margin: 0, fontSize: 20, fontWeight: 600, color: GREEN_DARK }}>{topic.title}</h2>
        <p style={{ margin: "4px 0 0", fontSize: 13, color: "#666" }}>{topic.subtitle}</p>
        <div style={{ marginTop: 10, display: "flex", gap: 6, flexWrap: "wrap" }}>
          <Badge text={`${topic.sections.length} sections`} color={GREEN} />
          <Badge text={`${topic.sections.reduce((a, s) => a + s.points.length, 0)} key points`} color="#1a5276" />
        </div>
      </div>

      {topic.sections.map((s, i) => (
        <SectionCard key={i} section={s} index={i} />
      ))}
    </div>
  );
}

export default function App() {
  const [active, setActive] = useState("leaders");
  const [sideOpen, setSideOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = topics.filter(t =>
    t.label.toLowerCase().includes(search.toLowerCase())
  );

  const activeTopic = topics.find(t => t.id === active);

  return (
    <div style={{ minHeight: "100vh", background: "#f7f9f7", fontFamily: "system-ui, sans-serif" }}>
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; }
        @media (max-width: 700px) {
          .sidebar { display: none !important; }
          .sidebar.mobile-open { display: flex !important; }
          .main-content { margin-left: 0 !important; }
          .hamburger { display: flex !important; }
        }
        .nav-btn:hover { background: ${GREEN}18 !important; }
        .nav-btn.active { background: ${GREEN}22 !important; border-right: 3px solid ${GREEN} !important; }
        .hamburger { display: none; }
        @keyframes fadeSlide { from { opacity:0; transform:translateX(-8px) } to { opacity:1; transform:none } }
      `}</style>

      {/* Header */}
      <header style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        height: 56,
        background: "#fff",
        borderBottom: "1px solid #e5e7eb",
        display: "flex",
        alignItems: "center",
        padding: "0 20px",
        zIndex: 100,
        gap: 12,
      }}>
        <button
          className="hamburger"
          onClick={() => setSideOpen(o => !o)}
          style={{
            border: "none", background: "none", cursor: "pointer",
            padding: 6, borderRadius: 6, color: GREEN_DARK,
          }}
          aria-label="Toggle menu"
        >
          <i className="ti ti-menu-2" style={{ fontSize: 22 }} aria-hidden="true" />
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>

          <span style={{ fontWeight: 600, fontSize: 16, color: GREEN_DARK }}>Pak Studies</span>
          <span style={{
            fontSize: 11, padding: "2px 8px", borderRadius: 20,
            background: GREEN + "20", color: GREEN,
            fontWeight: 500, border: `1px solid ${GREEN}40`,
          }}>Final Exam Prep</span>
        </div>

        <div style={{ flex: 1, maxWidth: 320, marginLeft: "auto" }}>
          <div style={{ position: "relative" }}>
            <i className="ti ti-search" style={{
              position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)",
              fontSize: 15, color: "#999",
            }} aria-hidden="true" />
            <input
              type="text"
              placeholder="Search topics…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{
                width: "100%",
                padding: "7px 12px 7px 32px",
                borderRadius: 8,
                border: "1px solid #ddd",
                fontSize: 13,
                outline: "none",
                background: "#fafafa",
              }}
            />
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <aside
        className={`sidebar${sideOpen ? " mobile-open" : ""}`}
        style={{
          position: "fixed",
          top: 56, left: 0, bottom: 0,
          width: 230,
          background: "#fff",
          borderRight: "1px solid #e5e7eb",
          display: "flex",
          flexDirection: "column",
          zIndex: 90,
          overflowY: "auto",
        }}
      >
        <div style={{ padding: "12px 8px 8px" }}>
          <p style={{ fontSize: 11, fontWeight: 600, color: "#999", letterSpacing: 1, textTransform: "uppercase", padding: "0 10px", margin: "0 0 8px" }}>Topics</p>
          {filtered.map(t => (
            <button
              key={t.id}
              className={`nav-btn${active === t.id ? " active" : ""}`}
              onClick={() => { setActive(t.id); setSideOpen(false); }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                width: "100%",
                padding: "9px 12px",
                border: "none",
                borderRight: active === t.id ? `3px solid ${GREEN}` : "3px solid transparent",
                background: active === t.id ? GREEN + "16" : "transparent",
                cursor: "pointer",
                borderRadius: 8,
                textAlign: "left",
                marginBottom: 2,
                transition: "background 0.15s",
              }}
            >
              <i className={`ti ${t.icon}`} style={{
                fontSize: 17,
                color: active === t.id ? GREEN : "#888",
                flexShrink: 0,
                transition: "color 0.15s",
              }} aria-hidden="true" />
              <span style={{
                fontSize: 13,
                fontWeight: active === t.id ? 600 : 400,
                color: active === t.id ? GREEN_DARK : "#333",
                transition: "color 0.15s",
              }}>{t.label}</span>
            </button>
          ))}
        </div>

        <div style={{
          marginTop: "auto",
          padding: "16px 16px",
          borderTop: "1px solid #f0f0f0",
          background: GREEN + "08",
        }}>
          <p style={{ margin: 0, fontSize: 12, color: GREEN_DARK, fontWeight: 500 }}>📚 7 Topics Covered</p>
          <p style={{ margin: "4px 0 0", fontSize: 11, color: "#888" }}>Click any section to expand</p>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sideOpen && (
        <div
          onClick={() => setSideOpen(false)}
          style={{
            position: "fixed", inset: 0, background: "rgba(0,0,0,0.3)", zIndex: 89,
          }}
        />
      )}

      {/* Main content */}
      <main
        className="main-content"
        style={{
          marginLeft: 230,
          paddingTop: 56,
          minHeight: "100vh",
        }}
      >
        <div style={{ maxWidth: 820, margin: "0 auto", padding: "24px 20px 40px" }}>

          {/* Progress bar */}
          <div style={{
            display: "flex",
            gap: 4,
            marginBottom: 20,
            flexWrap: "wrap",
          }}>
            {topics.map(t => (
              <div
                key={t.id}
                onClick={() => setActive(t.id)}
                title={t.label}
                style={{
                  height: 4,
                  flex: 1,
                  minWidth: 24,
                  borderRadius: 4,
                  background: active === t.id ? GREEN : "#ddd",
                  cursor: "pointer",
                  transition: "background 0.2s",
                }}
              />
            ))}
          </div>

          {/* Breadcrumb */}
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 16 }}>
            <span style={{ fontSize: 12, color: "#999" }}>Pak Studies</span>
            <span style={{ color: "#ccc" }}>/</span>
            <span style={{ fontSize: 12, color: GREEN, fontWeight: 500 }}>
              <i className={`ti ${activeTopic?.icon}`} style={{ fontSize: 13, marginRight: 4 }} aria-hidden="true" />
              {activeTopic?.label}
            </span>
          </div>

          <TopicView topicId={active} />

          {/* Navigation arrows */}
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 24, gap: 10 }}>
            {topics.findIndex(t => t.id === active) > 0 && (
              <button
                onClick={() => setActive(topics[topics.findIndex(t => t.id === active) - 1].id)}
                style={{
                  display: "flex", alignItems: "center", gap: 8,
                  padding: "10px 18px", borderRadius: 10,
                  border: `1.5px solid ${GREEN}40`, background: "#fff",
                  cursor: "pointer", color: GREEN_DARK, fontSize: 13, fontWeight: 500,
                }}
              >
                <i className="ti ti-arrow-left" style={{ fontSize: 16 }} aria-hidden="true" />
                {topics[topics.findIndex(t => t.id === active) - 1].label}
              </button>
            )}
            {topics.findIndex(t => t.id === active) < topics.length - 1 && (
              <button
                onClick={() => setActive(topics[topics.findIndex(t => t.id === active) + 1].id)}
                style={{
                  display: "flex", alignItems: "center", gap: 8,
                  padding: "10px 18px", borderRadius: 10,
                  border: `1.5px solid ${GREEN}40`, background: "#fff",
                  cursor: "pointer", color: GREEN_DARK, fontSize: 13, fontWeight: 500,
                  marginLeft: "auto",
                }}
              >
                {topics[topics.findIndex(t => t.id === active) + 1].label}
                <i className="ti ti-arrow-right" style={{ fontSize: 16 }} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
