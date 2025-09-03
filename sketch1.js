let bg;
let sound;
let yoff = 0;
let particles = []; // Array to hold all particles
let circleColor;
let animating = true;
let value = 0;
let n =400;  
let shapeVertices = [];

function preload (){
  bg = loadImage ('assets/b82367f9e46fb1afe670056e86335287.jpg');
  sound = loadSound ('assets/angel-awaken-pad-29142.mp3');
}

function setup() {
	const c = createCanvas(400, 400);
  c.parent('sketch1');  // attach canvas inside the <div id="sketch">

    // ADD: initialize circle color
  circleColor = color(255, 165, 0, 200);

  // ADD: bind event for random color button
  document.getElementById('random-circle-color').addEventListener('click', () => {
    circleColor = color(random(255), random(255), random(255), 200);
  });
  // ADD: volume slider hookup
const vol = document.getElementById('vol');
const volVal = document.getElementById('volVal');
sound.setVolume(parseFloat(vol.value));
volVal.textContent = parseFloat(vol.value).toFixed(2);

vol.addEventListener('input', () => {
const v = parseFloat(vol.value);
sound.setVolume(v);
volVal.textContent = v.toFixed(2);
});
// ADD: play/stop button
document.getElementById('toggle-sound').addEventListener('click', () => {
if (!sound.isPlaying()) {
sound.play();
sound.setLoop(true);
} else {
sound.stop();
}
});

let animBtn = createButton('Pause animation');
animBtn.position(330, 330); 
animBtn.parent('sketch1'); 

animBtn.addClass('anim-btn');

animBtn.mousePressed(() => {
  animating = !animating;
  animBtn.html(animating ? 'Pause animation' : 'Play animation');
});

}



class Particle {
  constructor() {
    this.x = random(width);
    this.y = 0;
    this.vy = random(1, 3); // random downward velocity
    this.alpha = 120; // full opacity
  }

  update() {
    this.vy+=1
    this.y += this.vy; // move the particle upward
    this.alpha -= 5; // fade out 
  }

  show() {
    noStroke();
    fill(0, 10, 90, this.alpha);
    ellipse(this.x, this.y, 2, 25);
  }

  isFinished() {
    return this.alpha <= 10; // Particle is finished when it's fully transparent
  }
}

function draw() {
  clear ();
  push();
  // n--;
  if (animating){
    n--;
  }
  if (n < 0) {
    n = 400;
  }
  translate(width / 2, n);
	rotate (PI/2 *-1);

	stroke('black');
   // Two parameters means grayscale with transparency
  fill(circleColor);  // white with 10% transparency
	strokeWeight(.3);

	let da = PI / 500;
	let dx = 0.05;

	let xoff = 0;


shapeVertices = []; // clear previous frame's shape

beginShape();
for (let a = 0; a <= PI; a += da) {
  let n = noise(xoff, yoff);
  let r = sin(2 * a) * map(n, 0, 1.5, 80, 300);
  let x = r * cos(a);
  let y = r * sin(a);

  // Save vertex (in transformed space)
  shapeVertices.push([x + width / 2, y + n]);  // Adjust for canvas translation

  if (a < PI) {
    xoff += dx;
  } else {
    xoff -= dx;
  }

  vertex(x, y);
}
endShape();


	yoff += 0.09;
  pop();
  // add a new particle to the system every frame
  for (let n = 0; n<3; n ++){
    particles.push(new Particle());
  }

  // loop through each particle in reverse order
  for (let i = particles.length - 1; i >= 5; i--) {
    particles[i].update(); // update the particle's position
    particles[i].show(); // display the particle

    // remove the particle from the array if it's finished
    if (particles[i].isFinished()) {
      particles.splice(i, 1);
    }
  }
   // Border around canvas
noFill();
stroke(0);       // black border 
strokeWeight(15);   // thickness
rect(0, 0, width, height);

}

// function mousePressed() {
//   // Update the grayscale value.
//   // value += 50;
//   // n--;
//   if (animating){
//     animating = false;
//   } else {
//     animating = true;
//   }
// }