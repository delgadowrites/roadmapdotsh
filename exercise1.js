//formatName(firstName, lastName) should return the first and last name as one string.

function formatName(firstName, lastName) {
  return firstName + " " + lastName;
}

//getGreeting(timeOfDay) should return "Good morning", "Good afternoon", or "Good evening".

function getGreeting(timeOfDay) {
  if (timeOfDay === "morning") {
    return "Good morning";
  } else if (timeOfDay === "afternoon") {
    return "Good afternoon";
  } else if (timeOfDay === "evening") {
    return "Good evening";
  }
}

//createGreeting(firstName, lastName, timeOfDay) should use the other two functions and return the final greeting.

function createGreeting(firstName, lastName, timeOfDay) {
  return getGreeting(timeOfDay) + ", " + formatName(firstName, lastName);
}

console.log(createGreeting('Ava', 'Stone', 'morning'));
console.log(createGreeting('Noah', 'Kim', 'evening'));
console.log(createGreeting('Mina', 'Patel', 'afternoon'));
