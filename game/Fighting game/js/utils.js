function rectangularCollision({retangle1,retangle2}) {
    return (
        retangle1.attackBox.position.x + retangle1.attackBox.width >= 
            retangle2.position.x 
        && retangle1.attackBox.position.x <= 
            retangle2.position.x + retangle2.width 
        && retangle1.attackBox.position.y + retangle1.attackBox.height >= 
            retangle2.position.y
        && retangle1.attackBox.position.y <= 
            retangle2.position.y + retangle2.height 
    )
}
function determinewinner({player, enemy, timerid}) {
    clearTimeout(timerid)
    document.querySelector('#displayText').style.display = 'flex'
    if (player.health === enemy.health ){
        document.querySelector('#displayText').innerHTML = 'Tie'
        }else if (player.health > enemy.health) {
        document.querySelector('#displayText').innerHTML = 'Player 1 Wins'
        }else if (player.health < enemy.health) {
        document.querySelector('#displayText').innerHTML = 'Player 2 Wins'
        }
}

let timer = 60
let timerid
function decreaseTimer() {
    if (timer > 0) {
        timerid = setTimeout(decreaseTimer, 1000)
        timer--
        document.querySelector('#timer').innerHTML = timer
    }
    if (timer === 0) {
        determinewinner({player, enemy, timerid})
    }
}