let count = 5;
while(count < 10){
    console.log("Count is:", count);
    count++;
}

for(let i = 0; i < 5; i++){
    console.log("i is:", i);
}

let numbers = [10, 20, 30, 40, 50];
for(let num of numbers){
    console.log("Number:", num);
}

let day = "Monday";

switch (day) {
  case "Monday":
    console.log("Start of the week");
    break;
  case "Friday":
    console.log("Almost weekend!");
    break;
  default:
    console.log("Just another day");
}
