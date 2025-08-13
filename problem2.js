
function  onlyCharacter( str ) {
    if (typeof str !== 'string'){
        return 'Invalid'
    }

    let nospace = str.replaceAll(' ','');
    let output = nospace.toUpperCase();
    return output;
    
}

let result = onlyCharacter(true);
console.log(result);

   