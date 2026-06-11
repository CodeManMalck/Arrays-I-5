// Write your code below
function hasAvailableSeats(passengers) {
    if (!Array.isArray(passengers)) return false;
    let carSize = 4;
    if (passengers.length <= carSize) return true;
    return false;
}



//You can test your function using this array:
var passengers = ["Jessica", "Kevin", "Louisa", "Patricia"];
console.log(hasAvailableSeats(passengers));