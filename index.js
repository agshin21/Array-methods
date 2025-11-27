const longWords = s => s.match(/\b\w{5,}\b/g) || [];

const usd = arr => arr.map(n => n + "USD");

const noVowels = s => s.replace(/[aeiou]/gi, '');

const caps = arr => arr.map(w => w.charAt(0).toUpperCase() + w.slice(1));

const mult3or5 = arr => arr.filter(n => n % 3 === 0 || n % 5 === 0);

const initials = name => name.match(/\b\w/g).map(c => c.toUpperCase()).join('.') + '.';

const avg = arr => +(arr.reduce((a,b)=>a+b,0)/arr.length).toFixed(2);

const longestWord = s => s.match(/\w+/g).reduce((a,b)=>b.length>a.length?b:a);

const onlyNumbers = arr => arr.filter(v => typeof v === 'number');

const gmailOnly = emails => emails.filter(e => e.includes("@gmail.com"));

const nameLengths = names => names.map(n => n.length);

const onlyDigits = s => /^\d+$/.test(s);

const squareGT20 = arr => arr.map(n=>n*n).filter(n=>n>20);

const reverseDash = str => str.split(',').reverse().join('-');

const shortOut = words => words.filter(w => w.length >= 3);

const countChar = (str,ch) => [...str].filter(c=>c===ch).length;

const sumEven = arr => arr.filter(n=>n%2===0).reduce((a,b)=>a+b,0);

const toObjects = arr => arr.map(v=>({value:v, isEven:v%2===0}));

const reverse = s => [...s].reduceRight((a,c)=>a+c,'');

const startsA = arr => arr.filter(w=>/^a/i.test(w));

const formatPhone = p => `(${p.slice(0,3)}) ${p.slice(3,6)}-${p.slice(6)}`;

const halfUp = arr => arr.map(n=>Math.ceil(n/2));

const underscored = s => s.replace(/ /g,'_');

const adults = users => users.filter(u=>u.age>18).map(u=>u.name);

const stats = arr => `Min: ${Math.min(...arr)}, Max: ${Math.max(...arr)}, Count: ${arr.length}`;