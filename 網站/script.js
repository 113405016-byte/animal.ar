// 玩家目前選擇的動物
let animal = "";

// 居住舒適度
let comfort = 0;

// 紀錄已選過的生存條件
let usedConditions = [];

// 棲地是否已選
let habitatChosen = false;


// 選擇動物角色
function selectAnimal(selectedAnimal){
    animal = selectedAnimal;

    document.getElementById("currentAnimal").innerText =
    "目前角色：" + animal;

    document.getElementById("resultText").innerText =
    "你選擇了：" + animal;
}


// 棲地選擇（已防刷 + 加AR）
function choose(habitat){

    if (habitatChosen == true) {
        document.getElementById("resultText").innerText =
        "棲地已選定，不能重複選擇！";
        return;
    }

    if(animal == ""){
        document.getElementById("resultText").innerText =
        "請先選擇動物角色！";
        return;
    }

    let correctHabitat = "";

    if(animal == "北極熊"){
        correctHabitat = "極地";
    }
    else if(animal == "捲尾猴"){
        correctHabitat = "雨林";
    }
    else if(animal == "歐洲野兔"){
        correctHabitat = "草原";
    }
    else if(animal == "耳廓狐"){
        correctHabitat = "沙漠";
    }
    else if(animal == "灰狼"){
        correctHabitat = "森林";
    }
    else if(animal == "藍鯨"){
        correctHabitat = "海洋";
    }
    else if(animal == "雪豹"){
        correctHabitat = "高山雪原";
    }
    else if(animal == "太平洋寄居蟹"){
        correctHabitat = "潮間帶";
    }

    if(habitat == correctHabitat){
        comfort += 20;

        document.getElementById("resultText").innerText =
        "選擇正確！ " + animal + "適合" + habitat + "棲地！";
    } 
    else {
        document.getElementById("resultText").innerText =
        "選擇錯誤！ " + animal + "不適合" + habitat + "棲地！";
    }

    // ⭐ 鎖住棲地
    habitatChosen = true;

    document.getElementById("conditionArea").style.display = "block";

    document.getElementById("scoreText").innerText =
    "居住舒適度：" + comfort;

    // ⭐ ⭐ 顯示 AR 按鈕（新增）
    document.getElementById("arBtn").style.display = "block";
}


// ⭐ AR頁面（新增）
function goAR(){
    window.open("ar.html");
}


// 生存條件（已防止重複點）
function addCondition(condition){

    if (usedConditions.includes(condition)) {
        document.getElementById("resultText").innerText =
        "這個條件已經選過了！";
        return;
    }

    usedConditions.push(condition);

    let points = 0;

    if(animal == "北極熊"){
        if(condition == "食物") points = 40;
        else if(condition == "氣候") points = 30;
        else if(condition == "隱蔽") points = 20;
        else if(condition == "同伴") points = 10;
    }

    else if(animal == "捲尾猴"){
        if(condition == "同伴") points = 40;
        else if(condition == "食物") points = 30;
        else if(condition == "隱蔽") points = 20;
        else if(condition == "氣候") points = 10;
    }

    else if(animal == "歐洲野兔"){
        if(condition == "隱蔽") points = 40;
        else if(condition == "食物") points = 30;
        else if(condition == "氣候") points = 20;
        else if(condition == "同伴") points = 10;
    }

    else if(animal == "耳廓狐"){
        if(condition == "氣候") points = 40;
        else if(condition == "隱蔽") points = 30;
        else if(condition == "食物") points = 20;
        else if(condition == "同伴") points = 10;
    }

    else if(animal == "灰狼"){
        if(condition == "同伴") points = 40;
        else if(condition == "食物") points = 30;
        else if(condition == "隱蔽") points = 20;
        else if(condition == "氣候") points = 10;
    }

    else if(animal == "藍鯨"){
        if(condition == "食物") points = 40;
        else if(condition == "氣候") points = 30;
        else if(condition == "同伴") points = 20;
        else if(condition == "隱蔽") points = 10;
    }

    else if(animal == "雪豹"){
        if(condition == "隱蔽") points = 40;
        else if(condition == "食物") points = 30;
        else if(condition == "氣候") points = 20;
        else if(condition == "同伴") points = 10;
    }

    else if(animal == "太平洋寄居蟹"){
        if(condition == "隱蔽") points = 40;
        else if(condition == "食物") points = 30;
        else if(condition == "氣候") points = 20;
        else if(condition == "同伴") points = 10;
    }

    comfort += points;

    document.getElementById("scoreText").innerText =
    "居住舒適度：" + comfort;

    document.getElementById("resultText").innerText =
    condition + "條件增加成功！ +" + points + "分";
}
