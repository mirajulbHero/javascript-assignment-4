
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

let output = resultReport([98, 87, 67, 91, 92, 33, 87]);
console.log(output);
