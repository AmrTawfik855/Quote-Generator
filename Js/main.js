var quotes = [

    { 
        quote: ' "Do not take life too seriously. You will not get out alive." ',
        author: '--Elbert Hubbard',
    },
    {
        quote : ' "The best revenge is massive success." ', 
        author:'--Frank Sinatra',
    },
    {
        quote : ' "Resentment is like drinking poison and waiting for your enemies to die." ',
        author:'--Nelson Mandela',
    },
    {
        quote : ' "You miss 100% of the shots you dont take." ',
        author:'--Wayne Gretzy',
    },
    {
        quote : ' "Its not what happens to you, but how you react to it that matters." ',
        author:'--Epictetus',
    },
    {
        quote : ' "You only live once, but if you do it right, once is enough." ',
        author:'--Mae West',
    },
    {
        quote : ' "If you tell the truth, you dont have to remember anything." ',
        author:'--Mark Twain',
    },
    {
        quote : ' "We accept the love we think we deserve." ',
        author:'--Stephen Chbosky',
    },
    {
        quote : ' "Without music, life would be a mistake." ',
        author:'--Friedrich Nietzsche',
    },
    {
        quote : ' "Be yourself; everyone else is already taken." ',
        author:'--Oscar Wilde',
    },

];


function getQuote(){

    var randomIndex = Math.trunc(Math.random() * quotes.length);
    var randomQuote = quotes[randomIndex];
    
    document.getElementById('quote').innerHTML = randomQuote.quote;
    document.getElementById('author').innerHTML = randomQuote.author;
}

