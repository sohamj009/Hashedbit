let states = ["Maharashtra", "Andhra", "Uttar Pradesh", "Odisha", "Kerala", "Assam"];

let result= states.filter(states => {
    let ch = states[0].toLowerCase();

    if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') {
        return false;
    }
    return true;

})

console.log(result);
