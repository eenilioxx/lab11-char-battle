/* Character objects */
let playerChar = null;
let oppChar = null;

/* Track whose turn it is */
let isPlayerTurn = true;



/* Battle button event */
document.getElementById('char-form').addEventListener('submit', function(e) {
  /* Prevent form from submitting normally */
  e.preventDefault();

  /* Switch from builder screen to battle screen */
  builderSection.classList.add('hidden');
  header.innerHTML = "<h1>Battle</h1><p class='subtitle'>Use the buttons to control your character.</p>";
  battleSection.classList.remove('hidden');
  enableButtons(true);

  /*
      TO-DO: Instantiate both Character objects using the form inputs.
             - Use Character 1 form inputs to create the player's Character.
             - Use Character 2 form inputs to create the opponent's Character.

             Then update the battle UI using each Character’s properties:
             - Set the player’s name, level, and image.
             - Set the opponent’s name, level, and image.
             - Call updatePlayerHP() and updateOppHP() to initialize their HP bars.

             Finally:
             - Update the messageBox with a “Battle start!” message that includes
               both character names and states that the player attacks first.

            ** All necessary DOM elements have already been selected for you in elements.js.**
            ** Do NOT use document.getElementById() or other selectors in this file. Just use the provided variables. **

  */

  playerChar = new Character(c1Name.value, c1Level.value, c1HP.value, c1Ability.value, c1Img.value);

  oppChar = new Character(c2Name.value, c2Level.value, c2HP.value, c2Ability.value, c2Img.value);

  playerNameEl.textContent = playerChar.name;
  playerLevelEl.textContent = playerChar.level;
  playerImg.src = playerChar.img;

  oppNameEl.textContent = oppChar.name;
  oppLevelEl.textContent = oppChar.level;
  oppImg.src = oppChar.img;

  updatePlayerHP();
  updateOppHP();

  messageBox.textContent = "Battle start! " + playerChar.name + " vs " + oppChar.name + ". " + playerChar.name + " attacks first!";

});



/* enableButtons: Enable or disable menu buttons */
function enableButtons(enable) {
    fightBtn.disabled = !enable;
    abilityBtn.disabled = !enable;
    healBtn.disabled = !enable;
    runBtn.disabled = !enable;
}

/* Disable battle buttons until the battle begins */
enableButtons(false);



/* updatePlayerHP: Updates the player's HP bar based on current HP */
function updatePlayerHP() {
  /*
      TO-DO: Replace ? with the appropriate property for player's current HP.
  */
  const pct = Math.max(0, Math.min(100, (playerChar.health / 100) * 100));
  playerHPBar.style.width = pct + "%";
}


/* updateOppHP: Updates the opponent's HP bar based on current HP */
function updateOppHP() {
  /*
      TO-DO: Replace ? with the appropriate property for opponent's current HP.
  */
  const pct = Math.max(0, Math.min(100, (oppChar.health / 100) * 100));
  oppHPBar.style.width = pct + "%";
}



/* endTurnIfGameOver: Checks for zero HP and ends the battle if needed. */
function endTurnIfGameOver() {
  /*
      TO-DO: Check if either character’s HP is 0 or below.
             - Determine the winner.
             - Update the messageBox with “Game Over — <winner> wins!”
             - Disable all battle buttons using enableButtons(false)
             - Return true if the game has ended; otherwise return false.
  */

  if (playerChar.health <= 0) {
    messageBox.textContent = "Game Over — " + oppChar.name + " wins!";
    enableButtons(false);
    return true;
  }
  else if (oppChar.health <= 0) {
    messageBox.textContent = "Game Over — " + playerChar.name + " wins!";
    enableButtons(false);
    return true;
  }
  else {
    return false;
  }

}



/* fightBtn: Perform a basic attack when clicked */
fightBtn.addEventListener('click', function() {
  if (isPlayerTurn) {
    /*
        TO-DO: Call appropriate method for player and store damage.
               Update the messageBox to show the attack and damage dealt.
               Update the opponent’s HP bar.
    */

    var damage = playerChar.fight(oppChar);

    messageBox.textContent = playerChar.name + " attacks and deals " + damage + " damage!";

    updateOppHP();


    if (endTurnIfGameOver()) {
        return;
    }

    isPlayerTurn = false;
    setTimeout(enemyAction, 1500);
  }
});


/* abilityBtn: Use the player's special ability */
abilityBtn.addEventListener('click', function() {
  if (isPlayerTurn) {
    /*
        TO-DO: Call appropriate method for player and store result.
               If Mega Heal: display “healed X HP”.
               Otherwise: display “dealt X damage”.
               Update both HP bars (player and opponent).
    */

    var result = playerChar.useAbility(oppChar);

    if (playerChar.ability == "Mega Heal") {
      messageBox.textContent = playerChar.name + " used " + playerChar.ability + " and healed " + result + " HP!";
    }
    else {
      messageBox.textContent = playerChar.name + " used " + playerChar.ability + " and dealt " + result + " damage!";
    }

    updatePlayerHP();
    updateOppHP();


    if (endTurnIfGameOver()) {
        return;
    }

    isPlayerTurn = false;
    setTimeout(enemyAction, 1500);
  }
});


/* healBtn: Restore HP when clicked */
healBtn.addEventListener('click', function() {
  if (isPlayerTurn) {
    /*
        TO-DO: Call appropriate method for player and store health.
               Display the amount healed in the messageBox.
               Update the player’s HP bar.
    */

    var health = playerChar.heal();

    messageBox.textContent = playerChar.name + " heals " + health + " HP!";

    updatePlayerHP();


    if (endTurnIfGameOver()) {
        return;
    }

    isPlayerTurn = false;
    setTimeout(enemyAction, 1500);
  }
});


/* runBtn: Attempt to escape the battle */
runBtn.addEventListener('click', function() {
  if (isPlayerTurn) {
    /*
        TO-DO: Call appropriate method for player and store result.
               - If run succeeds: display success message and disable all buttons.
               - If run fails: display failure message,
                               switch turn to opponent,
                               then call enemyAction().
    */

    var result = playerChar.run();

    if (result == true) {
      messageBox.textContent = playerChar.name + " successfully ran away. Battle ended.";
      enableButtons(false);
      return;
    }
    else {
      messageBox.textContent = playerChar.name + " failed to run!";
    }


    isPlayerTurn = false;
    setTimeout(enemyAction, 1500);
  }
});



/* enemyAction: Opponent turn logic */
function enemyAction() {
  const roll = Math.random();

  /*
      TO-DO: Calculate the opponent’s HP ratio (current HP / 100).
             Use it along with a random roll to choose an action:
             - If HP is low (< 35%) and roll < 55% → Heal and display the amount healed in the messageBox.
             - Else if roll < 50% → Use ability and display the amount dealt/healed in the messageBox.
             - Otherwise → Use basic attack and display the amount damaged in the messageBox.

             After performing the action:
             - Update both HP bars.
  */

  var hpRatio = oppChar.health / 100;

  if (hpRatio < 0.35 && roll < 0.55) {

    var health = oppChar.heal();

    messageBox.textContent = oppChar.name + " healed " + health + " HP!";
  }
  else if (roll < 0.50) {

    var result = oppChar.useAbility(playerChar);

    if (oppChar.ability == "Mega Heal") {
      messageBox.textContent = oppChar.name + " used " + oppChar.ability + " and healed " + result + " HP!";
    }
    else {
      messageBox.textContent = oppChar.name + " used " + oppChar.ability + " and dealt " + result + " damage!";
    }

  }
  else {

    var damage = oppChar.fight(playerChar);

    messageBox.textContent = oppChar.name + " attacks and deals " + damage + " damage!";
  }

  updatePlayerHP();
  updateOppHP();


    if (endTurnIfGameOver()) {
        return;
    }

    isPlayerTurn = true;
}