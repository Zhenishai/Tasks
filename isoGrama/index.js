function isIsogram(str){
    str = str.toLowerCase();

    for(i=0; i<str.length; i++){
        if(str.indexOf(str[i])!== str.lastIndexOf(str[i])){
            return false;
        }
    }
    return true;
}
console.log(isIsogram("Many"))

//manera más elegante:)

function isIsogram2(string) {
  string = string.toLowerCase();             
  return new Set(string).size === string.length; //@returns — the number of (unique) elements in Set.
}

console.log(isIsogram2("lolly"))