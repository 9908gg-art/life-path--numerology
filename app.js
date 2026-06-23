/* ==========================================================================
   JavaScript 應用邏輯 - AstroNumerology (生命靈數與九宮格計算機)
   核心算法：生命靈數加總、天賦數提取、命運九宮格圈數統計、12特質連線判定
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const birthDateInput = document.getElementById('birth-date');
    const btnCalculate = document.getElementById('btn-calculate');
    const resultSection = document.getElementById('result-section');
    
    // UI 元件
    const destinyNumSpan = document.getElementById('destiny-num');
    const destinyNumNameSpan = document.getElementById('destiny-num-name');
    const destinyKeywordP = document.getElementById('destiny-keyword');
    const talentNumsSpan = document.getElementById('talent-nums');
    
    const connectionCountSpan = document.getElementById('connection-count');
    const connectionsUl = document.getElementById('connections-ul');
    
    const reportPersonality = document.getElementById('report-personality');
    const reportStrengths = document.getElementById('report-strengths');
    const reportWeaknesses = document.getElementById('report-weaknesses');
    const reportLove = document.getElementById('report-love');
    
    const luckColorSpan = document.getElementById('luck-color');
    const luckGemSpan = document.getElementById('luck-gem');

    // ==========================================================================
    // 1. 生命靈數 1-9 號人資料庫
    // ==========================================================================
    const numerologyDatabase = {
        1: {
            name: "開創星",
            keyword: "獨立 • 領導 • 開創",
            personality: "1號人是天生的領袖，具有極強的獨立性與開創精神。你不喜歡隨波逐流，喜歡掌握主導權，擁有強烈的個人特色與自信心。對於新事物充滿好奇，並且敢於冒險開拓新路徑。",
            strengths: "果斷、有擔當、行動力極強、意志堅定，在面臨危機時能夠冷靜做出決策，是團隊中帶領大家前行的火火開路先鋒。",
            weaknesses: "容易流於自我中心、傲慢、聽不進他人的意見。有時會顯得過於急躁、強勢，容易給身邊的人帶來無形的壓力與壓迫感。",
            love: "在感情中喜歡主導，需要伴侶的認同與讚賞。你熱情大方，但有時需要學會放下身段，多傾聽對方的感受，避免控制慾過強。",
            luckColor: "紅色 (Red)",
            luckGem: "紅寶石 / 石榴石"
        },
        2: {
            name: "合作星",
            keyword: "合作 • 細膩 • 溝通",
            personality: "2號人是天生的外交官與傾聽者，擁有極其敏銳的直覺與體貼的心思。你擅長察言觀色，重視人際關係的和諧與平衡，不喜歡衝突，是團隊中最佳的黏著劑與調解者。",
            strengths: "溫柔、細心、極具同理心、善於合作與溝通。你能夠站在他人的角度思考，給予人溫暖且踏實的支持力量。",
            weaknesses: "容易猶豫不決、過度依賴他人。常常因為害怕衝突而委曲求全，壓抑自己的真實想法，導致內部累積過多壓抑與負面情緒。",
            love: "在愛情中極度需要安全感與陪伴，對伴侶溫柔體貼，但容易產生患得患失的心態。要學會設定健康的心理邊界，勇敢說出自己的需要。",
            luckColor: "橙色 (Orange)",
            luckGem: "蜜蠟 / 橘瑪瑙"
        },
        3: {
            name: "創意星",
            keyword: "創意 • 表達 • 熱情",
            personality: "3號人是充滿活力與熱情的藝術家，擁有源源不絕的想像力與極佳的表達天賦。你像個長不大的孩子，樂觀開朗，幽默風趣，總能成為社交場合中的開心果與焦點。",
            strengths: "充滿創意、樂觀幽默、善於言詞與藝術表達。你能夠用生動的方式將想法傳遞給他人，並感染身邊的每一個人。",
            weaknesses: "容易分心、三分鐘熱度、做事缺乏條理。有時會顯得過於情緒化、任性，或者因為過度追求外在讚美而顯得浮誇、不夠沉穩。",
            love: "感情生活追求新鮮感與趣味，喜歡浪漫和精神上的交流。你需要一個能陪你一起探索世界、且能包容你孩子氣性格的伴侶。",
            luckColor: "黃色 (Yellow)",
            luckGem: "黃水晶 / 琥珀"
        },
        4: {
            name: "穩定星",
            keyword: "穩定 • 秩序 • 組織",
            personality: "4號人是踏實的建造者，追求秩序與穩定。你做事情實事求是、腳踏實地，極度缺乏安全感，因此會主動建立規則與架構來確保一切在控制之中。是值得信賴的基石。",
            strengths: "有條理、忠誠可靠、執行力高、重視細節。你答應的事一定會做到，做事情穩紮穩打，是任何專案中不可或缺的執行大師。",
            weaknesses: "思想較為保守、固執、缺乏彈性，不喜歡改變與冒險。有時會因為過度專注於細節而鑽牛角尖，顯得嚴肅、難以親近。",
            love: "在愛情中追求穩固長遠的關係，不輕易承諾，一旦認定便非常專一忠誠。你務實大於浪漫，通常會透過實質的照顧來表達愛意。",
            luckColor: "綠色 (Green)",
            luckGem: "祖母綠 / 孔雀石"
        },
        5: {
            name: "冒險星",
            keyword: "自由 • 冒險 • 多才多藝",
            personality: "5號人是追求自由與多樣性的冒險家。你極度渴望自由，不喜歡受到條條框框的束縛。你適應力極強，喜歡旅行、探索新事物，並對感官體驗與知識學習充滿熱忱。",
            strengths: "多才多藝、反應靈敏、社交能力強、勇敢追求夢想。你點子多、適應力極佳，總能在變動中找到新的出路與機會。",
            weaknesses: "缺乏耐心、容易衝動、行事三分鐘熱度。有時會為了追求刺激而逃避責任，難以長期專注於同一件事情或承諾上。",
            love: "需要極大的個人空間與自由度，最怕感情中的窒息感。適合與同樣熱愛生活、能給予你信任與自由空間的伴侶攜手前行。",
            luckColor: "藍色 (Blue)",
            luckGem: "綠松石 / 海藍寶"
        },
        6: {
            name: "關懷星",
            keyword: "奉獻 • 責任 • 療癒",
            personality: "6號人是充滿大愛與責任感的關懷者。你天生具有極強的療癒本能，對家人、朋友甚至社會充滿了關懷與奉獻精神。你追求完美，總是希望能照顧好每個人，是大家心目中的傾聽箱。",
            strengths: "溫暖慈悲、負責任、極富正義感、善於照顧他人。你擁有極佳的審美與藝術眼光，對和諧的環境有天然的追求。",
            weaknesses: "容易過度犧牲自己、愛管閒事。你常強加自己的「好意」於他人身上，或者因為過度追求完美而對自己和身邊的人苛刻。",
            love: "感情中極度體貼、全心奉獻，但容易陷入「拯救者」的盲點。你要學會先愛自己，不要在愛情中過度迎合，才能獲得平等的愛。",
            luckColor: "靛色 (Indigo)",
            luckGem: "青金石 / 藍寶石"
        },
        7: {
            name: "智慧星",
            keyword: "分析 • 真理 • 追尋",
            personality: "7號人是天生的哲學家與真理追尋者。你擁有敏銳的分析能力與邏輯思維，喜歡探究事物背後的真理。你帶有神祕感，喜歡獨處與思考，不輕信表象，具有強烈的直覺力。",
            strengths: "分析能力強、直覺敏銳、求知慾旺盛、有深度。你能夠在喧囂中保持獨立思考，對於有興趣的領域能研究到極致。",
            weaknesses: "容易多疑、冷漠、與人產生距離感。有時會過度理性分析，導致情感上的疏離，甚至因為鑽牛角尖而陷入無端的焦慮中。",
            love: "需要高度的精神共鳴與獨處空間。你不擅長表達情感，但內心深沉專一。適合能理解你的內心世界、並且尊重你安靜時刻的伴侶。",
            luckColor: "紫色 (Purple)",
            luckGem: "紫水晶 / 舒俱徠"
        },
        8: {
            name: "權力星",
            keyword: "權力 • 財富 • 成就",
            personality: "8號人是天生的企業家與組織家，對財富、權力與社會成就有著極佳的直覺與渴望。你具備宏觀的視野與強大的意志力，擅長整合資源、帶領團隊，將夢想轉化為實際的商業價值。",
            strengths: "極具商業頭腦、組織力強、抗壓性高、果斷且有魄力。你能看到宏觀的格局，並有毅力帶領大家克服重重阻礙實現目標。",
            weaknesses: "容易流於物質主義、控制慾極強。你可能會因為過度追求成功而忽視了自己的情感需求，或者顯得過於現實與冷酷。",
            love: "在感情中同樣追求掌控力，願意為伴侶提供豐厚的物質保障。你需要學會收斂霸道，多展現溫柔脆弱的一面，建立心靈的連結。",
            luckColor: "金色/棕色 (Gold/Brown)",
            luckGem: "金髮晶 / 虎眼石"
        },
        9: {
            name: "夢想星",
            keyword: "博愛 • 靈性 • 奉獻",
            personality: "9號人是充滿智慧的人道主義者與夢想家。你擁有包容一切的博愛胸懷，樂於助人，對靈性與藝術有極高的領悟力。你不在意個人的物質利益，追求的是精神與社會價值的圓滿。",
            strengths: "博愛慈悲、靈性高、多才多藝、樂善好施。你人緣極佳，天生具有一種能感染他人、帶給人希望與療癒的神奇魅力。",
            weaknesses: "容易流於空想、缺乏行動力與務實態度。你常因為把世界想得太完美而感到失望，或者在現實中顯得有些不切實際、丟三落四。",
            love: "感情中追求靈魂伴侶的理想境界，非常浪漫體貼。但你需要伴侶在現實生活上拉你一把，幫你落地，否則容易在日常瑣事中迷失。",
            luckColor: "白色/彩虹色 (White/Rainbow)",
            luckGem: "白水晶 / 蛋白石"
        }
    };

    // ==========================================================================
    // 2. 12條天賦特質連線定義
    // ==========================================================================
    const connectionsDefinition = [
        // 橫線
        { name: "1-2-3 藝術與感性連線", cells: [1, 2, 3], desc: "極佳的創意、美感與情感表達力，直覺力強，具備藝術細胞。" },
        { name: "4-5-6 組織與執行連線", cells: [4, 5, 6], desc: "做事條理分明、按部就班，具備極強的組織力與執行力。" },
        { name: "7-8-9 權力與貴人連線", cells: [7, 8, 9], desc: "擁有強大的領導魅力與人緣，容易在事業上遇到貴人扶持。" },
        // 直線
        { name: "1-4-7 運動與物質連線", cells: [1, 4, 7], desc: "精力充沛，身體素質強，重視安全感、金錢與實際物質條件。" },
        { name: "2-5-8 感情與溝通連線", cells: [2, 5, 8], desc: "極具同理心與社交能力，善於傾聽，感情細膩，表達力極佳。" },
        { name: "3-6-9 智慧與思考連線", cells: [3, 6, 9], desc: "理解力極強，喜歡獨立思考，邏輯清晰，適合分析與學術研究。" },
        // 斜線
        { name: "1-5-9 事業與成功連線", cells: [1, 5, 9], desc: "目標明確，毅力驚人，一旦下定決心就絕不放棄，事業成功率高。" },
        { name: "3-5-7 桃花與人緣連線", cells: [3, 5, 7], desc: "極具個人魅力，幽默風趣，社交能力強，桃花與人際關係非常好。" }
    ];

    // ==========================================================================
    // 3. 計算與渲染邏輯
    // ==========================================================================

    btnCalculate.addEventListener('click', () => {
        const birthDateStr = birthDateInput.value;
        if (!birthDateStr) {
            alert("請選擇您的出生年月日！");
            return;
        }

        // 解析出生年月日數字字元 (例如 "2000-01-01" -> ['2','0','0','0','0','1','0','1'])
        const digits = birthDateStr.replace(/[^0-9]/g, '').split('').map(Number);
        
        // 1. 計算生命靈數 (直到縮減為單位數 1-9)
        let sum = digits.reduce((a, b) => a + b, 0);
        let firstSum = sum; // 用於提取天賦數
        
        while (sum > 9) {
            sum = sum.toString().split('').map(Number).reduce((a, b) => a + b, 0);
        }
        const destinyNum = sum; // 這就是主命格靈數 (1-9)

        // 2. 提取天賦數 (Talent Numbers，即縮減前的雙位數個位與十位)
        let talentNums = [];
        if (firstSum > 9) {
            talentNums = firstSum.toString().split('').map(Number);
        } else {
            talentNums = [0, firstSum];
        }

        // 3. 命運九宮格圈數計數 (包含：生日數字、天賦數的每一位、生命靈數)
        // 建立 1 到 9 的圈數計數器
        const counts = { 1:0, 2:0, 3:0, 4:0, 5:0, 6:0, 7:0, 8:0, 9:0 };
        
        // 計入生日中所有的非零數字
        digits.forEach(d => {
            if (d > 0) counts[d]++;
        });
        
        // 計入天賦數
        talentNums.forEach(t => {
            if (t > 0) counts[t]++;
        });
        
        // 計入生命靈數
        counts[destinyNum]++;

        // ==========================================================================
        // 4. 更新 UI 顯示
        // ==========================================================================

        // (1) 渲染九宮格
        for (let i = 1; i <= 9; i++) {
            const cell = document.getElementById(`cell-${i}`);
            const countSpan = document.getElementById(`count-${i}`);
            const count = counts[i];
            
            countSpan.textContent = count;
            
            if (count > 0) {
                cell.classList.add('active');
            } else {
                cell.classList.remove('active');
            }
        }

        // (2) 判定連線
        let activeConnections = [];
        connectionsDefinition.forEach(conn => {
            // 如果連線所屬的三個格子圈數都大於 0，代表此連線成立
            const isConnected = conn.cells.every(c => counts[c] > 0);
            if (isConnected) {
                activeConnections.push(conn);
            }
        });

        // 渲染連線清單
        connectionCountSpan.textContent = activeConnections.length;
        connectionsUl.innerHTML = '';
        if (activeConnections.length === 0) {
            connectionsUl.innerHTML = `<li class="connection-item" style="color: var(--text-hint);">目前沒有形成連線特質。</li>`;
        } else {
            activeConnections.forEach(conn => {
                const li = `
                    <li class="connection-item">
                        <span class="connection-name"><i class="fa-solid fa-circle-check text-accent"></i> ${conn.name}</span>
                        <span class="connection-desc">${conn.desc}</span>
                    </li>
                `;
                connectionsUl.insertAdjacentHTML('beforeend', li);
            });
        }

        // (3) 渲染性格特質報告
        const dbData = numerologyDatabase[destinyNum];
        if (dbData) {
            destinyNumSpan.textContent = destinyNum;
            destinyNumNameSpan.textContent = dbData.name;
            destinyKeywordP.textContent = dbData.keyword;
            
            // 天賦數格式化顯示
            talentNumsSpan.textContent = talentNums.join(' , ');
            
            // 報告段落
            reportPersonality.textContent = dbData.personality;
            reportStrengths.textContent = dbData.strengths;
            reportWeaknesses.textContent = dbData.weaknesses;
            reportLove.textContent = dbData.love;
            
            // 幸運設定
            luckColorSpan.textContent = dbData.luckColor;
            luckGemSpan.textContent = dbData.luckGem;
        }

        // 顯現結果版面並平滑捲動至該處
        resultSection.style.display = 'grid';
        resultSection.scrollIntoView({ behavior: 'smooth' });
    });
});
