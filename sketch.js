let img;

function draw() {
  if (img) {
    image(img, 50, 8, 500, 500);
  }
}

function handleFile(file) {
  if (file.type === "image") {
    img = loadImage(file.data, () => {
      console.log("Image loaded successfully!");
    });
  } else {
    console.log("Not an image file!")
    img = null; // Clear previous image if a non-image file is selected
  }
}

function setup() {
  
  var canvas = createCanvas(600, 600);
  canvas.parent("sketch-holder");

  input = createFileInput(handleFile);
  input.hide(); // Hide the default input element

  loadButton = createButton("Load Image");
  loadButton.position(190, 605);
  loadButton.style("color: blue");
  loadButton.style("color: black");
  loadButton.size(140, 50);
  loadButton.mousePressed(() => input.elt.click());

  fm = createButton("Frame");
  fm.position(200, 90);
  fm.style("color:white");
  fm.style("backgroundColor: black");
  fm.size(120, 40);
  cbtn = createButton("Clear Screen");
  cbtn.position(200, 460);
  cbtn.style("color:white");
  cbtn.style("backgroundColor: black");
  cbtn.size(120, 40);
  baw = createButton("Black&White");
  baw.position(200, 210);
  baw.style("color:white");
  baw.style("backgroundColor: black");
  baw.size(120, 40);
  blur1 = createButton("Blur");
  blur1.position(200, 270);
  blur1.style("color:white");
  blur1.style("backgroundColor: black");
  blur1.size(120, 40);
  invert1 = createButton("Invert");
  invert1.position(200, 330);
  invert1.style("color:white");
  invert1.style("backgroundColor: black");
  invert1.size(120, 40);
  post1 = createButton("Posterize");
  post1.position(200, 400);
  post1.style("color:white");
  post1.style("backgroundColor: black");
  post1.size(120, 40);
  erode1 = createButton("Erode");
  erode1.position(200, 150);
  erode1.style("color:white");
  erode1.style("backgroundColor: black");
  erode1.size(120, 40);
  sbtn = createButton("Save");
  sbtn.position(200, 530);
  sbtn.style("color:white");
  sbtn.style("backgroundColor: black");
  sbtn.size(120, 40);
  

  baw.mousePressed(bw);
  blur1.mousePressed(ba1);
  invert1.mousePressed(iv1);
  post1.mousePressed(po1);
  erode1.mousePressed(er1);
  cbtn.mousePressed(clearin);
  sbtn.mousePressed(b);
  fm.mousePressed(fm1);
  
}

function ba1() {
  img.filter(BLUR, 5);
}

function bw() {
  img.filter(GRAY);
}

function iv1() {
  img.filter(INVERT);
}

function po1() {
  img.filter(POSTERIZE);
}

function er1() {
  img.filter(ERODE);
}

function clearin() {
  preload();
}

function b() {
  img.save("saved");
}

function fm1() {
  let frameColor = color(255, 0, 0);
  let frameThickness = 50;
  addFrame(frameColor, frameThickness);
}

function addFrame(color, thickness) {
  noFill();
  stroke(random(1, 255), random(1, 255), random(1, 255));
  strokeWeight(thickness);
  rect(60, 0, 480, 490);
}

function preload() {
  img = loadImage("Trainparis.png");

}
