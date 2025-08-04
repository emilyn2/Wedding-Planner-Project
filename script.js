function calculateSeating(guestCount, tableCount) {
  var baseGuests = Math.floor(guestCount/tableCount);

  var remainder= guestCount%tableCount;

  var tableExtraGuest = remainder;
  var tableBaseGuest = tableCount-remainder;

  var output = "Your" + " " +  guestCount + " " + "guests will be seated as follows:\n";
  output += tableExtraGuest + " " + (tableExtraGuest === 1? "table": "tables") + " of " + (baseGuests + 1) + ", and ";
  
  output += tableBaseGuest + " " + (tableBaseGuest === 1? "table" : "tables") + " of " + baseGuests + "."; 

  return output; 
}

function planSeating (){
  var guestInput = prompt("Enter the number of total guests here:");
  var tableInput = prompt("Enter the number of total tables here:");

  var guests = parseInt(guestInput); 
  var tables = parseInt(tableInput);

  var finalMessage = calculateSeating (guests, tables);

  alert(finalMessage);
}