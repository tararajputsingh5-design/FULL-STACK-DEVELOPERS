// Sample Data
let names = ["Alice", "Bob", "Charlie", "David", "Eve"];
let ages = [25, 65, 12, 40, 70];
let seats = ["A1", "A2", "B1", "B2", "C1"];
let genders = ["F", "M", "M", "M", "F"];

// 1. Passenger List
console.log("--- Passenger List ---");
names.forEach((name, i) => {
    console.log(`Passenger: ${name} | Age: ${ages[i]} | Seat: ${seats[i]} | Gender: ${genders[i]}`);
});

// 2. Senior Citizens (Age >= 60)
console.log("\n--- Senior Citizens ---");
names.forEach((name, i) => {
    if (ages[i] >= 60) {
        console.log(`${name} (${ages[i]})`);
    }
});

// 3. Uppercase Names
console.log("\n--- Uppercase Names ---");
let upperNames = names.map(name => name.toUpperCase());
console.log(upperNames);

// 4. Total Age (Reduce)
let totalAge = ages.reduce((sum, age) => sum + age, 0);
console.log(`\nTotal Age: ${totalAge}`);

// 5. Total Age in Reverse (ReduceRight)
let totalAgeReverse = ages.reduceRight((sum, age) => sum + age, 0);
console.log(`Total Age (Reverse): ${totalAgeReverse}`);

// 6. Check Adults (All ages >= 18)
let allAdults = ages.every(age => age >= 18);
console.log(`\nAll passengers are adults: ${allAdults}`);

// 7. Check Minors (At least one age < 18)
let hasMinors = ages.some(age => age < 18);
console.log(`Contains minors: ${hasMinors}`);

// 8. Convert Seat Numbers (Example: Adding "SN-" prefix)
let formattedSeats = seats.map(seat => `SN-${seat}`);
console.log("\nFormatted Seats:", formattedSeats);