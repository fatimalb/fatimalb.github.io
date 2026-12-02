//Farem moviments repetitius gràcies al sinus i cosinus que produiran canvis de color repetitius o moviments repetitius de la boca o els ulls o tota la cara o les pupil·les, etc.
// Crearem unes variables: canvipetit que canviarà de -8 a +8, canvimitja que canviarà de -15 a +15, canvigran que canviarà de -50 a +50, canvimoltgran que canviarà de -127 a +127.
function setup() {
  createCanvas(600, 600);//àrea de dibuix de 600 px del 600 de cada costat
}
//Sinus i Cosinus per fer moviments repetitius 
function draw() {
  let canvipetit=sin(frameCount*0.05)*7;
  let canvimitja=sin(frameCount*0.05)*15;
  let canvigran=sin(frameCount*0.05)*50;
  let canvimoltgran=sin(frameCount*0.05)*127;
  print(canvimoltgran);

  background(180, 210, 230);
  //cabell
  fill(45, 30, 20);//escull el color marró fosc del cabell: vermell, verd i blau
  triangle(200, 210, 250, 100, 280, 220);//dibuixa el primer triangle del cabell. Cada dos números indiquen la posició d'un vèrtex (x i y)
  triangle(260, 190, 320, 80, 340, 210);//dibuixa el segon triangle amb tres vèrtexs.
  triangle(320, 210, 390, 120, 400, 230);//dibuixa el tercer triangle amb tres vèrtexs.
  //cara
  fill(245, 203, 167);//escull el color de la pell de la cara
  ellipse(300, 300, 200, 250);//dibuixa la cara: 300 és la posició horitzontal, 300 la vertical, 200 l'amplada i 250 l'alçada
  //ulls
  fill(255, 255, 255);//escull el color blanc dels ulls
  ellipse(250, 250+canvipetit, 45, 35);//dibuixa l'ull esquerre: 250 és la posició horitzontal, 250 la vertical, 45 l'amplada i 35 l'alçada. Canvipetit fa que es mogui
  ellipse(350, 250+canvipetit, 45, 35);//dibuixa l'ull dret amb les mateixes mides, però més a la dreta
  fill(40, 30, 20);//escull el color marró fosc de les pupil·les
  ellipse(250, 250+canvipetit, 18, 22);//dibuixa la pupil·la esquerra: 18 d'amplada i 22 d'alçada
  ellipse(350, 250+canvipetit, 18, 22); //dibuixa la pupil·la dreta amb les mateixes mides
  //celles
  fill(45, 30, 20);//escull el color marró fosc de les celles
  ellipse(250, 220, 45, 10);//dibuixa la cella esquerra: 250 i 220 indiquen la posició, 45 l'amplada i 10 l'alçada
  ellipse(350, 220, 45, 10);//dibuixa la cella dreta amb les mateixes mides
  //nas
  fill(225, 165, 135);//color del nas
  triangle(300, 290, 285, 330, 315, 330);//dibuixa el nas amb tres vèrtexs: cada parella de números indica la seva posició
  //boca
  fill(190, 65, 85);//color vermellós de la boca.
  arc(300, 365, 100, 40-canvimitja, 0, PI);//dibuixa la boca: 300 i 365 indiquen el centre, 100 l'amplada, 40 l'alçada amb moviment i 0 i PI indiquen els angles de l'arc
  //galtes
  fill(255, 150, 150); //escull el color rosa de les galtes
  ellipse(220, 330, 30, 18);//dibuixa la galta esquerra: 220 i 330 indiquen la posició, 30 l'amplada i 18 l'alçada
  ellipse(380, 330, 30, 18);//dibuixa la galta dreta amb les mateixes mides
}
