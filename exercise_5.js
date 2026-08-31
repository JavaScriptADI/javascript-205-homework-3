// 1. Getting user input 
// 2. Cleaning user input
// 3. Count vowels 
// 4. Display results


let word = prompt("Enter word:");

word = word.trim().toLowerCase();


// console.log(word.length);
// console.log(word[0]);
// console.log(word[10]);
let vowelCount = 0;

for (let i = 0; i < word.length; i++) {
    const character = word[i];
    const isVowel = character === "a" || character === "e" || character === "i" || character === "o" || character === "u";

    if (isVowel) {
        vowelCount++;
    }
    // console.log(character);
}


console.log(`"${word}" has ${vowelCount} vowels out of ${word.length} characters`);
