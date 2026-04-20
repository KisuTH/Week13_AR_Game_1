// @input SceneObject playerObject
// @input float attackRange = 15.0

// Setup the listener ONLY ONCE for the whole game
if (!global.zombieArmy) {
    global.zombieArmy = [];

    script.createEvent("OnStartEvent").bind(function () {
        if (global.behaviorSystem) {
            global.behaviorSystem.addCustomTriggerResponse("player_swung_sword", function () {

                // Loop backwards through the master list
                for (var i = global.zombieArmy.length - 1; i >= 0; i--) {
                    var zData = global.zombieArmy[i];

                    // Safety check: Skip if this zombie is already dead
                    if (!zData || !zData.obj) {
                        global.zombieArmy.splice(i, 1);
                        continue;
                    }

                    var playerPos = zData.player.getTransform().getWorldPosition();
                    var zombiePos = zData.obj.getTransform().getWorldPosition();
                    var distance = zombiePos.distance(playerPos);

                    // a zombie is close enough, destroys
                    if (distance <= zData.range) {
                        global.behaviorSystem.sendCustomTrigger("enemy_died");
                        zData.obj.destroy();
                        global.zombieArmy.splice(i, 1); // Remove from master list
                    }
                }
            });
        }
    });
}

// Every time a new zombie spawns, it adds itself to the master list
script.createEvent("OnStartEvent").bind(function () {
    global.zombieArmy.push({
        obj: script.getSceneObject(),
        player: script.playerObject,
        range: script.attackRange
    });
});

// Make the zombie look at the player
script.createEvent("UpdateEvent").bind(function () {
    if (!script.getSceneObject() || !script.playerObject) return;

    var playerPos = script.playerObject.getTransform().getWorldPosition();
    var zombiePos = script.getTransform().getWorldPosition();

    // Change to zombiePos.sub(playerPos) if your zombie is moonwalking T_T
    var forwardDir = playerPos.sub(zombiePos);
    forwardDir.y = 0;

    if (forwardDir.lengthSquared > 0.001) {
        forwardDir = forwardDir.normalize();
        var newRotation = quat.lookAt(forwardDir, vec3.up());
        script.getTransform().setWorldRotation(newRotation);
    }
});