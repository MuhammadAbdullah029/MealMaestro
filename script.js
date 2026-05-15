let inputs = document.querySelector('#inp');
let btn = document.querySelector('#btn');
let vetoBtn = document.querySelector('#veto-btn');
let suggestion = document.querySelector('.food');

let currentFoodArray = [];
let lastChosenFood = '';
let currentAudio = null; 

const audioClips = [
    'sounds/clip1.mp3',
    'sounds/clip2.mp3',
    'sounds/clip3.mp3',
    'sounds/clip4.mp3'
];

function getMealTime() {
    let hour = new Date().getHours();
    if (hour < 11) return "breakfast";
    if (hour < 16) return "lunch";
    return "dinner";
}

btn.addEventListener('click', function () {
    let str = inputs.value.trim();

    if (str === '') {
        suggestion.textContent = 'Please enter food first!';
        suggestion.style.color = '#ef4444';
        vetoBtn.disabled = true;
        return;
    }

    suggestion.style.color = '#ffccbc';
    currentFoodArray = str.split(',').map(item => item.trim()).filter(item => item !== '');

    let idx = Math.floor(Math.random() * currentFoodArray.length);
    lastChosenFood = currentFoodArray[idx];

    const phrases = [
        `Looks like <span class='sp' >${lastChosenFood}</span> is on the menu for <span class='sp' >${getMealTime()}</span>!`,
        `The culinary spirits demand: It's <span class='sp' >${lastChosenFood}</span> time!`,
        `Fate is sealed. You are having <span class='sp' >${lastChosenFood}</span> for <span class='sp' >${getMealTime()}</span>.`,
        `A delicious pairing! Enjoy some <span class='sp' >${lastChosenFood}</span>.`
    ];

    let randomPhraseIdx = Math.floor(Math.random() * phrases.length);

    suggestion.innerHTML = '';
    setTimeout(() => {
        suggestion.innerHTML = phrases[randomPhraseIdx];
        vetoBtn.disabled = false;
    }, 10);
});


vetoBtn.addEventListener('click', function () {
    let filteredArray = currentFoodArray.filter(food => food !== lastChosenFood);

    if (filteredArray.length === 0) {
        suggestion.textContent = "Veto what? You only gave me one real option. Eat it or don't.";
        return;
    }

    let idx = Math.floor(Math.random() * filteredArray.length);
    let newChosenFood = filteredArray[idx];
    lastChosenFood = newChosenFood;

    if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
    }

    let audio_idx = Math.floor(Math.random() * audioClips.length);
    const randomClip = audioClips[audio_idx];
    
    currentAudio = new Audio(randomClip);
    
    currentAudio.play().catch(error => {
        console.error("Playback failed. This usually happens if the user hasn't interacted with the page first, or the file path is wrong.", error);
    });

    const sassyPhrases = [
        `Fine, don't blame me when you're still hungry at midnight. Have <span class='sp' >${newChosenFood}</span> instead.`,
        `If you knew better, why ask? Go eat <span class='sp' >${newChosenFood}</span> then.`,
        `Wow. Okay. Let's try <span class='sp' >${newChosenFood}</span>, unless your highness objects to that too?`,
        `Absolute drama. Fine, how about <span class='sp' >${newChosenFood}</span> for <span class='sp' >${getMealTime()}</span>? Satisfied?`
    ];

    let randomSassyIdx = Math.floor(Math.random() * sassyPhrases.length);

    suggestion.innerHTML = '';
    setTimeout(() => {
        suggestion.innerHTML = sassyPhrases[randomSassyIdx];
    }, 10);
});