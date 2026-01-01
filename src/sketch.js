let video;
let handPose;
let hands = [];

// --- CONFIGURATION ---
const VIDEO_W = 640;
const VIDEO_H = 480;

let CANVAS_W = window.innerWidth * 0.98;
let CANVAS_H = window.innerHeight * 0.95;

// --- ANIMATION STATE ---
let curtainWidth;
let targetCurtainWidth = 60;

// --- PUPPET STATES ---
let dog = { x: CANVAS_W*0.25, y: CANVAS_H*0.6, angle: 0, armSwing: 0, armVel: 0, mouth: 0 };
let girl = { x: CANVAS_W*0.75, y: CANVAS_H*0.6, angle: 0, armSwing: 0, armVel: 0, mouth: 0 };

function preload() {
  handPose = ml5.handPose({ flipped: true });
}

function setup() {
  createCanvas(CANVAS_W, CANVAS_H);

  video = createCapture(VIDEO);
  video.size(VIDEO_W, VIDEO_H);
  video.hide();

  handPose.detectStart(video, gotHands);
  curtainWidth = width / 2;
}

function windowResized() {
  CANVAS_W = window.innerWidth * 0.98;
  CANVAS_H = window.innerHeight * 0.95;
  resizeCanvas(CANVAS_W, CANVAS_H);
  dog.x = CANVAS_W * 0.25;
  girl.x = CANVAS_W * 0.75;
}
function getDogHandPositions() {
  return [
    { x: dog.x - 45, y: dog.y + 10 }, // left hand
    { x: dog.x + 45, y: dog.y + 10 }  // right hand
  ];
}

function getGirlHandPositions() {
  return [
    { x: girl.x - 35, y: girl.y - 10 },
    { x: girl.x + 35, y: girl.y - 10 }
  ];
}

function draw() {
  drawPastelStage();

  // 🎭 THREADS FIRST (behind puppets)
  let dogHands = getDogHandPositions();
  let girlHands = getGirlHandPositions();

  dogHands.forEach(h => drawThreads(h.x, h.y));
  girlHands.forEach(h => drawThreads(h.x, h.y));

  // 🎭 EXISTING LOGIC (unchanged)
  if (hands.length > 0) {
    for (let hand of hands) {

      if (hand.handedness === "Right") {
        updatePhysics(dog, hand);
        push();
        translate(dog.x, dog.y);
        rotate(dog.angle);
        drawDogPuppet(dog.armSwing, dog.mouth);
        pop();
      }

      if (hand.handedness === "Left") {
        updatePhysics(girl, hand);
        push();
        translate(girl.x, girl.y);
        rotate(girl.angle);
        drawGirlPuppet(girl.armSwing, girl.mouth);
        pop();
      }

  curtainWidth = lerp(curtainWidth, targetCurtainWidth, 0.03);
  drawRedCurtains(curtainWidth);
}

    }
  }

// ---------- STAGE ----------
function drawPastelStage() {
  noStroke();
  fill(255,253,240); rect(0,0,width/2,height/2);
  fill(240,255,245); rect(width/2,0,width/2,height/2);
  fill(245,245,255); rect(0,height/2,width/2,height/2);
  fill(255,245,240); rect(width/2,height/2,width/2,height/2);
  fill(255,255,255,150); ellipse(width/2,height/2,width*0.5,width*0.5);
}

function drawRedCurtains(w) {
  let curtainColor = color(160,20,20);
  let foldColor = color(120,10,10);
  let goldColor = color(212,175,55);

  fill(curtainColor); rect(0,0,w,height);
  fill(foldColor); rect(w*0.3,0,w*0.1,height); rect(w*0.7,0,w*0.1,height);
  fill(goldColor); rect(w-20,0,20,height);

  fill(curtainColor); rect(width-w,0,w,height);
  fill(foldColor); rect(width-w+w*0.3,0,w*0.1,height); rect(width-w+w*0.7,0,w*0.1,height);
  fill(goldColor); rect(width-w,0,20,height);
}

// ---------- PHYSICS ----------
function updatePhysics(puppet, hand) {
  let palm = hand.keypoints[9];
  let mappedX = map(palm.x, 0, VIDEO_W, 0, width);
  let mappedY = map(palm.y, 0, VIDEO_H, 0, height);

  let targetX = width - mappedX;
  let targetY = mappedY;

  puppet.x = lerp(puppet.x, targetX, 0.15);
  puppet.y = lerp(puppet.y, targetY, 0.15);

  let wrist = hand.keypoints[0];
  let middle = hand.keypoints[9];

  let wX = map(wrist.x, 0, VIDEO_W, 0, width);
  let wY = map(wrist.y, 0, VIDEO_H, 0, height);
  let mX = map(middle.x, 0, VIDEO_W, 0, width);
  let mY = map(middle.y, 0, VIDEO_H, 0, height);

  let angle = atan2(mY - wY, (width - mX) - (width - wX));
  puppet.angle = lerp(puppet.angle, angle + PI/2, 0.1);

  let vX = targetX - puppet.x;
  puppet.armVel += -vX * 0.05;
  puppet.armVel *= 0.9;
  puppet.armSwing = constrain((puppet.armSwing + puppet.armVel) * 0.9, -1.2, 1.2);

  let index = hand.keypoints[8];
  let thumb = hand.keypoints[4];
  let pinch = dist(index.x, index.y, thumb.x, thumb.y);

  puppet.mouth = lerp(
    puppet.mouth,
    map(pinch, 20, 100, 0, 20, true),
    0.2
  );
}
function drawThreads(x, y) {
  stroke(220);
  strokeWeight(1.1);

  let spread = 8;      // total width of thread bundle
  let count = 5;       // number of threads

  for (let i = 0; i < count; i++) {
    let offset = map(i, 0, count - 1, -spread / 2, spread / 2);
    let sway = sin(frameCount * 0.04 + i) * 1.5;

    line(
      x + offset + sway,
      0,
      x + offset,
      y
    );
  }
}

function drawDogPuppet(swing, mouthOpen) {
    // Scale up slightly for big screen
    scale(1.3);
    let fur=color(210,140,50), light=color(240,200,100), muz=color(255,255,250), out=color(80,40,10);
    stroke(out); strokeWeight(3); strokeJoin(ROUND);

    push(); fill(fur); // Ears
    push(); translate(-50,-60); rotate(swing*0.3+0.2); beginShape(); vertex(0,0); bezierVertex(-40,20,-40,80,0,100); bezierVertex(30,80,20,20,0,0); endShape(CLOSE); pop();
    push(); translate(50,-60); rotate(swing*0.3-0.2); beginShape(); vertex(0,0); bezierVertex(40,20,40,80,0,100); bezierVertex(-30,80,-20,20,0,0); endShape(CLOSE); pop(); pop();

    fill(fur); // Body
    beginShape(); vertex(-35,-40); vertex(35,-40); bezierVertex(50,50,55,140,60,160); vertex(-60,160); bezierVertex(-55,140,-50,50,-35,-40); endShape(CLOSE);
    noStroke(); fill(light); ellipse(0,60,45,90); 
    stroke(out); strokeWeight(3);

    push(); translate(-45,-10); rotate(swing+0.3); fill(fur); rect(-15,0,30,70,15); line(-5,65,-5,55); line(5,65,5,55); pop(); // L Arm
    push(); translate(45,-10); rotate(swing-0.3); fill(fur); rect(-15,0,30,70,15); line(-5,65,-5,55); line(5,65,5,55); pop(); // R Arm

    fill(fur); ellipse(0,-60,140,130); // Head
    noStroke(); fill(muz); ellipse(-20,-40,55,48); ellipse(20,-40,55,48); ellipse(0,-45,60,45);
    push(); translate(0,-32+mouthOpen/1.5); fill(muz); arc(0,0,40,40,0,PI); pop(); // Chin
    fill(20); ellipse(0,-55,38,28); fill(255); ellipse(-8,-60,10,6); // Nose
    fill(20); ellipse(-35,-80,20,20); ellipse(35,-80,20,20); fill(255); ellipse(-32,-84,7,7); ellipse(38,-84,7,7); // Eyes
  }

  function drawGirlPuppet(swing, mouthOpen) {
    scale(1.3);
    let skin=color(255,224,189), hair=color(70,50,40), sweat=color(250,250,250), skirt=color(230,140,160), out=color(60,30,30);
    stroke(out); strokeWeight(3); strokeJoin(ROUND);

    push(); fill(hair); translate(0,-60); beginShape(); vertex(-50,-50); bezierVertex(-90,0,-90,100,-60,180); vertex(60,180); bezierVertex(90,100,90,0,50,-50); endShape(CLOSE); pop();
    push(); fill(skirt); push(); translate(-30,-110); rotate(-0.2+swing*0.2); ellipse(0,0,30,80); fill(255,200,210); noStroke(); ellipse(0,5,15,50); pop();
    stroke(out); push(); translate(30,-110); rotate(0.2+swing*0.2); ellipse(0,0,30,80); fill(255,200,210); noStroke(); ellipse(0,5,15,50); pop(); pop(); // Ears

    stroke(out); fill(skirt); beginShape(); vertex(-30,50); vertex(30,50); vertex(50,140); vertex(-50,140); endShape(CLOSE);
    stroke(255,100); strokeWeight(1); line(-35,80,35,80); line(-45,110,45,110); line(0,50,0,140);
    stroke(out); strokeWeight(3); fill(sweat); rectMode(CENTER); rect(0,10,70,90,10); fill(skirt); noStroke(); ellipse(0,-10,10,10); 
    stroke(out); strokeWeight(3);
    push(); translate(-35,-10); rotate(swing+0.3); fill(sweat); rect(-10,0,25,60,10); fill(skin); ellipse(2,65,20,20); pop();
    push(); translate(35,-10); rotate(swing-0.3); fill(sweat); rect(-10,0,25,60,10); fill(skin); ellipse(2,65,20,20); pop();

    fill(skin); ellipse(0,-60,110,100); fill(hair); arc(0,-75,115,80,PI,0,CHORD);
    fill(20); ellipse(-25,-55,18,18); ellipse(25,-55,18,18); fill(255); ellipse(-22,-58,6,6); ellipse(28,-58,6,6);
    fill(255,150,150,100); noStroke(); ellipse(-35,-35,20,10); ellipse(35,-35,20,10);
    stroke(out); strokeWeight(2); fill(200,100,100); ellipse(0,-25,15,5+mouthOpen/2);
  }

  function gotHands(results) { hands = results; }


