// Circuit del 35è aniversari (temporada 2026-27). Només hi ha dades del dossier de patrocini:
// les dates i la ubicació exactes s'han d'afegir a `dates` / `place` quan es confirmin.
// (El II Tancats de Setmana Santa té la seva pròpia pàgina: /tancats-setmana-santa-2027.)
// De moment les inscripcions del circuit estan tancades: les pàgines mostren "Inscripcions properament".
// Posa-ho a true per tornar a mostrar els formularis.
// Per obrir-ne només un, posa `signupOpen: true` a la seva entrada.
// Amb `formIframe` (URL d'un Google Form amb ?embedded=true) es mostra aquell formulari en lloc del propi.
export const CIRCUIT_SIGNUP_OPEN = false;

export const circuitConfig = {
    'torneig-nadal-2027': {
        poster: '/cartells/nadal.webp',
        title: 'IV Torneig de Nadal',
        month: 'Gener 2027',
        tagline: 'La cita familiar per encetar l\'any escaquístic',
        description: 'Torneig d\'escacs de Nadal del Club Escacs Pardinyes a Lleida, per a jugadors fins a 16 anys i amb un màxim de 1.700 d\'Elo.',
        paragraphs: [
            'L\'esdeveniment clàssic per encetar l\'any escaquístic. Un torneig per a jugadors fins a 16 anys i amb un màxim de 1.700 d\'Elo, aprofitant la recta final de les vacances d\'hivern.',
            'És la cita ideal per fomentar l\'esport base, atraure famílies senceres a les nostres instal·lacions i donar suport al desenvolupament intel·lectual dels futurs talents de la província.',
        ],
        facts: [
            ['Per a qui', 'Fins a 16 anys (sub-16) i Elo màxim 1.700'],
            ['Ritme de joc', '5 minuts + 3 segons per jugada (5+3)'],
            ['Inscripció', 'Gratuïta'],
        ],
        time: '10:00',
        prizes: [
            '1r i 2n classificat general',
            '1r i 2n classificat sub-8',
            '1r i 2n classificat sub-10',
            '1r i 2n classificat sub-12',
            '1r i 2n classificat sub-14',
            '1r i 2n classificat sub-16',
            'Millor jugador local',
            'Medalla per a tots els participants',
        ],
        dates: '3 de gener de 2027',
        startDate: '2027-01-03T10:00:00+01:00',
        birthFrom: 2011,
        birthTo: 2023,
        signupOpen: true,
        formIframe: 'https://docs.google.com/forms/d/e/1FAIpQLSdTty9mWcxErTYZXVVhRPbpLTynazn5fi203AXW9muRxovr5g/viewform?embedded=true',
        formHeight: 1358,
        place: 'Orvepard, Lleida',
        organizer: { name: 'Club Escacs Pardinyes', logo: '/img/galeria/logos/logo.webp' },
        collaborators: [
            { name: 'Federació Catalana d\'Escacs', logo: '/docs/federacio.webp' },
            { name: 'Orvepard', logo: '/img/galeria/logos/orvepard.webp' },
            { name: 'Ajuntament de Lleida', logo: '/img/galeria/logos/logopaeria-color.webp' },
            { name: 'Diputació de Lleida', logo: '/img/galeria/logos/diputaciolleida.webp' },
        ],
        previous: { label: 'Veure l\'edició anterior', path: '/torneig-nadal-2025' },
    },
    'gran-premi-actiu-festa-major': {
        poster: '/cartells/actiu.webp',
        title: 'Premi Actiu FM Lleida',
        month: 'Maig 2027',
        tagline: 'El torneig de proximitat i de rècord',
        description: 'Premi Actiu FM Lleida (Festa Major de Lleida): torneig de partides ràpides d\'un sol dia organitzat pel Club Escacs Pardinyes a Lleida.',
        paragraphs: [
            'El torneig de proximitat i de rècord. La gran cita elevada a nivell de referència autonòmica.',
            'Un torneig de partides ràpides concentrat en un sol dia d\'intensitat màxima (matí i tarda) que es convertirà en una cita ineludible.',
        ],
        facts: [['Format', 'Partides ràpides, un sol dia (matí i tarda)'], ['Sistema', 'Suís a 9 rondes'],
            ['Ritme de joc', '15 minuts + 5 segons per jugada (15+5)'],
            ['Vàlid per a', 'Elo FIDE i Elo català'],
            ['Inscripció', '20 €'],
            ['Inscripció convidats', 'Gratuïta per als convidats per l\'organització'],
            ['Inscripció reduïda', '15 € per a jugadors sub-16, persones amb discapacitat i jugadors del club'], ['Quan', 'Maig 2027']],
        prizeTotal: '2.000 €',
        prizeNote: 'Els premis en metàl·lic no són acumulables. És obligatori recollir el premi personalment; en cas contrari s\'entén que es renuncia al premi.',
        prizeGroups: [
            {
                title: 'Classificació general', icon: 'trophy', head: ['Lloc', 'Premi', ''],
                rows: [['Campió', '600 €', 'trofeu'], ['Sots campió', '375 €', 'trofeu'], ['3r', '250 €', 'trofeu'], ['4t', '125 €', ''], ['5è', '100 €', ''], ['6è', '75 €', '']],
            },
            {
                title: 'Trams d\'Elo FIDE', icon: 'chess-board', head: ['Tram', '1r', '2n'],
                note: 'El 1r de cada tram també rep trofeu.',
                rows: [
                    ['A · 2.099-1.950', '45 €', '30 €'],
                    ['B · 1.949-1.875', '45 €', '30 €'],
                    ['C · 1.874-1.800', '45 €', '30 €'],
                    ['D · 1.799-1.650', '45 €', '30 €'],
                    ['E · inferior a 1.650', '45 €', '30 €'],
                ],
            },
            {
                title: 'Millor jugador local', icon: 'map-marker-alt', head: ['Lloc', 'Premi', ''],
                rows: [['1r', '60 €', 'trofeu'], ['2n', '40 €', '']],
            },
            {
                title: 'Trofeus', icon: 'medal', head: ['Categoria', 'Premi'],
                rows: [['Millor veterà', 'Trofeu'], ['Millor jugadora', 'Trofeu'], ['Millor sub-16', 'Trofeu'], ['Millor sub-14', 'Trofeu'], ['Millor sub-12', 'Trofeu'], ['Millor sub-10', 'Trofeu'], ['Millor sub-8', 'Trofeu']],
            },
        ],
        dates: 'Diumenge 9 de maig de 2027',
        startDate: '2027-05-09',
        time: '9:30',
        place: '',
        federatedOnly: true,
        previous: null,
    },
    'open-internacional-ciutat-de-lleida': {
        poster: '/cartells/open.webp',
        title: 'I Open Internacional «Ciutat de Lleida»',
        month: 'Juliol 2027',
        tagline: 'El gran festival de masses dels escacs a Lleida',
        description: 'I Open Internacional «Ciutat de Lleida»: 9 dies de competició amb un Tancat exclusiu i un Open obert a tothom, a Lleida.',
        paragraphs: [
            'El gran festival dels escacs a Lleida: 9 dies de competició amb un Tancat exclusiu i un Open obert a tothom.',
        ],
        facts: [
            ['Format', 'Tancat exclusiu + Open obert a tothom'],
            ['Sistema', 'Suís a 9 rondes'],
            ['Ritme de joc', '90 minuts + 30 segons per jugada (90+30)'],
            ['Vàlid per a', 'Elo FIDE i Elo català'],
            ['Inscripció', '40 €'],
            ['Inscripció reduïda', '30 € per a jugadors sub-16, persones amb discapacitat i jugadors del club'],
            ['Inscripció convidats', 'Gratuïta per als convidats per l\'organització'],
        ],
        time: '17:00',
        prizeTotal: '6.500 €',
        prizeNote: 'Els premis en metàl·lic no són acumulables. És obligatori recollir el premi personalment; en cas contrari s\'entén que es renuncia al premi.',
        prizeGroups: [
            {
                title: 'Classificació general', icon: 'trophy', head: ['Lloc', 'Premi', ''],
                rows: [['1r', '800 €', 'trofeu'], ['2n', '650 €', 'trofeu'], ['3r', '500 €', 'trofeu'], ['4t', '425 €', ''], ['5è', '350 €', ''], ['6è', '300 €', ''], ['7è', '275 €', ''], ['8è', '225 €', ''], ['9è', '200 €', ''], ['10è', '175 €', '']],
            },
            {
                title: 'Trams d\'Elo FIDE', icon: 'chess-board', head: ['Tram', '1r', '2n', '3r'],
                note: 'El 1r de cada tram també rep trofeu.',
                rows: [
                    ['A · 1950-2099', '120 €', '80 €', '50 €'],
                    ['B · 1875-1949', '120 €', '80 €', '50 €'],
                    ['C · 1800-1874', '120 €', '80 €', '50 €'],
                    ['D · 1725-1799', '120 €', '80 €', '50 €'],
                    ['E · 1650-1724', '120 €', '80 €', '50 €'],
                    ['F · inferior a 1650', '120 €', '80 €', '50 €'],
                ],
            },
            {
                title: 'Categories especials', icon: 'users', head: ['Categoria', '1r', '2n', '3r'],
                note: 'El 1r de cada categoria també rep trofeu.',
                rows: [
                    ['Sènior +50', '100 €', '60 €', '40 €'],
                    ['Sènior +65', '100 €', '60 €', '40 €'],
                    ['Femení', '100 €', '60 €', '40 €'],
                ],
            },
            {
                title: 'Millor jugador local', icon: 'map-marker-alt', head: ['Lloc', 'Premi', ''],
                rows: [['1r', '150 €', 'trofeu'], ['2n', '100 €', ''], ['3r', '75 €', '']],
            },
            {
                title: 'Millor club', icon: 'handshake', head: ['Premi', ''],
                note: 'Es calcula amb la suma dels 4 millors resultats dels jugadors del club. Cal un mínim de 4 jugadors del mateix club.',
                rows: [['175 €', 'trofeu']],
            },
            {
                title: 'Categories d\'edat', icon: 'medal', head: ['Categoria', 'Premi'],
                rows: [['Sub-8', 'Trofeu 1r i 2n'], ['Sub-10', 'Trofeu 1r i 2n'], ['Sub-12', 'Trofeu 1r i 2n'], ['Sub-14', 'Trofeu 1r i 2n'], ['Sub-16', 'Trofeu 1r i 2n']],
            },
            {
                title: 'Premis del Tancat', icon: 'chess-knight', head: ['Lloc', 'Premi'],
                note: 'Els 3 primers classificats de cada grup reben una copa.',
                rows: [['1r', 'Copa'], ['2n', 'Copa'], ['3r', 'Copa']],
            },
        ],
        federatedOnly: true,
        roundTimes: true,
        related: { text: 'Ets GM, MI o FM i vols jugar el Tancat?', label: 'Inscripció al Tancat', path: '/tancat-open-ciutat-de-lleida' },
        dates: 'Del 3 a l\'11 de juliol de 2027',
        startDate: '2027-07-03',
        endDate: '2027-07-11',
        place: '',
        previous: null,
    },
    'tancat-open-ciutat-de-lleida': {
        poster: '/cartells/tancat-juliol.webp', posterPieces: true,
        title: 'Tancat «Ciutat de Lleida» (juliol 2027)',
        month: 'Juliol 2027',
        tagline: 'El Tancat exclusiu del I Open Internacional «Ciutat de Lleida»',
        description: 'Tancat exclusiu del I Open Internacional «Ciutat de Lleida», organitzat pel Club Escacs Pardinyes a Lleida, vàlid per a Elo FIDE i català.',
        paragraphs: [
            'Torneig tancat exclusiu dins del I Open Internacional «Ciutat de Lleida». Les bases es publicaran aviat.',
        ],
        facts: [
            ['Format', 'Tancat exclusiu'],
            ['Sistema', 'Lliga (Round Robin)'],
            ['Ritme de joc', '90 minuts + 30 segons per jugada (90+30)'],
            ['Vàlid per a', 'Elo FIDE i Elo català'],
        ],
        dates: 'Del 3 a l\'11 de juliol de 2027',
        startDate: '2027-07-03',
        endDate: '2027-07-11',
        time: '17:00',
        place: '',
        prizeGroups: [
            {
                title: 'Premis per grup', icon: 'trophy', head: ['Lloc', 'Premi'],
                note: 'Els 3 primers classificats de cada grup reben una copa.',
                rows: [['1r', 'Copa'], ['2n', 'Copa'], ['3r', 'Copa']],
            },
        ],
        formType: 'tancat',
        previous: { label: 'Veure els Tancats de Setmana Santa', path: '/tancats-setmana-santa-2027' },
        related: { text: 'Prefereixes l\'Open?', label: 'Mira l\'Open obert a tothom', path: '/open-internacional-ciutat-de-lleida' },
    },
    'torneig-festa-major-pardinyes-2027': {
        poster: '/cartells/pardinyes.webp', posterPieces: true,
        title: 'Torneig de Festa Major de Pardinyes',
        month: 'Agost 2027',
        tagline: 'Els escacs al carrer, amb els veïns',
        description: 'Torneig d\'escacs de la Festa Major de Pardinyes a Lleida, organitzat pel Club Escacs Pardinyes dins el programa de festes del barri.',
        paragraphs: [
            'El compromís directe amb els nostres orígens. Un torneig dinàmic pensat per formar part activa del programa de festes del barri, traient els escacs al carrer i apropant-los als veïns per descobrir nous talents locals.',
        ],
        facts: [
            ['Format', 'Torneig dinàmic dins del programa de festes del barri'],
            ['Sistema', 'Suís a 9 rondes'],
            ['Ritme de joc', '3 minuts + 2 segons per jugada (3+2)'],
            ['Vàlid per a', 'Elo FIDE i Elo català'],
            ['Inscripció', '5 €'],
            ['Inscripció jugadors del club', 'Gratuïta'],
            ['Inscripció participants de l\'Open', 'Gratuïta'],
        ],
        time: '10:00',
        prizeGroups: [
            {
                title: 'Classificació general', icon: 'trophy', head: ['Lloc', 'Premi'],
                rows: [['Campió absolut', 'Trofeu'], ['Subcampió', 'Trofeu'], ['Tercer classificat', 'Trofeu']],
            },
            {
                title: 'Trams d\'Elo català', icon: 'chess-board', head: ['Tram', '1r'],
                rows: [['A · 1900-2099', 'Trofeu'], ['B · 1700-1899', 'Trofeu'], ['C · 1500-1699', 'Trofeu'], ['D · fins a 1499', 'Trofeu']],
            },
            {
                title: 'Categories especials', icon: 'users', head: ['Categoria', 'Premi'],
                rows: [['Millor jugador local', 'Trofeu'], ['Millor veterà +50', 'Trofeu'], ['Millor veterà +65', 'Trofeu'], ['Millor jugadora', 'Trofeu']],
            },
            {
                title: 'Categories infantils i juvenils', icon: 'medal', head: ['Categoria', 'Premi'],
                rows: [['Millor sub-16', 'Trofeu'], ['Millor sub-14', 'Trofeu']],
            },
        ],
        dates: '1 d\'agost de 2027',
        startDate: '2027-08-01',
        place: 'Club d\'Escacs Pardinyes (C/ Sant Pere Claver, 1), Lleida',
        federatedOnly: true,
        previous: { label: 'Veure el torneig i l\'historial', path: '/torneig-festa-major' },
    },
};
