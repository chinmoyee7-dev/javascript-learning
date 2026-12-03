function rockPapergame(){
    console.log( "Getting Started with Rock,Paper and Scissors game"); 
     const userChoiceprompt = prompt("Enter rock,paper,scissor");
    let userChoice = userChoiceprompt.toLowerCase();

    let computerChoice;

    const randomNumber= Math.floor(Math.random()*3)+1;

    switch(randomNumber){
        case 1:
            computerChoice="rock";
            break;
        case 2:
            computerChoice="paper";
            break;
           case 3:
            computerChoice="scissor";
            break;     
    }


    console.log("user selected", userChoice);
    console.log("computer choice", computerChoice);


    if((userChoice==="rock"&& computerChoice==="scissor")||
        (userChoice==="paper"&& computerChoice==="rock")||
        (userChoice==="scissor"&& computerChoice==="paper")){
            console.log("you win yayy!!")
        } 
        else if(userChoice=== computerChoice){
            console.log("the game is a tie")
        }
        else if((userChoice==="rock"&& computerChoice==="paper")||
        (userChoice==="paper"&& computerChoice==="scissor")||
        (userChoice==="scissor"&& computerChoice==="rock")

        ){
            console.log("oh ho...computer wins!!")
        }
        else {
            console.log("pease check the input,we didnot understand")
        }


        const playAgainprompt=prompt("do you want to play again?(yes/no)")
        const playAgain= playAgainprompt? playAgainprompt.toLowerCase():
        "no";


        if( playAgain==="yes"){
            rockPapergame();
        }
        else {
            console.log("thanks for playing see you next time")
        }
    

    }
rockPapergame();