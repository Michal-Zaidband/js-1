

let playAgain = true;

while (playAgain) {

    let secret = Math.floor(Math.random() * 20) + 1;
    let guess = 0;
    let count = 0;

    while (guess !== secret) {

        let answer = prompt("נחשי מספר בין 1 ל-20");

        if (answer === null) {
            break;
        }

        guess = Number(answer);
        count++;

        if (guess < secret) {
            alert("נמוך מדי");
        }
        else if (guess > secret) {
            alert("גבוה מדי");
        }
    }

    if (guess === secret) {
        let message;

        if (count <= 3) {
            message = "מדהים!";
        }
        else if (count <= 6) {
            message = "יפה מאוד";
        }
        else {
            message = "אפשר לשפר";
        }

        let result = message + " ניחשת אחרי " + count + " ניסיונות";

        alert(result);
        console.log(result);
    }

    else {
        playAgain = false;
    }

    if (playAgain) {
        playAgain = confirm("לשחק שוב?");
    }
}
