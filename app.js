let randomNumber = Math.floor(Math.random() * 90) + 10;

console.log("Computer Number:", randomNumber);


let display = document.getElementById("display");

let buttons = document.querySelectorAll(".num");

let checkBtn = document.getElementById("check");

let scoreText = document.querySelector(".score p");


let userInput = "";


function speak(text){

    let speech = new SpeechSynthesisUtterance(text);

    speech.rate = 1;
    speech.pitch = 1;

    window.speechSynthesis.speak(speech);

}



buttons.forEach(function(button){

    button.addEventListener("click",function(){


        if(userInput.length < 2){

            userInput += button.innerText;

            display.value = userInput;

        }


    });


});




checkBtn.addEventListener("click",function(){


    if(userInput == ""){

        scoreText.innerText = "Enter Number";

        speak("Enter Number");

        return;

    }



    let userNumber = Number(userInput);


    console.log("Your Number:",userNumber);



    if(userNumber === randomNumber){


        scoreText.innerText = " CORRECT!";

        speak("Correct");


        randomNumber = Math.floor(Math.random()*90)+10;


        console.log("New Number:",randomNumber);


    }



    else if(userNumber < randomNumber){


        scoreText.innerText = "HIGHER";

        speak("Higher");


    }



    else{


        scoreText.innerText = " LOWER";

        speak("Lower");


    }



    userInput = "";

    display.value = "";


});