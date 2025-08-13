
function totalFine( fare ) {
    let fine = fare + fare * (20 / 100) + 30;
    if(typeof fare !== 'number' || fare <= 0){
        return 'Invalid'        
    }
    return fine;

}

function  onlyCharacter( str ) {
    if (typeof str !== 'string'){
        return 'Invalid'
    }

    let nospace = str.replaceAll(' ','');
    let output = nospace.toUpperCase();
    return output;
    
}

function  bestTeam( player1, player2 ) {
    if(typeof player1 !== 'object' || typeof player2 !== 'object'){
        return 'Invalid';
    }
    let team1 = player1.foul + player1.cardY + player1.cardR;
    let team2 = player2.foul + player2.cardY + player2.cardR;
    if(team1 > team2){
        return player2.name;
    }
    else if (team1 < team2){
        return player1.name;
    }
    else if (team1 === team2){
        return 'Tie'
    }


}


function  isSame(arr1 , arr2 ) {
    if (Array.isArray(arr1) !== true || Array.isArray(arr2) !== true){
        return 'Invalid';
    }

    if (arr1.length !== arr2.length){
        return false;
    }

    for(let item of arr1){
        if(arr1[item] !== arr2[item]){
            return false
        }
    }
    return true;
}


function  resultReport( marks ) {
    if(Array.isArray(marks) !== true){
        return 'Invalid';
    }
    let sum = 0;
    for(const num of marks){
        sum = sum + num;

    }
    let length = marks.length;
    let avg = sum / length;
     avg = Math.round(avg);

     let passCount = 0;
     let failCount = 0;
     for(let mark of marks){
        if(mark >= 40){
            passCount++;
        }
        else {
            failCount++;
        }
     }
      if (marks.length === 0) {
        return {
            finalScore: 0,
            pass: 0,
            fail: 0
        };
    }
     
     return {
        finalScore : avg,
        pass : passCount,
        fail : failCount
     }

    
}