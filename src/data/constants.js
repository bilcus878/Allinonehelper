    // Stav bota
    let botState = {
        enabled: false,
        queue: [],
        currentResources: { wood: 0, clay: 0, iron: 0, crop: 0 },
        // Casy staveb pro detekci 2 staveb za 20 sekund
        buildTimes: [],
        checkInterval: null,
        // Stav pro okamzite dokonceni
        needInstantComplete: false,
        instantCompleteStep: 0, // 0 = nic, 1 = cekam na klik "okamzite dokoncit", 2 = cekam na klik "Pouzit"
        instantCompleteRetries: 0, // pocitadlo pokusu
        // Nastaveni serveru
        serverUrl: '', // zaklad URL serveru
        marketplaceFieldId: 0, // ID pole kde je trziste, napr. 28
        // Nastaveni trziste
        cropLimit: 0,
        // Stav trziste
        marketplaceStep: 0, // 0 = nic, 1 = jdu na trziste, 2 = klikam vymenit, 3 = klikam rozdelit, 4 = klikam vymenit final
        marketplaceRetries: 0, // pocitadlo pokusu
        // Urovne poli (ID 1-18)
        fieldLevels: {}, // { 1: {level: 5, type: 'drevorubec'}, ... }
        // Urovne budov (ID 19-40)
        buildingLevels: {}, // { 19: {level: 5, type: 'sypka'}, ... }
        // Stav rozbaleni sekci UI
        sectionsOpen: {
            marketplace: false,
            queueAdd: false,
            settings: false
        },
        // Zobrazeni mapy (fields nebo buildings)
        showBuildings: false,
        // Stav minimalizace panelu
        minimized: false,
        // Zamknuti panelu (neda se presouvat)
        panelLocked: true,
        // Pozice panelu
        panelPosition: { top: 20, right: 20 },
        // === MULTI-VESNICE ===
        // Vesnice - kazda ma sve nastaveni
        villages: {}, // { 'villageId': { name, queue, fieldLevels, cropLimit, marketplaceFieldId, resources } }
        // Aktualni vesnice
        currentVillageId: null,
        // Poradi vesnic
        villageOrder: [],
        // Cas posledniho full loopu vsech vesnic
        lastFullLoopTime: 0,
        // Multivesnice mod aktivni
        multiVillageMode: false
    };
    
    // Barvy pro typy budov
    const TYPE_COLORS = {
        'drevorubec': { bg: '#228B22', border: '#006400' },      // zelena (drevo)
        'hlinisite': { bg: '#CD853F', border: '#8B4513' },       // oranzova (hlina)
        'zelezny_dul': { bg: '#708090', border: '#4A5568' },     // seda (zelezo)
        'obilnice': { bg: '#DAA520', border: '#B8860B' },        // zluta (obili)
        'unknown': { bg: '#555', border: '#333' },               // neznamy
        // Budovy - zakladni
        'hlavni_budova': { bg: '#B8860B', border: '#8B6914' },   // tmave zluta
        'sypka': { bg: '#DAA520', border: '#B8860B' },           // zluta
        'skladiste': { bg: '#8B4513', border: '#5D2E0C' },       // hneda
        'trziste': { bg: '#9b59b6', border: '#7d3c98' },         // fialova
        'obchodni_kancelar': { bg: '#9b59b6', border: '#7d3c98' }, // fialova
        // Budovy - vojenske
        'kasarna': { bg: '#e74c3c', border: '#c0392b' },         // cervena
        'velke_kasarny': { bg: '#c0392b', border: '#922b21' },   // tmave cervena
        'staje': { bg: '#e67e22', border: '#d35400' },           // oranzova
        'velke_staje': { bg: '#d35400', border: '#a04000' },     // tmave oranzova
        'dilna': { bg: '#3498db', border: '#2980b9' },           // modra
        'akademie': { bg: '#1abc9c', border: '#16a085' },        // tyrkysova
        'zbrojnice': { bg: '#95a5a6', border: '#7f8c8d' },       // seda
        'kovarna': { bg: '#34495e', border: '#2c3e50' },         // tmave seda
        'shromazdiste': { bg: '#8B4513', border: '#5D2E0C' },    // hneda
        'hradby': { bg: '#7f8c8d', border: '#5d6d7e' },          // seda
        'palisada': { bg: '#8B4513', border: '#654321' },        // hneda (drevo)
        // Budovy - administrativa
        'ambasada': { bg: '#f1c40f', border: '#f39c12' },        // zluta
        'radnice': { bg: '#B8860B', border: '#8B6914' },         // tmave zluta
        'palac': { bg: '#9b59b6', border: '#7d3c98' },           // fialova
        'residence': { bg: '#8e44ad', border: '#6c3483' },       // tmave fialova
        'pokladnice': { bg: '#f1c40f', border: '#d4ac0d' },      // zluta
        // Budovy - produkce
        'mlyn': { bg: '#DAA520', border: '#B8860B' },            // zluta
        'pekarna': { bg: '#CD853F', border: '#8B4513' },         // hneda
        'slevarna': { bg: '#708090', border: '#4A5568' },       // seda
        'cihelna': { bg: '#CD853F', border: '#8B4513' },         // hneda
        'pila': { bg: '#228B22', border: '#006400' },            // zelena
        // Budovy - specialni
        'hrdinsky_dvur': { bg: '#e74c3c', border: '#c0392b' },          // cervena
        'nemocnice': { bg: '#ecf0f1', border: '#bdc3c7' },       // bila
        'past': { bg: '#27ae60', border: '#1e8449' },            // zelena
        'skrys': { bg: '#95a5a6', border: '#7f8c8d' },           // seda
        'kamenik': { bg: '#7f8c8d', border: '#5d6d7e' },         // seda
        'pivovar': { bg: '#d35400', border: '#a04000' },         // oranzova
        'div_sveta': { bg: '#f1c40f', border: '#d4ac0d' },       // zluta
        'empty': { bg: '#2c3e50', border: '#1a252f' }            // prazdne misto
    };
    
    // Nazvy typu pro zobrazeni
    // Mapovani GID (game ID) na typ budovy
    // GID je unikatni identifikator typu budovy v prohlizeci
    const GID_TO_TYPE = {
        // Surovinova pole
        1: 'drevorubec',
        2: 'hlinisite', 
        3: 'zelezny_dul',
        4: 'obilnice',
        // Infrastruktura
        5: 'pila',           // Sawmill
        6: 'cihelna',        // Brickyard
        7: 'slevarna',       // Iron Foundry
        8: 'mlyn',           // Grain Mill
        9: 'pekarna',        // Bakery
        10: 'skladiste',     // Warehouse (OPRAVENO)
        11: 'sypka',         // Granary (OPRAVENO)
        12: 'kovarna',       // Smithy/Blacksmith
        13: 'zbrojnice',     // Armoury
        14: 'turnaj',        // Tournament Square
        // Vojenske
        15: 'hlavni_budova', // Main Building
        16: 'shromazdiste',  // Rally Point
        17: 'trziste',       // Marketplace
        18: 'ambasada',      // Embassy
        19: 'kasarna',       // Barracks
        20: 'staje',         // Stable
        21: 'dilna',         // Workshop (Siege)
        22: 'akademie',      // Academy
        23: 'skrys',         // Cranny
        24: 'radnice',       // Town Hall
        25: 'residence',     // Residence
        26: 'palac',         // Palace
        27: 'pokladnice',    // Treasury
        28: 'obchodni_kancelar', // Trade Office
        29: 'velke_kasarny', // Great Barracks
        30: 'velke_staje',   // Great Stable
        31: 'hradby',        // City Wall (Rimane)
        32: 'hradby',        // Earth Wall (Germani)  
        33: 'palisada',      // Palisade (Galove) - OPRAVENO
        34: 'kovarna',       // Smithy (Blacksmith)
        35: 'zbrojnice',     // Armoury
        36: 'past',          // Trapper
        37: 'hrdinsky_dvur', // Hero's Mansion (OPRAVENO)
        38: 'velka_sypka',   // Great Granary
        39: 'velke_skladiste', // Great Warehouse
        40: 'kamenik',       // Stonemason
        41: 'pivovar',       // Brewery (Germani)
        42: 'past',          // Trapper (duplicate)
        43: 'nemocnice',     // Hospital
        44: 'napajadlo',     // Horse Drinking Trough
        45: 'kamenna_zed',   // Stone Wall (Egyptians)
        46: 'provizorni_zed' // Makeshift Wall (Huns)
    };
    
    const TYPE_NAMES = {
        'drevorubec': 'Drevo',
        'hlinisite': 'Hlina', 
        'zelezny_dul': 'Zelezo',
        'obilnice': 'Obili',
        'unknown': '?',
        // Budovy - zakladni
        'hlavni_budova': 'Hlavni budova',
        'sypka': 'Sypka',
        'skladiste': 'Skladiste',
        'trziste': 'Trziste',
        'obchodni_kancelar': 'Obch. kancelar',
        // Budovy - vojenske
        'kasarna': 'Kasarna',
        'velke_kasarny': 'Velke kasarny',
        'staje': 'Staje',
        'velke_staje': 'Velke staje',
        'dilna': 'Dilna',
        'akademie': 'Akademie',
        'zbrojnice': 'Zbrojnice',
        'kovarna': 'Kovarna',
        'shromazdiste': 'Shromazdiste',
        'hradby': 'Hradby',
        'palisada': 'Palisada',
        // Budovy - administrativa
        'ambasada': 'Ambasada',
        'radnice': 'Radnice',
        'palac': 'Palac',
        'residence': 'Residence',
        'pokladnice': 'Pokladnice',
        // Budovy - produkce
        'mlyn': 'Mlyn',
        'pekarna': 'Pekarna',
        'slevarna': 'Slevarna',
        'cihelna': 'Cihelna',
        'pila': 'Pila',
        // Budovy - specialni
        'hrdinsky_dvur': 'Hrdinsky dvur',
        'nemocnice': 'Nemocnice',
        'past': 'Past',
        'skrys': 'Skrys',
        'kamenik': 'Kamenik',
        'pivovar': 'Pivovar',
        'div_sveta': 'Div sveta',
        'empty': 'Prazdne'
    };
    
    // Konstanty
    const MAX_RETRIES = 10; // maximalni pocet pokusu nez se stav resetuje
    
    // Konstanty pro cesty
    const PATHS = {
        dorf1: '/dorf1.php',
        dorf2: '/dorf2.php'
    };
