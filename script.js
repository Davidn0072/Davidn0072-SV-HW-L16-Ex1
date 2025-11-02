const dayjs = require('dayjs');

//const now = dayjs(); // התאריך והשעה הנוכחיים
//console.log(now.format()); // פורמט ברירת מחדל: YYYY-MM-DDTHH:mm:ssZ

const birthday = dayjs('2000-03-13');
console.log(birthday.format('DD/MM/YYYY')); // 15/05/1990

const next30 = birthday.add(30, 'day');
console.log("next30:", next30.format('DD/MM/YYYY'));

const now = dayjs();
console.log("Now:", now.format('DD/MM/YYYY HH:mm'));

console.log('SameMonth:'+(now.month()==next30.month()), now.month(),next30.month());