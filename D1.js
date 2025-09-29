/*
REGOLE
- Tutte le risposte devono essere scritte in JavaScript
- Puoi usare Google / StackOverflow ma solo quanto ritieni di aver bisogno di qualcosa che non è stato spiegato a lezione
- Puoi testare il tuo codice in un file separato, o de-commentando un esercizio alla volta
- Per visualizzare l'output, lancia il file HTML a cui è collegato e apri la console dagli strumenti di sviluppo del browser. 
- Utilizza dei console.log() per testare le tue variabili e/o i risultati delle espressioni che stai creando.
*/

/* ESERCIZIO 1
 Elenca e descrivi i principali datatype in JavaScript. Prova a spiegarli come se volessi farli comprendere a un bambino.

 */

/* 
Most common datatype we learnt today are:
1- STRINGS: Text of characters (can be only followed not start for number)
2- NUMBER: Giving a certain mathematical value to a Datatype 
3- BOOLEAN: Representing true or false datatype
4- NULL: Representing the absence of a data type
5- UNDEFINED: a variant defined without any data type, yet. 
 */

/* ESERCIZIO 2
 Crea una variable chiamata "myName" e assegna ad essa il tuo nome, sotto forma di stringa.
*/

let myname = "Lorenzo" /* Keyword=let -- Identifiers myname -- Variable name= Lorenzo  */
const myteam = "Ac Milan"
/* ESERCIZIO 3
 Scrivi il codice necessario ad effettuare un addizione (una somma) dei numeri 12 e 20.
*/
let sum = 12 + 20
let sum1 = 15
console.log(sum + sum1)

/* number datatype are able to do sum and other Math operations in a single variable and use it to do math with other variants  */

/* ESERCIZIO 4
 Crea una variable di nome "x" e assegna ad essa il numero 12.
*/
let x = 12
/* I created a variable named x with 12 value */

/* ESERCIZIO 5
  Riassegna un nuovo valore alla variabile "myName" già esistente: il tuo cognome.
  Dimostra l'impossibilità di riassegnare un valore ad una variabile dichiarata con il costrutto const.
*/
myname = "Pellegrini"
/* let myteam = "Juve" */
/* I can add a new string to let variable called myname as I just did without adding LET. I can't change the constant const as I tried, t gave me error inside the JS file */

/* ESERCIZIO 6
 Esegui una sottrazione tra i numeri 4 e la variable "x" appena dichiarata (che contiene il numero 12).
*/
let y = 4
console.log (y - x)
/* Subtracted 4 to 12 through the console.log(y-x) */

/* ESERCIZIO 7
 Crea due variabili: "name1" e "name2". Assegna a name1 la stringa "john", e assegna a name2 la stringa "John" (con la J maiuscola!).
 Verifica che name1 sia diversa da name2 (suggerimento: è la stessa cosa di verificare che la loro uguaglianza sia falsa).
 EXTRA: verifica che la loro uguaglianza diventi true se entrambe vengono trasformate in lowercase (senza cambiare il valore di name2!).
*/
let name1 = "john"
let name2 = "John"
console.log (name1 !== name2)
console.log (name1 === name2)
console.log (name1.toLowerCase === name2.toLowerCase)
console.log (name1.toUpperCase === name2.toUpperCase)
/* I just created two different strings, same name but different case letter. As I could check with console.log (name1 !== name2) console.log (name1 === name2) for JS those 2 strings are different and not equal. 
EXTRA: I found on Internet the operation command toUpperCase and toLowerCase, which added at the string name can change the result of the question name1=name2, moving it to true instead of false. */