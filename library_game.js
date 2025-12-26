"use strict";
const game = {
    player1: new Pig(),  
    player2: new Pig(), 
    currentPlayer: null, 
    get isValid() {
        if ( this.player1.name === "" || this.player2.name === "" ) {
            return false;
        } else { 
            return true; 
        }
    },
	start(name1, name2) {
        this.player1.name = name1;
        this.player2.name = name2;
        this.currentPlayer = this.player1;
        return this;
    },
    reset() {
    
        this.player1.reset();
        this.player2.reset();
        return this;
        
    },
    changePlayer() {
        if(this.currentPlayer == this.player1){
            this.currentPlayer = this.player2
        }
        else {
            this.currentPlayer = this.player1;
        }
    },
    hold( score1, score2 ) {
        this.currentPlayer.hold();

        if (this.currentPlayer == this.player1){
            score1.val(this.currentPlayer.total);
        }
        else {
            score2.val(this.currentPlayer.total);
        }
        
    },
    checkWinner() {

        if(this.player1.total > 51){
            return this.player1;
        }
        else if(this.player2.total > 99){
            return this.player2.name;
        }
        else {
            return "none";
        }
}};