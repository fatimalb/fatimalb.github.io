function setup() {
  createCanvas(600, 600);//àrea de dibuix de 600 px del 600 de cada costat
}

function draw() {
  background(0, 0, 150);//fons de la pantalla, gris si te un número entre 0 i 255, zero és negre i 255 és blanc. I qualsevol número entre 0 i 255 serà gris. Si tenim tres  números, el primer número és vermellor o R (red), el segon número és la verdor o G (green) i el tercer número és la blabor o B (blue). Els colors RGB permeten construir setze milions de colors diferents. (255x255x255)
 //cara
  fill(150, 220, 100);//escull el color verd de la cara. Els números indiquen els valors RGB: vermell, verd i blau
  ellipse(mouseX, mouseY, 220, 250);//el primer número entre parèntesis és la posició x del centre  
//ulls
  fill(255, 255, 255);// Escull el color blanc dels ulls
  ellipse(mouseX-50, mouseY-40, 55, 45);//dibuixa l'ull esquerre. mouseX-50 el situa 50 píxels a l'esquerra i mouseY-40 40 píxels amunt. 55 és l'amplada i 45 l'alçada
  ellipse(mouseX+50, mouseY-40, 55, 45);//dibuixa l'ull dret. mouseX+50 el situa 50 píxels a la dreta i mouseY-40 40 píxels amunt. Té 55 d'amplada i 45 d'alçada
 //pupil·les
  fill(40, 30, 20);//escull el color marró fosc de les pupil·les
  ellipse(mouseX-50, mouseY-40, 20, 25);//dibuixa la pupil·la esquerra. 20 és l'amplada i 25 l'alçada
  ellipse(mouseX+50, mouseY-40, 20, 25);//dibuixa la pupil·la dreta amb les mateixes mides
//celles
  noFill();//Fa que les celles no tinguin farciment de color.
  arc(mouseX-50, mouseY-65, 55, 20, PI);//dibuixa la cella esquerra. -50 i -65 indiquen la posició, 55 l'amplada, 20 l'alçada i PI indica l'angle
  arc(mouseX+50, mouseY-65, 55, 20, PI); //dibuixa la cella dreta amb les mateixes mides, situada a la dreta
//nas
  fill(255, 150, 80);//escull el color taronja del nas
  triangle(mouseX, mouseY, mouseX-15, mouseY+35, mouseX+15, mouseY+35);//dibuixa el nas amb tres punts. El primer indica la punta i els altres dos formen la base del triangle
//boca
  fill(120, 40, 60);//escull el color vermell fosc de la boca
  arc(mouseX, mouseY+65, 100, 55, 0, PI);//dibuixa la boca. mouseX i mouseY+65 indiquen el centre, 100 l'amplada, 55 l'alçada i 0 i PI indiquen els angles de l'arc
}
