//1.length - uzunlik
let text  = 'Lorem ipsum dolor test dolor'
//2. toUpperCase() / toLowerCase() - katta/kichik
console.log(text.toUpperCase());
console.log(text.toLowerCase());


//3.trim(), trimStart(), trimEnd() - stringda bo'sh joylarni o'chiradi
console.log(text.trimStart());
console.log(text.trimEnd());
console.log(text.trim());

//4.includes() - boolean - string tarkibbida ma'lim so'zning bor yo'qligini tekshiradi\
console.log(text.includes('123'));

//5.startsWidth(),EndWidth() - boolean - stringning ma'lum so'z b-n boshlagan yoki malum so'z b-n tugaganini tekshirsdi
console.log(text.startsWith('Lorem'));
console.log(text.endsWith('test'));

//6.indexOf()/lastIndexOf -  nechanchi sondaligini ko'rsatib beradi
console.log(text.indexOf('dolor'));
console.log(text.lastIndexOf('dolor'));

