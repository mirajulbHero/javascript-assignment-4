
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

let output = bestTeam( {name :'Nederland', foul:0, cardY:3, cardR:2 }, {name :'Barsha', foul:5, cardY:3, cardR:2 });
console.log (output);
