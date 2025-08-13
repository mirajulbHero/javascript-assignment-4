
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

const output = isSame([1 , 55 , 5], {name:'mirajul'});
console.log(output);
