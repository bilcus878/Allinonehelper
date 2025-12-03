
    // Hlavni logika bota - JEDNODUCHY LOOP
    // 1) Aktualizace levelu budov
    // 2) Kontrola obili pro smenu na trzisti
    // 3) Kontrola surovin pro stavbu z fronty
    
    let lastFullScanTime = 0;
    const SCAN_INTERVAL = 30000; // 30 vterin
    const LOOP_INTERVAL = 10 * 60 * 1000; // 10 minut
    
    // Ziskani fronty aktualni vesnice (multi mod) nebo hlavni fronty
    function getCurrentQueue() {
        if (botState.multiVillageMode && botState.currentVillageId && botState.villages[botState.currentVillageId]) {
            return botState.villages[botState.currentVillageId].queue || [];
        }
        return botState.queue;
    }
    
    // Ziskani crop limitu aktualni vesnice
    function getCurrentCropLimit() {
        if (botState.multiVillageMode && botState.currentVillageId && botState.villages[botState.currentVillageId]) {
            return botState.villages[botState.currentVillageId].cropLimit || 0;
        }
        return botState.cropLimit;
    }
    
    // Ziskani marketplace ID aktualni vesnice
    function getCurrentMarketplaceId() {
        if (botState.multiVillageMode && botState.currentVillageId && botState.villages[botState.currentVillageId]) {
            return botState.villages[botState.currentVillageId].marketplaceFieldId || 0;
        }
        return botState.marketplaceFieldId;
    }
    
    // Ma vesnice nejaky ukol? (stavba nebo NPC obchod)
    function villageHasTask(villageId) {
        const v = botState.villages[villageId];
        if (!v) return false;
        
        // Ma stavbu ve fronte?
        if (v.queue && v.queue.length > 0) return true;
        
        // Ma nastaveny NPC obchod?
        if (v.cropLimit > 0 && v.marketplaceFieldId > 0) return true;
        
        return false;
    }
    
    // Najdi dalsi vesnici s ukolem (stavba nebo NPC)
    function findNextVillageWithTask() {
        for (const id of botState.villageOrder) {
            if (villageHasTask(id)) return id;
        }
        return null;
    }
    
    // Najdi dalsi vesnici s ukolem PO aktualni
    function findNextVillageAfterCurrentWithTask() {
        const currentIdx = botState.villageOrder.indexOf(botState.currentVillageId);
        for (let i = 1; i <= botState.villageOrder.length; i++) {
            const idx = (currentIdx + i) % botState.villageOrder.length;
            const id = botState.villageOrder[idx];
            if (villageHasTask(id)) return id;
        }
        return null;
    }
    
    // Najdi hlavni vesnici (zacinajici na 00)
    function findMainVillage() {
        for (const id of botState.villageOrder) {
            const v = botState.villages[id];
            if (v && v.name && v.name.startsWith('00')) return id;
        }
        return botState.villageOrder[0] || null;
    }
    
    function botTick() {
        if (!botState.enabled) return;
        
        const actionEl = document.getElementById('bot-action');
        const currentUrl = window.location.href;
        const isOnDorf1 = currentUrl.includes('dorf1.php');
        const now = Date.now();
        
        // === MULTI-VESNICE LOGIKA ===
        if (botState.multiVillageMode && botState.villageOrder.length > 0) {
            
            // Kontrola jestli mame zacit novy loop (kazdych 10 min)
            if (now - botState.lastFullLoopTime > LOOP_INTERVAL) {
                console.log('Bot v2: Novy loop - zacinam od hlavni vesnice (00)');
                botState.lastFullLoopTime = now;
                
                const mainVillage = findMainVillage();
                if (mainVillage && mainVillage !== botState.currentVillageId) {
                    if (actionEl) actionEl.textContent = 'Novy cyklus, jdu na hlavni vesnici...';
                    switchToVillage(mainVillage);
                    return;
                }
            }
            
            // Ziskame aktualni frontu a limity teto vesnice
            const currentQueue = getCurrentQueue();
            const currentCropLimit = getCurrentCropLimit();
            const currentMarketId = getCurrentMarketplaceId();
            
            // Ma tato vesnice co delat?
            const hasQueueTask = currentQueue.length > 0;
            const hasNpcTask = currentCropLimit > 0 && currentMarketId > 0 && botState.currentResources.crop >= currentCropLimit;
            
            console.log(`Bot v2: Vesnice ${botState.villages[botState.currentVillageId]?.name}: queue=${currentQueue.length}, cropLimit=${currentCropLimit}, marketId=${currentMarketId}, crop=${botState.currentResources.crop}`);
            
            // Pokud nemame co delat v teto vesnici, prejdeme na dalsi
            if (!hasQueueTask && !hasNpcTask) {
                // Pokud ma cropLimit ale nema marketId, upozornime
                if (currentCropLimit > 0 && !currentMarketId) {
                    console.log('Bot v2: POZOR - Vesnice ma cropLimit ale nema nastavene ID trziste!');
                    if (actionEl) actionEl.textContent = 'Chybi ID trziste!';
                }
                
                const nextVillage = findNextVillageAfterCurrentWithTask();
                if (nextVillage && nextVillage !== botState.currentVillageId) {
                    console.log(`Bot v2: Tato vesnice nema ukol, prechazim na ${botState.villages[nextVillage].name}`);
                    if (actionEl) actionEl.textContent = `Prechazim na ${botState.villages[nextVillage].name}...`;
                    switchToVillage(nextVillage);
                    return;
                } else {
                    // Zadna vesnice nema ukol - vratime se na hlavni a cekame
                    const mainVillage = findMainVillage();
                    if (mainVillage && mainVillage !== botState.currentVillageId) {
                        console.log('Bot v2: Zadne ukoly, vracim se na hlavni vesnici');
                        if (actionEl) actionEl.textContent = 'Zadne ukoly, vracim se na 00...';
                        switchToVillage(mainVillage);
                        return;
                    }
                    if (actionEl) actionEl.textContent = 'Zadne vesnice nemaji ukoly, cekam...';
                    return;
                }
            }
        }
        
        // === STANDARDNI LOGIKA (single i multi) ===
        
        scanResources();
        updateStatusDisplay();
        
        // Kazdych 30s nebo pri startu udelat plny sken (urovne budov)
        if (isOnDorf1 && (now - lastFullScanTime > SCAN_INTERVAL || lastFullScanTime === 0)) {
            console.log('Bot v2: Aktualizace levelu budov...');
            scanFieldLevels();
            lastFullScanTime = now;
            
            // V multi modu ulozime pole do vesnice
            if (botState.multiVillageMode && botState.currentVillageId && botState.villages[botState.currentVillageId]) {
                botState.villages[botState.currentVillageId].fieldLevels = {...botState.fieldLevels};
                saveState();
            }
        }
        
        // Dokonceni rozpracovanych akci
        if (botState.instantCompleteStep > 0) {
            if (handleInstantComplete()) return;
        }
        
        if (botState.marketplaceStep > 0) {
            if (handleMarketplace()) return;
        }
        
        // === KONTROLA OBILI PRO SMENU NA TRZISTI ===
        const cropLimit = getCurrentCropLimit();
        const marketId = getCurrentMarketplaceId();
        
        if (cropLimit > 0 && marketId > 0 && botState.currentResources.crop >= cropLimit) {
            console.log(`Bot v2: Obili ${botState.currentResources.crop} >= limit ${cropLimit} -> jdu menit!`);
            if (actionEl) actionEl.textContent = 'Obili nad limitem, jdu menit...';
            
            // V multi modu pouzijeme marketplace ID vesnice
            if (botState.multiVillageMode) {
                botState.marketplaceFieldId = marketId; // docasne nastavit pro handleMarketplace
            }
            
            botState.marketplaceStep = 1;
            saveState();
            if (handleMarketplace()) return;
        }
        
        // === KONTROLA SUROVIN PRO STAVBU Z FRONTY ===
        const queue = getCurrentQueue();
        
        if (queue.length === 0) {
            // V multi modu zkusime prejit na dalsi vesnici
            if (botState.multiVillageMode) {
                const nextVillage = findNextVillageAfterCurrentWithTask();
                if (nextVillage && nextVillage !== botState.currentVillageId) {
                    console.log(`Bot v2: Fronta prazdna, prechazim na ${botState.villages[nextVillage].name}`);
                    if (actionEl) actionEl.textContent = `Prechazim na ${botState.villages[nextVillage].name}...`;
                    switchToVillage(nextVillage);
                    return;
                }
            }
            if (actionEl) actionEl.textContent = 'Fronta je prazdna, cekam...';
            return;
        }
        
        const nextBuild = queue[0];
        console.log('Bot v2: Dalsi stavba ve fronte:', JSON.stringify(nextBuild));
        if (actionEl) actionEl.textContent = `Dalsi: ${TYPE_NAMES[nextBuild.type] || nextBuild.type} Lv.${nextBuild.level}`;
        
        // Kontrola jestli bot postavil 2 stavby za poslednich 20s -> okamzite dokonceni
        const recentBuilds = botState.buildTimes.filter(t => now - t < 20000);
        if (recentBuilds.length >= 2) {
            console.log('Bot v2: 2 stavby za 20s -> okamzite dokonceni!');
            if (actionEl) actionEl.textContent = '2 stavby za 20s, pouzivam okamzite dokonceni...';
            botState.instantCompleteStep = 1;
            saveState();
            if (!isOnDorf1) {
                window.location.href = buildUrl(PATHS.dorf1);
            }
            return;
        }
        
        // Kontrola surovin
        console.log('Bot v2: Kontroluji suroviny pro', nextBuild.type, 'level', nextBuild.level);
        const hasResources = hasEnoughResources(nextBuild.type, nextBuild.level);
        console.log('Bot v2: hasEnoughResources =', hasResources);
        
        if (!hasResources) {
            // V multi modu zkusime prejit na dalsi vesnici
            if (botState.multiVillageMode) {
                const nextVillage = findNextVillageAfterCurrentWithTask();
                if (nextVillage && nextVillage !== botState.currentVillageId) {
                    console.log(`Bot v2: Malo surovin, prechazim na ${botState.villages[nextVillage].name}`);
                    if (actionEl) actionEl.textContent = `Malo surovin, prechazim na jinou vesnici...`;
                    switchToVillage(nextVillage);
                    return;
                }
            }
            if (actionEl) actionEl.textContent = `Cekam na suroviny pro ${TYPE_NAMES[nextBuild.type] || nextBuild.type} Lv.${nextBuild.level}`;
            return;
        }
        
        // MAM DOST SUROVIN -> JDU STAVET
        const isOnBuildPage = currentUrl.includes(nextBuild.url);
        
        if (!isOnBuildPage) {
            console.log(`Bot v2: Presun na pole ${nextBuild.url}`);
            if (actionEl) actionEl.textContent = `Prechazim na pole #${nextBuild.fieldId || '?'}...`;
            window.location.href = buildUrl(nextBuild.url);
            return;
        }
        
        // Jsem na strance pole - hledam tlacitko stavby
        // NEJDRIV: Zkusime zjistit typ budovy z nadpisu stranky
        if (nextBuild.type === 'unknown' || nextBuild.type === '?') {
            const detectedType = detectBuildingTypeFromPage();
            if (detectedType && detectedType !== 'unknown') {
                console.log(`Bot v2: Zjisten typ budovy ze stranky: ${detectedType}`);
                nextBuild.type = detectedType;
                // Ulozit do stavu
                if (nextBuild.fieldId) {
                    if (nextBuild.isBuilding) {
                        botState.buildingLevels[nextBuild.fieldId] = { 
                            level: nextBuild.level - 1, 
                            type: detectedType 
                        };
                    }
                }
                saveState();
            }
        }
        
        const upgradeBtn = document.querySelector('button.green.build') ||
                          Array.from(document.querySelectorAll('button')).find(btn =>
                              btn.textContent.includes('Rozsireni na uroven') ||
                              btn.textContent.includes('Rozšíření na úroveň') ||
                              btn.textContent.includes('Upgrade to level') ||
                              btn.classList.contains('build')
                          );

        if (upgradeBtn && !upgradeBtn.disabled) {
            console.log(`Bot v2: Stavim ${nextBuild.type} Lv.${nextBuild.level}`);
            if (actionEl) actionEl.textContent = `Stavim ${TYPE_NAMES[nextBuild.type] || nextBuild.type} Lv.${nextBuild.level}...`;
            
            upgradeBtn.click();
            
            // Zaznamenat cas stavby
            recordBuild();
            
            // Odstranit z fronty
            if (botState.multiVillageMode && botState.currentVillageId && botState.villages[botState.currentVillageId]) {
                botState.villages[botState.currentVillageId].queue.shift();
                if (nextBuild.fieldId && botState.villages[botState.currentVillageId].fieldLevels[nextBuild.fieldId]) {
                    botState.villages[botState.currentVillageId].fieldLevels[nextBuild.fieldId].level = nextBuild.level;
                }
            } else {
                botState.queue.shift();
                if (nextBuild.fieldId && botState.fieldLevels[nextBuild.fieldId]) {
                    botState.fieldLevels[nextBuild.fieldId].level = nextBuild.level;
                }
            }
            
            saveState();
            updateQueueDisplay();
            updateFieldMapDisplay();
            updateVillageDropdown();
            
            // Vratit se na dorf1 pro dalsi cyklus
            setTimeout(() => {
                window.location.href = buildUrl(PATHS.dorf1);
            }, 1500);
        } else {
            // Tlacitko je disabled nebo neexistuje
            // Mam dost surovin ale nemohu stavet = fronta je plna
            // Pouziji okamzite dokonceni
            console.log('Bot v2: Tlacitko upgrade neni dostupne, aktivuji okamzite dokonceni');
            if (actionEl) actionEl.textContent = `Fronta plna, pouzivam okamzite dokonceni...`;
            
            botState.instantCompleteStep = 1;
            saveState();
            
            // Vratime se na dorf1 kde je tlacitko okamzite dokoncit
            setTimeout(() => {
                window.location.href = buildUrl(PATHS.dorf1);
            }, 1000);
        }
    }

    // Start bota
    function startBot() {
        if (botState.checkInterval) clearInterval(botState.checkInterval);
        
        // Pri startu udelame okamzity sken
        lastFullScanTime = 0;
        botState.lastFullLoopTime = Date.now(); // Reset loop timeru
        
        // V multi modu najdeme vesnici s ukolem a prejdeme na ni
        if (botState.multiVillageMode && botState.villageOrder.length > 0) {
            const firstVillageWithTask = findNextVillageWithTask();
            if (firstVillageWithTask && firstVillageWithTask !== botState.currentVillageId) {
                console.log(`Bot v2: Start - prechazim na vesnici s ukolem: ${botState.villages[firstVillageWithTask].name}`);
                botState.checkInterval = setInterval(botTick, 3000); // Spustit interval pred switchem
                switchToVillage(firstVillageWithTask);
                return;
            }
        }
        
        // Pokud jsme na dorf1, naskenujeme hned
        if (window.location.href.includes('dorf1.php')) {
            console.log('Bot v2: Pocatecni sken urovni budov...');
            scanFieldLevels();
            lastFullScanTime = Date.now();
        }
        
        botState.checkInterval = setInterval(botTick, 3000);
        console.log('Bot v2: Spusten');
        
        const actionEl = document.getElementById('bot-action');
        if (actionEl) actionEl.textContent = 'Bot aktivni...';
    }

    // Stop bota
    function stopBot() {
        if (botState.checkInterval) {
            clearInterval(botState.checkInterval);
            botState.checkInterval = null;
        }
        console.log('Bot v2: Zastaven');
        
        const actionEl = document.getElementById('bot-action');
        if (actionEl) actionEl.textContent = 'Cekam na aktivaci...';
    }

    // Inicializace
    function initialize() {
        console.log('Bot v2: Spoustim inicializaci...');

        try {
            loadState();
            createPanel();
            scanResources();
            updateQueueDisplay();
            updateToggleButton();

            // Obnoveni nastaveni serveru v UI
            if (botState.serverUrl) {
                const serverInput = document.getElementById('server-url');
                if (serverInput) serverInput.value = botState.serverUrl;
            }
            
            // Obnoveni ID trziste v UI
            if (botState.marketplaceFieldId) {
                const marketplaceIdInput = document.getElementById('marketplace-field-id');
                if (marketplaceIdInput) marketplaceIdInput.value = botState.marketplaceFieldId;
            }
            
            // Obnoveni limitu obili v UI
            if (botState.cropLimit) {
                const cropInput = document.getElementById('crop-limit');
                if (cropInput) cropInput.value = botState.cropLimit;
            }

            // KLICOVE: Pokud byl bot zapnuty, automaticky ho znovu spustime
            if (botState.enabled) {
                console.log('Bot v2: Automaticky obnoven po nacteni stranky');
                startBot();
            }

            updateStatusDisplay();
            console.log('Bot v2: Inicializace dokoncena!');
        } catch (e) {
            console.error('Bot v2: Chyba pri inicializaci:', e);
        }
    }

    // Rychle vytvoreni UI - necekame na nic
    function quickInit() {
        // Nejdriv nacteme stav (potrebujeme vedet jestli je bot zapnuty)
        loadState();
        
        // Vytvorime UI okamzite
        createPanel();
        updateToggleButton();
        updateQueueDisplay();
        updateFieldMapDisplay();
        
        // Obnoveni nastaveni serveru v UI
        if (botState.serverUrl) {
            const serverInput = document.getElementById('server-url');
            if (serverInput) serverInput.value = botState.serverUrl;
        }
        
        // Obnoveni ID trziste v UI
        if (botState.marketplaceFieldId) {
            const marketplaceIdInput = document.getElementById('marketplace-field-id');
            if (marketplaceIdInput) marketplaceIdInput.value = botState.marketplaceFieldId;
        }
        
        // Obnoveni limitu obili v UI
        if (botState.cropLimit) {
            const cropInput = document.getElementById('crop-limit');
            if (cropInput) cropInput.value = botState.cropLimit;
        }
        
        // Obnoveni stavu checkboxu zamknuti panelu
        const panelLockedCheckbox = document.getElementById('panel-locked');
        if (panelLockedCheckbox) {
            panelLockedCheckbox.checked = botState.panelLocked;
        }
        
        // Obnoveni pozice panelu
        if (botState.panelPosition && botState.panelPosition.useLeft) {
            const panel = document.getElementById('AllinoneHelper-panel');
            if (panel) {
                panel.style.top = botState.panelPosition.top + 'px';
                panel.style.left = botState.panelPosition.left + 'px';
                panel.style.right = 'auto';
            }
        }
        
        // Obnoveni stavu rozbaleni sekci
        if (botState.sectionsOpen) {
            // Trziste
            if (botState.sectionsOpen.marketplace) {
                const marketContent = document.getElementById('marketplace-content');
                const marketArrow = document.getElementById('marketplace-arrow');
                if (marketContent) marketContent.style.display = 'block';
                if (marketArrow) marketArrow.innerHTML = '&#9650;';
            }
            // Pridat do fronty
            if (botState.sectionsOpen.queueAdd) {
                const queueAddContent = document.getElementById('queue-add-content');
                const queueAddArrow = document.getElementById('queue-add-arrow');
                if (queueAddContent) queueAddContent.style.display = 'block';
                if (queueAddArrow) queueAddArrow.innerHTML = '&#9650;';
            }
            // Nastaveni
            if (botState.sectionsOpen.settings) {
                const settingsSection = document.getElementById('settings-section');
                if (settingsSection) settingsSection.style.display = 'block';
            }
        }
        
        // Obnoveni stavu minimalizace
        applyMinimizedState();
        
        // === MULTI-VESNICE INICIALIZACE ===
        // Obnoveni multi-vesnice checkboxu
        const multiVillageModeCheckbox = document.getElementById('multi-village-mode');
        if (multiVillageModeCheckbox) {
            multiVillageModeCheckbox.checked = botState.multiVillageMode;
        }
        
        // Detekce aktualni vesnice z URL
        const urlVillageId = getCurrentVillageIdFromUrl() || getCurrentVillageIdFromUI();
        if (urlVillageId && botState.villages[urlVillageId]) {
            botState.currentVillageId = urlVillageId;
        }
        
        // NESKENOVAT vesnice automaticky - pouzit ulozena data
        // Uzivatel musi kliknout na tlacitko refresh pro sken
        console.log('Bot v2: Nactene vesnice z localStorage:', botState.villageOrder.length, botState.villageOrder);
        console.log('Bot v2: Villages objekt:', JSON.stringify(botState.villages));
        if (botState.villageOrder.length > 0) {
            updateVillageDropdown();
        }
        
        // Pokud jsme v multi modu, nacteme data vesnice do UI
        if (botState.multiVillageMode) {
            loadVillageDataToMainState();
        }
        
        // Automaticky sken poli pri nacteni stranky (i kdyz je bot vypnuty)
        if (window.location.href.includes('dorf1.php')) {
            console.log('Bot v2: Automaticky sken poli pri nacteni...');
            // Zobrazit mapu poli
            const fieldsMap = document.getElementById('fields-map');
            const buildingsMap = document.getElementById('buildings-map');
            if (fieldsMap) fieldsMap.style.display = 'block';
            if (buildingsMap) buildingsMap.style.display = 'none';
            
            setTimeout(() => {
                scanFieldLevels();
                
                // V multi modu ulozime pole do aktualni vesnice
                if (botState.multiVillageMode && botState.currentVillageId && botState.villages[botState.currentVillageId]) {
                    botState.villages[botState.currentVillageId].fieldLevels = {...botState.fieldLevels};
                    saveState();
                }
            }, 1000);
        }
        
        // Automaticky sken budov pri nacteni dorf2
        if (window.location.href.includes('dorf2.php')) {
            console.log('Bot v2: Automaticky sken budov pri nacteni...');
            // Zobrazit mapu budov
            const fieldsMap = document.getElementById('fields-map');
            const buildingsMap = document.getElementById('buildings-map');
            if (fieldsMap) fieldsMap.style.display = 'none';
            if (buildingsMap) buildingsMap.style.display = 'block';
            
            setTimeout(() => {
                scanBuildingLevels();
                
                // V multi modu ulozime budovy do aktualni vesnice
                if (botState.multiVillageMode && botState.currentVillageId && botState.villages[botState.currentVillageId]) {
                    botState.villages[botState.currentVillageId].buildingLevels = {...botState.buildingLevels};
                    saveState();
                }
                
                // Znovu aktualizovat UI po kratke pauze
                setTimeout(() => {
                    updateBuildingMapDisplay();
                }, 500);
            }, 1000);
        }
        
        // Spustime bota okamzite pokud byl zapnuty
        if (botState.enabled) {
            console.log('Bot v2: Rychly start - bot byl aktivni');
            startBot();
        }
        
        updateStatusDisplay();
        console.log('Bot v2: Quick init dokoncen');
    }

    // Plna inicializace - skenovani surovin atd.
    function fullInit() {
        scanResources();
        
        // V multi modu sync resources do vesnice
        if (botState.multiVillageMode) {
            syncCurrentVillageData();
        }
        
        console.log('Bot v2: Plna inicializace dokoncena');
    }

    // Spusteni co nejdrive
    function startAsap() {
        // Pokud uz mame body, spustime hned
        if (document.body) {
            quickInit();
            // Plnou inicializaci odlozime jen trochu
            setTimeout(fullInit, 500);
        } else {
            // Cekame na DOM, ale jen minimalne
            document.addEventListener('DOMContentLoaded', () => {
                quickInit();
                setTimeout(fullInit, 500);
            });
        }
    }

    // Start!
    startAsap();

    console.log('Bot v2: Script pripraven');
