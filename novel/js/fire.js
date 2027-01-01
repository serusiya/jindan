/* 火焰標題：取自遊戲《金丹事情》42_firetitle.js，字形為思源宋體（SIL 開放字型授權） */
'use strict';
/** 標題四個字的外框（思源宋體 TC Bold，SIL 開放字型授權）。 */
const FIRE_GLYPHS={"font":"Noto Serif CJK TC Bold","em":1000,"glyphs":{"金":{"w":1000,"d":"M206 -251 196 -246C222 -188 246 -112 244 -42C341 57 469 -143 206 -251ZM676 -257C653 -172 623 -75 601 -16L614 -8C672 -52 738 -117 792 -181C814 -180 827 -188 832 -200ZM539 -771C600 -610 737 -493 885 -415C894 -462 930 -517 983 -531L984 -547C832 -590 647 -661 555 -784C588 -787 602 -792 605 -806L422 -854C379 -710 191 -498 21 -388L27 -377C225 -456 439 -617 539 -771ZM48 25 57 54H928C943 54 954 49 957 38C909 -4 830 -65 830 -65L760 25H550V-289H883C897 -289 907 -294 910 -305C867 -344 793 -400 793 -400L729 -317H550V-466H710C724 -466 734 -471 737 -482C695 -518 629 -569 629 -569L569 -494H253L261 -466H428V-317H98L106 -289H428V25Z"},"丹":{"w":1000,"d":"M414 -666 404 -660C443 -609 482 -533 487 -466C593 -376 705 -592 414 -666ZM335 -736H689V-381H334L335 -453ZM24 -381 32 -352H211C203 -193 170 -43 51 80L60 88C270 -23 321 -189 332 -352H689V-70C689 -55 684 -48 665 -48C640 -48 513 -56 513 -56V-42C572 -32 597 -18 617 0C635 17 642 46 646 85C789 72 808 25 808 -57V-352H959C973 -352 984 -357 986 -368C949 -409 881 -471 881 -471L821 -381H808V-719C826 -723 838 -731 844 -738L733 -825L679 -764H353L213 -813V-452L212 -381Z"},"事":{"w":1000,"d":"M162 -630V-414H179C226 -414 280 -439 280 -449V-473H437V-381H143L152 -353H437V-262H34L42 -233H437V-142H135L144 -114H437V-47C437 -33 430 -28 412 -28C388 -28 264 -35 264 -35V-22C322 -13 347 -1 365 15C384 31 390 56 394 90C536 78 556 35 556 -44V-114H715V-53H735C773 -53 828 -77 829 -86V-233H957C971 -233 981 -238 983 -249C949 -285 887 -337 887 -337L834 -262H829V-337C848 -341 861 -349 867 -356L758 -438L706 -381H556V-473H719V-439H739C779 -439 837 -461 838 -469V-584C857 -588 869 -596 875 -604L763 -687L709 -630H556V-708H932C947 -708 958 -713 961 -724C914 -764 838 -818 838 -818L771 -737H556V-806C581 -810 591 -820 592 -835L437 -850V-737H36L44 -708H437V-630H288L162 -678ZM556 -233H715V-142H556ZM556 -262V-353H715V-262ZM437 -602V-501H280V-602ZM556 -602H719V-501H556Z"},"情":{"w":1000,"d":"M108 -659H93C100 -591 74 -514 49 -483C26 -462 15 -433 31 -408C52 -380 97 -386 118 -416C145 -460 152 -547 108 -659ZM425 -415V-232C425 -123 420 -7 344 83L352 92C479 29 519 -63 530 -150H768V-56C768 -44 763 -38 749 -38C730 -38 647 -43 647 -43V-29C689 -22 708 -10 721 6C734 22 738 48 741 82C862 71 878 29 878 -44V-358C899 -362 913 -371 919 -379L808 -463L758 -405H553L425 -452ZM535 -377H768V-292H535ZM533 -179 535 -232V-263H768V-179ZM848 -818 789 -740H697V-812C721 -815 728 -824 730 -837L584 -850V-740H380L388 -712H584V-626H409L417 -597H584V-502H354L362 -473H948C963 -473 973 -478 975 -489C935 -527 867 -580 867 -580L807 -502H697V-597H897C911 -597 921 -602 924 -613C885 -648 823 -696 823 -696L768 -626H697V-712H929C943 -712 953 -717 956 -728C916 -765 848 -817 848 -818ZM300 -833 152 -849V89H174C217 89 263 67 263 56V-686C284 -645 304 -582 302 -532C370 -465 459 -604 273 -693L263 -688V-805C290 -809 298 -819 300 -833Z"}}};
const FireText=(()=>{
const DEF={text:'金丹事情',color:'#f7f4ec',accent:'#f0bc60',background:'dark',bgcolor:'#151c2b',duration:4,intensity:1,size:1,direction:'left',fps:30,width:1920,height:1080,glyphs:null,em:0,baseY:0.56,intro:0.8,spacing:0.06};
const VS='#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FS=`#version 300 es
precision highp float;precision highp int;
uniform sampler2D uMask;uniform vec2 uRes;uniform float uEm,uPhase,uFront,uInt,uLo,uHi,uDir,uBase;uniform vec3 uCol,uAcc;uniform vec4 uBg;
out vec4 o;
uint hs(uvec3 v){v=v*1664525u+1013904223u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;v^=v>>16u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;return v.x^v.z;}
float h3(ivec3 v){return float(hs(uvec3(v+4096))>>8u)/16777215.;}
ivec3 wr(ivec3 v,int py,int pz){v.y=((v.y%py)+py)%py;v.z=((v.z%pz)+pz)%pz;return v;}
/* 週期雜訊：y 每 py 格、z 每 pz 格重複，所以往上捲動剛好一圈就接回原處 */
float ns(vec3 p,int py,int pz){vec3 f=fract(p);ivec3 i=ivec3(floor(p));f=f*f*(3.-2.*f);
  #define H(a,b,c) h3(wr(i+ivec3(a,b,c),py,pz))
  return mix(mix(mix(H(0,0,0),H(1,0,0),f.x),mix(H(0,1,0),H(1,1,0),f.x),f.y),mix(mix(H(0,0,1),H(1,0,1),f.x),mix(H(0,1,1),H(1,1,1),f.x),f.y),f.z);}
/* q：em 座標；捲動量是週期的整數倍 */
float fb(vec2 q){return ns(vec3(q.x*2.6,q.y*1.5-uPhase*8.,uPhase*4.),8,4)*.55+ns(vec3(q.x*5.5+7.,q.y*3.-uPhase*16.,uPhase*4.+1.),16,4)*.3+ns(vec3(q.x*11.+3.,q.y*6.-uPhase*32.,uPhase*4.+2.),32,4)*.15;}
float mk(vec2 px){vec2 u=px/uRes;return (u.x<0.||u.x>1.||u.y<0.||u.y>1.)?0.:textureLod(uMask,u,0.).r;}
float ml(vec2 px,float l){return textureLod(uMask,clamp(px/uRes,0.,1.),l).r;}
float lit(float x){float n=(x-uLo)/(uHi-uLo);if(uDir<0.)n=1.-n;return smoothstep(uFront,uFront-.16,n);}
void main(){
  vec2 px=gl_FragCoord.xy,q=px/uEm;
  float H=.95*uInt,h=0.;
  float a=fb(q),b=fb(q+vec2(13.7,0.)),a2=fb(q*vec2(.6,1.)+vec2(5.3,0.));
  /* 每一小段的高低不同，火舌才不會一樣長 */
  H*=.5+1.05*ns(vec3(q.x*2.1,0.,uPhase*6.),1,6);
  float sl=log2(max(1.,H*uEm/44.))+1.5;   // 取樣間隔多大就用多模糊的字形，不留橫紋
  float dt=fract(52.9829189*fract(dot(px,vec2(.06711056,.00583715))));   // 取樣位置照像素座標錯開，消掉殘留的細紋
  for(int i=0;i<44;i++){
    float d=(float(i)+dt)/44.;
    vec2 s=px+vec2(((a-.5)*.3+(mix(a2,b,d)-.5)*1.15*d)*uEm,-d*H*uEm);
    h=max(h,min(1.,ml(s,sl+d*1.3)*1.7)*lit(s.x)*(1.-d*d*.25-d*.75));
  }
  float f=clamp(h*1.5-b*1.1+.14,0.,1.);f*=smoothstep(0.,.22,h);
  /* 字旁壓暗一圈，字才讀得清楚 */
  float m=mk(px),lg=log2(uEm)-3.,halo=clamp(ml(px,max(0.,lg-.6))*1.6,0.,1.);
  vec3 c1=vec3(.36,.05,.03),c2=vec3(.82,.24,.05),c3=uAcc*vec3(1.05,.86,.62),c4=mix(uAcc,vec3(1.,.95,.78),.55);
  vec3 fc=f<.35?mix(c1,c2,f/.35):f<.7?mix(c2,c3,(f-.35)/.35):mix(c3,c4,(f-.7)/.3);
  float fa=smoothstep(.02,.42,f);fc*=1.-.5*halo*(1.-m);
  /* 四周的火光 */
  float L=lit(px.x),gl=ml(px-vec2(0.,.18*uEm),lg+1.4)*L*(.3+.06*(ns(vec3(0.,0.,uPhase*16.),1,16)-.5));
  /* 火星：每顆的出生點、速度、壽命都由編號決定 */
  float sp=0.;
  for(int i=0;i<22;i++){
    float r1=h3(ivec3(i,1,1)),r2=h3(ivec3(i,2,1)),r3=h3(ivec3(i,3,1)),k=r3>.5?2.:1.,t=fract(uPhase*k+r2);
    float x0=mix(uLo,uHi,r1);vec2 c=vec2(x0+(sin(t*6.2832*(1.+r3)+r1*9.)*.1+(r2-.5)*.35*t)*uEm,uBase+(.1+t*(1.+.7*r3)*H)*uEm);
    float rad=(.018+.016*r2)*uEm*(1.-.5*t);sp+=smoothstep(rad+.7,rad-.5,distance(px,c))*(1.-t)*smoothstep(0.,.08,t)*lit(x0);
  }
  sp=min(sp,1.);
  /* 字身：米白，邊緣與底部燒成金色；還沒點燃的是暗炭 */
  float w=.045*uEm,inr=(mk(px+vec2(w,0.))+mk(px-vec2(w,0.))+mk(px+vec2(0.,w))+mk(px-vec2(0.,w)))*.25;
  vec3 tc=mix(uAcc,uCol,clamp(smoothstep(.45,1.,inr)*.75+(q.y-uBase/uEm+.5)*.35,0.,1.));
  tc=mix(vec3(.34,.27,.22),tc,L);
  vec3 c=fc*fa+uAcc*gl*(1.-fa);float al=clamp(max(fa,gl),0.,1.);
  c=mix(c,vec3(.07,.025,.02),halo*(1.-m)*.34*L);al=max(al,halo*(1.-m)*.34*L);
  vec3 sc=mix(uAcc,vec3(1.,.93,.75),.5);c=c*(1.-sp)+sc*sp;al=max(al,sp);
  c=mix(c,tc,m);al=max(al,m);
  o=vec4(c+uBg.rgb*uBg.a*(1.-al),al+uBg.a*(1.-al));
}`;
const rgb=h=>{const n=parseInt(String(h).slice(1),16);return [(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]};
class FireText{
  constructor(canvas,opts){
    const O=this.o=Object.assign({},DEF,opts||{});this.cv=canvas;
    if(!O.glyphs)throw new Error('FireText：沒有給字形');
    const miss=[...O.text].filter(ch=>ch!==' '&&!O.glyphs.glyphs[ch]);if(miss.length)throw new Error('FireText：缺字 '+miss.join(''));
    canvas.width=O.width;canvas.height=O.height;
    const gl=this.gl=canvas.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,preserveDrawingBuffer:true});if(!gl)throw new Error('FireText：沒有 WebGL2');
    const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x)||'著色器編譯失敗');return x};
    const P=this.p=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,VS));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);
    if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(P)||'著色器連結失敗');gl.useProgram(P);
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
    const a=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
    const L=this.layout=this._layout(),m=this.mask=this._mask(L);
    gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,m);gl.generateMipmap(gl.TEXTURE_2D);
    [[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(([k,v])=>gl.texParameteri(gl.TEXTURE_2D,k,v));
    const U=n=>gl.getUniformLocation(P,n),u1=(n,v)=>gl.uniform1f(U(n),v);
    gl.uniform2f(U('uRes'),O.width,O.height);u1('uEm',L.em);u1('uLo',L.x);u1('uHi',L.x+L.w);u1('uInt',O.intensity);u1('uDir',O.direction==='right'?-1:1);u1('uBase',O.height-L.mid);
    gl.uniform3fv(U('uCol'),rgb(O.color));gl.uniform3fv(U('uAcc'),rgb(O.accent));gl.uniform4fv(U('uBg'),O.background==='none'?[0,0,0,0]:[...rgb(O.bgcolor),1]);
    this.uPhase=U('uPhase');this.uFront=U('uFront');gl.viewport(0,0,O.width,O.height);gl.disable(gl.BLEND);
    this.frames=Math.round(O.duration*O.fps);this.introFrames=Math.round(O.intro*O.fps);
  }
  _layout(){
    const O=this.o,G=O.glyphs,adv=ch=>ch===' '?0.33:G.glyphs[ch].w/G.em,T=[...O.text],W=T.reduce((s,c)=>s+adv(c),0)+O.spacing*(T.length-1);
    const em=O.em||Math.min(O.width*0.76/W,O.height*0.26)*O.size;let x=(O.width-W*em)/2;const x0=x,mid=O.height*O.baseY;
    const run=T.map(c=>{const r={c,x};x+=(adv(c)+O.spacing)*em;return r});
    if(x0<0||mid-em*1.3<0||mid+em*0.6>O.height)this.clipped=true;
    return {em,x:x0,w:W*em,mid,run};
  }
  _mask(L){
    const O=this.o,cv=document.createElement('canvas');cv.width=O.width;cv.height=O.height;const c=cv.getContext('2d');
    c.fillStyle='#000';c.fillRect(0,0,cv.width,cv.height);c.fillStyle='#fff';const k=L.em/O.glyphs.em;
    L.run.forEach(r=>{if(r.c===' ')return;c.save();c.translate(r.x,L.mid+L.em*0.37);c.scale(k,k);c.fill(new Path2D(O.glyphs.glyphs[r.c].d));c.restore()});
    return cv;
  }
  /** 畫第 n 格（0 起算）。點燃段之後剛好走完一圈，所以第 introFrames 格與最後一格的下一格相同。 */
  renderFrame(n){
    const I=this.introFrames,loop=this.frames-I,ph=((n-I)%loop+loop)%loop/loop,gl=this.gl;
    gl.uniform1f(this.uPhase,ph);gl.uniform1f(this.uFront,n>=I?2:n/Math.max(1,I)*1.2);gl.drawArrays(gl.TRIANGLES,0,3);
  }
  /** 即時播放：intro 為真先點燃一次，之後只循環燃燒段；hold() 回真時停在原格不畫。
   *  裝置太慢（平均一格超過 0.15 秒）就停成一張靜止的火焰，不拖累整個網頁（this.still）。 */
  play(intro,hold){
    this.stop();let k=intro?0:this.introFrames,last=0,n=0,sum=0;const step=1000/this.o.fps;
    const tick=t=>{this.raf=requestAnimationFrame(tick);if(t-last<step-2)return;const gap=t-last;last=t;if(hold&&hold()){n=0;sum=0;return}
      if(n++>3){sum+=gap;if(n===24&&sum/20>150){this.still=true;this.renderFrame(this.introFrames+20);this.stop();return}}
      this.renderFrame(k);k++;if(k>=this.frames)k=this.introFrames};
    this.raf=requestAnimationFrame(tick);
  }
  stop(){if(this.raf)cancelAnimationFrame(this.raf);this.raf=null}
}
return FireText;
})();

