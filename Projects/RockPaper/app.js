let user1Score = 0
let sysScore = 0

const choices = document.querySelectorAll(".choice")
const msg = document.querySelector("#msg")
const userScorePara = document.querySelector("#user-score")
const sysScorePara = document.querySelector("#system-score")
const resetBtn = document.querySelector("#reset-btn")

const genSysChoice = () => {
    const options = ["rock", "paper", "scissor"]
    const randIdx = Math.floor(Math.random() * 3)
    return options[randIdx]
}

const drawGame = () => {
    msg.innerText = "Game was draw. Play again"
    msg.style.backgroundColor = "blue"
}

const showWinner = (user1Win, user1Choice, sysChoice) => {
    if (user1Win) {
        user1Score++
        userScorePara.innerText = user1Score
        msg.innerText = `You win! Your ${user1Choice} beats ${sysChoice}`
        msg.style.backgroundColor = "blueviolet"
    } else {
        sysScore++
        sysScorePara.innerText = sysScore
        msg.innerText = `You lose! ${sysChoice} beats your ${user1Choice}`
        msg.style.backgroundColor = "red"
    }
}

const playGame = (user1Choice) => {
    // Generate system choice
    const sysChoice = genSysChoice()

    if (user1Choice === sysChoice) {
        drawGame()
    }
    else {
        let user1Win = true
        if (user1Choice == "rock") {
            // scissor, paper
            user1Win = sysChoice === "paper" ? false : true
            // if (sysChoice === "paper") {
            //     user1Win = false
            // } else {
            //     user1Win = true
            // }
        } else if (user1Choice === "paper") {
            // rock, scissor
            user1Win = sysChoice === "scissor" ? false : true
        } else {
            // rock, paper
            user1Win = sysChoice === "rock" ? false : true
        }
        showWinner(user1Win, user1Choice, sysChoice)
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const user1Choice = choice.getAttribute("id")
        playGame(user1Choice)
    })
})

const resetGame = () => {
    let user1Score = 0
    let sysScore = 0
    userScorePara.innerText = user1Score;
    sysScorePara.innerText = sysScore;
    msg.innerText = "Game reset. Start playing!";
    msg.style.backgroundColor = "gray";
}

resetBtn.addEventListener("click", resetGame)

