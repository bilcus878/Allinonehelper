// ==UserScript==
// @name         Allinone helper
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Allinone helper saving your sleep shedule
// @match        https://*.travian.com/*
// @match        http://*.travian.com/*
// @run-at       document-body
// @grant        none
// ==/UserScript==


(function() {
    'use strict';

    console.log('Bot v2: Script nacten, inicializuji...');

    // Tabulky cen budov podle levelu
    const buildingCosts = {
        drevorubec: [
            { level: 1, wood: 40, clay: 100, iron: 50, crop: 60 },
            { level: 2, wood: 65, clay: 165, iron: 85, crop: 100 },
            { level: 3, wood: 110, clay: 280, iron: 145, crop: 170 },
            { level: 4, wood: 185, clay: 465, iron: 240, crop: 285 },
            { level: 5, wood: 310, clay: 780, iron: 405, crop: 480 },
            { level: 6, wood: 520, clay: 1300, iron: 680, crop: 805 },
            { level: 7, wood: 870, clay: 2170, iron: 1135, crop: 1345 },
            { level: 8, wood: 1455, clay: 3625, iron: 1895, crop: 2245 },
            { level: 9, wood: 2430, clay: 6055, iron: 3165, crop: 3750 },
            { level: 10, wood: 4060, clay: 10105, iron: 5285, crop: 6265 },
            { level: 11, wood: 6780, clay: 16880, iron: 8825, crop: 10460 },
            { level: 12, wood: 11325, clay: 28190, iron: 14740, crop: 17470 },
            { level: 13, wood: 18915, clay: 47080, iron: 24615, crop: 29175 },
            { level: 14, wood: 31590, clay: 78625, iron: 41110, crop: 48720 },
            { level: 15, wood: 52760, clay: 131305, iron: 68660, crop: 81365 },
            { level: 16, wood: 88110, clay: 219280, iron: 114660, crop: 135875 },
            { level: 17, wood: 147140, clay: 366200, iron: 191440, crop: 226910 },
            { level: 18, wood: 245725, clay: 611555, iron: 319720, crop: 378905 },
            { level: 19, wood: 410360, clay: 1021295, iron: 533930, crop: 632845 },
            { level: 20, wood: 685300, clay: 1705360, iron: 891665, crop: 1056850 },
            { level: 21, wood: 1144450, clay: 2848450, iron: 1489100, crop: 1764940 },
            { level: 22, wood: 1911230, clay: 4757310, iron: 2487000, crop: 2947450 },
            { level: 23, wood: 3192755, clay: 7945700, iron: 4154300, crop: 4923660 },
            { level: 24, wood: 5331900, clay: 13271310, iron: 6937720, crop: 8223515 },
            { level: 25, wood: 8904275, clay: 22163030, iron: 11586985, crop: 13733275 }
        ],
        hlinisite: [
            { level: 1, wood: 80, clay: 40, iron: 80, crop: 50 },
            { level: 2, wood: 135, clay: 65, iron: 135, crop: 85 },
            { level: 3, wood: 225, clay: 110, iron: 225, crop: 145 },
            { level: 4, wood: 375, clay: 185, iron: 375, crop: 240 },
            { level: 5, wood: 625, clay: 310, iron: 625, crop: 405 },
            { level: 6, wood: 1045, clay: 520, iron: 1045, crop: 680 },
            { level: 7, wood: 1745, clay: 870, iron: 1745, crop: 1135 },
            { level: 8, wood: 2915, clay: 1455, iron: 2915, crop: 1895 },
            { level: 9, wood: 4870, clay: 2430, iron: 4870, crop: 3165 },
            { level: 10, wood: 8135, clay: 4060, iron: 8135, crop: 5285 },
            { level: 11, wood: 13585, clay: 6780, iron: 13585, crop: 8825 },
            { level: 12, wood: 22690, clay: 11325, iron: 22690, crop: 14740 },
            { level: 13, wood: 37890, clay: 18915, iron: 37890, crop: 24615 },
            { level: 14, wood: 63275, clay: 31590, iron: 63275, crop: 41110 },
            { level: 15, wood: 105670, clay: 52760, iron: 105670, crop: 68660 },
            { level: 16, wood: 176470, clay: 88110, iron: 176470, crop: 114660 },
            { level: 17, wood: 294705, clay: 147140, iron: 294705, crop: 191440 },
            { level: 18, wood: 492210, clay: 245725, iron: 492210, crop: 319720 },
            { level: 19, wood: 822030, clay: 410360, iron: 822030, crop: 533930 },
            { level: 20, wood: 1372790, clay: 685300, iron: 1372790, crop: 891665 },
            { level: 21, wood: 2292560, clay: 1144450, iron: 2292560, crop: 1489100 },
            { level: 22, wood: 3828575, clay: 1911230, iron: 3828575, crop: 2487000 },
            { level: 23, wood: 6393720, clay: 3192755, iron: 6393720, crop: 4154300 },
            { level: 24, wood: 10677515, clay: 5331900, iron: 10677515, crop: 6937720 },
            { level: 25, wood: 17831450, clay: 8904275, iron: 17831450, crop: 11586985 }
        ],
        zelezny_dul: [
            { level: 1, wood: 100, clay: 80, iron: 30, crop: 60 },
            { level: 2, wood: 165, clay: 135, iron: 50, crop: 100 },
            { level: 3, wood: 280, clay: 225, iron: 85, crop: 170 },
            { level: 4, wood: 465, clay: 375, iron: 140, crop: 285 },
            { level: 5, wood: 780, clay: 625, iron: 235, crop: 480 },
            { level: 6, wood: 1300, clay: 1045, iron: 390, crop: 805 },
            { level: 7, wood: 2170, clay: 1745, iron: 650, crop: 1345 },
            { level: 8, wood: 3625, clay: 2915, iron: 1085, crop: 2245 },
            { level: 9, wood: 6055, clay: 4870, iron: 1815, crop: 3750 },
            { level: 10, wood: 10105, clay: 8135, iron: 3030, crop: 6265 },
            { level: 11, wood: 16880, clay: 13585, iron: 5060, crop: 10460 },
            { level: 12, wood: 28190, clay: 22690, iron: 8450, crop: 17470 },
            { level: 13, wood: 47080, clay: 37890, iron: 14115, crop: 29175 },
            { level: 14, wood: 78625, clay: 63275, iron: 23575, crop: 48720 },
            { level: 15, wood: 131305, clay: 105670, iron: 39370, crop: 81365 },
            { level: 16, wood: 219280, clay: 176470, iron: 65755, crop: 135875 },
            { level: 17, wood: 366200, clay: 294705, iron: 109810, crop: 226910 },
            { level: 18, wood: 611555, clay: 492210, iron: 183380, crop: 378905 },
            { level: 19, wood: 1021295, clay: 822030, iron: 306245, crop: 632845 },
            { level: 20, wood: 1705360, clay: 1372790, iron: 511430, crop: 1056850 },
            { level: 21, wood: 2848450, clay: 2292560, iron: 854190, crop: 1764940 },
            { level: 22, wood: 4757310, clay: 3828575, iron: 1426495, crop: 2947450 },
            { level: 23, wood: 7945700, clay: 6393720, iron: 2382245, crop: 4923660 },
            { level: 24, wood: 13271310, clay: 10677515, iron: 3978350, crop: 8223515 },
            { level: 25, wood: 22163030, clay: 17831450, iron: 6643845, crop: 13733275 }
        ],
        obilnice: [
            { level: 1, wood: 70, clay: 90, iron: 70, crop: 20 },
            { level: 2, wood: 115, clay: 150, iron: 115, crop: 35 },
            { level: 3, wood: 195, clay: 250, iron: 195, crop: 55 },
            { level: 4, wood: 325, clay: 420, iron: 325, crop: 95 },
            { level: 5, wood: 545, clay: 700, iron: 545, crop: 155 },
            { level: 6, wood: 910, clay: 1170, iron: 910, crop: 260 },
            { level: 7, wood: 1520, clay: 1955, iron: 1520, crop: 435 },
            { level: 8, wood: 2540, clay: 3265, iron: 2540, crop: 725 },
            { level: 9, wood: 4240, clay: 5450, iron: 4240, crop: 1210 },
            { level: 10, wood: 7080, clay: 9100, iron: 7080, crop: 2020 },
            { level: 11, wood: 11825, clay: 15195, iron: 11825, crop: 3375 },
            { level: 12, wood: 19750, clay: 25375, iron: 19750, crop: 5635 },
            { level: 13, wood: 32980, clay: 42380, iron: 32980, crop: 9410 },
            { level: 14, wood: 55075, clay: 70785, iron: 55075, crop: 15715 },
            { level: 15, wood: 91975, clay: 118215, iron: 91975, crop: 26245 },
            { level: 16, wood: 153600, clay: 197415, iron: 153600, crop: 43830 },
            { level: 17, wood: 256510, clay: 329660, iron: 256510, crop: 73195 },
            { level: 18, wood: 428375, clay: 550540, iron: 428375, crop: 122235 },
            { level: 19, wood: 715385, clay: 919425, iron: 715385, crop: 204130 },
            { level: 20, wood: 1194695, clay: 1535465, iron: 1194695, crop: 340895 },
            { level: 21, wood: 1995145, clay: 2564245, iron: 1995145, crop: 569295 },
            { level: 22, wood: 3331895, clay: 4282290, iron: 3331895, crop: 950720 },
            { level: 23, wood: 5564265, clay: 7151545, iron: 5564265, crop: 1587700 },
            { level: 24, wood: 9292320, clay: 11943080, iron: 9292320, crop: 2651460 },
            { level: 25, wood: 15518175, clay: 19945305, iron: 15518175, crop: 4427940 }
        ],
        // === BUDOVY VE VESNICI ===
        hlavni_budova: [
            { level: 1, wood: 70, clay: 40, iron: 60, crop: 20 },
            { level: 2, wood: 90, clay: 50, iron: 75, crop: 25 },
            { level: 3, wood: 115, clay: 65, iron: 100, crop: 35 },
            { level: 4, wood: 145, clay: 85, iron: 125, crop: 40 },
            { level: 5, wood: 190, clay: 105, iron: 160, crop: 55 },
            { level: 6, wood: 240, clay: 135, iron: 205, crop: 70 },
            { level: 7, wood: 310, clay: 175, iron: 265, crop: 90 },
            { level: 8, wood: 395, clay: 225, iron: 340, crop: 115 },
            { level: 9, wood: 505, clay: 290, iron: 430, crop: 145 },
            { level: 10, wood: 645, clay: 370, iron: 555, crop: 185 },
            { level: 11, wood: 825, clay: 470, iron: 710, crop: 235 },
            { level: 12, wood: 1060, clay: 605, iron: 905, crop: 300 },
            { level: 13, wood: 1355, clay: 775, iron: 1160, crop: 385 },
            { level: 14, wood: 1735, clay: 990, iron: 1485, crop: 495 },
            { level: 15, wood: 2220, clay: 1270, iron: 1900, crop: 635 },
            { level: 16, wood: 2840, clay: 1625, iron: 2435, crop: 810 },
            { level: 17, wood: 3635, clay: 2075, iron: 3115, crop: 1040 },
            { level: 18, wood: 4650, clay: 2660, iron: 3990, crop: 1330 },
            { level: 19, wood: 5955, clay: 3405, iron: 5105, crop: 1700 },
            { level: 20, wood: 7620, clay: 4355, iron: 6535, crop: 2180 }
        ],
        sypka: [
            { level: 1, wood: 80, clay: 100, iron: 70, crop: 20 },
            { level: 2, wood: 100, clay: 130, iron: 90, crop: 25 },
            { level: 3, wood: 130, clay: 165, iron: 115, crop: 35 },
            { level: 4, wood: 170, clay: 210, iron: 145, crop: 40 },
            { level: 5, wood: 215, clay: 270, iron: 190, crop: 55 },
            { level: 6, wood: 275, clay: 345, iron: 240, crop: 70 },
            { level: 7, wood: 350, clay: 440, iron: 310, crop: 90 },
            { level: 8, wood: 450, clay: 565, iron: 395, crop: 115 },
            { level: 9, wood: 575, clay: 720, iron: 505, crop: 145 },
            { level: 10, wood: 740, clay: 920, iron: 645, crop: 185 },
            { level: 11, wood: 945, clay: 1180, iron: 825, crop: 235 },
            { level: 12, wood: 1210, clay: 1510, iron: 1060, crop: 300 },
            { level: 13, wood: 1545, clay: 1935, iron: 1355, crop: 385 },
            { level: 14, wood: 1980, clay: 2475, iron: 1735, crop: 495 },
            { level: 15, wood: 2535, clay: 3170, iron: 2220, crop: 635 },
            { level: 16, wood: 3245, clay: 4055, iron: 2840, crop: 810 },
            { level: 17, wood: 4155, clay: 5190, iron: 3635, crop: 1040 },
            { level: 18, wood: 5315, clay: 6645, iron: 4650, crop: 1330 },
            { level: 19, wood: 6805, clay: 8505, iron: 5955, crop: 1700 },
            { level: 20, wood: 8710, clay: 10890, iron: 7620, crop: 2180 }
        ],
        skladiste: [
            { level: 1, wood: 130, clay: 160, iron: 90, crop: 40 },
            { level: 2, wood: 165, clay: 205, iron: 115, crop: 50 },
            { level: 3, wood: 215, clay: 260, iron: 145, crop: 65 },
            { level: 4, wood: 275, clay: 335, iron: 190, crop: 85 },
            { level: 5, wood: 350, clay: 430, iron: 240, crop: 105 },
            { level: 6, wood: 445, clay: 550, iron: 310, crop: 135 },
            { level: 7, wood: 570, clay: 705, iron: 395, crop: 175 },
            { level: 8, wood: 730, clay: 900, iron: 505, crop: 225 },
            { level: 9, wood: 935, clay: 1155, iron: 650, crop: 290 },
            { level: 10, wood: 1200, clay: 1475, iron: 830, crop: 370 },
            { level: 11, wood: 1535, clay: 1890, iron: 1065, crop: 470 },
            { level: 12, wood: 1965, clay: 2420, iron: 1360, crop: 605 },
            { level: 13, wood: 2515, clay: 3095, iron: 1740, crop: 775 },
            { level: 14, wood: 3220, clay: 3960, iron: 2230, crop: 990 },
            { level: 15, wood: 4120, clay: 5070, iron: 2850, crop: 1270 },
            { level: 16, wood: 5275, clay: 6490, iron: 3650, crop: 1625 },
            { level: 17, wood: 6750, clay: 8310, iron: 4675, crop: 2075 },
            { level: 18, wood: 8640, clay: 10635, iron: 5980, crop: 2660 },
            { level: 19, wood: 11060, clay: 13610, iron: 7655, crop: 3405 },
            { level: 20, wood: 14155, clay: 17420, iron: 9800, crop: 4355 }
        ],
        // Palisada (Galove) - zed
        palisada: [
            { level: 1, wood: 120, clay: 200, iron: 0, crop: 80 },
            { level: 2, wood: 155, clay: 255, iron: 0, crop: 100 },
            { level: 3, wood: 195, clay: 330, iron: 0, crop: 130 },
            { level: 4, wood: 250, clay: 420, iron: 0, crop: 165 },
            { level: 5, wood: 320, clay: 540, iron: 0, crop: 210 },
            { level: 6, wood: 410, clay: 690, iron: 0, crop: 270 },
            { level: 7, wood: 530, clay: 880, iron: 0, crop: 345 },
            { level: 8, wood: 675, clay: 1130, iron: 0, crop: 440 },
            { level: 9, wood: 865, clay: 1445, iron: 0, crop: 565 },
            { level: 10, wood: 1105, clay: 1850, iron: 0, crop: 720 },
            { level: 11, wood: 1415, clay: 2370, iron: 0, crop: 925 },
            { level: 12, wood: 1815, clay: 3030, iron: 0, crop: 1180 },
            { level: 13, wood: 2320, clay: 3880, iron: 0, crop: 1510 },
            { level: 14, wood: 2970, clay: 4970, iron: 0, crop: 1935 },
            { level: 15, wood: 3805, clay: 6360, iron: 0, crop: 2480 },
            { level: 16, wood: 4870, clay: 8140, iron: 0, crop: 3175 },
            { level: 17, wood: 6230, clay: 10420, iron: 0, crop: 4060 },
            { level: 18, wood: 7980, clay: 13335, iron: 0, crop: 5200 },
            { level: 19, wood: 10210, clay: 17070, iron: 0, crop: 6655 },
            { level: 20, wood: 13070, clay: 21850, iron: 0, crop: 8520 }
        ],
        // Shromazdiste
        shromazdiste: [
            { level: 1, wood: 110, clay: 160, iron: 90, crop: 70 },
            { level: 2, wood: 140, clay: 205, iron: 115, crop: 90 },
            { level: 3, wood: 180, clay: 260, iron: 150, crop: 115 },
            { level: 4, wood: 230, clay: 335, iron: 190, crop: 145 },
            { level: 5, wood: 295, clay: 430, iron: 240, crop: 190 },
            { level: 6, wood: 375, clay: 550, iron: 310, crop: 240 },
            { level: 7, wood: 485, clay: 700, iron: 395, crop: 310 },
            { level: 8, wood: 620, clay: 900, iron: 505, crop: 395 },
            { level: 9, wood: 790, clay: 1150, iron: 645, crop: 505 },
            { level: 10, wood: 1015, clay: 1470, iron: 825, crop: 645 },
            { level: 11, wood: 1295, clay: 1885, iron: 1060, crop: 825 },
            { level: 12, wood: 1660, clay: 2410, iron: 1355, crop: 1060 },
            { level: 13, wood: 2125, clay: 3090, iron: 1735, crop: 1355 },
            { level: 14, wood: 2720, clay: 3950, iron: 2220, crop: 1735 },
            { level: 15, wood: 3480, clay: 5060, iron: 2840, crop: 2220 },
            { level: 16, wood: 4455, clay: 6475, iron: 3640, crop: 2840 },
            { level: 17, wood: 5705, clay: 8290, iron: 4655, crop: 3635 },
            { level: 18, wood: 7300, clay: 10610, iron: 5960, crop: 4655 },
            { level: 19, wood: 9345, clay: 13580, iron: 7630, crop: 5960 },
            { level: 20, wood: 11965, clay: 17385, iron: 9770, crop: 7625 }
        ],
        // Kasarna
        kasarna: [
            { level: 1, wood: 210, clay: 140, iron: 260, crop: 120 },
            { level: 2, wood: 270, clay: 180, iron: 335, crop: 155 },
            { level: 3, wood: 345, clay: 230, iron: 425, crop: 195 },
            { level: 4, wood: 440, clay: 295, iron: 545, crop: 250 },
            { level: 5, wood: 565, clay: 375, iron: 700, crop: 320 },
            { level: 6, wood: 720, clay: 480, iron: 895, crop: 410 },
            { level: 7, wood: 925, clay: 615, iron: 1145, crop: 530 },
            { level: 8, wood: 1180, clay: 790, iron: 1470, crop: 675 },
            { level: 9, wood: 1515, clay: 1010, iron: 1880, crop: 865 },
            { level: 10, wood: 1935, clay: 1290, iron: 2405, crop: 1105 },
            { level: 11, wood: 2480, clay: 1655, iron: 3080, crop: 1415 },
            { level: 12, wood: 3175, clay: 2115, iron: 3940, crop: 1815 },
            { level: 13, wood: 4060, clay: 2710, iron: 5045, crop: 2320 },
            { level: 14, wood: 5200, clay: 3465, iron: 6455, crop: 2970 },
            { level: 15, wood: 6655, clay: 4435, iron: 8265, crop: 3800 },
            { level: 16, wood: 8520, clay: 5680, iron: 10575, crop: 4865 },
            { level: 17, wood: 10905, clay: 7270, iron: 13540, crop: 6225 },
            { level: 18, wood: 13955, clay: 9305, iron: 17330, crop: 7970 },
            { level: 19, wood: 17865, clay: 11910, iron: 22180, crop: 10200 },
            { level: 20, wood: 22865, clay: 15245, iron: 28395, crop: 13060 }
        ],
        // Staje
        staje: [
            { level: 1, wood: 260, clay: 140, iron: 220, crop: 100 },
            { level: 2, wood: 335, clay: 180, iron: 280, crop: 130 },
            { level: 3, wood: 425, clay: 230, iron: 360, crop: 165 },
            { level: 4, wood: 545, clay: 295, iron: 460, crop: 210 },
            { level: 5, wood: 700, clay: 375, iron: 590, crop: 270 },
            { level: 6, wood: 895, clay: 480, iron: 755, crop: 345 },
            { level: 7, wood: 1145, clay: 615, iron: 965, crop: 440 },
            { level: 8, wood: 1465, clay: 790, iron: 1235, crop: 565 },
            { level: 9, wood: 1875, clay: 1010, iron: 1585, crop: 725 },
            { level: 10, wood: 2400, clay: 1290, iron: 2025, crop: 925 },
            { level: 11, wood: 3075, clay: 1655, iron: 2595, crop: 1185 },
            { level: 12, wood: 3935, clay: 2115, iron: 3320, crop: 1520 },
            { level: 13, wood: 5035, clay: 2710, iron: 4250, crop: 1945 },
            { level: 14, wood: 6445, clay: 3465, iron: 5440, crop: 2485 },
            { level: 15, wood: 8250, clay: 4435, iron: 6965, crop: 3185 },
            { level: 16, wood: 10560, clay: 5680, iron: 8915, crop: 4075 },
            { level: 17, wood: 13520, clay: 7270, iron: 11410, crop: 5215 },
            { level: 18, wood: 17305, clay: 9305, iron: 14605, crop: 6675 },
            { level: 19, wood: 22150, clay: 11910, iron: 18695, crop: 8545 },
            { level: 20, wood: 28355, clay: 15245, iron: 23930, crop: 10940 }
        ],
        // Akademie
        akademie: [
            { level: 1, wood: 220, clay: 160, iron: 90, crop: 40 },
            { level: 2, wood: 280, clay: 205, iron: 115, crop: 50 },
            { level: 3, wood: 360, clay: 260, iron: 150, crop: 65 },
            { level: 4, wood: 460, clay: 335, iron: 190, crop: 85 },
            { level: 5, wood: 590, clay: 430, iron: 240, crop: 105 },
            { level: 6, wood: 755, clay: 550, iron: 310, crop: 135 },
            { level: 7, wood: 970, clay: 700, iron: 395, crop: 175 },
            { level: 8, wood: 1240, clay: 900, iron: 505, crop: 225 },
            { level: 9, wood: 1585, clay: 1150, iron: 650, crop: 290 },
            { level: 10, wood: 2030, clay: 1475, iron: 830, crop: 370 },
            { level: 11, wood: 2600, clay: 1890, iron: 1065, crop: 470 },
            { level: 12, wood: 3325, clay: 2420, iron: 1360, crop: 605 },
            { level: 13, wood: 4260, clay: 3095, iron: 1740, crop: 775 },
            { level: 14, wood: 5450, clay: 3960, iron: 2230, crop: 990 },
            { level: 15, wood: 6980, clay: 5070, iron: 2850, crop: 1270 },
            { level: 16, wood: 8930, clay: 6490, iron: 3650, crop: 1625 },
            { level: 17, wood: 11435, clay: 8310, iron: 4675, crop: 2075 },
            { level: 18, wood: 14635, clay: 10635, iron: 5980, crop: 2660 },
            { level: 19, wood: 18730, clay: 13610, iron: 7655, crop: 3405 },
            { level: 20, wood: 23975, clay: 17420, iron: 9800, crop: 4355 }
        ],
        // Kovarna
        kovarna: [
            { level: 1, wood: 170, clay: 200, iron: 380, crop: 130 },
            { level: 2, wood: 220, clay: 255, iron: 485, crop: 165 },
            { level: 3, wood: 280, clay: 330, iron: 620, crop: 215 },
            { level: 4, wood: 355, clay: 420, iron: 795, crop: 275 },
            { level: 5, wood: 455, clay: 540, iron: 1020, crop: 350 },
            { level: 6, wood: 585, clay: 690, iron: 1305, crop: 445 },
            { level: 7, wood: 750, clay: 880, iron: 1670, crop: 570 },
            { level: 8, wood: 955, clay: 1130, iron: 2135, crop: 730 },
            { level: 9, wood: 1225, clay: 1445, iron: 2735, crop: 935 },
            { level: 10, wood: 1565, clay: 1850, iron: 3500, crop: 1200 },
            { level: 11, wood: 2005, clay: 2370, iron: 4480, crop: 1535 },
            { level: 12, wood: 2570, clay: 3030, iron: 5735, crop: 1965 },
            { level: 13, wood: 3290, clay: 3880, iron: 7340, crop: 2515 },
            { level: 14, wood: 4210, clay: 4970, iron: 9395, crop: 3220 },
            { level: 15, wood: 5385, clay: 6360, iron: 12025, crop: 4120 },
            { level: 16, wood: 6895, clay: 8140, iron: 15395, crop: 5275 },
            { level: 17, wood: 8825, clay: 10420, iron: 19705, crop: 6750 },
            { level: 18, wood: 11295, clay: 13335, iron: 25220, crop: 8640 },
            { level: 19, wood: 14460, clay: 17070, iron: 32285, crop: 11060 },
            { level: 20, wood: 18510, clay: 21850, iron: 41325, crop: 14155 }
        ],
        // Zbrojnice
        zbrojnice: [
            { level: 1, wood: 130, clay: 210, iron: 410, crop: 130 },
            { level: 2, wood: 165, clay: 270, iron: 525, crop: 165 },
            { level: 3, wood: 215, clay: 345, iron: 670, crop: 215 },
            { level: 4, wood: 275, clay: 440, iron: 860, crop: 275 },
            { level: 5, wood: 350, clay: 565, iron: 1100, crop: 350 },
            { level: 6, wood: 445, clay: 720, iron: 1405, crop: 445 },
            { level: 7, wood: 575, clay: 925, iron: 1800, crop: 575 },
            { level: 8, wood: 730, clay: 1180, iron: 2305, crop: 730 },
            { level: 9, wood: 940, clay: 1515, iron: 2950, crop: 940 },
            { level: 10, wood: 1200, clay: 1935, iron: 3775, crop: 1200 },
            { level: 11, wood: 1535, clay: 2480, iron: 4835, crop: 1535 },
            { level: 12, wood: 1965, clay: 3175, iron: 6190, crop: 1965 },
            { level: 13, wood: 2515, clay: 4060, iron: 7920, crop: 2515 },
            { level: 14, wood: 3220, clay: 5200, iron: 10140, crop: 3220 },
            { level: 15, wood: 4120, clay: 6655, iron: 12980, crop: 4120 },
            { level: 16, wood: 5275, clay: 8520, iron: 16615, crop: 5275 },
            { level: 17, wood: 6750, clay: 10905, iron: 21265, crop: 6750 },
            { level: 18, wood: 8640, clay: 13955, iron: 27220, crop: 8640 },
            { level: 19, wood: 11060, clay: 17865, iron: 34845, crop: 11060 },
            { level: 20, wood: 14155, clay: 22865, iron: 44600, crop: 14155 }
        ],
        // Trziste
        trziste: [
            { level: 1, wood: 80, clay: 70, iron: 120, crop: 70 },
            { level: 2, wood: 100, clay: 90, iron: 155, crop: 90 },
            { level: 3, wood: 130, clay: 115, iron: 195, crop: 115 },
            { level: 4, wood: 170, clay: 145, iron: 250, crop: 145 },
            { level: 5, wood: 215, clay: 190, iron: 320, crop: 190 },
            { level: 6, wood: 275, clay: 240, iron: 410, crop: 240 },
            { level: 7, wood: 350, clay: 310, iron: 530, crop: 310 },
            { level: 8, wood: 450, clay: 395, iron: 675, crop: 395 },
            { level: 9, wood: 575, clay: 505, iron: 865, crop: 505 },
            { level: 10, wood: 740, clay: 645, iron: 1105, crop: 645 },
            { level: 11, wood: 945, clay: 825, iron: 1415, crop: 825 },
            { level: 12, wood: 1210, clay: 1060, iron: 1815, crop: 1060 },
            { level: 13, wood: 1545, clay: 1355, iron: 2320, crop: 1355 },
            { level: 14, wood: 1980, clay: 1735, iron: 2970, crop: 1735 },
            { level: 15, wood: 2535, clay: 2220, iron: 3800, crop: 2220 },
            { level: 16, wood: 3245, clay: 2840, iron: 4865, crop: 2840 },
            { level: 17, wood: 4155, clay: 3635, iron: 6225, crop: 3635 },
            { level: 18, wood: 5315, clay: 4655, iron: 7970, crop: 4655 },
            { level: 19, wood: 6805, clay: 5955, iron: 10200, crop: 5955 },
            { level: 20, wood: 8710, clay: 7625, iron: 13060, crop: 7625 }
        ],
        // Ambasada
        ambasada: [
            { level: 1, wood: 180, clay: 130, iron: 150, crop: 80 },
            { level: 2, wood: 230, clay: 165, iron: 190, crop: 100 },
            { level: 3, wood: 295, clay: 215, iron: 245, crop: 130 },
            { level: 4, wood: 375, clay: 275, iron: 315, crop: 165 },
            { level: 5, wood: 485, clay: 350, iron: 405, crop: 215 },
            { level: 6, wood: 620, clay: 445, iron: 515, crop: 275 },
            { level: 7, wood: 790, clay: 575, iron: 660, crop: 350 },
            { level: 8, wood: 1015, clay: 730, iron: 845, crop: 445 },
            { level: 9, wood: 1295, clay: 940, iron: 1080, crop: 575 },
            { level: 10, wood: 1660, clay: 1200, iron: 1385, crop: 730 },
            { level: 11, wood: 2125, clay: 1535, iron: 1775, crop: 940 },
            { level: 12, wood: 2720, clay: 1965, iron: 2270, crop: 1200 },
            { level: 13, wood: 3480, clay: 2515, iron: 2905, crop: 1535 },
            { level: 14, wood: 4455, clay: 3220, iron: 3720, crop: 1965 },
            { level: 15, wood: 5705, clay: 4120, iron: 4760, crop: 2515 },
            { level: 16, wood: 7300, clay: 5275, iron: 6095, crop: 3220 },
            { level: 17, wood: 9345, clay: 6750, iron: 7800, crop: 4120 },
            { level: 18, wood: 11965, clay: 8640, iron: 9985, crop: 5275 },
            { level: 19, wood: 15315, clay: 11060, iron: 12780, crop: 6750 },
            { level: 20, wood: 19600, clay: 14155, iron: 16360, crop: 8640 }
        ],
        // Residence
        residence: [
            { level: 1, wood: 580, clay: 460, iron: 350, crop: 180 },
            { level: 2, wood: 740, clay: 590, iron: 450, crop: 230 },
            { level: 3, wood: 950, clay: 755, iron: 575, crop: 295 },
            { level: 4, wood: 1220, clay: 965, iron: 735, crop: 375 },
            { level: 5, wood: 1560, clay: 1235, iron: 940, crop: 485 },
            { level: 6, wood: 1995, clay: 1585, iron: 1205, crop: 620 },
            { level: 7, wood: 2555, clay: 2025, iron: 1540, crop: 790 },
            { level: 8, wood: 3270, clay: 2595, iron: 1970, crop: 1015 },
            { level: 9, wood: 4185, clay: 3320, iron: 2525, crop: 1295 },
            { level: 10, wood: 5360, clay: 4250, iron: 3230, crop: 1660 }
        ],
        // Hrdinsky dvur
        hrdinsky_dvur: [
            { level: 1, wood: 700, clay: 670, iron: 700, crop: 240 },
            { level: 2, wood: 895, clay: 860, iron: 895, crop: 305 },
            { level: 3, wood: 1150, clay: 1100, iron: 1150, crop: 395 },
            { level: 4, wood: 1470, clay: 1405, iron: 1470, crop: 505 },
            { level: 5, wood: 1880, clay: 1800, iron: 1880, crop: 645 },
            { level: 6, wood: 2405, clay: 2305, iron: 2405, crop: 825 },
            { level: 7, wood: 3080, clay: 2950, iron: 3080, crop: 1060 },
            { level: 8, wood: 3940, clay: 3775, iron: 3940, crop: 1355 },
            { level: 9, wood: 5045, clay: 4835, iron: 5045, crop: 1735 },
            { level: 10, wood: 6455, clay: 6190, iron: 6455, crop: 2220 },
            { level: 11, wood: 8265, clay: 7920, iron: 8265, crop: 2840 },
            { level: 12, wood: 10580, clay: 10140, iron: 10580, crop: 3635 },
            { level: 13, wood: 13540, clay: 12980, iron: 13540, crop: 4655 },
            { level: 14, wood: 17335, clay: 16615, iron: 17335, crop: 5960 },
            { level: 15, wood: 22190, clay: 21265, iron: 22190, crop: 7630 },
            { level: 16, wood: 28400, clay: 27220, iron: 28400, crop: 9770 },
            { level: 17, wood: 36355, clay: 34845, iron: 36355, crop: 12505 },
            { level: 18, wood: 46535, clay: 44600, iron: 46535, crop: 16005 },
            { level: 19, wood: 59565, clay: 57090, iron: 59565, crop: 20490 },
            { level: 20, wood: 76245, clay: 73075, iron: 76245, crop: 26225 }
        ]
    };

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


})();
