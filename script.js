const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let passwordLength = 15

function getRandomCharacter() {
    let randomChar = Math.floor(Math.random() * characters.length);
    return characters[randomChar];
}
function generatePassword() {
    let password = "";
    for (let i = 0; i < passwordLength; i++) {
        password += getRandomCharacter();
    }
    return password;
}

function displayPassword() {
    let password1 = generatePassword();
    let password2 = generatePassword();
    document.getElementById("generatedPassword1").value = password1;
    document.getElementById("generatedPassword2").value = password2;
}


document.getElementById("generateBtn").addEventListener("click", displayPassword);

function copyPassword1() {
    let copyText = document.getElementById("generatedPassword1");
    copyText.select();
    copyText.setSelectionRange(0, 99999);
    navigator.clipboard.writeText(copyText.value);
    alert("Password 1 copied to clipboard: " + copyText.value);
}

function copyPassword2() {
    let copyText = document.getElementById("generatedPassword2");
    copyText.select();
    copyText.setSelectionRange(0, 99999);
    navigator.clipboard.writeText(copyText.value);
    alert("Password 2 copied to clipboard: " + copyText.value);
}  

document.getElementById("generatedPassword1").addEventListener("click", copyPassword1);
document.getElementById("generatedPassword2").addEventListener("click", copyPassword2);



