document.addEventListener('DOMContentLoaded', () => {
    const inputText = document.getElementById('inputText');
    const keyInput = document.getElementById('keyInput');
    const encryptBtn = document.getElementById('encryptBtn');
    const decryptBtn = document.getElementById('decryptBtn');
    const outputText = document.getElementById('outputText');

    const ALPHABET = 'abcdefghijklmnopqrstuvwxyz';

    function transformText(text, key, direction) {
        let result = '';
        const shift = parseInt(key) * direction;

        for (let i = 0; i < text.length; i++) {
            const char = text[i];
            const lowerChar = char.toLowerCase();
            const isUpperCase = char !== lowerChar;

            if (ALPHABET.includes(lowerChar)) {
                const charIndex = ALPHABET.indexOf(lowerChar);
                let newIndex = (charIndex + shift + ALPHABET.length) % ALPHABET.length;
                let newChar = ALPHABET[newIndex];
                result += isUpperCase ? newChar.toUpperCase() : newChar;
            } else {
                result += char;
            }
        }
        return result;
    }

    encryptBtn.addEventListener('click', () => {
        const text = inputText.value;
        const key = keyInput.value;
        outputText.value = transformText(text, key, 1);
    });

    decryptBtn.addEventListener('click', () => {
        const text = inputText.value;
        const key = keyInput.value;
        outputText.value = transformText(text, key, -1);
    });
});