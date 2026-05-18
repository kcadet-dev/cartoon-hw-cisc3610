var canvas = document.getElementById("myCanvas");
var ctx = canvas.getContext("2d");

// sky colored background
ctx.fillStyle = "#87CEEB"; 
ctx.fillRect(0, 0, 800, 500);

// the sun
ctx.beginPath();
ctx.arc(120, 120, 55, 0, Math.PI * 2);
ctx.fillStyle = "#FFD700"; // gold
ctx.fill();

// the grass
ctx.fillStyle = "green";
ctx.fillRect(0, 350, 800, 150);

// barn body
ctx.fillStyle = "#B22222"; // barn red
ctx.fillRect(280, 220, 240, 140);

// barn roof
ctx.beginPath();
ctx.moveTo(260, 220);
ctx.lineTo(400, 140);
ctx.lineTo(540, 220);
ctx.closePath();
ctx.fillStyle = "#8B0000";
ctx.fill();
ctx.stroke();

// barn door
ctx.fillStyle = "#5C4033";
ctx.fillRect(370, 280, 60, 80);

// barn windows
ctx.fillStyle = "white";
ctx.fillRect(320, 250, 30, 30);

ctx.fillStyle = "white";
ctx.fillRect(450, 250, 30, 30);

// hay bales using for loop and translate
ctx.fillStyle = "#DAA520";
for (let i = 0; i < 3; i++) {
    ctx.save();
    ctx.translate(600 + i * 40, 320);
    ctx.fillRect(0, 0, 30, 20);
    ctx.restore();
}


// caption
ctx.fillStyle = "black";
ctx.font = "24px Arial";
ctx.fillText("Early bird gets the worm!", 230, 40);


// fence using for loop and translate
ctx.fillStyle = "#DEB887"; 

for(let i = 0; i < 20; i++) {
    ctx.save();
    ctx.translate(i * 40, 330);
    ctx.fillRect(0, 0, 15, 40);
    ctx.restore();
}


// fence rails
ctx.fillStyle = "#C68642";
ctx.fillRect(0, 340, 800, 8);
ctx.fillRect(0, 355, 800, 8);