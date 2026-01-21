function choose(choices) {
  var index = Math.floor(Math.random() * choices.length);
  return choices[index];
}

fetch('data.json').then(r => r.json()).then(
    data => {
        const params = new URLSearchParams(window.location.search);
        const questionType = choose(["fr2zh", "zh2fr"]);

        let q = Number(params.get('q'));
        const score = Number(params.get('s'));
        let alreadyAsked = JSON.parse(params.get('a') || '[]');

        if (q <= 10) {
            if (q !== 0) {
                document.getElementById('progressBar').style.width = `${q}0%`;
            } else {
                q = 1;
            }

            let hanziData = choose(data);
            while (hanziData.pinyin in alreadyAsked) {
                let hanziData = choose(data);
            }

            alreadyAsked.push(hanziData.pinyin);

            if (questionType === "fr2zh") {
                document.getElementById('question').innerHTML = `Comment dit-on "${hanziData.frenchMeaning}" en chinois ?`;
                document.getElementById('answer').innerHTML = `${hanziData.hanzi} (${hanziData.pinyin})`;
            } else if (questionType === "zh2fr") {
                document.getElementById('question').innerHTML = `Que signifie "${hanziData.hanzi}" en français ?`;
                document.getElementById('answer').innerHTML = `${hanziData.frenchMeaning} (${hanziData.pinyin})`;
            }

            document.getElementById('okButtonDiv').innerHTML = `<button id="okButton" onclick="document.location.href = '?q=${q + 1}&s=${score + 1}&a=${encodeURI(JSON.stringify(alreadyAsked))}'"><h4>J'avais juste</h4></button>`;
            document.getElementById('notOkButtonDiv').innerHTML = `<button id="notOkButton" onclick="document.location.href = '?q=${q + 1}&s=${score}&a=${encodeURI(JSON.stringify(alreadyAsked))}'"><h4>Je me suis trompé</h4></button>`;
        } else {
            document.location.href = `results.html?score=${score}`;
        }
    }
)