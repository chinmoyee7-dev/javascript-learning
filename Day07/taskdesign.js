const MIN_NUMBER =1;
const MAX_NUMBER=10;




function startSecretgame(){
    const secretNumber = Math.floor(Math.random() * 10) + 1;
    let attempts =0;
    let guess = null;

    console.log("Welcome to the number guessing number");
    console.log("enter your nunber to guess the number from 1 to 10");

    while(guess !== secretNumber){
        const guessprompt= prompt("enter the number again");
        guess=parseInt(guessprompt);

        if(NaN||guess<MIN_NUMBER||guess>MAX_NUMBER){
            console.log('enter a valid number ${MIN_NUMBER} and ${MAX_NUMBER}`');
            continue;
        }
        attempts++
        if(guess>secretNumber){
            console.log("oh no too high from the secret number")
        }
        else if(guess<secretNumber){
            console.log("oh noo too low from the secret number")
        }
        else{
            console.log(
              `🎉 Congrats! You guessed the number in ${attempts} attempts.`,
            );
        }
    }


    const playAgainprompt = prompt("do you want to play again?(yes/no)");
    const playAgain = playAgainprompt ? playAgainprompt.toLowerCase() : "no";

    if (playAgain === "yes") {
      rockPapergame();
    } else {
      console.log("thanks for playing see you next time");
    }

}

startSecretgame();