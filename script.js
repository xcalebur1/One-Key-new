const player = document.getElementById("player");
const obstacle = document.getElementById("obstacle");
const scoreText = document.getElementById("score");
const message = document.getElementById("message");


let playerY = 40;
let velocity = 0;

let gravity = 0.8;
let jumpPower = 12;

let obstacleX = 800;

let score = 0;

let gameStarted = false;
let gameOver = false;



document.addEventListener("keydown", function(event){

    if(event.code === "Space"){


        if(!gameStarted){

            startGame();

        }
        else if(gameOver){

            restartGame();

        }
        else{

            jump();

        }

    }

});



function startGame(){

    gameStarted = true;
    message.style.display = "none";

    gameLoop();

}



function jump(){

    velocity = jumpPower;

}



function gameLoop(){


    if(gameOver) return;



    // player physics

    velocity -= gravity;

    playerY += velocity;


    if(playerY < 40){

        playerY = 40;
        velocity = 0;

    }


    player.style.bottom = playerY + "px";



    // obstacle movement

    obstacleX -= 6;


    if(obstacleX < -50){

        obstacleX = 800;

        score++;

        scoreText.innerHTML = "Score: " + score;

    }


    obstacle.style.left = obstacleX + "px";



    // collision detection


    let playerBox = player.getBoundingClientRect();
    let obstacleBox = obstacle.getBoundingClientRect();



    if(

        playerBox.left < obstacleBox.right &&
        playerBox.right > obstacleBox.left &&
        playerBox.top < obstacleBox.bottom &&
        playerBox.bottom > obstacleBox.top

    ){

        endGame();

    }



    requestAnimationFrame(gameLoop);

}





function endGame(){

    gameOver = true;

    message.style.display = "block";

    message.innerHTML = 
    "GAME OVER<br>Press SPACE";

}




function restartGame(){

    score = 0;

    scoreText.innerHTML = "Score: 0";


    obstacleX = 800;


    playerY = 40;

    velocity = 0;


    gameOver = false;


    message.style.display = "none";


    gameLoop();

}
