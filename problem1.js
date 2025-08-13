
function totalFine( fare ) {
    let fine = fare + fare * (20 / 100) + 30;
    if(typeof fare !== 'number' || fare <= 0){
        return 'Invalid'        
    }
    return fine;

}
const outuput = totalFine(50);
console.log (outuput)
