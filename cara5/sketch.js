function setup() {
  createCanvas(600, 600);//àrea de dibuix de 600 px del 600 de cada costat
   // Create an Audio input
  mic = new p5.AudioIn();

  // start the Audio Input.
  // By default, it does not .connect() (to the computer speakers)
  mic.start();
}

function draw() {
  let vol = mic.getLevel();
  let h = map(vol, 0,0.1, 0, 20);
  print (vol);
  background(h*10,0,150); //fons de la pantalla, gris si te un número entre 0 y 255, zero és negre i 255 és blanc. I qualsevol número entre 0 y 255 serà gris. Si tenim tres  números, el primer número és vermellor o R (red), el segon número és la verdor o G (green) i el tercer número és la blavor o B (blue). Els colors RGB permeten construir setze milions de colors diferents. (5)
//orelles
  fill(235, 145, 65);
  triangle(190, 220, 225, 90, 290, 220);//orella esquerra: El primer número indica la posició horitzontal del primer punt, el segon la posició vertical, el tercer la posició horitzontal de la punta, el quart la posició vertical de la punta, el cinquè la posició horitzontal de l'últim punt i el sisè la posició vertical de l'últim punt.
  triangle(310, 220, 375, 90, 410, 220);//orella dreta
  //cara
  fill(235, 145, 65);
  ellipse(300,300,220,250);// El primer número entre parèntesis és la posició x del centre  
  //ulls
  fill(255, 255, 255);
  ellipse(250,250,50,40);//el primer i segon número indiquen la posició del centre de l'ull (X i Y), i el tercer i quart indiquen l'amplada i l'alçada.
  ellipse(350,250,50,38);//ull dret
  fill(40, 30, 20);
  ellipse(250,250,22,30);//indica el centre, l'amplada i l'alçada de la pupil·la esquerra.
  ellipse(350,250,22,30);//pupil·la dreta.
  //nas
  fill(255, 120, 150);
  triangle(285,310,315,310,300,330);//el primer i segon número indiquen la posició dels dos extrems de la part superior del nas, i el tercer i quart indiquen la posició de la punta inferior.
  //boca
  fill (115,255-h*15, 169-h*10);
  arc(300,350,80,40+h,0,PI);//el primer i segon número indiquen la posició de la boca, el tercer i quart indiquen l'amplada i l'alçada, i els dos últims indiquen l'angle de l'arc.
 }
