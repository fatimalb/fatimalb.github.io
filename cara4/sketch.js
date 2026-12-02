function setup() {
  createCanvas(600, 600);//àrea de dibuix de 600 px del 600 de cada costat
}

function draw() { 

  let x = 20 * noise(0.005 * frameCount);// entre el 0 i el 20, suau 
  //Genera números aleatoris però seguint un soroll Perlin, és
 // a dir, a canvis suaus a diferència del random  
  let y = 100 * noise(0.005 * frameCount + 10000);// entre el 0 i el 100, suau
  // poso frameCount perque generi números a tota
  //velocitat i com van molt ràpid, multiplico
  //per 0.005 i aplico la funció noise per generar //soroll 
  //print (y); 
  //la funció noise genera números entre 0 i 1 
  //però cada número és proper al següent. Això
  //pasa molt a la natura que els canvis no són bruscos, per exemple les muntanyes, els rius...
  //noise (0.005 * frameCount+10000);genera números del 0 al 1 i si els multiplico per
  //255, donarà números entre 0 i 255 
  
  let z = 255 * noise(0.005 * frameCount+10000);// li sumo 10000 perque no sortin els mateixos números que sense sumar
  
  let coloraleatori=random(0,255);//canvis bruscos 
  //print(z);

//print(canvimoltgran);
  frameRate(5);
 background(74,0,z); //fons de la pantalla, gris si te un número entre 0 i 255, zero és negre i 255 és blanc. I qualsevol número entre 0 i 255 serà gris. Si tenim tres números, el primer número és vermellor o R (red), el segon número és la verdor o G (green) i el tercer número és la blabor o B (blue). Els colors RGB permeten construir setze milions de colors diferents. (255x255x255)
  
  // Antena
  fill(70, 220, 180);// Defineix el color de l'antena amb els valors RGB
 ellipse(300+x*2, 155, 20, 65);//300+x*2 indica la posició horitzontal, 155 la vertical, 20 l'amplada i 65 l'alçada
  fill(255, 220, 50);//Tria el color groc de la part superior de l'antena
 ellipse(300+x*2, 115, 45+x, 45+x);// Indica la posició del cercle i la seva amplada i alçada, que varien amb x
  //cara
  fill(89, 202, 255);//color blau clar de la cara.
  ellipse(300, 300, 230, 260); // 300 i 300 indiquen el centre, 230 l'amplada i 260 l'alçada de la cara
  //ull central
  fill(z, y+100, coloraleatori);//Fa variar el color de l'ull amb tres valors RGB
  ellipse(300, 215, 55+x, 45);// 300 i 215 indiquen el centre, 55+x l'amplada i 45 l'alçada
  //ull esquerre
  fill(30, 30, 90);//color blau fosc de l'ull
  ellipse(240, 275, 48+x, 35);//240 i 275 indiquen el centre, 48+x l'amplada i 35 l'alçada
  //ull dret
  fill(30, 30, 90);//manté el mateix color blau fosc de l'altre ull
  ellipse(360, 275, 48+x, 35);// 360 i 275 indiquen el centre, 48+x l'amplada i 35 l'alçada
  //galtes
  fill(255, 120, 170);//tria el color rosa de les galtes.
  ellipse(220, 340, 35, 22);// 220 i 340 indiquen el centre, 35 l'amplada i 22 l'alçada de la galta esquerra
  ellipse(380, 340, 35, 22);// 380 i 340 indiquen el centre, 35 l'amplada i 22 l'alçada de la galta dreta
  //boca
  fill(100, 0, 100);//color lila fosc de la boca.
  arc(300, 355, 100, 35+y*0.2, 0, PI);//300 i 355 indiquen el centre, 100 l'amplada, 35+y*0.2 l'alçada i 0 i PI els angles de l'arc.
  //taques decoratives
  fill(255, 230, 80);//tria el color groc de les taques.
  ellipse(260, 170, 12, 12);//260 i 170 indiquen el centre, 12 l'amplada i 12 l'alçada de la taca esquerra.
  ellipse(340, 170, 12, 12);//340 i 170 indiquen el centre, 12 l'amplada i 12 l'alçada de la taca dreta.
  print(y);
}
