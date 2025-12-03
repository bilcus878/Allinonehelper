    // Detekce typu budovy podle nazvu/class - VSECHNY BUDOVY
    function detectBuildingType(title, className) {
        const text = (title + ' ' + className).toLowerCase();
        return detectTypeFromText(text);
    }
    
    // Detekce typu budovy z textu
    function detectTypeFromText(text) {
        text = text.toLowerCase();
        
        // Hlavni budova
        if (text.includes('main building') || text.includes('hlavní budova') || text.includes('hlavni budova')) return 'hlavni_budova';
        
        // Skladovani
        if (text.includes('granary') || text.includes('sýpka') || text.includes('sypka')) return 'sypka';
        if (text.includes('warehouse') || text.includes('skladiště') || text.includes('skladiste') || text.includes('sklad')) return 'skladiste';
        
        // Obchod
        if (text.includes('marketplace') || text.includes('tržiště') || text.includes('trziste')) return 'trziste';
        if (text.includes('trade office') || text.includes('obchodní') || text.includes('obchodni')) return 'obchodni_kancelar';
        
        // Vojenska - Rimane
        if (text.includes('barracks') || text.includes('kasárna') || text.includes('kasarna')) return 'kasarna';
        if (text.includes('stable') || text.includes('stáje') || text.includes('staje')) return 'staje';
        if (text.includes('workshop') || text.includes('dílna') || text.includes('dilna')) return 'dilna';
        if (text.includes('siege workshop') || text.includes('obléhací') || text.includes('oblehaci')) return 'dilna';
        
        // Vojenska - specialni
        if (text.includes('great barracks') || text.includes('velké kasárny') || text.includes('velke kasarny')) return 'velke_kasarny';
        if (text.includes('great stable') || text.includes('velké stáje') || text.includes('velke staje')) return 'velke_staje';
        
        // Vyzkum a vylepseni
        if (text.includes('academy') || text.includes('akademie')) return 'akademie';
        if (text.includes('smithy') || text.includes('kovárna') || text.includes('kovarna') || text.includes('blacksmith')) return 'kovarna';
        if (text.includes('armoury') || text.includes('armory') || text.includes('zbrojnice') || text.includes('zbrojírna') || text.includes('zbrojirna')) return 'zbrojnice';
        
        // Rally point a zdi
        if (text.includes('rally point') || text.includes('shromaždiště') || text.includes('shromazdiste')) return 'shromazdiste';
        if (text.includes('city wall') || text.includes('městské hradby') || text.includes('mestske hradby')) return 'hradby';
        if (text.includes('earth wall') || text.includes('zemní val') || text.includes('zemni val')) return 'hradby';
        if (text.includes('palisade') || text.includes('palisáda') || text.includes('palisada')) return 'palisada';
        if (text.includes('stone wall') || text.includes('kamenná zeď') || text.includes('kamenna zed')) return 'hradby';
        
        // Administrativa
        if (text.includes('embassy') || text.includes('ambasáda') || text.includes('ambasada') || text.includes('velvyslanectv')) return 'ambasada';
        if (text.includes('town hall') || text.includes('radnice')) return 'radnice';
        if (text.includes('palace') || text.includes('palác') || text.includes('palac')) return 'palac';
        if (text.includes('residence') || text.includes('rezidence') || text.includes('sídlo') || text.includes('sidlo')) return 'residence';
        if (text.includes('treasury') || text.includes('pokladnice') || text.includes('klenotnice')) return 'pokladnice';
        
        // Produkce - vylepseni surovin
        if (text.includes('grain mill') || text.includes('mlýn') || text.includes('mlyn')) return 'mlyn';
        if (text.includes('bakery') || text.includes('pekárna') || text.includes('pekarna')) return 'pekarna';
        if (text.includes('iron foundry') || text.includes('železárna') || text.includes('zelezarna') || text.includes('slévárna') || text.includes('slevarna')) return 'slevarna';
        if (text.includes('brickyard') || text.includes('cihelna') || text.includes('brickworks')) return 'cihelna';
        if (text.includes('sawmill') || text.includes('pila')) return 'pila';
        
        // Specialni budovy
        if (text.includes('hero') || text.includes('hrdina') || text.includes("hero's mansion") || text.includes('hrdinova usedlost') || text.includes('hrdinův') || text.includes('hrdinsky')) return 'hrdinsky_dvur';
        if (text.includes('hospital') || text.includes('nemocnice') || text.includes('lazaret')) return 'nemocnice';
        if (text.includes('trapper') || text.includes('past') || text.includes('lovecká') || text.includes('lovecka')) return 'past';
        if (text.includes('cranny') || text.includes('skrýš') || text.includes('skrys') || text.includes('úkryt') || text.includes('ukryt')) return 'skrys';
        if (text.includes('stonemason') || text.includes('kameník') || text.includes('kamenik')) return 'kamenik';
        if (text.includes('brewery') || text.includes('pivovar')) return 'pivovar';
        
        // Wonder of the World
        if (text.includes('wonder') || text.includes('div světa') || text.includes('div sveta')) return 'div_sveta';
        
        // Prazdne misto
        if (text.includes('empty') || text.includes('construction') || text.includes('prázdné') || text.includes('prazdne') || text.includes('staveniště') || text.includes('staveniste') || text.includes('building site')) return 'empty';
        
        return 'unknown';
    }
    
    // Detekce typu budovy z aktualni stranky build.php
    function detectBuildingTypeFromPage() {
        // Zkusime najit nadpis budovy
        const titleSelectors = [
            'h1.titleInHeader',
            '.build h1',
            '.buildingDetails h1',
            'h1',
            '.titleInHeader',
            '.contentContainer h1',
            '#content h1'
        ];
        
        for (const selector of titleSelectors) {
            const el = document.querySelector(selector);
            if (el) {
                const text = el.textContent.trim();
                const type = detectTypeFromText(text);
                if (type !== 'unknown') {
                    console.log(`Bot v2: Zjisten typ z nadpisu "${text}": ${type}`);
                    return type;
                }
            }
        }
        
        // Zkusime najit v breadcrumbs nebo jinde
        const pageText = document.body.innerText.substring(0, 2000);
        const type = detectTypeFromText(pageText);
        if (type !== 'unknown') {
            console.log(`Bot v2: Zjisten typ z obsahu stranky: ${type}`);
            return type;
        }
        
        return 'unknown';
    }
    
    // Skenovani budov z aktualni stranky (dorf2.php)
    function scanBuildingLevels() {
        const scanStatus = document.getElementById('building-scan-status');
        
        if (!window.location.href.includes('dorf2.php')) {
            if (scanStatus) {
                scanStatus.textContent = 'Pro skenovani budov prejdi na stranku vesnice (dorf2.php)';
                scanStatus.style.color = '#e74c3c';
            }
            return;
        }
        
        let scannedCount = 0;
        
        // Hledame vsechny oblasti s budovami (div.buildingSlot nebo podobne)
        // pouzivaji se ruzne struktury
        
        // Metoda 1: Hledat linky na budovy
        const buildingLinks = document.querySelectorAll('a[href*="build.php?id="]');
        
        buildingLinks.forEach(function(link) {
            const href = link.getAttribute('href') || '';
            const idMatch = href.match(/id=(\d+)/);
            
            if (idMatch) {
                const buildingId = parseInt(idMatch[1]);
                
                // Budovy maji ID 19-42 (vcetne hradeb)
                if (buildingId >= 19 && buildingId <= 42) {
                    let level = 0;
                    const title = link.getAttribute('title') || '';
                    const alt = link.getAttribute('alt') || '';
                    const fullText = title + ' ' + alt;
                    
                    // NOVA METODA: Zjistit typ z GID v URL
                    let type = 'unknown';
                    const gidMatch = href.match(/gid=(\d+)/);
                    if (gidMatch) {
                        const gid = parseInt(gidMatch[1]);
                        type = GID_TO_TYPE[gid] || 'unknown';
                        console.log(`Bot v2: [building] #${buildingId} gid=${gid} -> type=${type}`);
                    }
                    
                    // Pokud GID neni v URL, zkusime starou metodu
                    if (type === 'unknown') {
                        type = detectBuildingType(fullText, link.className);
                    }
                    
                    // Prazdne misto - nema GID
                    if (!gidMatch && href.match(/id=\d+$/)) {
                        type = 'empty';
                    }
                    
                    // Metoda 1: Hledat level v title (napr. "Sypka uroven 10", "Warehouse level 10")
                    const levelMatch = fullText.match(/(?:level|úroveň|uroven|lv\.?|stupeň|stupen)\s*(\d+)/i);
                    if (levelMatch) {
                        level = parseInt(levelMatch[1]);
                    }
                    
                    // Metoda 2: Hledat jen cislo na konci title
                    if (level === 0) {
                        const numMatch = fullText.match(/(\d+)\s*$/);
                        if (numMatch) {
                            level = parseInt(numMatch[1]);
                        }
                    }
                    
                    // Metoda 3: Hledat v child elementech (.labelLayer, .level, span)
                    if (level === 0) {
                        const levelEl = link.querySelector('.labelLayer, .level, .lvl, span');
                        if (levelEl) {
                            const text = levelEl.textContent.trim();
                            if (/^\d+$/.test(text)) {
                                level = parseInt(text);
                            }
                        }
                    }
                    
                    // Metoda 4: Hledat v img alt atributu
                    if (level === 0) {
                        const img = link.querySelector('img');
                        if (img) {
                            const imgAlt = img.getAttribute('alt') || '';
                            const imgLevelMatch = imgAlt.match(/(\d+)/);
                            if (imgLevelMatch) {
                                level = parseInt(imgLevelMatch[1]);
                            }
                        }
                    }
                    
                    // Metoda 5: Hledat v parent elementu
                    if (level === 0) {
                        const parent = link.parentElement;
                        if (parent) {
                            const parentTitle = parent.getAttribute('title') || '';
                            const parentMatch = parentTitle.match(/(\d+)/);
                            if (parentMatch) {
                                level = parseInt(parentMatch[1]);
                            }
                        }
                    }
                    
                    // Debug log
                    console.log(`Bot v2: [building] #${buildingId}: type=${type}, level=${level}`);
                    
                    botState.buildingLevels[buildingId] = { level: level, type: type };
                    scannedCount++;
                }
            }
        });
        
        // SPECIALNI DETEKCE PRO PALISADU/ZED (ID 40)
        // Palisada je casto v jinem miste - hledame podle class nebo id
        if (!botState.buildingLevels[40] || botState.buildingLevels[40].level === 0) {
            // Zkusime najit palisadu podle ruznych selektoru
            const wallSelectors = [
                'a[href*="build.php?id=40"]',
                '.wall a',
                '#wall a',
                '.buildingSlot40 a',
                'area[href*="id=40"]'
            ];
            
            for (const selector of wallSelectors) {
                const wallEl = document.querySelector(selector);
                if (wallEl) {
                    const title = wallEl.getAttribute('title') || '';
                    const levelMatch = title.match(/(\d+)/);
                    if (levelMatch) {
                        const level = parseInt(levelMatch[1]);
                        botState.buildingLevels[40] = { level: level, type: 'palisada' };
                        console.log(`Bot v2: [palisada] nalezena pres selector ${selector}, level=${level}`);
                        scannedCount++;
                        break;
                    }
                }
            }
            
            // Zkusime najit v image map (area elementy)
            if (!botState.buildingLevels[40] || botState.buildingLevels[40].level === 0) {
                const areas = document.querySelectorAll('area[href*="id=40"]');
                areas.forEach(function(area) {
                    const title = area.getAttribute('title') || area.getAttribute('alt') || '';
                    const levelMatch = title.match(/(\d+)/);
                    if (levelMatch) {
                        const level = parseInt(levelMatch[1]);
                        botState.buildingLevels[40] = { level: level, type: 'palisada' };
                        console.log(`Bot v2: [palisada] nalezena v image map, level=${level}`);
                    }
                });
            }
        }
        
        // Aktualizace UI
        updateBuildingMapDisplay();
        
        if (scanStatus) {
            scanStatus.textContent = `Naskenovano ${scannedCount} budov`;
            scanStatus.style.color = '#27ae60';
        }
        
        console.log('Bot v2: Skenovani budov dokonceno, naskenovano:', scannedCount);
        console.log('Bot v2: buildingLevels:', JSON.stringify(botState.buildingLevels));
        saveState();
    }
    
    // Skenovani urovni poli z aktualni stranky (dorf1.php)
    function scanFieldLevels() {
        const scanStatus = document.getElementById('scan-status');
        
        // Kontrola zda jsme na dorf1.php
        if (!window.location.href.includes('dorf1.php')) {
            if (scanStatus) {
                scanStatus.textContent = 'Pro skenovani prejdi na stranku vesnice (dorf1.php)';
                scanStatus.style.color = '#e74c3c';
            }
            return false;
        }
        
        if (scanStatus) {
            scanStatus.textContent = 'Skenuji...';
            scanStatus.style.color = '#f39c12';
        }
        
        let scannedCount = 0;
        
        // Metoda 1: Hledame elementy s class "labelLayer" - to jsou cisla levelu na mape
        const labelLayers = document.querySelectorAll('.labelLayer');
        labelLayers.forEach(function(label) {
            const level = parseInt(label.textContent.trim()) || 0;
            
            // Najdeme parent link
            const parentLink = label.closest('a[href*="build.php?id="]');
            if (parentLink) {
                const href = parentLink.getAttribute('href') || '';
                const idMatch = href.match(/id=(\d+)/);
                if (idMatch) {
                    const fieldId = parseInt(idMatch[1]);
                    if (fieldId >= 1 && fieldId <= 18) {
                        const title = parentLink.getAttribute('title') || '';
                        const type = detectFieldType(title, parentLink.className);
                        
                        botState.fieldLevels[fieldId] = { level: level, type: type };
                        scannedCount++;
                        console.log(`Bot v2: [labelLayer] Pole #${fieldId}: ${type} Lv.${level}`);
                    }
                }
            }
        });
        
        // Metoda 2: Hledame divy s class obsahujici "level" a cislo uvnitr
        if (scannedCount < 18) {
            const levelDivs = document.querySelectorAll('[class*="level"]');
            levelDivs.forEach(function(div) {
                const levelText = div.textContent.trim();
                const level = parseInt(levelText) || 0;
                
                if (level > 0 && level <= 25) {
                    const parentLink = div.closest('a[href*="build.php?id="]');
                    if (parentLink) {
                        const href = parentLink.getAttribute('href') || '';
                        const idMatch = href.match(/id=(\d+)/);
                        if (idMatch) {
                            const fieldId = parseInt(idMatch[1]);
                            if (fieldId >= 1 && fieldId <= 18 && !botState.fieldLevels[fieldId]) {
                                const title = parentLink.getAttribute('title') || '';
                                const type = detectFieldType(title, parentLink.className);
                                
                                botState.fieldLevels[fieldId] = { level: level, type: type };
                                scannedCount++;
                                console.log(`Bot v2: [levelDiv] Pole #${fieldId}: ${type} Lv.${level}`);
                            }
                        }
                    }
                }
            });
        }
        
        // Metoda 3: Projdeme vsechny linky na pole a zkusime najit level ruznyma zpusobama
        const allLinks = document.querySelectorAll('a[href*="build.php?id="]');
        
        allLinks.forEach(function(link) {
            const href = link.getAttribute('href') || '';
            const idMatch = href.match(/id=(\d+)/);
            
            if (idMatch) {
                const fieldId = parseInt(idMatch[1]);
                
                if (fieldId >= 1 && fieldId <= 18 && !botState.fieldLevels[fieldId]) {
                    let level = 0;
                    const title = link.getAttribute('title') || '';
                    
                    // Zkusime najit level v title (napr. "Pole úroveň 2")
                    const titleMatch = title.match(/(\d+)/);
                    if (titleMatch) {
                        level = parseInt(titleMatch[1]);
                    }
                    
                    // Zkusime najit v child elementech
                    if (level === 0) {
                        const allChildren = link.querySelectorAll('*');
                        for (let child of allChildren) {
                            const text = child.textContent.trim();
                            if (/^\d+$/.test(text)) {
                                level = parseInt(text);
                                if (level > 0 && level <= 25) break;
                            }
                        }
                    }
                    
                    // Zkusime data-level atribut
                    const dataLevel = link.getAttribute('data-level') || link.querySelector('[data-level]')?.getAttribute('data-level');
                    if (dataLevel) {
                        level = parseInt(dataLevel) || level;
                    }
                    
                    const type = detectFieldType(title, link.className);
                    
                    botState.fieldLevels[fieldId] = { level: level, type: type };
                    scannedCount++;
                    console.log(`Bot v2: [allLinks] Pole #${fieldId}: ${type} Lv.${level} (title: "${title}")`);
                }
            }
        });
        
        saveState();
        updateFieldMapDisplay();
        
        if (scanStatus) {
            if (scannedCount > 0) {
                scanStatus.textContent = `Naskenovano ${scannedCount} poli`;
                scanStatus.style.color = '#27ae60';
            } else {
                scanStatus.textContent = 'Nenalezena zadna pole.';
                scanStatus.style.color = '#e74c3c';
            }
        }
        
        console.log('Bot v2: Skenovani dokonceno, naskenovano:', scannedCount, botState.fieldLevels);
        return scannedCount > 0;
    }
    
    // Pomocna funkce pro detekci typu pole
    function detectFieldType(title, className) {
        const titleLower = (title || '').toLowerCase();
        const classLower = (className || '').toLowerCase();
        
        // Podle title
        if (titleLower.includes('dřevorubec') || titleLower.includes('woodcutter') || titleLower.includes('lumber')) {
            return 'drevorubec';
        } else if (titleLower.includes('hlin') || titleLower.includes('clay') || titleLower.includes('důl')) {
            return 'hlinisite';
        } else if (titleLower.includes('želez') || titleLower.includes('iron')) {
            return 'zelezny_dul';
        } else if (titleLower.includes('obil') || titleLower.includes('crop') || titleLower.includes('wheat') || titleLower.includes('pole')) {
            return 'obilnice';
        }
        
        // Podle class (gid = game ID)
        if (classLower.includes('gid1') || classLower.includes('wood')) return 'drevorubec';
        if (classLower.includes('gid2') || classLower.includes('clay')) return 'hlinisite';
        if (classLower.includes('gid3') || classLower.includes('iron')) return 'zelezny_dul';
        if (classLower.includes('gid4') || classLower.includes('crop')) return 'obilnice';
        
        return 'unknown';
    }
