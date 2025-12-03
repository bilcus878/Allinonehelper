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
    
    // Kontrola a spusteni okamziteho dokonceni pri 2 stavbach
    function checkAndTriggerInstantComplete() {
        const buildingsInProgress = getBuildingsInProgress();
        console.log('Bot v2: Kontrola staveb ve vystavbe:', buildingsInProgress);
        
        if (buildingsInProgress >= 2) {
            console.log('Bot v2: Detekovany 2 stavby ve vystavbe! Aktivuji okamzite dokonceni.');
            botState.needInstantComplete = true;
            botState.instantCompleteStep = 1;
            saveState();
            
            // Okamzite zavolame handleInstantComplete
            handleInstantComplete();
        }
    }

    // Zpracovani okamziteho dokonceni
    function handleInstantComplete() {
        const actionEl = document.getElementById('bot-action');
        const currentUrl = window.location.href;
        const isOnDorf1 = currentUrl.includes('dorf1.php');
        
        // Kontrola max pokusu
        botState.instantCompleteRetries++;
        if (botState.instantCompleteRetries > MAX_RETRIES) {
            console.log('Bot v2: Prilis mnoho pokusu o okamzite dokonceni, resetuji stav');
            botState.needInstantComplete = false;
            botState.instantCompleteStep = 0;
            botState.instantCompleteRetries = 0;
            saveState();
            return false;
        }
        
        // Pokud nejsme na dorf1, musime tam jit (tam je tlacitko okamzite dokoncit)
        if (!isOnDorf1 && botState.instantCompleteStep === 1) {
            console.log('Bot v2: Pro okamzite dokonceni musim jit na dorf1');
            window.location.href = buildUrl(PATHS.dorf1);
            return true;
        }
        
        if (botState.instantCompleteStep === 1) {
            // Krok 1: Najit a kliknout na "okamzite dokoncit"
            if (actionEl) actionEl.textContent = 'Hledam tlacitko "okamzite dokoncit"...';
            
            const instantBtn = document.querySelector('button.green.instantCompletion') ||
                              Array.from(document.querySelectorAll('button')).find(btn => 
                                  btn.textContent.toLowerCase().includes('okamzite dokoncit') ||
                                  btn.textContent.toLowerCase().includes('okamžitě dokončit') ||
                                  btn.textContent.toLowerCase().includes('instant')
                              );
            
            if (instantBtn) {
                console.log('Bot v2: Klikam na "okamzite dokoncit"');
                instantBtn.click();
                botState.instantCompleteStep = 2;
                botState.instantCompleteRetries = 0; // reset po uspechu
                saveState();
                return true;
            } else {
                console.log('Bot v2: Tlacitko "okamzite dokoncit" nenalezeno, zkusim znovu...');
                // Cekame - mozna se stranka jeste nacita
                return true;
            }
        }
        
        if (botState.instantCompleteStep === 2) {
            // Krok 2: Najit a kliknout na "Pouzit" v dialogu
            if (actionEl) actionEl.textContent = 'Hledam tlacitko "Pouzit"...';
            
            // Hledame dialog s tlacitkem Pouzit
            const useBtn = document.querySelector('button.green.usemark') ||
                          Array.from(document.querySelectorAll('button')).find(btn => {
                              const text = btn.textContent.toLowerCase().trim();
                              return text.includes('pouzit') || text.includes('použít') || text.includes('use');
                          });
            
            if (useBtn) {
                console.log('Bot v2: Klikam na "Pouzit"');
                useBtn.click();
                
                // Reset stavu okamziteho dokonceni
                botState.needInstantComplete = false;
                botState.instantCompleteStep = 0;
                botState.instantCompleteRetries = 0;
                botState.buildTimes = []; // Reset casu staveb
                saveState();
                
                if (actionEl) actionEl.textContent = 'Okamzite dokonceni pouzito!';
                return true;
            } else {
                // Dialog se jeste neotevrel - cekame
                console.log('Bot v2: Tlacitko "Pouzit" nenalezeno, cekam na dialog...');
                return true;
            }
        }
        
        return false;
    }

    // Zpracovani trziste
    function handleMarketplace() {
        const actionEl = document.getElementById('bot-action');
        const currentUrl = window.location.href;
        const marketplaceUrl = getMarketplaceUrl();
        
        // Kontrola jestli mame nastavene trziste
        if (!marketplaceUrl) {
            console.log('Bot v2: Trziste neni nastaveno (chybi ID pole)');
            return false;
        }
        
        // Kontrola max pokusu
        if (botState.marketplaceStep > 0) {
            botState.marketplaceRetries++;
            if (botState.marketplaceRetries > MAX_RETRIES) {
                console.log('Bot v2: Prilis mnoho pokusu o trziste, resetuji stav');
                botState.marketplaceStep = 0;
                botState.marketplaceRetries = 0;
                saveState();
                return false;
            }
        }
        
        // Kontrola limitu obili
        if (botState.marketplaceStep === 0) {
            if (botState.cropLimit > 0 && botState.currentResources.crop >= botState.cropLimit) {
                console.log(`Bot v2: Dosazen limit obili (${botState.currentResources.crop} >= ${botState.cropLimit})!`);
                botState.marketplaceStep = 1;
                botState.marketplaceRetries = 0;
                saveState();
            } else {
                return false;
            }
        }
        
        // Krok 1: Prejit na trziste
        if (botState.marketplaceStep === 1) {
            if (actionEl) actionEl.textContent = 'Prechazim na trziste...';
            
            const marketplacePath = `/build.php?id=${botState.marketplaceFieldId}&gid=17`;
            if (!currentUrl.includes(marketplacePath)) {
                console.log('Bot v2: Presun na trziste:', marketplaceUrl);
                window.location.href = marketplaceUrl;
                return true;
            }
            
            // Jsme na trzisti, pokracujeme
            botState.marketplaceStep = 2;
            botState.marketplaceRetries = 0;
            saveState();
        }
        
        // Krok 2: Kliknout na "Vymenit suroviny"
        if (botState.marketplaceStep === 2) {
            if (actionEl) actionEl.textContent = 'Hledam "Vymenit suroviny"...';
            
            const exchangeBtn = document.querySelector('button.green.npcExchange') ||
                               Array.from(document.querySelectorAll('button, a')).find(el => {
                                   const text = el.textContent.toLowerCase().trim();
                                   return text.includes('vymenit suroviny') || text.includes('vyměnit suroviny') || text.includes('exchange resources');
                               });
            
            if (exchangeBtn) {
                console.log('Bot v2: Klikam na "Vymenit suroviny"');
                exchangeBtn.click();
                botState.marketplaceStep = 3;
                botState.marketplaceRetries = 0;
                saveState();
                return true;
            } else {
                console.log('Bot v2: Tlacitko "Vymenit suroviny" nenalezeno, cekam...');
                return true;
            }
        }
        
        // Krok 3: Kliknout na "(1/2) Suroviny rozdelit"
        if (botState.marketplaceStep === 3) {
            if (actionEl) actionEl.textContent = 'Hledam "Suroviny rozdelit"...';
            
            const distributeBtn = Array.from(document.querySelectorAll('button, input[type="submit"]')).find(el => {
                const text = (el.textContent || el.value || '').toLowerCase().trim();
                return text.includes('suroviny rozdelit') || 
                       text.includes('rozdělit') ||
                       text.includes('distribute') ||
                       text.includes('(1/2)');
            });
            
            if (distributeBtn) {
                console.log('Bot v2: Klikam na "Suroviny rozdelit"');
                distributeBtn.click();
                botState.marketplaceStep = 4;
                botState.marketplaceRetries = 0;
                saveState();
                return true;
            } else {
                console.log('Bot v2: Tlacitko "Suroviny rozdelit" nenalezeno, cekam...');
                return true;
            }
        }
        
        // Krok 4: Kliknout na "(2/2) Suroviny vymenit"
        if (botState.marketplaceStep === 4) {
            if (actionEl) actionEl.textContent = 'Hledam "Suroviny vymenit"...';
            
            const finalExchangeBtn = Array.from(document.querySelectorAll('button, input[type="submit"]')).find(el => {
                const text = (el.textContent || el.value || '').toLowerCase().trim();
                return text.includes('suroviny vymenit') || text.includes('suroviny vyměnit') ||
                       text.includes('(2/2)');
            });
            
            if (finalExchangeBtn) {
                console.log('Bot v2: Klikam na "Suroviny vymenit"');
                finalExchangeBtn.click();
                
                // Nastavime krok 5 - po reloadu stranky se vratime na dorf1
                botState.marketplaceStep = 5;
                botState.marketplaceRetries = 0;
                saveState();
                
                return true;
            } else {
                console.log('Bot v2: Tlacitko "Suroviny vymenit" nenalezeno, cekam...');
                return true;
            }
        }
        
        // Krok 5: Navrat na dorf1 po dokonceni vymeny
        if (botState.marketplaceStep === 5) {
            if (actionEl) actionEl.textContent = 'Vymena dokoncena, vracim se...';
            
            console.log('Bot v2: Vymena dokoncena, vracim se na dorf1:', buildUrl(PATHS.dorf1));
            
            // Reset stavu
            botState.marketplaceStep = 0;
            botState.marketplaceRetries = 0;
            saveState();
            
            // Presmerovani na dorf1
            window.location.href = buildUrl(PATHS.dorf1);
            return true;
        }
        
        return false;
    }
