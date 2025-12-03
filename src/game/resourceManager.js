    // Skenovani surovin
    function scanResources() {
        const woodEl = document.getElementById('l1') || document.querySelector('[class*="wood"] .value');
        const clayEl = document.getElementById('l2') || document.querySelector('[class*="clay"] .value');
        const ironEl = document.getElementById('l3') || document.querySelector('[class*="iron"] .value');
        const cropEl = document.getElementById('l4') || document.querySelector('[class*="crop"] .value');

        if (woodEl) botState.currentResources.wood = parseInt(woodEl.textContent.replace(/\D/g, '')) || 0;
        if (clayEl) botState.currentResources.clay = parseInt(clayEl.textContent.replace(/\D/g, '')) || 0;
        if (ironEl) botState.currentResources.iron = parseInt(ironEl.textContent.replace(/\D/g, '')) || 0;
        if (cropEl) botState.currentResources.crop = parseInt(cropEl.textContent.replace(/\D/g, '')) || 0;

        updateResourcesDisplay();
    }

    // Aktualizace zobrazeni surovin
    function updateResourcesDisplay() {
        const woodEl = document.getElementById('wood-amount');
        const clayEl = document.getElementById('clay-amount');
        const ironEl = document.getElementById('iron-amount');
        const cropEl = document.getElementById('crop-amount');

        if (woodEl) woodEl.textContent = botState.currentResources.wood.toLocaleString();
        if (clayEl) clayEl.textContent = botState.currentResources.clay.toLocaleString();
        if (ironEl) ironEl.textContent = botState.currentResources.iron.toLocaleString();
        if (cropEl) cropEl.textContent = botState.currentResources.crop.toLocaleString();
    }

    // Aktualizace status displeje
    function updateStatusDisplay() {
        const actionEl = document.getElementById('bot-action');
        const instantEl = document.getElementById('bot-instant-status');
        const marketEl = document.getElementById('bot-market-status');

        if (instantEl) {
            if (botState.needInstantComplete || botState.instantCompleteStep > 0) {
                instantEl.textContent = `Okamzite dokonceni: krok ${botState.instantCompleteStep}/2`;
            } else {
                instantEl.textContent = '';
            }
        }

        if (marketEl) {
            if (botState.marketplaceStep > 0) {
                const steps = ['', 'Jdu na trziste...', 'Klikam Vymenit...', 'Klikam Rozdelit...', 'Klikam Vymenit final...', 'Vracim se na dorf1...'];
                marketEl.textContent = `Trziste: ${steps[botState.marketplaceStep] || ''}`;
            } else {
                marketEl.textContent = '';
            }
        }
    }

    // Kontrola, zda mame dostatek surovin
    function hasEnoughResources(type, level) {
        // Pokud je typ unknown, povolime stavbu (bot to zkusi)
        if (type === 'unknown' || type === '?') {
            console.log('Bot v2: Typ budovy unknown, zkusim stavet bez kontroly surovin');
            return true;
        }
        
        const cost = buildingCosts[type]?.find(c => c.level === level);
        if (!cost) {
            console.log(`Bot v2: Nemam ceny pro ${type} level ${level}, zkusim stavet`);
            return true; // Pokud nemame data, zkusime to
        }

        return botState.currentResources.wood >= cost.wood &&
               botState.currentResources.clay >= cost.clay &&
               botState.currentResources.iron >= cost.iron &&
               botState.currentResources.crop >= cost.crop;
    }

    // Detekce poctu staveb ve vystavbe
    // Kontrola jestli je mozne stavet (neni disabled tlacitko, neni plna fronta)
    function canBuild() {
        // Kontrola jestli existuje error message o plne fronte
        const errorMsg = document.querySelector('.error, .errorMessage, .none');
        if (errorMsg) {
            const text = errorMsg.textContent.toLowerCase();
            if (text.includes('fronta') || text.includes('queue') || text.includes('nelze')) {
                console.log('Bot v2: Nelze stavet - chybova hlaska:', text);
                return false;
            }
        }
        
        // Kontrola poctu staveb
        const buildingsInProgress = getBuildingsInProgress();
        if (buildingsInProgress >= 2) {
            console.log('Bot v2: Nelze stavet - 2 stavby ve fronte');
            return false;
        }
        
        return true;
    }

    // Zaznamenani stavby a kontrola pro okamzite dokonceni
    function recordBuild() {
        const now = Date.now();
        botState.buildTimes.push(now);
        
        // Uchovavame jen stavby za poslednich 60 sekund
        botState.buildTimes = botState.buildTimes.filter(t => now - t < 60000);
        
        console.log('Bot v2: Stavba zaznamenana, pocet staveb za 60s:', botState.buildTimes.length);
        
        // Po kazde stavbe zkontrolujeme, jestli jsou 2 stavby ve fronte
        // Pokud ano, spustime okamzite dokonceni
        setTimeout(() => {
            checkAndTriggerInstantComplete();
        }, 1500); // Pockame 1.5s az se stranka aktualizuje
        
        saveState();
    }
