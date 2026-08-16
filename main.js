const colorBox = document.querySelectorAll('.colorBox');
const hexGen = document.querySelectorAll('.hexGen');
const copyBtn = document.querySelectorAll('.copyBtn');
const genBtn = document.getElementById('generatorBtn');

const copyToClipBoard = async (text) => {
    try {
        await navigator.clipboard.writeText(text);
    } catch(error) {
        console.error('Coś poszło nie tak...', error);
    }
};

function colorGenerator() {
    colorBox.forEach((box, index) => {
        let generateColor = `#${Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0')}`;

        box.style.backgroundColor = generateColor;
        box.dataset.color = generateColor;

        if(hexGen[index]) {
            hexGen[index].textContent = generateColor;
        }
    })
}

function boxCopy() {
    colorBox.forEach((box, index) => {
        box.addEventListener('click', () => {
            copyToClipBoard(box.dataset.color);
            if(copyBtn[index]) {
                copyBtn[index].innerHTML = `<i class="fa-solid fa-check"></i>`
            }
            setTimeout(() => {
                if(copyBtn[index]) {
                    copyBtn[index].innerHTML = `<i class="fa-solid fa-copy"></i>`
                }
            }, 800);
        })
        
        if(copyBtn[index]) {
            copyBtn[index].addEventListener('click', (e) => {
                e.stopPropagation();
                copyToClipBoard(box.dataset.color);

                copyBtn[index].classList.add('green2');
                copyBtn[index].innerHTML = `<i class="fa-solid fa-check"></i>`

                setTimeout(() => {
                if(copyBtn[index]) {
                    copyBtn[index].innerHTML = `<i class="fa-solid fa-copy"></i>`;
                    copyBtn[index].classList.remove('green2');
                }
            }, 800);
            })
        }
    })
}

colorGenerator();
boxCopy();

genBtn.addEventListener('click', colorGenerator)