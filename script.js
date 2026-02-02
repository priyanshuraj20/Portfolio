const texts = [
  "Full Stack Web Developer",
  "Building modern & scalable web applications",
  "Turning ideas into reality "
];

let line = 0;
let char = 0;
let output = "";

function typeLines() {
  if (line >= texts.length) return;
  output += texts[line][char];
  document.getElementById("typing").innerHTML = output;

  char++;

  if (char === texts[line].length) {
    output += "<br>"; 
    line++;
    char = 0;
    setTimeout(typeLines, 600);
  } else {
    setTimeout(typeLines, 80);
  }
}

typeLines();

