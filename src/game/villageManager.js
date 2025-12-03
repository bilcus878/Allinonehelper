    // ========== MULTI-VESNICE HELPER FUNKCE ==========
    
    // Ziskani aktualniho village ID z URL
    function getCurrentVillageIdFromUrl() {
        const match = window.location.href.match(/newdid=(\d+)/);
        return match ? match[1] : null;
    }
    
    // Ziskani aktualniho village ID z UI (aktivni vesnice)
    function getCurrentVillageIdFromUI() {
        // Metoda 1: aktivni entry v seznamu
        const activeEntry = document.querySelector('.villageList .entry.active a[href*="newdid="]');
        if (activeEntry) {
            const match = activeEntry.href.match(/newdid=(\d+)/);
            if (match) return match[1];
        }
        // Metoda 2: sidebar
        const sidebarActive = document.querySelector('#sidebarBoxVillagelist .active a[href*="newdid="]');
        if (sidebarActive) {
            const match = sidebarActive.href.match(/newdid=(\d+)/);
            if (match) return match[1];
        }
        return null;
    }
    
    // Ziskani dat aktualni vesnice (z multi-vesnice modu nebo z hlavniho stavu)
    function getCurrentVillageData() {
        if (botState.multiVillageMode && botState.currentVillageId && botState.villages[botState.currentVillageId]) {
            return botState.villages[botState.currentVillageId];
        }
        // Fallback na hlavni stav (single vesnice mod)
        return {
            queue: botState.queue,
            fieldLevels: botState.fieldLevels,
            cropLimit: botState.cropLimit,
            marketplaceFieldId: botState.marketplaceFieldId,
            resources: botState.currentResources
        };
    }
    
    // Vytvoreni prazdne vesnice
    function createEmptyVillage(id, name) {
        return {
            id: id,
            name: name,
            queue: [],
            fieldLevels: {},
            buildingLevels: {},
            resources: { wood: 0, clay: 0, iron: 0, crop: 0 },
            cropLimit: 0,
            marketplaceFieldId: 0
        };
    }
    
    // Sken vesnic z UI - POUZE pri kliknuti na tlacitko refresh
    function scanVillages(retryCount = 0) {
        console.log('Bot v2: Skenuji vesnice... (pokus ' + (retryCount + 1) + ')');
        const villages = {};
        const villageOrder = [];
        
        // Hledame sidebar box s vesnicemi - obsahuje "VESNICE" v headeru
        const allElements = document.querySelectorAll('*');
        let villageBox = null;
        
        for (const el of allElements) {
            // Hledame element ktery obsahuje "VESNICE 5/5" nebo podobne
            if (el.textContent.includes('VESNICE') && el.textContent.match(/VESNICE\s+\d+\/\d+/)) {
                // Najdeme parent box
                let parent = el;
                for (let i = 0; i < 10 && parent; i++) {
                    if (parent.querySelectorAll('a').length >= 2) {
                        villageBox = parent;
                        break;
                    }
                    parent = parent.parentElement;
                }
                if (villageBox) break;
            }
        }
        
        if (!villageBox) {
            // Fallback - hledame podle class
            villageBox = document.querySelector('#sidebarBoxVillagelist') || 
                        document.querySelector('.villageList') ||
                        document.querySelector('[class*="villageList"]');
        }
        
        console.log('Bot v2: Village box nalezen:', !!villageBox);
        
        if (villageBox) {
            // Najdeme vsechny linky v boxu s vesnicemi
            const links = villageBox.querySelectorAll('a');
            console.log('Bot v2: Pocet linku v boxu:', links.length);
            
            links.forEach((link, index) => {
                const text = link.textContent.trim();
                
                // Filtrovat - chceme jen vesnice, ne menu polozky
                // Vesnice maji format: "00 SVARTA JUMP (-66|-98)" nebo "03 (-36|-117)"
                // Ignorujeme: "Denní úkoly", "Statistika", "Pozvat kamaráda", atd.
                
                const isVillage = (
                    // Zacina cislem (00, 02, 03, 04, 99)
                    /^\d{2}\s/.test(text) ||
                    /^\d{2}$/.test(text) || // jen cislo jako "03"
                    // Nebo obsahuje souradnice
                    /\(-?\d+\|-?\d+\)/.test(text)
                );
                
                const isMenuOrOther = (
                    text.includes('úkoly') ||
                    text.includes('Statistika') ||
                    text.includes('kamarád') ||
                    text.includes('Profil') ||
                    text.includes('Nastavení') ||
                    text.includes('Nápověda') ||
                    text.includes('Discord') ||
                    text.includes('Logout') ||
                    text.includes('stránka') ||
                    text.includes('VOP') ||
                    text.includes('O nás') ||
                    text.includes('soukromí') ||
                    text.includes('Army') ||
                    text.includes('Výcvik') ||
                    text.includes('Slávy') ||
                    text.includes('Sklady') ||
                    text.includes('FLFL') ||
                    text.includes('Skupiny') ||
                    text.length > 40 ||
                    text.length < 2
                );
                
                if (isVillage && !isMenuOrOther) {
                    // Extrahovat jmeno (bez souradnic)
                    let name = text.replace(/\s*\(-?\d+\|-?\d+\)\s*$/, '').trim();
                    
                    // Ziskat ID z href nebo data atributu
                    let id = null;
                    const href = link.href || '';
                    const match = href.match(/(?:villageId|did|newdid|kvsid)=(\d+)/);
                    if (match) {
                        id = match[1];
                    } else {
                        id = link.dataset.did || link.dataset.villageId || link.dataset.id;
                    }
                    
                    // Pokud neni ID, pouzijeme index
                    if (!id) {
                        id = 'v_' + index;
                    }
                    
                    console.log('Bot v2: Nalezena vesnice:', name, 'ID:', id);
                    
                    // Zachovat existujici data (fronta, atd.)
                    if (botState.villages[id]) {
                        villages[id] = botState.villages[id];
                        villages[id].name = name;
                    } else {
                        villages[id] = createEmptyVillage(id, name);
                    }
                    villages[id].element = link; // Ulozit element pro kliknuti
                    
                    if (!villageOrder.includes(id)) {
                        villageOrder.push(id);
                    }
                }
            });
        }
        
        // Zjistime kolik vesnic by melo byt z headeru "VESNICE 5/5"
        let expectedCount = 0;
        const headerMatch = document.body.textContent.match(/VESNICE\s+(\d+)\/(\d+)/);
        if (headerMatch) {
            expectedCount = parseInt(headerMatch[2]);
        }
        
        // Pokud jsme nenasli vsechny vesnice a mame jeste pokusy, zkusime znovu
        if (expectedCount > 0 && villageOrder.length < expectedCount && retryCount < 3) {
            console.log(`Bot v2: Nalezeno ${villageOrder.length}/${expectedCount} vesnic, zkousim znovu za 500ms...`);
            setTimeout(() => scanVillages(retryCount + 1), 500);
            return 0;
        }
        
        if (villageOrder.length > 0) {
            botState.villages = villages;
            botState.villageOrder = villageOrder;
            
            // Nastavit aktualni vesnici - preferovat tu co zacina "00"
            let mainVillage = villageOrder.find(id => villages[id].name.startsWith('00'));
            if (!mainVillage) mainVillage = villageOrder[0];
            
            if (!botState.currentVillageId || !villages[botState.currentVillageId]) {
                botState.currentVillageId = mainVillage;
            }
            
            console.log(`Bot v2: Nalezeno ${villageOrder.length} vesnic:`, villageOrder.map(id => villages[id].name));
            saveState();
            updateVillageDropdown();
            return villageOrder.length;
        } else {
            console.log('Bot v2: Zadne vesnice nenalezeny');
            return 0;
        }
    }
    
    // Prepnuti na vesnici
    function switchToVillage(villageId) {
        if (!botState.villages[villageId]) {
            console.log('Bot v2: Vesnice neexistuje:', villageId);
            return false;
        }
        
        const village = botState.villages[villageId];
        botState.currentVillageId = villageId;
        saveState();
        
        console.log(`Bot v2: Prepinm na vesnici ${village.name} (${villageId})`);
        
        // Metoda 1: Pokud mame ulozeny element, klikneme na nej
        if (village.element && document.body.contains(village.element)) {
            console.log('Bot v2: Klikam na element vesnice');
            village.element.click();
            return true;
        }
        
        // Metoda 2: Zkusit najit element znovu
        const freshElement = findVillageElement(villageId, village.name);
        if (freshElement) {
            console.log('Bot v2: Nalezen fresh element, klikam');
            freshElement.click();
            return true;
        }
        
        // Metoda 3: Pokud ID vypada jako cislo, zkusit URL s newdid
        if (/^\d+$/.test(villageId)) {
            const url = buildUrl(PATHS.dorf1) + `?newdid=${villageId}`;
            console.log('Bot v2: Pouzivam URL redirect:', url);
            window.location.href = url;
            return true;
        }
        
        console.log('Bot v2: Nelze prepnout na vesnici - nenalezen zpusob');
        return false;
    }
    
    // Pomocna funkce pro nalezeni elementu vesnice
    function findVillageElement(villageId, villageName) {
        // Hledat podle ID v href
        if (/^\d+$/.test(villageId)) {
            const byHref = document.querySelector(`a[href*="${villageId}"]`);
            if (byHref && byHref.textContent.includes(villageName.substring(0, 5))) {
                return byHref;
            }
        }
        
        // Hledat podle jmena
        const allLinks = document.querySelectorAll('a');
        for (const link of allLinks) {
            if (link.textContent.trim().startsWith(villageName.substring(0, 10))) {
                return link;
            }
        }
        
        return null;
    }
    
    // Najdi dalsi vesnici s frontou
    function findNextVillageWithQueue() {
        for (const id of botState.villageOrder) {
            const v = botState.villages[id];
            if (v && v.queue && v.queue.length > 0) {
                return id;
            }
        }
        return null;
    }
    
    // Najdi dalsi vesnici s frontou po aktualni
    function findNextVillageAfterCurrent() {
        const currentIdx = botState.villageOrder.indexOf(botState.currentVillageId);
        
        for (let i = 1; i <= botState.villageOrder.length; i++) {
            const idx = (currentIdx + i) % botState.villageOrder.length;
            const id = botState.villageOrder[idx];
            const v = botState.villages[id];
            if (v && v.queue && v.queue.length > 0) {
                return id;
            }
        }
        return null;
    }
    
    // Aktualizace dropdown vesnic
    function updateVillageDropdown() {
        const select = document.getElementById('village-select');
        if (!select) return;
        
        select.innerHTML = '';
        
        if (botState.villageOrder.length === 0) {
            select.innerHTML = '<option value="">-- Zadne vesnice --</option>';
            return;
        }
        
        botState.villageOrder.forEach(id => {
            const village = botState.villages[id];
            if (village) {
                const option = document.createElement('option');
                option.value = id;
                const queueCount = village.queue ? village.queue.length : 0;
                option.textContent = `${village.name} (${queueCount})`;
                if (id === botState.currentVillageId) {
                    option.selected = true;
                }
                select.appendChild(option);
            }
        });
    }
    
    // Sync dat vesnice - ulozi aktualni stav do vesnice
    function syncCurrentVillageData() {
        if (!botState.multiVillageMode || !botState.currentVillageId) return;
        
        const village = botState.villages[botState.currentVillageId];
        if (!village) return;
        
        // Sync fronty - v multi modu pouzivame frontu vesnice
        // Sync fieldLevels - v multi modu pouzivame fieldLevels vesnice
        // Sync resources
        village.resources = { ...botState.currentResources };
        
        saveState();
    }
    
    // Nacti data vesnice do hlavniho stavu
    function loadVillageDataToMainState() {
        if (!botState.multiVillageMode || !botState.currentVillageId) return;
        
        const village = botState.villages[botState.currentVillageId];
        if (!village) return;
        
        // V multi modu pouzivame data z vesnice
        // Ale hlavni queue a fieldLevels zustavaji pro kompatibilitu
        // Aktualizujeme UI inputy
        const cropLimitInput = document.getElementById('crop-limit');
        const marketIdInput = document.getElementById('marketplace-field-id');
        
        if (cropLimitInput) cropLimitInput.value = village.cropLimit || '';
        if (marketIdInput) marketIdInput.value = village.marketplaceFieldId || '';
    }

