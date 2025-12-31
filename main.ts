input.onButtonPressed(Button.A, function () {
    bird.change(LedSpriteProperty.Y, -1)
})
input.onButtonPressed(Button.B, function () {
    bird.change(LedSpriteProperty.Y, 1)
})
let empty = 0
let bird: game.LedSprite = null
let ticks = 0
let index = 0
let obstacle: game.LedSprite[] = []
bird = game.createSprite(0, 2)
bird.set(LedSpriteProperty.Blink, 350)
game.setScore(0)
basic.forever(function () {
    while (obstacle.length > 0 && obstacle[0].get(LedSpriteProperty.X) == 0) {
        obstacle.removeAt(0).delete()
    }
    for (let obstacle_2 of obstacle) {
        obstacle_2.change(LedSpriteProperty.X, -1)
    }
    if (ticks % 3 == 0) {
        empty = randint(0, 4)
        for (let index = 0; index <= 4; index++) {
            if (index != empty) {
                obstacle.push(game.createSprite(4, index))
            }
        }
    }
    ticks += 1
    basic.pause(1000)
    if (ticks % 4 == 0) {
        game.addScore(1)
    }
    for (let obstacle_2 of obstacle) {
        if (obstacle_2.get(LedSpriteProperty.X) == bird.get(LedSpriteProperty.X) && obstacle_2.get(LedSpriteProperty.Y) == bird.get(LedSpriteProperty.Y)) {
            game.gameOver()
        }
    }
})
