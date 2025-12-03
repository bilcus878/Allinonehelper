    // Vytvoreni panelu
    function createPanel() {
        console.log('Bot v2: Vytvarim UI panel...');

        if (document.getElementById('AllinoneHelper-panel')) {
            document.getElementById('AllinoneHelper-panel').remove();
        }

        // Injektujeme CSS pro select box
        if (!document.getElementById('AllinoneHelper-styles')) {
            const style = document.createElement('style');
            style.id = 'AllinoneHelper-styles';
            style.textContent = `
                #AllinoneHelper-panel select {
                    background-color: #2c3e50 !important;
                    color: #fff !important;
                    -webkit-appearance: none;
                    -moz-appearance: none;
                    appearance: none;
                    background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
                    background-repeat: no-repeat;
                    background-position: right 10px center;
                    background-size: 16px;
                    padding-right: 35px !important;
                }
                #AllinoneHelper-panel select option {
                    background-color: #2c3e50 !important;
                    color: #fff !important;
                }
                #AllinoneHelper-panel input::placeholder {
                    color: #95a5a6 !important;
                }
            `;
            document.head.appendChild(style);
        }

        const panel = document.createElement('div');
        panel.id = 'AllinoneHelper-panel';
        panel.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            width: 380px;
            background: #2c3e50;
            border: 2px solid #34495e;
            border-radius: 10px;
            padding: 15px;
            z-index: 10000;
            font-family: Arial, sans-serif;
            color: #ecf0f1;
            box-shadow: 0 4px 6px rgba(0,0,0,0.3);
            max-height: 90vh;
            overflow-y: auto;
        `;

        panel.innerHTML = `
            <div id="bot-header" style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 15px;">
                <h3 style="margin: 0; color: #3498db;">Allinone helper</h3>
                <div style="display: flex; gap: 8px;">
                    <button id="bot-toggle" style="padding: 8px 16px; background: #e74c3c; color: white; border: none; border-radius: 5px; cursor: pointer; font-size: 14px; font-weight: bold;">OFF</button>
                    <button id="bot-reset" style="padding: 8px 12px; background: #f39c12; color: white; border: none; border-radius: 5px; cursor: pointer; font-size: 14px;" title="Reset stavu">&#8635;</button>
                    <button id="bot-settings-btn" style="padding: 8px 12px; background: #95a5a6; color: white; border: none; border-radius: 5px; cursor: pointer; font-size: 14px;" title="Nastaveni">&#9881;</button>
                    <button id="bot-minimize-btn" style="padding: 8px 12px; background: #3498db; color: white; border: none; border-radius: 5px; cursor: pointer; font-size: 14px;" title="Minimalizovat">&#9472;</button>
                </div>
            </div>
            
            <div id="bot-content">

            <!-- VYBER VESNICE -->
            <div style="background: #1a252f; padding: 10px; border-radius: 5px; margin-bottom: 15px;">
                <div style="display: flex; align-items: center; gap: 8px;">
                    <label style="font-size: 13px; color: #3498db; font-weight: bold; white-space: nowrap;">Vesnice:</label>
                    <select id="village-select" style="flex: 1; min-width: 0; padding: 10px 8px; border-radius: 3px; border: 1px solid #555; background: #34495e; color: #ecf0f1; font-size: 14px; font-weight: bold; overflow: hidden; text-overflow: ellipsis; height: 40px;">
                        <option value="">-- Nacitam vesnice --</option>
                    </select>
                    <button id="scan-villages-btn" style="padding: 8px 12px; background: #27ae60; color: white; border: none; border-radius: 5px; cursor: pointer; font-size: 12px; flex-shrink: 0;" title="Skenovat vesnice">&#8635;</button>
                </div>
                <div style="margin-top: 8px; display: flex; align-items: center; gap: 8px;">
                    <input type="checkbox" id="multi-village-mode" style="width: 16px; height: 16px; cursor: pointer;">
                    <label for="multi-village-mode" style="font-size: 12px; color: #bdc3c7; cursor: pointer;">Multi-vesnice mod (rotace mezi vesnicemi)</label>
                </div>
            </div>

            <div id="settings-section" style="background: #34495e; padding: 10px; border-radius: 5px; margin-bottom: 15px; display: none;">
                <h4 style="margin: 0 0 10px 0; color: #3498db;">Nastaveni serveru:</h4>
                <div style="margin-bottom: 8px;">
                    <label style="font-size: 12px; color: #bdc3c7;">URL serveru:</label>
                    <input type="text" id="server-url" placeholder="" style="width: 100%; padding: 10px; border-radius: 3px; border: 1px solid #555; background: #2c3e50; color: white; font-size: 14px; box-sizing: border-box;">
                </div>
                <div style="margin-bottom: 8px;">
                    <label style="font-size: 12px; color: #bdc3c7;">ID pole trziste (napr. 28):</label>
                    <input type="number" id="marketplace-field-id" placeholder="" style="width: 100%; padding: 10px; border-radius: 3px; border: 1px solid #555; background: #2c3e50; color: white; font-size: 14px; box-sizing: border-box;">
                </div>
                <div style="margin-bottom: 12px; display: flex; align-items: center; gap: 8px;">
                    <input type="checkbox" id="panel-locked" checked style="width: 18px; height: 18px; cursor: pointer;">
                    <label for="panel-locked" style="font-size: 13px; color: #bdc3c7; cursor: pointer;">Zamknout panel</label>
                </div>
                <button id="save-settings" style="width: 100%; padding: 10px; background: #9b59b6; color: white; border: none; border-radius: 5px; cursor: pointer; font-size: 14px;">Ulozit nastaveni</button>
                <div id="settings-status" style="margin-top: 8px; font-size: 12px; color: #95a5a6;"></div>
            </div>

            <div style="background: #34495e; padding: 10px; border-radius: 5px; margin-bottom: 15px;">
                <h4 id="marketplace-toggle" style="margin: 0; color: #3498db; cursor: pointer; display: flex; justify-content: space-between; align-items: center;">
                    <span>Trziste - NPC obchod</span>
                    <span id="marketplace-arrow" style="font-size: 12px;">&#9660;</span>
                </h4>
                <div id="marketplace-content" style="display: none; margin-top: 10px;">
                    <div style="margin-bottom: 8px;">
                        <label style="font-size: 12px; color: #bdc3c7;">Limit obili (spusti vymenu):</label>
                        <input type="number" id="crop-limit" placeholder="" style="width: 100%; padding: 10px; border-radius: 3px; border: 1px solid #555; background: #2c3e50; color: white; font-size: 14px; box-sizing: border-box;">
                    </div>
                    <button id="save-marketplace" style="width: 100%; padding: 10px; background: #8e44ad; color: white; border: none; border-radius: 5px; cursor: pointer; font-size: 14px;">Ulozit limit</button>
                    <div id="marketplace-status" style="margin-top: 8px; font-size: 12px; color: #95a5a6;"></div>
                </div>
            </div>

            <div style="background: #34495e; padding: 10px; border-radius: 5px; margin-bottom: 15px;">
                <h4 id="queue-add-toggle" style="margin: 0; color: #3498db; cursor: pointer; display: flex; justify-content: space-between; align-items: center;">
                    <span>Pridat do fronty</span>
                    <span id="queue-add-arrow" style="font-size: 12px;">&#9660;</span>
                </h4>
                <div id="queue-add-content" style="display: none; margin-top: 10px;">
                    <div style="font-size: 11px; color: #95a5a6; margin-bottom: 8px; text-align: center;">Klikni na pole pro pridani do fronty</div>
                    <!-- MAPA POLI (dorf1) -->
                    <div id="fields-map">
                    <div style="text-align: center; margin-bottom: 5px;">
                        <button id="village-center-btn" style="padding: 5px 15px; background: #3498db; border: none; border-radius: 4px; color: #fff; cursor: pointer; font-size: 11px; font-weight: bold;">VESNICE →</button>
                    </div>
                    <div id="village-map" style="position: relative; width: 100%; height: 200px; background: linear-gradient(135deg, #2d5016 0%, #4a7c23 50%, #2d5016 100%); border-radius: 5px; overflow: hidden;">
                        <!-- Radek 1: 3 pole -->
                        <div class="field-btn" data-id="1" style="position: absolute; left: 22%; top: 8%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <div class="field-btn" data-id="2" style="position: absolute; left: 46%; top: 5%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <div class="field-btn" data-id="3" style="position: absolute; left: 70%; top: 8%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <!-- Radek 2: 4 pole -->
                        <div class="field-btn" data-id="4" style="position: absolute; left: 8%; top: 25%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <div class="field-btn" data-id="5" style="position: absolute; left: 32%; top: 22%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <div class="field-btn" data-id="6" style="position: absolute; left: 58%; top: 22%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <div class="field-btn" data-id="7" style="position: absolute; left: 82%; top: 25%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <!-- Radek 3: 4 pole (2 vlevo, 2 vpravo od vesnice) -->
                        <div class="field-btn" data-id="8" style="position: absolute; left: 5%; top: 45%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <div class="field-btn" data-id="9" style="position: absolute; left: 25%; top: 42%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <div class="field-btn" data-id="10" style="position: absolute; left: 65%; top: 42%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <div class="field-btn" data-id="11" style="position: absolute; left: 85%; top: 45%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <!-- Radek 4: 4 pole -->
                        <div class="field-btn" data-id="12" style="position: absolute; left: 8%; top: 65%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <div class="field-btn" data-id="13" style="position: absolute; left: 32%; top: 62%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <div class="field-btn" data-id="14" style="position: absolute; left: 58%; top: 62%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <div class="field-btn" data-id="15" style="position: absolute; left: 82%; top: 65%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <!-- Radek 5: 3 pole -->
                        <div class="field-btn" data-id="16" style="position: absolute; left: 22%; top: 82%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <div class="field-btn" data-id="17" style="position: absolute; left: 46%; top: 85%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <div class="field-btn" data-id="18" style="position: absolute; left: 70%; top: 82%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                    </div>
                    <div style="margin-top: 8px; display: flex; gap: 5px; flex-wrap: wrap; justify-content: center; font-size: 10px;">
                        <span style="display: flex; align-items: center; gap: 3px;"><span style="width: 12px; height: 12px; background: #228B22; border-radius: 50%;"></span>Drevo</span>
                        <span style="display: flex; align-items: center; gap: 3px;"><span style="width: 12px; height: 12px; background: #CD853F; border-radius: 50%;"></span>Hlina</span>
                        <span style="display: flex; align-items: center; gap: 3px;"><span style="width: 12px; height: 12px; background: #708090; border-radius: 50%;"></span>Zelezo</span>
                        <span style="display: flex; align-items: center; gap: 3px;"><span style="width: 12px; height: 12px; background: #DAA520; border-radius: 50%;"></span>Obili</span>
                    </div>
                    <div id="scan-status" style="margin-top: 8px; font-size: 11px; color: #95a5a6; text-align: center;">Automaticky sken kazdych 30s</div>
                </div>
                
                <!-- MAPA BUDOV (dorf2) - skryta -->
                <div id="buildings-map" style="display: none;">
                    <div style="text-align: center; margin-bottom: 5px;">
                        <button id="back-to-fields-btn" style="padding: 5px 15px; background: #27ae60; border: none; border-radius: 4px; color: #fff; cursor: pointer; font-size: 11px; font-weight: bold;">← POLE</button>
                    </div>
                    <div style="position: relative; width: 100%; height: 280px; background: linear-gradient(135deg, #5a7a4a 0%, #4a6a3a 50%, #3a5a2a 100%); border-radius: 8px; overflow: hidden;">
                        <!-- PRESNE podle schematu 3-3-4-4-4-3-1 -->
                        <!-- RADEK 1: 20, 21, 22 (3 budovy) -->
                        <div class="building-btn" data-id="20" style="position: absolute; left: 27%; top: 5%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <div class="building-btn" data-id="21" style="position: absolute; left: 45%; top: 3%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <div class="building-btn" data-id="22" style="position: absolute; left: 62%; top: 5%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <!-- RADEK 2: 19, 29, 23 (3 budovy) -->
                        <div class="building-btn" data-id="19" style="position: absolute; left: 17%; top: 16%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <div class="building-btn" data-id="29" style="position: absolute; left: 53%; top: 16%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <div class="building-btn" data-id="23" style="position: absolute; left: 75%; top: 16%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <!-- RADEK 3: 24, 26, 31, 25 (4 budovy) -->
                        <div class="building-btn" data-id="24" style="position: absolute; left: 10%; top: 28%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <div class="building-btn" data-id="26" style="position: absolute; left: 24%; top: 28%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <div class="building-btn" data-id="31" style="position: absolute; left: 46%; top: 28%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <div class="building-btn" data-id="25" style="position: absolute; left: 84%; top: 28%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <!-- RADEK 4: 28, 30, 39, 33 (4 budovy) -->
                        <div class="building-btn" data-id="28" style="position: absolute; left: 7%; top: 41%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <div class="building-btn" data-id="30" style="position: absolute; left: 21%; top: 41%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <div class="building-btn" data-id="39" style="position: absolute; left: 72%; top: 34%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <div class="building-btn" data-id="33" style="position: absolute; left: 83%; top: 41%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <!-- RADEK 5: 27, 32, 35, 36 (4 budovy) -->
                        <div class="building-btn" data-id="27" style="position: absolute; left: 9%; top: 54%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <div class="building-btn" data-id="32" style="position: absolute; left: 37%; top: 54%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <div class="building-btn" data-id="35" style="position: absolute; left: 66%; top: 54%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <div class="building-btn" data-id="36" style="position: absolute; left: 76%; top: 60%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <!-- RADEK 6: 34, 37, 38 (3 budovy) -->
                        <div class="building-btn" data-id="34" style="position: absolute; left: 26%; top: 67%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <div class="building-btn" data-id="37" style="position: absolute; left: 41%; top: 70%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <div class="building-btn" data-id="38" style="position: absolute; left: 62%; top: 67%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                        <!-- RADEK 7: 40 (1 budova - palisada) -->
                        <div class="building-btn" data-id="40" style="position: absolute; left: 42%; top: 85%; width: 28px; height: 28px; background: #555; border: 2px solid #333; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; color: #fff;">?</div>
                    </div>
                    <div id="building-scan-status" style="margin-top: 8px; font-size: 11px; color: #95a5a6; text-align: center;">Klikni na budovu pro pridani do fronty</div>
                </div>
            </div>

            <div style="background: #34495e; padding: 10px; border-radius: 5px; margin-bottom: 15px;">
                <h4 style="margin: 0 0 10px 0; color: #3498db;">Fronta staveb (<span id="queue-count">0</span>):</h4>
                <div id="queue-list" style="font-size: 12px; max-height: 150px; overflow-y: auto;"></div>
            </div>

            <div style="background: #1a252f; padding: 10px; border-radius: 5px; font-size: 11px;">
                <div id="bot-status" style="color: #e74c3c; margin-bottom: 5px;">Status: Vypnuto</div>
                <div id="bot-action" style="color: #95a5a6;">Cekam na aktivaci...</div>
                <div id="bot-instant-status" style="color: #f39c12; margin-top: 5px;"></div>
                <div id="bot-market-status" style="color: #9b59b6; margin-top: 5px;"></div>
            </div>
            </div>
        `;

        document.body.appendChild(panel);
        console.log('Bot v2: UI panel vytvoren');
        attachEventListeners();
    }

    // Pripojeni event listeneru
    function attachEventListeners() {
        const toggleBtn = document.getElementById('bot-toggle');
        const resetBtn = document.getElementById('bot-reset');
        const marketBtn = document.getElementById('save-marketplace');
        const settingsBtn = document.getElementById('bot-settings-btn');
        const saveSettingsBtn = document.getElementById('save-settings');
        const minimizeBtn = document.getElementById('bot-minimize-btn');
        const scanVillagesBtn = document.getElementById('scan-villages-btn');
        const villageSelect = document.getElementById('village-select');
        const multiVillageModeCheckbox = document.getElementById('multi-village-mode');

        if (toggleBtn) toggleBtn.addEventListener('click', toggleBot);
        if (resetBtn) resetBtn.addEventListener('click', resetBotState);
        if (marketBtn) marketBtn.addEventListener('click', saveMarketplaceSettings);
        
        // Tlacitko minimalizace
        if (minimizeBtn) {
            minimizeBtn.addEventListener('click', toggleMinimize);
        }
        
        // Sken vesnic
        if (scanVillagesBtn) {
            scanVillagesBtn.addEventListener('click', function() {
                scanVillages();
            });
        }
        
        // Vyber vesnice - prepnuti
        if (villageSelect) {
            villageSelect.addEventListener('change', function() {
                const selectedId = this.value;
                if (selectedId && selectedId !== botState.currentVillageId) {
                    if (botState.multiVillageMode) {
                        // V multi modu ulozime aktualni data pred prepnutim
                        syncCurrentVillageData();
                    }
                    switchToVillage(selectedId);
                }
            });
        }
        
        // Multi-vesnice mod checkbox
        if (multiVillageModeCheckbox) {
            multiVillageModeCheckbox.addEventListener('change', function() {
                botState.multiVillageMode = this.checked;
                saveState();
                console.log('Bot v2: Multi-vesnice mod:', botState.multiVillageMode);
                
                if (botState.multiVillageMode) {
                    // Pri zapnuti multi modu zkopirujeme aktualni frontu do aktualni vesnice
                    if (botState.currentVillageId && botState.villages[botState.currentVillageId]) {
                        const village = botState.villages[botState.currentVillageId];
                        if (botState.queue.length > 0 && village.queue.length === 0) {
                            village.queue = [...botState.queue];
                        }
                        if (Object.keys(botState.fieldLevels).length > 0 && Object.keys(village.fieldLevels).length === 0) {
                            village.fieldLevels = {...botState.fieldLevels};
                        }
                        village.cropLimit = botState.cropLimit;
                        village.marketplaceFieldId = botState.marketplaceFieldId;
                        saveState();
                    }
                }
            });
        }
        
        // Tlacitko nastaveni - toggle zobrazeni
        if (settingsBtn) {
            settingsBtn.addEventListener('click', function() {
                const settingsSection = document.getElementById('settings-section');
                if (settingsSection) {
                    const isOpen = settingsSection.style.display !== 'none';
                    settingsSection.style.display = isOpen ? 'none' : 'block';
                    botState.sectionsOpen.settings = !isOpen;
                    saveState();
                }
            });
        }
        
        // Ulozeni nastaveni serveru
        if (saveSettingsBtn) {
            saveSettingsBtn.addEventListener('click', saveServerSettings);
        }

        // Rozklikavaci trziste
        const marketToggle = document.getElementById('marketplace-toggle');
        const marketContent = document.getElementById('marketplace-content');
        const marketArrow = document.getElementById('marketplace-arrow');

        if (marketToggle && marketContent) {
            marketToggle.addEventListener('click', function() {
                const isOpen = marketContent.style.display !== 'none';
                if (isOpen) {
                    marketContent.style.display = 'none';
                    marketArrow.innerHTML = '&#9660;';
                    botState.sectionsOpen.marketplace = false;
                } else {
                    marketContent.style.display = 'block';
                    marketArrow.innerHTML = '&#9650;';
                    botState.sectionsOpen.marketplace = true;
                }
                saveState();
            });
        }

        // Rozklikavaci Pridat do fronty
        const queueAddToggle = document.getElementById('queue-add-toggle');
        const queueAddContent = document.getElementById('queue-add-content');
        const queueAddArrow = document.getElementById('queue-add-arrow');

        if (queueAddToggle && queueAddContent) {
            queueAddToggle.addEventListener('click', function() {
                const isOpen = queueAddContent.style.display !== 'none';
                if (isOpen) {
                    queueAddContent.style.display = 'none';
                    queueAddArrow.innerHTML = '&#9660;';
                    botState.sectionsOpen.queueAdd = false;
                } else {
                    queueAddContent.style.display = 'block';
                    queueAddArrow.innerHTML = '&#9650;';
                    botState.sectionsOpen.queueAdd = true;
                    updateFieldMapDisplay();
                }
                saveState();
            });
        }
        
        // Event listenery pro pole na mape
        const fieldButtons = document.querySelectorAll('.field-btn');
        fieldButtons.forEach(function(btn) {
            btn.addEventListener('click', function() {
                const fieldId = parseInt(this.getAttribute('data-id'));
                addFieldToQueue(fieldId);
            });
            
            // Hover efekt
            btn.addEventListener('mouseover', function() {
                this.style.transform = 'scale(1.2)';
                this.style.zIndex = '100';
            });
            btn.addEventListener('mouseout', function() {
                this.style.transform = 'scale(1)';
                this.style.zIndex = '1';
            });
        });
        
        // Event listenery pro budovy na mape
        const buildingButtons = document.querySelectorAll('.building-btn');
        buildingButtons.forEach(function(btn) {
            btn.addEventListener('click', function() {
                const buildingId = parseInt(this.getAttribute('data-id'));
                addBuildingToQueue(buildingId);
            });
            
            // Hover efekt
            btn.addEventListener('mouseover', function() {
                this.style.transform = this.style.transform.includes('translateX') 
                    ? 'translateX(-50%) scale(1.15)' 
                    : 'scale(1.15)';
                this.style.zIndex = '100';
            });
            btn.addEventListener('mouseout', function() {
                this.style.transform = this.style.transform.includes('translateX') 
                    ? 'translateX(-50%)' 
                    : 'scale(1)';
                this.style.zIndex = '1';
            });
        });
        
        // Tlacitko VES - prepnout na mapu budov
        const villageCenterBtn = document.getElementById('village-center-btn');
        if (villageCenterBtn) {
            villageCenterBtn.addEventListener('click', function() {
                const fieldsMap = document.getElementById('fields-map');
                const buildingsMap = document.getElementById('buildings-map');
                if (fieldsMap && buildingsMap) {
                    fieldsMap.style.display = 'none';
                    buildingsMap.style.display = 'block';
                    // Presunout na dorf2 pokud nejsme
                    if (!window.location.href.includes('dorf2.php')) {
                        window.location.href = buildUrl(PATHS.dorf2);
                    } else {
                        // Jsme na dorf2, naskenujeme budovy
                        scanBuildingLevels();
                    }
                }
            });
        }
        
        // Tlacitko POLE - prepnout zpet na mapu poli
        const backToFieldsBtn = document.getElementById('back-to-fields-btn');
        if (backToFieldsBtn) {
            backToFieldsBtn.addEventListener('click', function() {
                const fieldsMap = document.getElementById('fields-map');
                const buildingsMap = document.getElementById('buildings-map');
                if (fieldsMap && buildingsMap) {
                    fieldsMap.style.display = 'block';
                    buildingsMap.style.display = 'none';
                    // Presunout na dorf1 pokud nejsme
                    if (!window.location.href.includes('dorf1.php')) {
                        window.location.href = buildUrl(PATHS.dorf1);
                    }
                }
            });
        }
        
        // Checkbox pro zamknuti panelu
        const panelLockedCheckbox = document.getElementById('panel-locked');
        if (panelLockedCheckbox) {
            panelLockedCheckbox.addEventListener('change', function() {
                botState.panelLocked = this.checked;
                saveState();
                updateDraggable();
            });
        }
        
        // Inicializace drag and drop
        initDragAndDrop();
    }
    
    // Inicializace drag and drop
    function initDragAndDrop() {
        const panel = document.getElementById('AllinoneHelper-panel');
        const header = document.getElementById('bot-header');
        if (!panel || !header) return;
        
        let isDragging = false;
        let startX, startY, startLeft, startTop;
        
        header.addEventListener('mousedown', function(e) {
            // Neklikat na tlacitka
            if (e.target.tagName === 'BUTTON') return;
            // Pokud je panel zamknuty, nedragovat
            if (botState.panelLocked) return;
            
            isDragging = true;
            startX = e.clientX;
            startY = e.clientY;
            
            const rect = panel.getBoundingClientRect();
            startLeft = rect.left;
            startTop = rect.top;
            
            // Zmenit kurzor
            header.style.cursor = 'grabbing';
            
            e.preventDefault();
        });
        
        document.addEventListener('mousemove', function(e) {
            if (!isDragging) return;
            
            const deltaX = e.clientX - startX;
            const deltaY = e.clientY - startY;
            
            let newLeft = startLeft + deltaX;
            let newTop = startTop + deltaY;
            
            // Omezeni na okraje obrazovky
            newLeft = Math.max(0, Math.min(newLeft, window.innerWidth - panel.offsetWidth));
            newTop = Math.max(0, Math.min(newTop, window.innerHeight - 50));
            
            panel.style.left = newLeft + 'px';
            panel.style.top = newTop + 'px';
            panel.style.right = 'auto';
        });
        
        document.addEventListener('mouseup', function() {
            if (!isDragging) return;
            
            isDragging = false;
            header.style.cursor = botState.panelLocked ? 'default' : 'grab';
            
            // Ulozit pozici
            const rect = panel.getBoundingClientRect();
            botState.panelPosition = { 
                top: rect.top, 
                left: rect.left,
                useLeft: true 
            };
            saveState();
        });
        
        // Nastavit kurzor podle stavu zamku
        updateDraggable();
    }
    
    // Aktualizace stavu draggable
    function updateDraggable() {
        const header = document.getElementById('bot-header');
        if (header) {
            header.style.cursor = botState.panelLocked ? 'default' : 'grab';
        }
    }
    
    // Funkce pro pridani pole do fronty z mapy
    function addFieldToQueue(fieldId) {
        const fieldData = botState.fieldLevels[fieldId];
        
        if (!fieldData || !fieldData.type || fieldData.type === 'unknown') {
            alert('Pole jeste nebylo naskenovano. Zapni bota nebo pockej na automaticky sken.');
            return;
        }
        
        const currentLevel = fieldData.level || 0;
        const nextLevel = currentLevel + 1;
        
        if (nextLevel > 25) {
            alert('Pole je uz na maximalnim levelu 25!');
            return;
        }
        
        // Sestavit URL pole
        const fieldUrl = `/build.php?id=${fieldId}`;
        
        const newItem = {
            type: fieldData.type,
            level: nextLevel,
            url: fieldUrl,
            fieldId: fieldId
        };
        
        // V multi modu pridame do fronty vesnice
        if (botState.multiVillageMode && botState.currentVillageId && botState.villages[botState.currentVillageId]) {
            if (!botState.villages[botState.currentVillageId].queue) {
                botState.villages[botState.currentVillageId].queue = [];
            }
            botState.villages[botState.currentVillageId].queue.push(newItem);
            botState.villages[botState.currentVillageId].fieldLevels[fieldId] = { ...fieldData, level: nextLevel };
        } else {
            botState.queue.push(newItem);
        }
        
        // Aktualizovat ocekavany level (pro nasledujici kliknuti)
        botState.fieldLevels[fieldId].level = nextLevel;
        
        saveState();
        updateQueueDisplay();
        updateFieldMapDisplay();
        updateVillageDropdown();
        
        const scanStatus = document.getElementById('scan-status');
        if (scanStatus) {
            scanStatus.textContent = `Pridano: ${TYPE_NAMES[fieldData.type]} Lv.${nextLevel} (pole #${fieldId})`;
            scanStatus.style.color = '#27ae60';
        }
        
        console.log(`Bot v2: Pridano do fronty - ${fieldData.type} Lv.${nextLevel} na poli ${fieldId}`);
    }
    
    // Aktualizace zobrazeni urovni a barev na mape
    function updateFieldMapDisplay() {
        for (let id = 1; id <= 18; id++) {
            const btn = document.querySelector(`.field-btn[data-id="${id}"]`);
            if (btn) {
                const fieldData = botState.fieldLevels[id];
                if (fieldData && fieldData.level !== undefined) {
                    btn.textContent = fieldData.level;
                    // Nastavit barvu podle typu
                    const colors = TYPE_COLORS[fieldData.type] || TYPE_COLORS['unknown'];
                    btn.style.background = colors.bg;
                    btn.style.borderColor = colors.border;
                } else {
                    btn.textContent = '?';
                    btn.style.background = '#555';
                    btn.style.borderColor = '#333';
                }
            }
        }
    }
    
    // Pridani budovy do fronty
    function addBuildingToQueue(buildingId) {
        const buildingData = botState.buildingLevels[buildingId];
        
        if (!buildingData || !buildingData.type) {
            // Pokud neni naskenováno, presmerujeme na dorf2 pro sken
            if (!window.location.href.includes('dorf2.php')) {
                alert('Presmeruju na vesnici pro naskenovani budov...');
                window.location.href = buildUrl(PATHS.dorf2);
                return;
            }
            alert('Budova jeste nebyla naskenovana. Pockej na automaticky sken.');
            return;
        }
        
        // Prazdne misto - nelze upgradovat primo, musi se postavit nova budova
        if (buildingData.type === 'empty') {
            alert('Toto je prazdne misto. Pro stavbu nove budovy klikni na nej ve hre.');
            return;
        }
        
        const currentLevel = buildingData.level || 0;
        const nextLevel = currentLevel + 1;
        
        if (nextLevel > 20) {
            alert('Budova je uz na maximalnim levelu!');
            return;
        }
        
        const buildingUrl = `/build.php?id=${buildingId}`;
        
        const newItem = {
            type: buildingData.type,
            level: nextLevel,
            url: buildingUrl,
            fieldId: buildingId,
            isBuilding: true // flag ze jde o budovu, ne pole
        };
        
        // V multi modu pridame do fronty vesnice
        if (botState.multiVillageMode && botState.currentVillageId && botState.villages[botState.currentVillageId]) {
            if (!botState.villages[botState.currentVillageId].queue) {
                botState.villages[botState.currentVillageId].queue = [];
            }
            botState.villages[botState.currentVillageId].queue.push(newItem);
        } else {
            botState.queue.push(newItem);
        }
        
        // Aktualizovat ocekavany level
        botState.buildingLevels[buildingId].level = nextLevel;
        
        saveState();
        updateQueueDisplay();
        updateBuildingMapDisplay();
        updateVillageDropdown();
        
        const scanStatus = document.getElementById('building-scan-status');
        if (scanStatus) {
            scanStatus.textContent = `Pridano: ${TYPE_NAMES[buildingData.type] || buildingData.type} Lv.${nextLevel} (#${buildingId})`;
            scanStatus.style.color = '#27ae60';
        }
        
        console.log(`Bot v2: Pridano do fronty - ${buildingData.type} Lv.${nextLevel} (budova #${buildingId})`);
    }
    
    // Aktualizace zobrazeni urovni budov na mape
    function updateBuildingMapDisplay() {
        console.log('Bot v2: updateBuildingMapDisplay called, buildingLevels:', JSON.stringify(botState.buildingLevels));
        for (let id = 19; id <= 40; id++) {
            const btn = document.querySelector(`.building-btn[data-id="${id}"]`);
            if (btn) {
                const buildingData = botState.buildingLevels[id];
                console.log(`Bot v2: Updating btn #${id}, data:`, buildingData);
                if (buildingData && buildingData.level !== undefined) {
                    btn.textContent = buildingData.level;
                    btn.title = TYPE_NAMES[buildingData.type] || buildingData.type || 'Budova';
                    const colors = TYPE_COLORS[buildingData.type] || TYPE_COLORS['unknown'];
                    btn.style.background = colors.bg;
                    btn.style.borderColor = colors.border;
                } else {
                    btn.textContent = '?';
                    btn.style.background = '#555';
                    btn.style.borderColor = '#333';
                }
            }
        }
    }
    
