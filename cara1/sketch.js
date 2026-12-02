function setup() {
  createCanvas(600, 600);//àrea de dibuix de 600 px del 600 de cada costat
}

function draw() {
  background(220, 235, 245);
//cara
  fill(255, 210, 170);//Escull el color de la pell de la cara amb els valors RGB: vermell, verd i blau
  ellipse(300, 300, 230, 260);//Dibuixa la cara. 300 i 300 indiquen el centre, 230 és l'amplada i 260 l'alçada
//cabell
fill(70, 40, 20); //Escull el color marró fosc del cabell
ellipse(300, 200, 180, 80);//Dibuixa el cabell de la part superior. 300 i 200 indiquen el centre, 180 l'amplada i 80 l'alçada
//monyo esquerre
fill(70, 40, 20);// Escull el mateix color marró fosc del cabell
ellipse(230, 170, 85, 75);// Dibuixa el monyo esquerre. 230 i 170 indiquen el centre, 85 l'amplada i 75 l'alçada
//monyo dret
fill(70, 40, 20);// Escull el mateix color marró fosc del cabell
ellipse(370, 175, 85, 75);// Dibuixa el monyo dret. 370 i 175 indiquen el centre, 85 l'amplada i 75 l'alçada
//celles
  fill(120, 80, 40);// Escull el color marró de les celles
  ellipse(250, 255, 45, 10); // Dibuixa la cella esquerra. 250 i 255 indiquen el centre, 45 l'amplada i 10 l'alçada
  ellipse(350, 255, 45, 10);// Dibuixa la cella dreta amb les mateixes mides, però més a la dreta
//ulls
  fill(255);// Escull el color blanc dels ulls. 255 indica el valor màxim de blanc
  ellipse(250, 290, 45, 35); // Dibuixa l'ull esquerre. 250 i 290 indiquen el centre, 45 l'amplada i 35 l'alçada
  ellipse(350, 290, 45, 35);// Dibuixa l'ull dret amb les mateixes mides
  fill(70, 130, 160);// Escull el color blau de les pupil·les amb els valors RGB
  ellipse(250, 290, 20, 25);// Dibuixa la pupil·la esquerra. 250 i 290 indiquen el centre, 20 l'amplada i 25 l'alçada.
  ellipse(350, 290, 20, 25); // Dibuixa la pupil·la dreta amb les mateixes mides
//nas
  fill(230, 160, 130); //Escull el color rosa ataronjat del nas
  ellipse(300, 330, 18, 25);// Dibuixa el nas. 300 i 330 indiquen el centre, 18 l'amplada i 25 l'alçada
//boca
  fill(190, 60, 80);// Escull el color vermellós de la boca
  arc(300, 365, 75, 40, 0, PI);// Dibuixa la boca, el 300 i 365 indiquen el centre, 75 l'amplada, 40 l'alçada i 0 i PI indiquen els angles de l'arc.
}
