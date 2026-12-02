/* 
    TO-DO: Build the Character object constructor. 
    This object will be created using the form input values (done later in battle.js). 
    Your Character must include:

    ----------------------------------------------------
    PROPERTIES
    ----------------------------------------------------
    - Character name
    - Character level
    - Character HP (converted to Number)
    - Selected ability
    - Character image URL

    ----------------------------------------------------
    METHODS  
    ----------------------------------------------------

    fight(opp):
        - Given an opponent object as argument. 
        - Randomly deal between 10–20 damage.
        - Subtract the damage from the opponent’s HP.
        - If the opponent's HP goes below 0, update their HP to 0.
        - Return the damage dealt.

    useAbility(opp):
    
        - Given an opponent object as argument. 
        - Handle each ability as described below:
            • Power Strike → deal 30–50 damage.
            • Quick Shot   → deal 15–25 damage.
            • Mega Heal    → heal self 30–45 HP (max 100 HP).
            • Arcane Burst → deal 10–50 damage.
            • DEFAULT      → deal 10–20 damage.
        - For all damaging abilities, reduce the opponent’s HP and prevent opponent's HP from dropping below 0.
        - Return the damage or heal amount.

    heal():
        - Restore 10–20 self HP (max 100 HP).
        - Return the amount healed.

    run():
        - Return true with 60% probability, false otherwise.
*/

function Character(name, level, health, ability,img){
    this.name = name;
    this.level = level;
    this.health = Number(health);
    this.ability = ability
    this.img = img;

    this.fight = function(opp){
        var damage = Math.floor(Math.random() * 11) + 10;

        opp.health = opp.health - damage;

        if(opp.health <= 0){
            opp.health = 0;
        }

        return damage;
    }
    this.useAbility = function(opp){
        var damage=0;
        var powerstrike = Math.floor(Math.random() * 21) + 30;
        var quickshot = Math.floor(Math.random() * 11) + 15;
        var megaheal = Math.floor(Math.random() * 16) + 30;
        var arcaneburst = Math.floor(Math.random() * 41) + 10;
        
        
        if(this.ability == "Power Strike"){damage = powerstrike}
        else if(this.ability == "Quick Shot"){damage = quickshot}
        else if(this.ability == "Mega Heal"){
             var hp = megaheal;
             var oldHealth = this.health;
             this.health = Math.min(100, this.health + hp);
             return this.health - oldHealth;
            }
        else if(this.ability == "Arcane Burst"){damage = arcaneburst}
        else {damage = Math.floor(Math.random() * 11) + 10};

        opp.health = opp.health - damage;

        if(opp.health <= 0){
            opp.health = 0;
        }

        return damage;
        
    }
    this.heal = function (){
    let amount = Math.floor(Math.random() * 11) + 10;
    var oldHealth = this.health;

    this.health = Math.min(this.health + amount, 100);

    return this.health - oldHealth;
    };

    this.run = function (){
        if (Math.random()< 0.6){
            return true; 

        } else {
            return false; 
        }
    
    };


}
