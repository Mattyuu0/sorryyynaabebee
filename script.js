// --- HEART ANIMATION LOGIC ---
function createHeart() {
    const container = document.getElementById('heart-container');
    const heart = document.createElement('div');
    
    heart.innerHTML = '&#10084;'; 
    heart.classList.add('heart');

    const colors = ['#ffffff', '#ffb6c1', '#ff69b4', '#fff0f5'];
    heart.style.color = colors[Math.floor(Math.random() * colors.length)];
    heart.style.left = Math.random() * 100 + 'vw';

    const size = Math.random() * 15 + 10; 
    heart.style.fontSize = size + 'px';

    const duration = Math.random() * 6 + 6; 
    heart.style.animationDuration = duration + 's';

    container.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, duration * 1000);
}

setInterval(createHeart, 400);

// --- TYPEWRITER LOGIC ---
const textLines = [
    "Hi Bebe,",
    "Gusto ko lang magsorry sa'yo.",
    "Sorry kung parang lahat na lang ng ginagawa ko nakakainis o nakakapagpa-frustrate sa'yo, kahit sa maliliit na bagay. Hindi ko naman talaga intention na inisin ka o pasamain yung loob mo. I'm sad lang kasi minsan nagiging dahilan pa ako ng stress mo when all I want is for us to be okay.",
    "Sorry din kung minsan ang kulit ko o paulit-ulit ako. Alam ko na sensitive ako pagdating sa tone ng messages mo. Kapag napapansin kong parang iba yung way ng pag-chat mo compared sa usual, napapaisip agad ako na baka may mali o baka galit ka sa'kin. Because of that, gusto kong ayusin agad yung problema kung meron man. Hindi dahil gusto kitang pilitin magsalita o i-pressure, kundi dahil ayokong may samaan tayo ng loob.",
    "Alam ko rin na minsan kailangan kong maging mas patient at hindi agad mag-overthink. I know that's something I need to work on, and I'm trying. Ayoko na maramdaman mong burden ako dahil lang sa pagiging sensitive ko.",
    "Gusto ko lang malaman mo na I really want us to be more open with each other. Kung may problema, concern, o may bagay na nakakabother sa'yo, gusto kong maging comfortable ka na sabihin sa'kin. At ako rin, gusto kong matutunan kung paano mas maayos na i-handle yung feelings ko para hindi tayo nauuwi sa misunderstanding.",
    "I'm willing to work things out with you, Bebe. Importante ka sa'kin, at ayokong masanay tayo na may mga bagay na hindi napag-uusapan. Hindi man ako perfect at marami pa akong kailangang baguhin, willing akong gawin yun para maging mas mabuti para sa atin.",
    "Again, I'm really sorry kung nasasaktan, naiinis, o napapagod kita minsan. Hindi ko yun gusto at hindi ko kailanman gugustuhin.",
    "I hope we can keep working on us together. 🤍",
    "I'm sorry, Bebe."
];

let currentLine = 0;
let currentChar = 0;
let currentCharsArray = [];
const typingSpeed = 35; 

function typeLetter() {
    if (currentLine < textLines.length) {
        if (currentChar === 0) {
            currentCharsArray = Array.from(textLines[currentLine]); 
            let p = document.createElement("p");
            p.id = `line-${currentLine}`;
            document.getElementById('letter-content').appendChild(p);
        }
        
        let pElement = document.getElementById(`line-${currentLine}`);
        pElement.innerHTML += currentCharsArray[currentChar];
        currentChar++;

        if (currentChar < currentCharsArray.length) {
            setTimeout(typeLetter, typingSpeed);
        } else {
            currentLine++;
            currentChar = 0;
            setTimeout(typeLetter, 600); 
        }
    } else {
        document.getElementById('letter-content').classList.add('finished');
        
        setTimeout(() => {
            document.getElementById('question-modal').classList.add('visible');
        }, 1500);
    }
}

window.onload = typeLetter;

// --- MODAL BUTTON LOGIC ---
document.getElementById('btn-yes').addEventListener('click', function() {
    document.getElementById('modal-body').innerHTML = `
        <div class="bouquet">💐🌹🌷🌺</div>
        <p class="response-text">I'll make it up to you, babawi ako sa 12.</p>
    `;
    
    // Fades the modal out after 4 seconds (4000 milliseconds)
    setTimeout(() => {
        document.getElementById('question-modal').classList.remove('visible');
    }, 4000);
});

document.getElementById('btn-no').addEventListener('click', function() {
    document.getElementById('modal-body').innerHTML = `
        <p class="response-text">It's alright, I understand, take your time po and I hope you'll forgive me soon, babawi ako sa 12.</p>
    `;

    // Fades the modal out after 4 seconds (4000 milliseconds)
    setTimeout(() => {
        document.getElementById('question-modal').classList.remove('visible');
    }, 4000);
});