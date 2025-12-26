"use strict";
$(document).ready( () => {  

    $("#new_game").click( () => {
        // clear any previous data from the page
        $("#result").text( "" );
        $("#score1").val( "0" );  
        $("#score2").val( "0" );
        $("#die").val( "0" );
        $("#total").val( "0" );
        

        game.reset().start( $("#player1").val(), $("#player2").val() );
        
        if (game.isValid) {

            $("#turn").removeClass("hide");
            $("#current").text( game.currentPlayer.name );
            $("#roll").focus();
        } else {

            $("#turn").addClass("hide");
            alert("Please enter two player names.");
            $("#player1").focus();
        }
    }); // end click()
    
    $("#roll").click( () => {

        game.currentPlayer.takeTurn();
        $("#die").val(game.currentPlayer.roll);
        
        if(game.currentPlayer.isBust){
            $("#total").val("0");
            game.changePlayer();
            $("#current").text(game.currentPlayer.name);
        }
        else{
            $("#total").val(game.currentPlayer.turn);
        }

        $("#roll").focus();
        
    }); 
    $("#hold").click( () => {
 
        game.hold( $("#score1"), $("#score2") );
        let winner = game.checkWinner();
    
        if(winner === "none"){
            $("#die").val("0");
            $("#total").val("0");
            game.changePlayer();
            $("#current").text(game.currentPlayer.name);
            $("#roll").focus();
        }
        else{
            $("#turn").addClass("hide");
            alert(winner + " wins!");
        }
        
    }); 

    $("#player1").focus();
}); 