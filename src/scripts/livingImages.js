// Donne vie aux visuels d'une fiche : énergie qui coule et déborde, brume, orbes qui battent, regards qui s'allument.
// Chaque visuel marqué « data-motion » reçoit un canvas posé sur l'image. Une seule carte graphique peint tout, seulement ce qui est à l'écran.
// Sans WebGL, avec les animations réduites ou l'économie de données, rien n'est chargé : l'image fixe reste.
// Réglages et cartes d'énergie : scripts/call-of-light-energie.py. Effets repris du site calloflight.arnaudpiette.com.
import motion from '../data/callOfLightMotion.json';

const FOLDER = '/projets/call-of-light/energie/';
const FRAGMENT = `#version 300 es
precision highp float;
in vec2 vU;out vec4 sortie;
uniform sampler2D uT,uE,uC;uniform float uTemps,uForce,uBrume,uMode,uAsp,uDerive,uYeux;uniform vec3 uTon;uniform vec4 uCadre,uTeinte,uOrbes[6];
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
uniform sampler2D uBruit;uniform float uPx;
// La finesse de chaque image est toujours calculée ici, jamais devinée par la carte graphique :
// au bord d'une image, celle d'un iPhone se trompe et laisse une ligne d'un pixel. part = fraction de l'image visible sur la hauteur de l'écran.
float niveau(sampler2D t,float part){return max(0.,log2(part*float(textureSize(t,0).y)/uPx)-.25);}
vec3 nappe(vec2 p){return textureLod(uBruit,p,0.).rgb;}
// brume : deux nappes qui glissent l'une sur l'autre
float brume(vec2 q,float t){vec2 a=nappe(q*vec2(.30,.52)+vec2(-t*.016,t*.004)).rg;float b=nappe(q*vec2(.55,.86)+vec2(t*.024,-t*.006)+a*.16).b;return smoothstep(.40,.86,a.r*.55+b*.55);}
// t image, e carte, u position (0–1, origine en haut), k couleur de départ, F force, lo finesse (voir niveau), teinte.a = 1 si la couleur est imposée, 2 pour des éclairs plus fins
vec3 vif(sampler2D t,sampler2D e,vec2 u,float asp,vec3 k,float F,vec4 teinte,float T,float lo){
  if(F<=.001||u.x<0.||u.x>1.||u.y<0.||u.y>1.)return k;
  vec2 v=vec2(u.x,1.-u.y);float e3=textureLod(e,v,5.2).r;if(e3<.004)return k;
  float e1=textureLod(e,v,2.).r,e2=textureLod(e,v,3.7).r;vec3 m=textureLod(e,v,0.).rgb;vec2 fl=(textureLod(e,v,2.).gb-.5)*2.,q=u*vec2(asp,1.),ia=vec2(1./asp,1.);
  vec3 n0=nappe(q*1.35+vec2(T*.021,-T*.034)),n1=nappe(q*.8+.31);
  // deux copies qui se relaient : la matière coule sans jamais sauter
  float ph=T*.62+n1.r*1.6,a=fract(ph),b=fract(ph+.5),pa=1.-abs(2.*a-1.),pb=1.-pa;vec2 tr=(n0.rg-.5)*.012*smoothstep(.0,.35,length(fl));
  vec2 ua=u-(fl*.034*(a-.5)+tr)*ia,ub=u-(fl*.034*(b-.5)-tr*.6)*ia;
  vec3 c=textureLod(t,vec2(ua.x,1.-ua.y),lo).rgb*pa+textureLod(t,vec2(ub.x,1.-ub.y),lo).rgb*pb;
  k=mix(k,max(c*1.04,k*.55),smoothstep(.04,.42,e1)*min(F,1.));vec3 aj=vec3(0.);
  // couleur de l'énergie, prise dans l'image
  vec3 w=teinte.rgb;if(teinte.a<.5){vec3 z=textureLod(t,v,5.).rgb+textureLod(t,v,3.).rgb;float mx=max(z.r,max(z.g,z.b))+.001,mn=min(z.r,min(z.g,z.b));w=(z-mn*.82)/(mx-mn*.82);w=w*w*.85+w*.15;}
  float respire=.72+.20*sin(T*1.25+n1.g*7.)+.16*sin(T*2.9+n1.b*11.);
  // des impulsions courent le long des veines
  float o=nappe(vec2(dot(q,fl)*.95-T*.26,dot(q,vec2(-fl.y,fl.x))*.5+.2)).g;o=smoothstep(.46,.78,o);
  k*=1.+m.r*F*(o*.75-.16+.08*respire);aj+=w*m.r*o*F*.16;
  // l'énergie déborde : filaments qui naissent sur la veine, s'écartent et meurent
  float champ=smoothstep(.015,.34,e2)*(1.-.62*smoothstep(.35,.9,m.r)),fil=0.,vf=0.;vec2 wq=(nappe(q*.62+vec2(T*.013,T*.02)).gb-.5)*.42;
  float fin=teinte.a>1.5?1.75:1.;float ia1=floor(ph),ib1=floor(ph+.5);
  float ra=abs(nappe(q*.92*fin+wq-fl*a*.10+vec2(ia1*.37,ia1*.19)).r-.5),rb=abs(nappe(q*.92*fin+wq-fl*b*.10+vec2(ib1*.37+.5,ib1*.19)).b-.5);
  fil=exp(-ra*95.)*pa+exp(-rb*95.)*pb;vf=exp(-ra*26.)*pa+exp(-rb*26.)*pb;
  aj+=(w*(fil*1.25+vf*(fin>1.?.06:.20))+vec3(1.,.95,.9)*fil*fil*(fin>1.?.22:.55))*champ*min(F,1.5)*respire;
  // vagues de lumière qui se détachent du contour et grandissent
  float loin=-log(e3*.6+e2*.4+.004),vg=fract(loin*.42-T*.30+n0.b*.55),va=exp(-pow((vg-.5)*5.2,2.));
  aj+=w*(e3*.42+e2*.16)*F*respire*(.22+va*.9)*(1.-.75*e2);
  // braises emportées
  vec2 g=q*vec2(26.,22.)+vec2(sin(T*.7+q.y*9.)*.5,T*2.1),id=floor(g);float al=h2(id);vec2 z=fract(g)-.5-(vec2(fract(al*17.3),fract(al*41.7))-.5)*.7;
  aj+=(w*.7+.3)*smoothstep(.10,.0,length(z))*step(.80,al)*(.4+.6*sin(T*(3.+al*6.)+al*40.))*smoothstep(.01,.16,e3)*F*1.2;
  return k+aj*(1.-clamp(k,0.,1.)*.82);}
vec3 feu(float l){return vec3(1.,.24+.46*l,.03+.24*l*l)*l;}
vec3 cercle(vec3 k,vec2 u,float t){
  const vec2 C=vec2(.49458,.57471),S=vec2(.14986,.16721);const float P=.17052;
  float v=(u.y-C.y)/S.y,d=1.+P*v;if(d<.2)return k;vec2 g=vec2(0.,v/d);g.x=(u.x-C.x)/S.x*(1.-P*g.y);
  float r=length(g);if(r>2.6)return k;float a=atan(g.y,g.x),A=a/6.28318;
  float respire=.8+.2*sin(t*1.3)+.12*sin(t*3.1+a*2.);
  // les tirs passent devant le cercle
  float devant=smoothstep(.02,.35,textureLod(uE,vec2(u.x,1.-u.y),1.5).r);
  // runes et anneau intérieur tournent dans un sens, l'anneau de feu dans l'autre
  float ext=smoothstep(.945,.965,r);vec2 tr=(nappe(vec2(A*3.,r*1.2-t*.10)).rg-.5);
  float rr=r+tr.x*(.012+.075*ext),s1=A-t*.013,s2=A+t*.030+tr.y*.02;
  float l=(rr>.72&&rr<1.10)?mix(textureLod(uC,vec2(s1,1.-(rr-.72)/.38),0.).r,textureLod(uC,vec2(s2,1.-(rr-.72)/.38),0.).r*1.15,ext):0.;
  // une lueur fait le tour et réveille les runes une à une
  float tour=pow(.5+.5*cos(a-t*1.1),6.)+.7*pow(.5+.5*cos(a-t*1.1+3.14159),10.);
  l*=(.78+.22*respire)+tour*.45*(1.-ext)+ext*.25*smoothstep(.4,.8,nappe(vec2(A*2.+t*.05,.3)).g);
  vec3 lum=feu(min(l,1.2));
  // flammes qui montent de l'anneau : le sol est vu de biais, elles s'élèvent vers le haut de l'image
  float fl=0.;for(int i=1;i<=7;i++){float h=float(i)/7.,y=u.y+h*.085*respire;float w=(y-C.y)/S.y,e=1.+P*w;vec2 q=vec2(0.,w/e);q.x=(u.x+(nappe(vec2(u.x*2.4,u.y*2.4+t*.22)).r-.5)*.030*h-C.x)/S.x*(1.-P*q.y);
    float qr=length(q),qa=atan(q.y,q.x)/6.28318;float n=nappe(vec2(qa*4.+.13*h,t*.42-h*.55)).g;fl+=exp(-abs(qr-1.)*34.)*smoothstep(.40+.30*h,.86,n)*(1.-h);}
  lum+=vec3(1.,.44,.09)*fl*.36+vec3(1.,.7,.3)*fl*fl*.05;
  // ondes au sol : elles partent du héros et débordent du cercle
  for(int i=0;i<2;i++){float o=fract(t*.24+float(i)*.5),R=.25+o*1.95;float n=nappe(vec2(A*3.,o*.3)).b;lum+=vec3(1.,.36,.06)*(exp(-abs(r-R)*(60.-34.*o))*.55+exp(-abs(r-R)*9.)*.09)*(1.-o)*smoothstep(0.,.18,o)*(.35+1.1*n);}
  // veines d'énergie qui rampent hors du cercle
  float ph=t*.5,f=fract(ph),id=floor(ph);vec2 z=g*.42+(nappe(g*.3+t*.01).rg-.5)*.4;float ve=exp(-abs(nappe(z-normalize(g+1e-4)*f*.07+id*.37).r-.5)*85.)*(1.-abs(2.*f-1.))+exp(-abs(nappe(z-normalize(g+1e-4)*fract(f+.5)*.07+floor(ph+.5)*.37+.5).g-.5)*85.)*abs(2.*f-1.);
  lum+=vec3(1.,.40,.08)*ve*(exp(-abs(r-1.)*4.2)*.75+exp(-abs(r-.86)*9.)*.2)*respire;
  // la chaleur éclaire la terre
  k*=1.+vec3(.55,.42,.16)*(exp(-abs(r-1.)*3.6)*.5*respire+.2*exp(-r*r*1.4));
  return k+lum*(1.-.8*devant)*(1.-clamp(k,0.,1.)*.6);}
float lueur(vec2 d,float k){return exp(-dot(d,d)*k);}
// La chaîne tournoie au-dessus de l'eau : tracé relevé sur l'image, de la main (s = 0) à la pointe (s = 1). d = distance à la chaîne.
const vec2 CH[11]=vec2[11](vec2(.356,.497),vec2(.392,.535),vec2(.439,.552),vec2(.489,.554),vec2(.544,.538),vec2(.633,.479),vec2(.669,.463),vec2(.701,.475),vec2(.716,.513),vec2(.689,.580),vec2(.567,.693));
vec2 chaine(vec2 v,vec2 B,float t,out float s,out float d){
  float L=0.;s=0.;d=9.;vec2 x=v*B;
  for(int i=0;i<10;i++){vec2 a=CH[i]*B,b=CH[i+1]*B-a;float l=length(b),h=clamp(dot(x-a,b)/(l*l),0.,1.),e=length(x-a-b*h);if(e<d){d=e;s=L+h*l;}L+=l;}
  s/=L;
  // elle se balance, puis un frisson rapide la parcourt par rafales ; les boucles de gauche frémissent à peine
  float rafale=.45+.55*smoothstep(.42,.62,nappe(vec2(t*.19,.83)).r),large=.030+.028*s,m=smoothstep(.02,.20,s)*(1.-smoothstep(large,large+.045,d));
  vec2 g=(v-vec2(.220,.525))/vec2(.150,.130);float mg=(1.-smoothstep(.75,1.2,length(g)))*smoothstep(.335,.27,v.x)*.6,z=mix(s,v.x*2.,step(.001,mg));
  vec2 vib=vec2(.5*sin(z*24.-t*29.),sin(z*30.-t*25.)+.45*sin(z*52.+t*37.))*.0030*rafale,bal=vec2(.7*sin(t*1.3+z*2.5),sin(t*1.7+z*3.5))*.0045*s;
  return ((vib+bal)*m+vib*mg)/B;}
// lumière : un halo qui respire et des décharges qui filent de la main à la pointe
vec3 foudre(float s,float d,float t,inout vec3 k,vec3 c){
  float pouls=0.;for(int i=0;i<2;i++){float g=fract(t*.42+float(i)*.5)*1.5-.1,e=s-g;pouls+=exp(-abs(e)*(e>0.?34.:8.))*smoothstep(1.4,1.05,g);}
  k*=1.+c*exp(-d*30.)*(.25+.15*sin(t*2.3)+1.1*pouls);
  return c*(exp(-d*20.)*(.10+.05*sin(t*2.3)+.34*pouls)+exp(-d*d*2600.)*pouls*.55)+vec3(.75,.88,1.)*exp(-d*d*9000.)*pouls*.5;}
void main(){
  vec2 u=uCadre.xy+vU*uCadre.zw,A=vec2(uAsp,1.),q=u*A,p=u;float t=uTemps;
  float ener=textureLod(uE,vec2(u.x,1.-u.y),3.).r,libre=clamp(textureLod(uE,vec2(u.x,1.-u.y),2.5).a*2.-1.,0.,1.),decor=libre*(1.-smoothstep(.02,.16,ener));
  // niveaux 1 à 4 : repère de l'arme, décalé par le bandeau de gauche
  bool arme=uMode>2.5&&uMode<6.5;vec2 v=arme?(u-vec2(.175,0.))/vec2(.825,1.):u,B=vec2(uAsp*(arme?.825:1.),1.);
  vec2 w=nappe(q*.7+vec2(t*.018,0.)).rg-.5;p+=w*uDerive*1.8*decor;float cs=0.,cd=9.;
  if(uMode>1.5&&uMode<2.5){vec2 c=u-vec2(.5,.36);p-=c*.010*sin(t*.8)*exp(-dot(c,c)*9.);}   // le portail respire
  if(uMode>3.5&&uMode<4.5){                                                              // la chaîne vibre ; loin d'elle, l'eau frissonne et les herbes se couchent
    vec2 c=chaine(v,B,t,cs,cd);p-=vec2(c.x*.825,c.y);float bas=smoothstep(.62,.84,v.y)*decor*smoothstep(.05,.14,cd),herbe=smoothstep(.62,.72,v.x)+smoothstep(.26,.16,v.x);
    p.x+=bas*.825*(sin(v.y*95.-t*2.6+w.x*14.)*.0026*(1.-min(herbe,1.))+sin(t*1.15+v.x*7.+w.y*9.)*.010*(1.-v.y)*herbe);}
  if(uMode>4.5&&uMode<5.5){                                                              // l'étoile vibre au bout de sa chaîne
    vec2 f=(v-vec2(.567,.53))*B;float an=(sin(t*1.7)*.055+sin(t*4.3)*.018)*smoothstep(.30,.10,length(f)),c=cos(an),s=sin(an);p+=(vec2(f.x*c-f.y*s,f.x*s+f.y*c)-f)/A;}
  if(arme&&uMode>5.5)p.x+=sin(t*.16)*.013*smoothstep(.36,.16,v.y)*libre*(1.-lueur((v-vec2(.30,.20))*B,90.)); // les nuages passent
  if(uMode>6.5&&uMode<7.5)p.x+=sin(u.y*110.-t*2.4+w.x*16.)*.0030*smoothstep(.52,.80,u.y)*libre;            // reflets sur l'eau
  // une case d'orbe ne se déforme jamais : son cœur reste rond
  float rond=0.;for(int i=0;i<6;i++){vec4 o=uOrbes[i];if(o.w<=0.)break;rond=max(rond,1.-smoothstep(.55,1.05,length((u-o.xy)*A)/(o.z*uAsp)));}
  float lo=niveau(uT,uCadre.w);vec3 k=textureLod(uT,vec2(p.x,1.-p.y),lo).rgb;float lu=dot(textureLod(uT,vec2(u.x,1.-u.y),4.).rgb,vec3(.3,.5,.2));
  if(uMode>.5&&uMode<1.5)k=cercle(k,u,t);
  // la brume prend la lumière du décor
  float br=brume(q*1.15,t*1.5),b2=brume(q*1.9+.37,t*2.1),zone=(.25+.75*smoothstep(.02,.16,lu))*(.12+.88*decor);
  k*=1.+(br-.5)*uBrume*.8*zone;k+=uTon*(br*.65+b2*.35)*uBrume*zone*(.12+1.4*lu)*(1.-k);
  vec3 net=k;k=vif(uT,uE,p,uAsp,k,uForce,uTeinte,t,lo);k=mix(k,max(net,k*.9),rond*.8);vec3 aj=vec3(0.);
  // orbes et cristaux : le cœur bat, des anneaux de lumière s'en détachent
  for(int i=0;i<6;i++){vec4 o=uOrbes[i];if(o.w<=0.)break;vec2 f=(u-o.xy)*A;float r=length(f),R=o.z*uAsp,g0=float(i)*1.7;
    if(r>R*7.)continue;vec3 c=uTeinte.rgb;if(uTeinte.a<.5){vec3 z=textureLod(uT,vec2(o.x,1.-o.y),4.5).rgb;float mx=max(z.r,max(z.g,z.b))+.001,mn=min(z.r,min(z.g,z.b));c=(z-mn*.8)/(mx-mn*.8);}
    float bat=pow(.5+.5*sin(t*2.1+g0),3.),n=nappe(vec2(atan(f.y,f.x)/6.28318*3.+g0,t*.10)).g;
    k*=1.+c*exp(-r/R*1.1)*(.10+.35*bat)*o.w;
    aj+=c*exp(-pow(max(r-R*.8,0.)/R,2.)*3.)*(.05+.20*bat)*o.w*(.5+n);
    for(int j=0;j<2;j++){float e=fract(t*.30+float(j)*.5+g0*.21),d=abs(r-R*(1.+e*3.6))/R;aj+=c*(exp(-d*(11.-5.*e))*.42+exp(-d*2.6)*.07)*(1.-e)*(1.-e)*smoothstep(0.,.14,e)*(.25+1.2*n)*o.w;}}
  if(uMode>2.5&&uMode<3.5){                                                             // braises soulevées par la course
    vec2 f=(v-vec2(.455,.63))*B;for(int i=0;i<2;i++){float g=float(i),n=11.+7.*g;vec2 z=q*n+vec2(-t*(.5+.3*g)+sin(t*.8+q.y*6.)*.4,t*(1.1+.5*g)),id=floor(z);float al=h2(id+g*31.);z=fract(z)-.5-(vec2(fract(al*17.3),fract(al*41.7))-.5)*.7;
      aj+=vec3(1.,.42,.08)*smoothstep(.085,.0,length(z))*step(.80,al)*(.45+.55*sin(t*(3.+al*6.)+al*40.))*lueur(f*vec2(.75,1.),5.)*1.1*libre;}
  }else if(uMode>3.5&&uMode<4.5){                                                       // la foudre court dans les maillons
    aj+=foudre(cs,cd,t,k,uTeinte.rgb);
  }else if(uMode>4.5&&uMode<5.5){                                                       // le cœur de l'étoile bat
    vec2 f=(v-vec2(.567,.53))*B;float r=length(f),bat=pow(.5+.5*sin(t*2.4),3.);k=mix(k,net,lueur(f,420.));aj+=uTeinte.rgb*lueur(f,90.)*(.20+.50*bat);
    for(int i=0;i<2;i++){float g=fract(t*.382+float(i)*.5),n=nappe(vec2(atan(f.y,f.x)/6.28318*3.,g*.4)).b;aj+=uTeinte.rgb*(exp(-abs(r-.05-g*.42)*(80.-40.*g))*.42+exp(-abs(r-.05-g*.42)*14.)*.07)*(1.-g)*smoothstep(0.,.15,g)*(.2+1.3*n)*(.3+.7*libre);}
  }else if(uMode>5.5&&uMode<6.5){                                                       // les flèches se chargent, la lune respire
    for(int i=0;i<2;i++){float y=i==0?.424:.4535,g=fract(t*.62+float(i)*.43),x=mix(.33,.655,g*g*(3.-2.*g));vec2 d=(v-vec2(x,y))*B;
      aj+=(uTeinte.rgb*exp(-abs(d.y)*120.)*exp(-abs(d.x)*(d.x>0.?46.:13.))*.95+vec3(1.,.8,.75)*exp(-abs(d.y)*300.-abs(d.x)*70.)*.8)*sin(g*3.1416);
      vec2 e=(v-vec2(.628,y))*B;aj+=uTeinte.rgb*(exp(-abs(e.x)*90.-abs(e.y)*14.)+exp(-abs(e.y)*160.-abs(e.x)*9.))*pow(smoothstep(.62,.95,g),2.)*.55;}
    aj+=vec3(.50,.55,.68)*lueur((v-vec2(.303,.203))*B,55.)*(.13+.09*sin(t*.7))*(.6+.8*br);
  }else if(uMode>7.5){                                                                  // pluie et éclairs au loin
    for(int i=0;i<2;i++){float g=float(i);vec2 z=vec2(q.x*(46.+26.*g)+q.y*(7.+4.*g),q.y*(3.2+1.4*g)-t*(4.6+1.8*g));float al=h2(vec2(floor(z.x),g*7.));z.y+=al*9.;float s=h2(vec2(floor(z.x),floor(z.y)));z=fract(z);
      aj+=vec3(.62,.70,.86)*step(.62,s)*smoothstep(.5,.0,abs(z.x-.5)*2.2)*smoothstep(0.,.5,z.y)*smoothstep(1.,.75,z.y)*(.15-.05*g);}
    float ec=smoothstep(.74,.80,nappe(vec2(t*.23,.61)).r)*(.6+.4*sin(t*40.));k*=1.+ec*.8*(1.-u.y)*libre;}
  // les monstres guettent : leurs yeux s'allument et s'éteignent
  if(uYeux>0.){float y=max(k.r-max(k.g,k.b)*1.35,0.)*max(decor,libre*smoothstep(.7,.3,ener)),n=nappe(u*1.4+.2).g*30.;
    k*=1.-.7*smoothstep(.10,.30,y)*smoothstep(.93,.99,sin(t*.55+n*1.7))*uYeux;k+=vec3(1.,.10,.04)*y*(.9+1.3*sin(t*1.5+n))*uYeux;}
  sortie=vec4(k+aj*(1.-clamp(k,0.,1.)*.8),1.);}`;
const VERTEX = '#version 300 es\nout vec2 vU;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);vU=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
const UNIFORMS = ['uT', 'uE', 'uC', 'uBruit', 'uTemps', 'uForce', 'uBrume', 'uMode', 'uAsp', 'uDerive', 'uYeux', 'uTon', 'uCadre', 'uTeinte', 'uOrbes', 'uPx'];

export function setupLivingImages(root = document) {
  const images = [...root.querySelectorAll('img[data-motion]')].filter((image) => motion[image.dataset.motion]);
  const zoom = root.querySelector('[data-gallery-image]');
  if (!images.length || matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return null;

  const surface = document.createElement('canvas');
  const touch = matchMedia('(pointer: coarse)').matches;
  let gl = null, uniforms = {}, shared = {}, lost = false, tried = false, dead = false, frame = 0, last = 0, slow = 0, quality = 1, pause = touch ? 30 : 15, queue = Promise.resolve();
  const frames = [], loaded = new Map();
  const gestures = new AbortController();
  let asleep = false, fingers = false;

  /* ── carte graphique ── */
  function start() {
    if (gl) return !lost;
    if (tried) return false;
    tried = true;
    gl = surface.getContext('webgl2', { alpha: false, antialias: false, depth: false, powerPreference: 'high-performance' });
    if (!gl) return false;
    surface.addEventListener('webglcontextlost', (event) => {
      event.preventDefault(); lost = true; loaded.clear(); shared = {};
      frames.forEach((item) => { item.key = null; item.canvas.classList.remove('is-live'); });
    });
    surface.addEventListener('webglcontextrestored', () => { if (dead) return; lost = false; if (build()) frames.forEach((item) => { if (item.near) load(item); }); });
    return build();
  }
  function build() {
    const compile = (type, source) => { const shader = gl.createShader(type); gl.shaderSource(shader, source); gl.compileShader(shader); return shader; };
    const program = gl.createProgram(), fragment = compile(gl.FRAGMENT_SHADER, FRAGMENT);
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX)); gl.attachShader(program, fragment); gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { if (!gl.isContextLost()) console.warn(gl.getShaderInfoLog(fragment)); lost = true; return false; }
    gl.useProgram(program); uniforms = {}; UNIFORMS.forEach((name) => { uniforms[name] = gl.getUniformLocation(program, name); });
    [uniforms.uT, uniforms.uE, uniforms.uC, uniforms.uBruit].forEach((place, unit) => gl.uniform1i(place, unit));
    gl.bindVertexArray(gl.createVertexArray());
    texture(`${FOLDER}_bruit.webp`, 'all').then((value) => { shared.noise = value; }).catch(() => {});
    return true;
  }
  // Décodage hors du fil principal, puis envoi d'une seule image à la fois pour ne pas gêner le défilement.
  async function texture(url, repeat) {
    let source;
    try { source = await createImageBitmap(await (await fetch(url)).blob(), { imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); } catch { source = new Image(); source.src = url; await source.decode(); }
    let result = null;
    queue = queue.then(() => new Promise((done) => requestAnimationFrame(() => {
      if (!dead && !lost && !gl.isContextLost()) {
        result = gl.createTexture(); gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, result);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, source instanceof Image); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, source); gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, repeat === 'all' ? gl.REPEAT : gl.CLAMP_TO_EDGE);
      }
      source.close?.(); done();
    })));
    await queue;
    if (!result) throw new Error('carte graphique indisponible');
    return result;
  }

  /* ── images ── */
  // L'animation part du fichier déjà affiché par le navigateur : rien n'est téléchargé en double.
  async function load(item) {
    if ((asleep && item !== large) || item.key || !item.near || !start()) return;
    const { image } = item, name = item.name;
    if (!image.complete || !image.naturalWidth) { image.addEventListener('load', () => load(item), { once: true }); return; }
    const settings = motion[name], url = settings.mode === 1 ? `${FOLDER}_combat-nu.webp` : image.currentSrc || image.src, key = `${name}|${url}`;
    item.key = key; item.ratio = image.naturalWidth / image.naturalHeight;
    let entry = loaded.get(key);
    if (!entry) {
      entry = { users: 0, textures: null }; loaded.set(key, entry);
      const file = name.split('/').pop().replace(/\.\w+$/, '');
      Promise.all([texture(url), texture(`${FOLDER}${file}.webp`), settings.mode === 1 ? texture(`${FOLDER}_cercle.webp`, 'x') : null])
        .then((textures) => { if (loaded.get(key) === entry) entry.textures = textures; else textures.forEach((value) => value && gl.deleteTexture(value)); })
        .catch(() => { if (loaded.get(key) === entry) loaded.delete(key); });
    }
    entry.users += 1; wake();
  }
  function release(item) {
    item.canvas.classList.remove('is-live');
    const entry = loaded.get(item.key), key = item.key; item.key = null;
    if (!entry || --entry.users > 0) return;
    entry.textures?.forEach((value) => value && gl.deleteTexture(value)); loaded.delete(key);
  }
  // Un canvas endormi ne garde ni texture, ni calque, ni pixels.
  function sleep(item) { release(item); item.canvas.width = item.canvas.height = 1; item.canvas.style.display = 'none'; }
  // Téléphone et tablette : une image ouverte endort toutes les autres ; un zoom au doigt endort tout.
  // Sinon l'iPhone redessine chaque calque à l'échelle du zoom et ferme l'onglet. L'image fixe, plus nette, reste seule.
  const zoomed = () => touch && (fingers || (window.visualViewport?.scale ?? 1) > 1.01);
  function rest() {
    const next = touch && (Boolean(dialog?.open) || zoomed());
    if (next !== asleep) {
      asleep = next;
      frames.forEach((item) => {
        if (item === large) return;
        if (asleep) sleep(item); else { item.canvas.style.display = ''; if (item.near) load(item); }
      });
    }
    if (large && large.near !== enlarged()) enlarge();
    wake();
  }
  function add(image, name) {
    const canvas = document.createElement('canvas'); canvas.className = 'living-image'; canvas.setAttribute('aria-hidden', 'true'); image.after(canvas);
    const item = { image, name, canvas, context: canvas.getContext('2d', { alpha: false }), near: false, visible: false, key: null, ratio: 16 / 9 };
    frames.push(item); return item;
  }

  // Les visuels proches se préparent, ceux qui s'éloignent rendent leur mémoire.
  const near = new IntersectionObserver((entries) => entries.forEach((entry) => {
    const item = frames.find((value) => value.canvas === entry.target); item.near = entry.isIntersecting;
    if (item.near) load(item); else release(item);
  }), { rootMargin: '60% 0px' });
  const seen = new IntersectionObserver((entries) => entries.forEach((entry) => { frames.find((value) => value.canvas === entry.target).visible = entry.isIntersecting; wake(); }));
  images.forEach((image) => { const item = add(image, image.dataset.motion); near.observe(item.canvas); seen.observe(item.canvas); });

  // Visuel agrandi : même animation, calée sur l'image affichée.
  const dialog = zoom?.closest('dialog');
  const large = zoom && add(zoom, '');
  const enlarged = () => Boolean(dialog?.open && motion[zoom.dataset.motion] && !zoomed());
  function enlarge() {
    sleep(large); large.name = zoom.dataset.motion ?? ''; large.near = enlarged();
    if (large.near) { large.canvas.style.display = ''; load(large); }
  }
  const watch = zoom && new MutationObserver(() => { rest(); enlarge(); wake(); });
  watch?.observe(zoom, { attributes: true, attributeFilter: ['src', 'data-motion'] }); watch?.observe(dialog, { attributes: true, attributeFilter: ['open'] });
  if (touch) {
    const options = { passive: true, signal: gestures.signal };
    window.visualViewport?.addEventListener('resize', rest, options);
    // Dès le deuxième doigt, sans attendre que le zoom commence ; réveil quand tous les doigts sont levés.
    document.addEventListener('touchstart', (event) => { if (event.touches.length > 1 && !fingers) { fingers = true; rest(); } }, options);
    ['touchend', 'touchcancel'].forEach((name) => document.addEventListener(name, (event) => { if (fingers && !event.touches.length) { fingers = false; rest(); } }, options));
  }

  /* ── dessin ── */
  function paint(item, time) {
    const { canvas, image, context } = item, textures = loaded.get(item.key)?.textures;
    if (!textures || !shared.noise) return;
    if (item === large) { canvas.style.width = `${image.clientWidth}px`; canvas.style.height = `${image.clientHeight}px`; }
    const boxWidth = canvas.clientWidth, boxHeight = canvas.clientHeight; if (!boxWidth || !boxHeight) return;
    const density = Math.min(devicePixelRatio || 1, 2) * quality, limit = Math.min(1, 1600 / (boxWidth * density));
    const width = Math.round(boxWidth * density * limit), height = Math.round(boxHeight * density * limit);
    if (canvas.width !== width || canvas.height !== height) { canvas.width = width; canvas.height = height; }
    if (surface.width < width || surface.height < height) { surface.width = Math.max(surface.width, width); surface.height = Math.max(surface.height, height); }
    const settings = motion[item.name], box = boxWidth / boxHeight, shownX = Math.min(1, box / item.ratio), shownY = Math.min(1, item.ratio / box);
    const orbs = new Float32Array(24); settings.orbes.forEach((orb, index) => orbs.set(orb, index * 4));
    gl.viewport(0, 0, width, height);
    [textures[0], textures[1], textures[2] ?? shared.noise, shared.noise].forEach((value, unit) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, value); });
    gl.uniform1f(uniforms.uTemps, time % 900); gl.uniform1f(uniforms.uForce, settings.force); gl.uniform1f(uniforms.uBrume, settings.brume); gl.uniform1f(uniforms.uMode, settings.mode);
    gl.uniform1f(uniforms.uAsp, item.ratio); gl.uniform1f(uniforms.uDerive, settings.derive); gl.uniform1f(uniforms.uYeux, settings.yeux); gl.uniform1f(uniforms.uPx, height);
    gl.uniform3fv(uniforms.uTon, settings.ton); gl.uniform4fv(uniforms.uTeinte, settings.teinte); gl.uniform4fv(uniforms.uOrbes, orbs);
    gl.uniform4f(uniforms.uCadre, (1 - shownX) / 2, (1 - shownY) / 2, shownX, shownY);
    gl.drawArrays(gl.TRIANGLES, 0, 3); context.drawImage(surface, 0, surface.height - height, width, height, 0, 0, width, height); canvas.classList.add('is-live');
  }
  function active() { return dialog?.open ? [large].filter((item) => item.near) : asleep ? [] : frames.filter((item) => item.visible && item !== large); }
  function tick(now) {
    frame = 0; const list = active(); if (!list.length || dead) return;
    frame = requestAnimationFrame(tick);
    if (!gl || lost || now - last < pause) return;
    // Appareil à la peine : un peu moins de finesse, puis moins d'images par seconde. Les textes restent lisibles.
    const step = now - last; last = now; if (step > pause + 30 && step < 500) { if (++slow > 40) { if (quality > .8) quality -= .15; else pause = 60; slow = 0; } } else slow = Math.max(0, slow - .5);
    list.forEach((item) => paint(item, now / 1000));
  }
  function wake() { if (!frame && !dead && active().length) frame = requestAnimationFrame(tick); }

  return () => {
    dead = true; cancelAnimationFrame(frame); near.disconnect(); seen.disconnect(); watch?.disconnect(); gestures.abort();
    gl?.getExtension('WEBGL_lose_context')?.loseContext(); frames.forEach((item) => item.canvas.remove());
  };
}
