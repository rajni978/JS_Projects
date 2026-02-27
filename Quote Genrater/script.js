let quoteText = document.getElementById("quote");
let authorText = document.getElementById("author");
let Btn = document.getElementById("newQuote");


let quotes = [
     {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs"
  },
  {
    text: "Success is not final, failure is not fatal: It is the courage to continue that counts.",
    author: "Winston Churchill"
  },
  {
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt"
  },
  {
    text: "Do what you can, with what you have, where you are.",
    author: "Theodore Roosevelt"
  },
  {
  text: "Your time is limited, so don’t waste it living someone else’s life.",
  author: "Steve Jobs"
},
{
  text: "Hardships often prepare ordinary people for an extraordinary destiny.",
  author: "C.S. Lewis"
},
{
  text: "Don’t watch the clock; do what it does. Keep going.",
  author: "Sam Levenson"
},
{
  text: "It always seems impossible until it’s done.",
  author: "Nelson Mandela"
},
{
  text: "Act as if what you do makes a difference. It does.",
  author: "William James"
},
{
  text: "Success usually comes to those who are too busy to be looking for it.",
  author: "Henry David Thoreau"
},
{
  text: "Dream big and dare to fail.",
  author: "Norman Vaughan"
},
{
  text: "Quality means doing it right when no one is looking.",
  author: "Henry Ford"
},
{
  text: "The future belongs to those who believe in the beauty of their dreams.",
  author: "Eleanor Roosevelt"
},
{
  text: "Start where you are. Use what you have. Do what you can.",
  author: "Arthur Ashe"
}

];

 function generateQuote() {

    let randomIndex = Math.floor(Math.random() * quotes.length);

    let randomQuote = quotes[randomIndex];

    quoteText.innerText = randomQuote.text;
    authorText.innerText = "—" + randomQuote.author;

 }

 Btn.addEventListener("click",generateQuote);

 generateQuote();