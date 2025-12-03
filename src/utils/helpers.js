    // Pomocna funkce pro sestaveni URL
    function buildUrl(path) {
        // Pokud serverUrl neni nastaven, pouzijeme relativni cestu
        if (!botState.serverUrl) {
            return path;
        }
        // Odstranime lomitko na konci serverUrl pokud je
        const baseUrl = botState.serverUrl.replace(/\/$/, '');
        // Pridame lomitko na zacatek path pokud neni
        const cleanPath = path.startsWith('/') ? path : '/' + path;
        return baseUrl + cleanPath;
    }
    
    // Sestaveni URL trziste z ID pole
    function getMarketplaceUrl() {
        if (!botState.marketplaceFieldId) {
            return null;
        }
        // /build.php?id=28&gid=17 - gid=17 je vzdy trziste
        const path = `/build.php?id=${botState.marketplaceFieldId}&gid=17`;
        return buildUrl(path);
    }
    
    // Ulozeni nastaveni serveru
    function saveServerSettings() {
        const serverInput = document.getElementById('server-url');
        const marketplaceIdInput = document.getElementById('marketplace-field-id');
        const serverUrl = serverInput.value.trim();
        const marketplaceFieldId = parseInt(marketplaceIdInput.value) || 0;
        
        if (!serverUrl) {
            alert('Zadej URL serveru!');
            return;
        }
        
        // Odstranime lomitko na konci
        botState.serverUrl = serverUrl.replace(/\/$/, '');
        botState.marketplaceFieldId = marketplaceFieldId;
        
        // V multi modu ulozime ID trziste i do aktualni vesnice
        if (botState.multiVillageMode && botState.currentVillageId && botState.villages[botState.currentVillageId]) {
            botState.villages[botState.currentVillageId].marketplaceFieldId = marketplaceFieldId;
        }
        
        saveState();
        
        // Aktualizujeme hodnotu v inputu (bez lomitka na konci)
        serverInput.value = botState.serverUrl;
        
        console.log('Bot v2: Nastaveni serveru ulozeno', botState.serverUrl, 'Trziste ID:', botState.marketplaceFieldId);
        alert('Nastaveni ulozeno!');
    }

    // Ulozeni nastaveni trziste
    function saveMarketplaceSettings() {
        const cropLimitInput = document.getElementById('crop-limit');
        const marketIdInput = document.getElementById('marketplace-field-id');
        const cropLimit = parseInt(cropLimitInput?.value) || 0;
        // Vezmi marketId z inputu, nebo pouzij globalni hodnotu
        let marketId = parseInt(marketIdInput?.value) || botState.marketplaceFieldId || 0;

        if (!cropLimit || cropLimit < 1) {
            alert('Zadej platny limit obili!');
            return;
        }
        
        if (!marketId || marketId < 1) {
            alert('Zadej ID pole trziste v Nastaveni serveru!');
            return;
        }

        // V multi modu ulozime do aktualni vesnice
        if (botState.multiVillageMode && botState.currentVillageId && botState.villages[botState.currentVillageId]) {
            botState.villages[botState.currentVillageId].cropLimit = cropLimit;
            botState.villages[botState.currentVillageId].marketplaceFieldId = marketId;
            console.log(`Bot v2: Ulozeno pro vesnici ${botState.villages[botState.currentVillageId].name}: cropLimit=${cropLimit}, marketId=${marketId}`);
        }
        
        // Vzdy ulozime i do hlavniho stavu (pro single mod)
        botState.cropLimit = cropLimit;
        botState.marketplaceFieldId = marketId;
        saveState();
        updateVillageDropdown();

        console.log('Bot v2: Nastaveni trziste ulozeno:', cropLimit, marketId);
        alert(`Limit obili ulozen! (${cropLimit}, trziste #${marketId})`);
    }

    // Reset stavu bota
    function resetBotState() {
        botState.needInstantComplete = false;
        botState.instantCompleteStep = 0;
        botState.marketplaceStep = 0;
        botState.buildTimes = [];
        saveState();
        updateStatusDisplay();
        console.log('Bot v2: Stav resetovan!');
        alert('Bot stav resetovan - bot muze pokracovat');
    }

    // Zapnuti/vypnuti bota - BEZ ZMENY enabled stavu pri navigaci
    function toggleBot() {
        botState.enabled = !botState.enabled;
        saveState();
        updateToggleButton();
        
        if (botState.enabled) {
            startBot();
        } else {
            stopBot();
        }
    }
    
    // Minimalizace/maximalizace panelu
    function toggleMinimize() {
        botState.minimized = !botState.minimized;
        saveState();
        applyMinimizedState();
    }
    
    // Aplikovani stavu minimalizace
    function applyMinimizedState() {
        const panel = document.getElementById('AllinoneHelper-panel');
        const content = document.getElementById('bot-content');
        const header = document.getElementById('bot-header');
        const minimizeBtn = document.getElementById('bot-minimize-btn');
        const toggleBtn = document.getElementById('bot-toggle');
        const resetBtn = document.getElementById('bot-reset');
        const settingsBtn = document.getElementById('bot-settings-btn');
        const titleEl = header ? header.querySelector('h3') : null;
        
        if (!panel || !content) return;
        
        if (botState.minimized) {
            // Minimalizovany stav - jen tlacitko vpravo nahore
            content.style.display = 'none';
            panel.style.width = 'auto';
            panel.style.padding = '10px';
            panel.style.right = '20px';
            panel.style.left = 'auto';
            if (header) {
                header.style.marginBottom = '0';
            }
            // Skryt vsechno krome minimize tlacitka
            if (titleEl) titleEl.style.display = 'none';
            if (toggleBtn) toggleBtn.style.display = 'none';
            if (resetBtn) resetBtn.style.display = 'none';
            if (settingsBtn) settingsBtn.style.display = 'none';
            if (minimizeBtn) {
                minimizeBtn.innerHTML = '&#9723;'; // ctverecek pro maximalizaci
                minimizeBtn.title = 'Maximalizovat';
            }
        } else {
            // Maximalizovany stav - zobrazit vse
            content.style.display = 'block';
            panel.style.width = '380px';
            panel.style.padding = '15px';
            // Obnovit pozici pokud byla ulozena, jinak vpravo
            if (botState.panelPosition && botState.panelPosition.useLeft) {
                panel.style.left = botState.panelPosition.left + 'px';
                panel.style.right = 'auto';
            } else {
                panel.style.right = '20px';
                panel.style.left = 'auto';
            }
            if (header) {
                header.style.marginBottom = '15px';
            }
            // Zobrazit vsechno
            if (titleEl) titleEl.style.display = 'block';
            if (toggleBtn) toggleBtn.style.display = 'inline-block';
            if (resetBtn) resetBtn.style.display = 'inline-block';
            if (settingsBtn) settingsBtn.style.display = 'inline-block';
            if (minimizeBtn) {
                minimizeBtn.innerHTML = '&#9472;'; // minus pro minimalizaci
                minimizeBtn.title = 'Minimalizovat';
            }
        }
    }

    // Aktualizace tlacitka toggle
    function updateToggleButton() {
        const btn = document.getElementById('bot-toggle');
        const status = document.getElementById('bot-status');

        if (btn) {
            if (botState.enabled) {
                btn.textContent = 'ON';
                btn.style.background = '#27ae60';
            } else {
                btn.textContent = 'OFF';
                btn.style.background = '#e74c3c';
            }
        }
        if (status) {
            if (botState.enabled) {
                status.textContent = 'Status: Aktivni';
                status.style.color = '#27ae60';
            } else {
                status.textContent = 'Status: Vypnuto';
                status.style.color = '#e74c3c';
            }
        }
    }

    // Aktualizace zobrazeni fronty
    function updateQueueDisplay() {
        const list = document.getElementById('queue-list');
        const count = document.getElementById('queue-count');
        if (!list) return;

        // V multi modu pouzijeme frontu aktualni vesnice
        const queue = getCurrentQueue();

        if (count) count.textContent = queue.length;

        if (queue.length === 0) {
            list.innerHTML = '<div style="color: #95a5a6; text-align: center;">Fronta je prazdna</div>';
            return;
        }

        list.innerHTML = queue.map((item, idx) => `
            <div style="background: #2c3e50; padding: 8px 10px; margin-bottom: 4px; border-radius: 3px; display: flex; justify-content: space-between; align-items: center;">
                <span>${idx + 1}. ${TYPE_NAMES[item.type] || item.type} Lv.${item.level} ${item.fieldId ? '(#' + item.fieldId + ')' : ''}</span>
                <button onclick="window.removeFromQueue(${idx})" style="background: #e74c3c; color: white; border: none; padding: 4px 10px; border-radius: 3px; cursor: pointer; font-size: 12px;">X</button>
            </div>
        `).join('');
    }

    // Odstraneni z fronty
    window.removeFromQueue = function(idx) {
        // V multi modu odstranime z fronty vesnice
        if (botState.multiVillageMode && botState.currentVillageId && botState.villages[botState.currentVillageId]) {
            botState.villages[botState.currentVillageId].queue.splice(idx, 1);
        } else {
            botState.queue.splice(idx, 1);
        }
        saveState();
        updateQueueDisplay();
        updateVillageDropdown();
    };

