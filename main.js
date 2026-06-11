// Write your code below
function hasAvailableSeats(passengers) {
   
    if (passengers.length === 4) {
        return false;
   }  else  {
        return true;
   }     

}   



//You can test your function using this array:
var passengers = ["Person 1", "Person 2", "Person 3", "Person 4"];
console.log(hasAvailableSeats(passengers));

