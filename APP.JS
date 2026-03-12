// ARRAY METHODS 2
const fruits = ['apple', 'cherry', 'strawberry', 'orange']
//imdexOF- elementlarning indexini qaytaradi(boshidan)
console.log(fruits.indexOf('apple'));

//lastindexOF -elementlarning indexini qaytaradi (oxiridan)
console.log(fruits.lastIndexOf('apple'));

//includes- array ichida malum element bor yoki yoqligini tekshiradi(booleann)
console.log(fruits.includes('apricot'));//false

//find - arrshartni bajaruvchi birinhi elementni qaytaradi
console.log(fruits.find(el => el == 'apple'));

//findIndex -shart bajaruvchi birinchi elementning indexinini qaytaradi (boshidan )
console.log(fruits.findIndex(el => el == 'gashir'));

//findlast -shart bajaruvchi birinchi elementni qaytaradi (oxiridan )
console.log(fruits.findLast(el => el == 'apelsin'));

//findlastindex-shartni bajaruvchi oxirgi elelmentni qayataradi
console.log(fruits.findLastIndex(el => el == 'mango'));


//isArray -console.log(array,i yoki yoq tekshiradi)
let arr = {}//object
let num = 10 //number
console.log(Array.isArray(arr)) //false
//forEach- array elementlarini ustida har bir element uchun funksiya bajaradi
fruits.forEach(el => console.log(el));




let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

numbers.forEach(el => {
   if (el % 2 == 0) {
        even.push(el)
    } else {
        odd.push(el)
    }
})

console.log(even)
console.log(odd)