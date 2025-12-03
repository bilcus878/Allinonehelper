    // Nacteni stavu z localStorage
    function loadState() {
        try {
            const saved = localStorage.getItem('AllinoneHelperV1');
            if (saved) {
                const parsed = JSON.parse(saved);
                botState.enabled = parsed.enabled || false;
                botState.queue = parsed.queue || [];
                botState.buildTimes = parsed.buildTimes || [];
                botState.needInstantComplete = parsed.needInstantComplete || false;
                botState.instantCompleteStep = parsed.instantCompleteStep || 0;
                botState.serverUrl = parsed.serverUrl || '';
                botState.marketplaceFieldId = parsed.marketplaceFieldId || 0;
                botState.cropLimit = parsed.cropLimit || 0;
                botState.marketplaceStep = parsed.marketplaceStep || 0;
                botState.fieldLevels = parsed.fieldLevels || {};
                botState.buildingLevels = parsed.buildingLevels || {};
                botState.sectionsOpen = parsed.sectionsOpen || { marketplace: false, queueAdd: false, settings: false };
                botState.minimized = parsed.minimized || false;
                botState.panelLocked = parsed.panelLocked !== undefined ? parsed.panelLocked : true;
                botState.panelPosition = parsed.panelPosition || { top: 20, right: 20 };
                // Multi-vesnice
                botState.villages = parsed.villages || {};
                botState.currentVillageId = parsed.currentVillageId || null;
                botState.villageOrder = parsed.villageOrder || [];
                botState.lastFullLoopTime = parsed.lastFullLoopTime || 0;
                botState.multiVillageMode = parsed.multiVillageMode || false;
                console.log('Bot v2: Stav nacten z localStorage', botState);
            }
        } catch (e) {
            console.error('Bot v2: Chyba pri nacitani stavu', e);
        }
    }

    // Ulozeni stavu do localStorage
    function saveState() {
        try {
            // Vytvorime kopii villages bez element referenci (ty nejdou serializovat)
            const villagesCopy = {};
            for (const id in botState.villages) {
                const v = botState.villages[id];
                villagesCopy[id] = {
                    id: v.id,
                    name: v.name,
                    queue: v.queue,
                    fieldLevels: v.fieldLevels,
                    buildingLevels: v.buildingLevels,
                    cropLimit: v.cropLimit,
                    marketplaceFieldId: v.marketplaceFieldId,
                    resources: v.resources
                    // element se NEUKLADA - nelze serializovat
                };
            }
            
            const toSave = {
                enabled: botState.enabled,
                queue: botState.queue,
                buildTimes: botState.buildTimes,
                needInstantComplete: botState.needInstantComplete,
                instantCompleteStep: botState.instantCompleteStep,
                serverUrl: botState.serverUrl,
                marketplaceFieldId: botState.marketplaceFieldId,
                cropLimit: botState.cropLimit,
                marketplaceStep: botState.marketplaceStep,
                fieldLevels: botState.fieldLevels,
                buildingLevels: botState.buildingLevels,
                sectionsOpen: botState.sectionsOpen,
                minimized: botState.minimized,
                panelLocked: botState.panelLocked,
                panelPosition: botState.panelPosition,
                // Multi-vesnice
                villages: villagesCopy,
                currentVillageId: botState.currentVillageId,
                villageOrder: botState.villageOrder,
                lastFullLoopTime: botState.lastFullLoopTime,
                multiVillageMode: botState.multiVillageMode
            };
            localStorage.setItem('AllinoneHelperV1', JSON.stringify(toSave));
        } catch (e) {
            console.error('Bot v2: Chyba pri ukladani stavu', e);
        }
    }
    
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
