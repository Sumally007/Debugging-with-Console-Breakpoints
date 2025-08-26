"use strict";
/*
const measureKelvin = function () {
  const measurement = {
    type: "temp",
    unit: "celsius",
    // C) FIX THE BUG
    // value: Number(prompt("Degree celsius:")),
    value: 10,
  };

  // B) FIND THE BUG
  console.table(measurement);

  const kelvin = measurement.value + 273;
  return kelvin;
};

// A) IDENTIFY THE BUG
console.log(measureKelvin());

// Using a debugger
const calcTempAmplitudeBug = function (t1, t2) {
  const temps = t1.concat(t2);
  console.log(temps);

  let max = 0;
  let min = 0;

  for (let i = 0; i < temps.length; i++) {
    const curTemp = temps[i];
    if (typeof curTemp !== "number") continue;

    if (curTemp > max) max = curTemp;
    if (curTemp < min) min = curTemp;
  }

  console.log(max, min);
  return max - min;
};

const amplitudeBug = calcTempAmplitudeBug([3, 5, 1], [9, 4, 5]);

// A) IDENTIFY
console.log(amplitudeBug);

const data1 = [17, 21, 23];

const printForecast = function (arr) {
  let str = "";
  for (let i = 0; i < arr.length; i++) {
    str += `${arr[i]}C in ${i + 1} days ...`;
  }

  return "..." + str;
};

console.log(printForecast(data1));
*/
const hours = [7.5, 8, 6.5, 0, 8.5, 4, 0];

const timeTracking = function (hours) {
  let totalHours = 0;
  let averageHours = 0;
  let mostHoursWorked = hours[0];
  let numberDay = 0;
  let weekHours = 35;

  for (let i = 0; i < hours.length; i++) {
    totalHours += hours[i];
    averageHours = totalHours / hours.length;

    if (hours[i] > mostHoursWorked) {
      mostHoursWorked = hours[i];
    }

    if (hours[i] > 0) {
      numberDay++;
    }
  }
  console.log(`${totalHours} total hours worked`);
  console.log(`${averageHours} average hours worked`);
  console.log(`${mostHoursWorked} most hours worked`);
  console.log(`${numberDay} numbers of days worked`);
  if (totalHours >= weekHours) {
    console.log(`total hours completed per week`);
  } else {
    console.log(`total hours not completed per week`);
  }
};

timeTracking(hours);
