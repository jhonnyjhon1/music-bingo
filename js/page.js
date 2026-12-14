const pauseBtn = document.querySelector('.pause_btn');
const nextBtn = document.querySelector('.next_btn');
const crossBtn = document.querySelector('.cross_btn');
const lampBtn = document.querySelector('.lamp_btn');

const main = document.querySelector('main');
const vinil = document.querySelector('.vinil');
const pin = document.querySelector('.pin');
const audioBingo = document.querySelector('.bingo_audio');
const textStepMusic = document.querySelector('.bingo_step');

let stepMusic = 1;
let stepLamp = 5;
let pauseCoin = false;
let lampCoin = false;

let musicArr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
    11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
    21, 22, 23, 24, 25, 26, 27, 28, 29, 30,
    31, 32, 33, 34, 35, 36, 37, 38, 39, 40,
    41, 42, 43, 44, 45, 46, 47, 48, 49, 50,
    51, 52, 53, 54, 55, 56, 57, 58, 59, 60];

let musicNameArr = ['Дора, Toxi$ - Знак', 'Мот, ByIndia - Шадэ', 'ATLXS - PASSO BEM SOLTO', 'Комната Культуры - Поезда', 'Holyflame - Тону',
    'Артур Пирожков - Само Собой', 'Bearwolf - Феникс', 'Rose & Bruno Mars - APT', 'Anna Asti - Царица', 'ZXKAY - NO BATIDAO',
    'Elvira T - Всё Решено', 'Twenty One Pilots - Stressed Out', 'Mr Credo - Чудная Долина', 'Ka-Re - Половина', 'Nirvana - Smells Like Teen Spirit',
    'Король и Шут - Кукла Колдуна', 'Adele - Rolling in the Deep', 'BLACKPINK - DDU-DU DDU-DU', 'Михаил Бублик - Что мы наделали?', 'Чай вдвоём - День Рождения',
    'Азамат Мусагалиев - Ничего не Говори', 'Юлиана Караулова - Маячки', 'The Hatters - Я делаю шаг', 'Maneskin - Zitti E Buoni', 'Нюша - Выбирать Чудо',
    'Shakira - Dai Dai', 'Zivert - Beverly Hills', 'Винтаж - Плохая Девочка', 'Агата Кристи - Сказочная Тайга', 'Валерия - Часики',
    '5sta Family - Вместе мы', 't.A.T.u - All The Things She Said', 'Maruv - Focus On Me', 'Metallica - Enter Sandman', 'OMFG - Hello',
    '5sta Family - Зачем', 'Alvaro Soler - El Mismo Sol', 'Ricky Martin - La Copa De La Vida', 'Руки Вверх - Ай-ай-ай', 'Scorpions - Love You Like a Haricane',
    'The Chainsmokers - Dont Let Me Down', 'Мираж - Музыка нас связала', 'Flo Rida - Right Round', 'NAKAMA - LOUCURA LETAL', 'Rubikdice - MONTAGEM PEGADORA',
    'Андрей Губин - Облака', 'Gera - Я твой цветочек', 'Любовь Владимирова - Красками разными', 'Lady Gaga - Just Dance', 'Митя Фомин - Всё Будет Хорошо',
    'Niletto, Леша Свик, Олег Майами - Не вспоминай', 'Кар-Мен - Сан-Франциско', 'Eminem - Lost Yourself', 'Molly - Зеленоглазое такси', 'Дима Билан - Невозможное Возможно',
    'Кис-Кис - ЛБТД', 'Emin, Jony - Камин', 'МакSim - Знаешь ли ты', 'Imany - Dont Be So Shy', 'Хлеб, Кравц - Катя'];

// Перемешивание массива с песнями
const shuffleMusicArr = (array) => {
    for (let i = array.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * i);
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Установка первого символа 0
const zeroPad = (num) => {
    return String(num).padStart(2, '0');
}

const resetAnimation = () => {
    vinil.style.animation = 'none';
    void vinil.offsetWidth;
    vinil.style.animation = 'animation_rotate 30s linear paused';

    textStepMusic.style.animation = 'none';
    void textStepMusic.offsetWidth;
    textStepMusic.style.animation = 'animation_translate 10s linear infinite';

    pin.style.animation = 'none';
    void pin.offsetWidth;
    pin.style.animation = 'animation_pin 1s ease-in-out';
}

const nextMusic = () => {
    pauseBtn.innerHTML = '<img src="img/pause.png" alt="pause">';
    textStepMusic.textContent = `Муз. композиция - ${zeroPad(stepMusic)}`;
    audioBingo.src = `sounds/${musicArr[stepMusic - 1]}.mp3`;
    audioBingo.load();
    resetAnimation();
    setTimeout(() => {
        audioBingo.play();
        vinil.style.animationPlayState = 'running';
        textStepMusic.style.animationPlayState = 'running';
    }, 750)
}

shuffleMusicArr(musicArr);
console.log(musicArr);

textStepMusic.textContent = `Муз.композиция - ${zeroPad(stepMusic)}`;
audioBingo.src = `sounds/${musicArr[stepMusic - 1]}.mp3`;

pauseBtn.addEventListener('click', () => {
    if (pauseCoin == false) {
        audioBingo.play();
        vinil.style.animationPlayState = 'running';
        textStepMusic.style.animationPlayState = 'running';
        pauseBtn.innerHTML = '<img src="img/pause.png" alt="pause">';
        pauseCoin = !pauseCoin;
    } else {
        audioBingo.pause();
        vinil.style.animationPlayState = 'paused';
        pauseBtn.innerHTML = '<img src="img/play.png" alt="play">';
        pauseCoin = !pauseCoin;
    }
});

audioBingo.addEventListener('ended', () => {
    pauseBtn.innerHTML = '<img src="img/play.png" alt="play">';
    pauseCoin = !pauseCoin;
    vinil.style.animation = 'none';
    void vinil.offsetWidth;
    vinil.style.animation = 'animation_rotate 30s linear paused';
});

nextBtn.addEventListener('click', () => {
    stepMusic++;
    if (stepMusic < musicArr.length) {
        nextMusic();
        pauseCoin = true;
        lampCoin = false;
    } else {
        nextBtn.style.filter = 'brightness(0.5)';
        nextBtn.style.pointerEvents = 'none';
        nextMusic();
    }
});

lampBtn.addEventListener('click', () => {
    if (lampCoin == false && stepLamp != 0) {
        stepLamp--;
        lampCoin = !lampCoin;
        lampBtn.textContent = stepLamp;
        let j = musicArr[stepMusic - 1];
        if (musicNameArr[j - 1].length > 19)
            textStepMusic.textContent = `${musicNameArr[j - 1]}`.slice(0, 16).padEnd(19, '.');
        else
            textStepMusic.textContent = `${musicNameArr[j - 1]}`;
    }
});

crossBtn.addEventListener('click', () => {
    // main.style.filter = 'brightness(0.5)';
    // main.style.pointerEvents = 'none'
    main.innerHTML = `<section class="result_section">
                        <h2 class="result_title">Список композиций</h2>
                        <div class="result_list"></div>
                        <button class="result_btn"><img src="img/reload.png" alt="reload"></button>
                    </section>`;

    document.querySelector('.result_btn').addEventListener('click', () => {
        window.location.reload();
    })

    let part = '';
    for (let i = 0; i < stepMusic; i++) {
        let j = musicArr[i];
        part += `<p><span>${i + 1}.</span> ${musicNameArr[j - 1]}</p>`;
    }
    main.querySelector('.result_list').innerHTML = part;

})


