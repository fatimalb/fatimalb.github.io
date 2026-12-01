function setup() {
  createCanvas(600, 600);//àrea de dibuix de 600 px del 600 de cada costat
  // Create an Audio input
  mic = new p5.AudioIn();//crea una entrada d'àudio per utilitzar el micròfon.

  // start the Audio Input.
  // By default, it does not .connect() (to the computer speakers)
  mic.start();
}

function draw() {
  let vol = mic.getLevel();
  let h = map(vol, 0, 0.1, 0, 20);
  print(vol);
  //moviments repetitius
  let canvipetit = sin(frameCount*0.05)*7;//
  let canvimitja = sin(frameCount*0.05)*15;
  //moviment amb el ratolí
  let x = mouseX;
  let y = mouseY;
  background(h*10, 0, 150);//estableix el color del fons amb RGB. El primer valor controla el vermell segons el so, el segon indica que no hi ha verd i el tercer estableix el blau amb el valor 150.
  //cara
  fill(255, 210, 160);//estableix el color de la pell
  ellipse(x, y, 220, 260);
  //cabell
  fill(60, 35, 20);//estableix el color marró fosc del cabell
  arc(x, y-75, 220, 150, PI);//dibuixa un arc a la part superior del cap. x i y-75 indiquen la posició, 220 és l'amplada, 150 l'alçada i PI indica un angle en radians
  //ulls
  fill(255);//estableix el color blanc
  ellipse(x-50, y-35+canvipetit, 50, 35);//dibuixa el primer ull, situat 50 píxels a l'esquerra i 35 per sobre del centre. 50 és l'amplada i 35 l'alçada.
  ellipse(x+50, y-35+canvipetit, 50, 35);//dibuixa el segon ull, situat 50 píxels a la dreta. Té la mateixa mida
  //pupiles
  fill(0);//estableix el color negre
  ellipse(x-50, y-35+canvipetit, 18, 22);
  ellipse(x+50, y-35+canvipetit, 18, 22);//18 és l'amplada i 22 l'alçada de les pupil·les. Tenen la mateixa posició que els ulls perquè quedin al seu interior
  //nas
  fill(230, 150, 120);
  triangle(x, y, x-15, y+35, x+15, y+35);//dibuixa un triangle amb tres vèrtexs. El primer és la punta superior i els altres dos són les cantonades inferiors. Els números 15 i 35 determinen la seva amplada i alçada
  //boca que reacciona al so
  fill(190, 60, 90);
  arc(x, y+65, 90, 40+h, 0, PI);//dibuixa la boca amb forma d'arc. x i y+65 indiquen la posició, 90 és l'amplada i 40+h és l'alçada, que varia segons el volum del micròfon. 0 i PI indiquen els angles inicial i final
  //galtes
  fill(255, 140, 150);//estableix el color rosat de les galtes
  ellipse(x-75, y+45, 30, 20);//dibuixa la galta esquerra, situada 75 píxels a l'esquerra i 45 per sota del centre
  ellipse(x+75, y+45, 30, 20);//dibuixa la galta dreta, situada 75 píxels a la dreta.30 és l'amplada i 20 l'alçada de cada galta.
  //papallona
  fill(243, 151, 247);//estableix el color rosa de la papallona
  let bx = noise(frameCount*0.005)*100;//genera un moviment suau horitzontal, que es guarda a bx
  let by=noise(frameCount*0.005+10000)*100;//genera un moviment suau vertical, que es guarda a by
  ellipse(bx+30, by+30, 20, 20);
  ellipse(bx+50, by+30, 20, 20);
  ellipse(bx+40, by+40, 12, 12);//Les dues primeres ellipse dibuixen les ales, amb una mida de 20 x 20 píxels cadascuna.La tercera ellipse dibuixa el centre de la papallona, amb una mida de 12 x 12 píxels.Els valors 30, 50 i 40 serveixen per separar i col·locar les tres el·lipses.
  //color aleatori
  fill(random(255), random(255), random(255));//crea un color aleatori utilitzant els tres valors RGB.
  ellipse(x, y-115, 20, 20);//dibuixa un cercle de 20 píxels d'amplada i 20 d'alçada, situat a la part superior del cap
}
