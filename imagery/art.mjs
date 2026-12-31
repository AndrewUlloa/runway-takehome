// Card and Open Graph art. One shader draws every still and loop.
// Colours come from the design system. WebGL needs them as numbers, so they are read
// from the hex copy. The get-started amber and release coral are built around two
// colours on docs.dev.runwayml.com, so every group stays a distinct hue.
import hexColors from "../design-system/hex.json" with { type: "json" };

const { palette, artwork } = hexColors;
const {
  gray,
  brand,
  aqua,
  green,
  magenta,
  orange,
  pink,
  purple,
  teal,
  yellow,
} = palette;
const FRAG = `#version 300 es
precision highp float;
uniform vec2 uRes; uniform float uT, uSeed, uShift, uZoom; uniform int uForm; uniform vec3 uPal[4]; uniform vec3 uAlt; uniform float uTilt;
out vec4 o;
#define TAU 6.2831853
float h1(float n){return fract(sin(n*127.1+311.7)*43758.5453);}
uint pcg(uint v){uint s=v*747796405u+2891336453u;uint w=((s>>((s>>28u)+4u))^s)*277803737u;return (w>>22u)^w;}
float h2(vec2 p){return float(pcg(uint(int(floor(p.x))+70000)+pcg(uint(int(floor(p.y))+70000))))/4294967295.;}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
vec3 ramp(float x){x=clamp(x,0.,1.)*3.;return x<1.?mix(uPal[0],uPal[1],smoothstep(0.,1.,x)):x<2.?mix(uPal[1],uPal[2],smoothstep(0.,1.,x-1.)):mix(uPal[2],uPal[3],smoothstep(0.,1.,x-2.));}
// THE RULE: light arrives from one side. The lit edge is crisp, then it falls away inside the form.
const vec2 LD=vec2(-.62,.785);
void lay(inout vec3 c,float d,float dl,float w,float gain,float occ){
  float e=1.2/uRes.y; float m=smoothstep(e,-e,d); float n=clamp((dl-d)/.006,-1.,1.);
  float lit=.10+.90*smoothstep(-.35,1.,n); float v=exp(min(d,0.)/w)*lit;
  float back=exp(min(d,0.)/(w*.35))*smoothstep(.2,1.,-n)*.22;
  c*=1.-m*occ; c+=(ramp(.10+.90*v)*(.10+1.05*v)+uAlt*back*2.)*m*gain;
}
#define LAY(D,w,g,o) {vec2 P=p; float d0=(D); P=p+LD*.006; float d1=(D); lay(c,d0,d1,w,g,o);}
// Flat forms: light enters one named edge. m = mask distance, dep = depth from that edge.
void pane(inout vec3 c,float m,float dep,float w,float gain,float occ){
  float e=1.2/uRes.y; float k=smoothstep(e,-e,m); float v=exp(-max(dep,0.)/w);
  c*=1.-k*occ; c+=(ramp(.10+.90*v)*(.08+1.05*v))*k*gain;
}
float circle(vec2 p,float r){return length(p)-r;}
float box(vec2 p,vec2 b){vec2 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,q.y),0.);}
vec3 scene(vec2 p){
  float s=uSeed; float a=uT*TAU; float j=h1(s)-.5, k=h1(s+3.)-.5;
  // ground: a slow blurred field, as in Runway's own model cards
  vec2 q=rot(-.35+j*.5)*p; float n=vn(q*vec2(.8,2.3)+vec2(h1(s+11.)*50.+.25*cos(a),h1(s+12.)*50.+.25*sin(a)));
  float n2=vn(q*vec2(1.5,1.1)+vec2(h1(s+13.)*50.-.2*sin(a),h1(s+14.)*50.+.2*cos(a)));
  vec3 c=mix(ramp(.12+.42*n),uAlt,smoothstep(.35,.85,n2)*.75)*(.22+.72*n);
  if(uForm==0){ // sweep: one gesture, start to finish
    mat2 R=rot(-.42+j*.35);
    #define SW(o,k) ((R*(P+vec2(.05,.04))).y+(R*(P+vec2(.05,.04))).x*(R*(P+vec2(.05,.04))).x*k-(o))
    LAY(SW(.17+.02*sin(a),.35),.34,1.05,.55)
    LAY(SW(-.16+.03*sin(a+1.),.42),.16,.62,.55)
  } else if(uForm==1){ // index: many entries, entering from the right so the title side stays calm
    vec2 r=rot(j*.10)*p; for(int i=0;i<7;i++){ float f=float(i); float top=.60-.2*f; float ph=h1(f*3.1+s*9.);
      float end=mix(-.30,.72,ph)+.02*sin(a+ph*6.); float l=.60+.40*h1(f+s*4.);
      pane(c,max(max(r.y-top,top-.30-r.y),-r.x-end),top-r.y,.075,l,.88);}
  } else if(uForm==2){ // split: one idea, then its parts
    float x0=-.62+j*.15; float t=smoothstep(x0,x0+1.15,p.x);
    for(int i=0;i<4;i++){ float f=1.5-float(i); float on=.6+.4*cos(a-f*1.57); float w=mix(.13,.17,t);
      float y=p.y-f*.30*t-k*.08-.012*sin(a+f*1.4); pane(c,abs(y)-w,w-y,.10,mix(.9,.35+.75*on,t),.80);}
  } else if(uForm==3){ // overlap: ingredients becoming one result
    mat2 R=rot(j*.9); for(int i=0;i<4;i++){ float f=float(i); vec2 ctr=vec2((f-1.5)*(.31+.02*sin(a)),.05*sin(f*2.+s)); LAY(circle(R*P-ctr,.40),.17,.62+.12*f,.42)}
  } else if(uForm==4){ // frames: steps that hand light along, going up or down
    float up=h1(s+9.)>.5?1.:-1.; float tall=mix(.17,.33,h1(s+5.)); float rise=up*mix(.05,.10,h1(s+7.));
    vec2 r=rot(up*(.10+j*.10))*p; for(int i=0;i<6;i++){ float f=float(i)-2.5; float on=.5+.5*cos(a-float(i)*TAU/6.-s*4.);
      vec2 u=r-vec2(f*.30,f*rise+k*.10); pane(c,box(u,vec2(.20,tall))-.025,u.x+.225,.13,.45+.65*on,.88);}
  } else if(uForm==5){ // steps: measured growth. The offset keeps both end steps at least a quarter wide
    float w=.24; float X=.5*uRes.x/uRes.y-uShift; float fr=.45+.12*h1(s); float o=X-w*(fr-.5)-w*floor((X-w*(fr-.5))/w+.5);
    for(int i=0;i<13;i++){ float f=float(i)-6.; float top=-.09+.085*f+.05*h1(f+s)+.02*sin(a+f);
      pane(c,max(abs(p.x-f*w-o)-w*.5,p.y-top),top-p.y,.20,.95,.86);}
  } else if(uForm==6){ // line: a boundary, clearly drawn
    vec2 r=rot(-.16+j*.2)*p; float x=r.x-.10-.02*sin(a);
    pane(c,x,.0-x,.42,.95,.7); pane(c,max(-x+.045,abs(r.y-.02)-.9),x-.045,.11,.80,.8);
  } else if(uForm==7){ // horizon: something new coming up
    for(int i=5;i>=0;i--){ float f=float(i); float RR=.36+f*.155+.008*sin(a-f); LAY(circle(P-vec2(j*.5+.12,-.55),RR),.13,1.1-.10*f,.55)}
  } else if(uForm==8){ // aperture: the place you try things
    vec2 ho=vec2(.05*cos(a),.05*sin(a));
    LAY(max(circle(P-vec2(.12+j*.25,0),.47),.20-length(P-vec2(.12+j*.25,0)-ho)),.17,1.1,.80)
  } else if(uForm==10){ // handoff: one gives to another
    vec2 r0=vec2(.02+j*.15,-.02); vec2 dir=vec2(cos(.62+j*.4),sin(.62+j*.4)); float m=.012*sin(a);
    LAY(circle(P-r0+dir*.20,.42),.24,.85,.72)
    LAY(circle(P-r0-dir*(.36+m),.17),.12,1.2,.85)
  } else if(uForm==9){ // field: no form, only light
    c*=1.5;
  }
  return c;
}
void main(){
  vec2 p=(gl_FragCoord.xy-.5*uRes)/uRes.y; p.x-=uShift; p=rot(uTilt)*p/uZoom;
  // directional smear: the camera was moving
  vec2 dir=vec2(cos(-.35),sin(-.35)); vec3 c=vec3(0.); float W=0.;
  float j=h2(gl_FragCoord.xy);
  for(int i=0;i<28;i++){ float u=(float(i)+j)/28.; float w=exp(-u*3.2); c+=scene(p-dir*u*.075)*w; W+=w; }
  c/=W;
  c=1.-exp(-c*1.75); c=pow(c,vec3(.86));
  vec2 g=floor(gl_FragCoord.xy*(1080./uRes.y)*.95);
  float gr=(h2(g)+h2(g+409.)-1.); vec3 gc=vec3(h2(g+3.),h2(g+701.),h2(g+1103.))-.5;
  float L=dot(c,vec3(.3,.6,.1)); c+=(gr*.17+gc*.07)*(.25+.75*sqrt(L));
  o=vec4(clamp(c,0.,1.),1.);
}`;

const FORMS = [
  "sweep",
  "index",
  "split",
  "overlap",
  "frames",
  "steps",
  "line",
  "horizon",
  "aperture",
  "field",
  "handoff",
];

/** Docs group sets the colour. */
export const GROUPS = {
  "get-started": {
    ramp: artwork.amber,
    alt: artwork.rust,
  },
  generate: {
    ramp: [brand[30], brand[50], brand[70], brand[90]],
    alt: purple[60],
  },
  build: {
    ramp: [magenta[20], magenta[60], magenta[80], magenta[95]],
    alt: orange[50],
  },
  production: {
    ramp: [green[20], green[60], green[80], green[95]],
    alt: aqua[40],
  },
  manage: {
    ramp: [aqua[20], aqua[60], aqua[80], aqua[95]],
    alt: brand[50],
  },
  policies: {
    ramp: [gray[180], gray[130], gray[90], gray[20]],
    alt: yellow[40],
  },
  releases: {
    ramp: artwork.coral,
    alt: magenta[40],
  },
  playground: {
    ramp: [pink[20], pink[60], pink[80], pink[95]],
    alt: purple[50],
  },
};

/** Page type sets the form. */
export const TYPES = {
  quickstart: "sweep",
  guide: "frames",
  concept: "split",
  model: "field",
  recipe: "overlap",
  reference: "index",
  policy: "line",
  release: "horizon",
  playground: "aperture",
  console: "steps",
  share: "field",
  gift: "handoff",
};

/** Page address sets the placement, so a page keeps its picture forever. */
export function seedFrom(slug) {
  let h = 2166136261;
  for (const c of slug) {
    h = Math.imul(h ^ c.codePointAt(0), 16777619);
  }
  return (h >>> 0) / 2 ** 32;
}

// Model pages have no form, so the second light varies to tell them apart.
const MODEL_LIGHTS = [purple[60], aqua[60], brand[70], teal[60], purple[70]];
const spread = (seed, k) => (seed * k) % 1;

export function artFor({ type, group, slug, seed, zoom, tilt }) {
  const s = seed ?? seedFrom(slug);
  // These forms have straight ends, so they only use placements that never leave
  // a thin slice of a shape at the edge of the frame.
  const level = type === "console" || type === "reference";
  const stepped = type === "guide";
  const art = {
    form: TYPES[type],
    ...GROUPS[group],
    seed: s,
    zoom:
      zoom ??
      (level
        ? 1
        : stepped
          ? [1, 1.05, 1.1][Math.floor(spread(s, 17) * 3)]
          : 0.9 + 0.45 * spread(s, 17)),
    tilt: tilt ?? (level || stepped ? 0 : (spread(s, 31) - 0.5) * 0.5),
  };
  if (type === "model") {
    art.alt = MODEL_LIGHTS[Math.floor(spread(s, 53) * MODEL_LIGHTS.length)];
  }
  return art;
}

const hex = (h) =>
  [1, 3, 5].map((i) => (parseInt(h.slice(i, i + 2), 16) / 255) ** 1.6);
export function draw(
  cv,
  { form, ramp, alt, seed = 0.3, t = 0, shift = 0, zoom = 1, tilt = 0 },
) {
  const gl = cv.getContext("webgl2", {
    preserveDrawingBuffer: true,
    antialias: false,
  });
  if (!cv._p) {
    const mk = (ty, s) => {
      const x = gl.createShader(ty);
      gl.shaderSource(x, s);
      gl.compileShader(x);
      if (!gl.getShaderParameter(x, gl.COMPILE_STATUS))
        throw Error(gl.getShaderInfoLog(x));
      return x;
    };
    const pr = gl.createProgram();
    gl.attachShader(
      pr,
      mk(
        gl.VERTEX_SHADER,
        `#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0,1);}`,
      ),
    );
    gl.attachShader(pr, mk(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(pr);
    cv._p = pr;
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    const l = gl.getAttribLocation(pr, "a");
    gl.enableVertexAttribArray(l);
    gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
  }
  const pr = cv._p,
    u = (n) => gl.getUniformLocation(pr, n);
  gl.useProgram(pr);
  gl.viewport(0, 0, cv.width, cv.height);
  gl.uniform2f(u("uRes"), cv.width, cv.height);
  gl.uniform1f(u("uT"), t);
  gl.uniform1f(u("uSeed"), seed);
  gl.uniform1f(u("uShift"), shift);
  gl.uniform1f(u("uZoom"), zoom);
  gl.uniform1f(u("uTilt"), tilt);
  gl.uniform1i(u("uForm"), FORMS.indexOf(form));
  gl.uniform3fv(u("uPal"), ramp.flatMap(hex));
  gl.uniform3fv(u("uAlt"), hex(alt));
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}

// Short words that belong with the word after them.
const LINKS = {
  fr: /(?<![\p{L}])(à|a|au|aux|de|des|du|en|et|la|le|les|ou|par|pour|sur|un|une|vos|votre) /giu,
  "pt-br":
    /(?<![\p{L}])(a|as|com|da|das|de|do|dos|e|em|na|no|o|os|ou|para|por|seu|seus|sua|um|uma) /giu,
  // "Reference", as in "reference videos".
  ko: /(참조) /g,
};

/** Keeps a model's name and version on one line, and lets a long English name
 * part from the Japanese word after it, which would otherwise split. In French
 * and Portuguese, a line never ends on a word such as "de". */
export const breaks = (title, lang) =>
  title
    .replace(
      /[A-Z][a-z]+ (?=\d)|Runway (?=Dev)|Nano (?=Banana)|Muse (?=Video|Image)/g,
      (name) => name.replaceAll(" ", "\u00a0"),
    )
    .replace(LINKS[lang] ?? /$^/, "$1\u00a0")
    .replace(/([A-Za-z]{4,})(?=[\u30a1-\u30f6])/g, "$1\u200b");
