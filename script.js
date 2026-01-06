var guessnumber=document.getElementById("guessnumber");
var output=document.getElementById("output");
var score=document.getElementById("score");
var currentscore=10;

function checknumber(){
    var guess=guessnumber.value;
    var randomnumber=Math.floor(Math.random()*10+1);
    if(guess==randomnumber){
        output.textContent="Congratulations You Guessed the Right Answer!";
        alert("You Won The Game");
        currentscore=currentscore+1
        score.textContent="Your Score:"+currentscore;
    }
    else if (  currentscore=currentscore-1) {
      
        score.textContent="Your Score:"+currentscore
        output.textContent=" Youe Answer is Wrong ! " + " Try Again ! " + " The Correcet Number Was : "+ randomnumber;
        output.style.color="darkblue";
    }
    else if(currentscore==0){
        alert("Game Over! The Correct Numebr was :"+ randomnumber);
    }
}