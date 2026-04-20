// @input Component.ScriptComponent characterController
// @input SceneObject startScreen
// @input SceneObject gameHUD
// @input SceneObject endScreen
// @input Component.Text timerText
// @input Component.Text scoreText
// @input Component.Text finalScoreText

var timeLeft = 7;
var score = 0;
var isPlaying = false;

script.createEvent("OnStartEvent").bind(function () {
    // Set UI state
    if (script.startScreen) script.startScreen.enabled = true;
    if (script.gameHUD) script.gameHUD.enabled = false;
    if (script.endScreen) script.endScreen.enabled = false;
    if (script.characterController) script.characterController.enabled = false;

    if (global.behaviorSystem) {

        // Listen for the Play Button
        global.behaviorSystem.addCustomTriggerResponse("start_game", function () {
            if (script.startScreen) script.startScreen.enabled = false;
            if (script.gameHUD) script.gameHUD.enabled = true;
            if (script.characterController) script.characterController.enabled = true;
            isPlaying = true;
        });

        // Listen for the Zombie dying
        global.behaviorSystem.addCustomTriggerResponse("enemy_died", function () {
            if (!isPlaying) return;
            score += 100;
            if (script.scoreText) script.scoreText.text = "Score: " + score;
        });
    }
});

// Main Timer Loop
script.createEvent("UpdateEvent").bind(function () {
    if (!isPlaying) return;

    if (timeLeft > 0) {
        timeLeft -= getDeltaTime();
        if (script.timerText) script.timerText.text = "Time: " + Math.ceil(timeLeft);
    } else {
        endGame();
    }
});

function endGame() {
    isPlaying = false;
    if (script.gameHUD) script.gameHUD.enabled = false;
    if (script.characterController) script.characterController.enabled = false;
    if (script.endScreen) script.endScreen.enabled = true;
    if (script.finalScoreText) script.finalScoreText.text = "Final Score: " + score;
}