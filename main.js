let charact = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 'a', 'b', 'c', '@','#','&'];

let Generate = document.getElementById('button-gen');
let inputGen = document.getElementById('div-pass');
Generate.addEventListener ('click', generatePass);
let password = ' ';

function generatePass () {
    let password = ' ';
    for (let i = 0; i < 9; i++) { 
        let randomIndex = Math.floor(Math.random() * charact.length);
        password += charact[randomIndex];
    }

    inputGen.textContent = password;
}
    

