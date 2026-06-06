const baseWordList = [
    "黒髪","赤髪","緑髪","紫髪","白髪",
    "垂れ目","ツリ目","ガリガリ","低身長","高身長",
    "オッドアイ","隻眼","眼帯","エルフ耳","ウェーブヘア",
    "ロリ","ショートボブ","長髪","金髪","ぱっつん前髪",
    "ショタ","クール","元気","ツンデレ","メンヘラ",
    "ぽっちゃり","ホラー苦手","料理上手","お嬢様","太眉",
    "男気がある","大食漢","サポート役","幽霊に縁がある","九州弁",
    "職人気質","紫の眼","軍服","そばかす","真面目",
    "酒に強い","酒に弱い","跡取り","帽子","ポニテ",
    "マルチリンガル","機械に詳しい","右腕的存在","無口","不思議キャラ"
];

function shuffle(array){

    const arr = [...array];

    for(let i = arr.length - 1; i > 0; i--){

        const j = Math.floor(Math.random() * (i + 1));

        [arr[i], arr[j]] = [arr[j], arr[i]];
    }

    return arr;
}

function createCard(containerId){

    const words = shuffle(getWordList()).slice(0,24);

    let wordIndex = 0;

    const table = document.createElement("table");
    table.className = "bingo-card";

    for(let row = 0; row < 5; row++){

        const tr = document.createElement("tr");

        for(let col = 0; col < 5; col++){

            const td = document.createElement("td");

            if(row === 2 && col === 2){

                td.textContent = "FREE";
                td.classList.add("free-cell");
                td.classList.add("marked");

            }else{

                td.textContent = words[wordIndex];

                td.addEventListener("click", () => {
                    td.classList.toggle("marked");
                });

                wordIndex++;
            }

            tr.appendChild(td);
        }

        table.appendChild(tr);
    }

    const container =
        document.getElementById(containerId);

    container.innerHTML = "";
    container.appendChild(table);
}

function createEmptyCard(containerId){

    const table = document.createElement("table");
    table.className = "bingo-card";

    for(let row = 0; row < 5; row++){

        const tr = document.createElement("tr");

        for(let col = 0; col < 5; col++){

            const td = document.createElement("td");

            if(row === 2 && col === 2){
                td.textContent = "FREE";
                td.classList.add("free-cell");
                td.classList.add("marked");
            }

            tr.appendChild(td);
        }

        table.appendChild(tr);
    }

    const container =
        document.getElementById(containerId);

    container.innerHTML = "";
    container.appendChild(table);
}

function generateCards() {
    createCard("card1");
    createCard("card2");
}

function resetMarks(){

    document
        .querySelectorAll(".marked")
        .forEach(cell => {

            if(!cell.classList.contains("free-cell")){
                cell.classList.remove("marked");
            }

        });
}

function getWordList(){

    const textarea =
        document.getElementById("additionalWords");

    const additionalWords =
        textarea.value
            .split("\n")
            .map(word => word.trim())
            .filter(word => word !== "");

    return [
        ...baseWordList,
        ...additionalWords
    ];
}

const generateButton =
    document.getElementById("generateBtn");

const resetButton =
    document.getElementById("resetBtn");

generateButton.addEventListener(
    "click",
    generateCards
);

resetButton.addEventListener(
    "click",
    resetMarks
);

// 初期状態は空の枠のみ表示
createEmptyCard("card1");
createEmptyCard("card2");

const wordButton =
    document.getElementById("wordBtn");

const wordPanel =
    document.getElementById("wordPanel");

wordButton.addEventListener("click", () => {

    if(wordPanel.classList.contains("hidden")){

        wordPanel.classList.remove("hidden");

    }else{

        wordPanel.classList.add("hidden");

    }

});