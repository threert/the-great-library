import{$a as Ir,$b as mo,A as sn,Aa as Mr,Ad as Gr,Ba as Ht,Bc as Or,Bd as Rt,C as Qn,Cb as so,Cd as _i,D as bn,Da as Tr,Db as lo,Dd as Do,E as rr,Ea as br,Eb as kt,Ec as To,Ed as Uo,Fa as Rr,Fd as Oo,G as ar,Gb as Vt,Gd as kr,H as or,Ha as si,Hb as hi,Hd as Fo,I as sr,Ia as Me,Ic as gi,Id as Bo,J as Jn,Ja as li,Jb as xt,Jc as bo,Jd as Vr,K as lr,Ka as Ne,Kc as Fr,L as Rn,La as Ar,Lb as co,M as ln,Ma as ci,Mb as uo,N as Ft,Na as ui,Nb as fo,O as ve,Oa as fi,Ob as Xe,P as Ie,Pa as wr,Pb as me,Pc as Ro,Q as ei,Qa as yr,Qb as Et,R as de,Ra as di,Rb as zt,S as gt,Sa as Pn,T as F,Ta as Ln,Tb as po,U as q,Ua as un,Ub as Te,V as ti,Va as lt,Vb as Dn,W as ni,Wa as Cr,Wb as Qe,Xa as In,Xb as St,Xc as Ao,Y as An,Ya as Gt,Yb as ho,Yc as wo,Z as Se,Za as Pr,Zc as yo,_ as ii,_a as Lr,a as Za,aa as ri,ab as Nr,b as ja,ba as wn,bb as no,bc as go,c as Wi,ca as V,cc as Dr,da as cr,db as io,e as on,ea as ur,eb as ro,ed as Wt,f as Qa,fa as He,fb as De,g as Ja,ga as cn,h as eo,ha as fr,hb as ao,hd as Co,i as Xi,ia as ot,ib as oe,ic as mi,id as Po,j as qi,ja as ai,jb as Nn,k as Ki,ka as oi,kc as _o,kd as ct,l as Yi,la as yn,lb as vt,lc as vo,ld as qe,m as $i,ma as dr,mc as xo,md as fn,n as Zi,na as Bt,nc as Ur,nd as Lo,o as Tn,oa as st,ob as se,od as Xt,p as ji,pa as pr,pc as Eo,pd as Br,q as to,qa as hr,qc as Mt,qd as U,r as Qi,ra as mr,rb as xe,rc as So,rd as j,s as at,sa as gr,sc as Mo,sd as Ke,t as Ji,ta as Cn,td as B,u as er,ua as _t,ub as pi,ud as Tt,v as jn,va as _r,vc as ge,vd as dn,w as tr,wa as vr,wb as ee,wd as Io,x as nr,xa as xr,xb as oo,xd as Hr,y as We,ya as Er,yd as bt,z as ir,za as Sr,zd as No}from"./chunk-MZEG7YTM.js";var R={Calf:0,Morocco:1,Vellum:2,Victorian:3,Buckram:4,Wrapper:5,Quarter:6},qt=i=>[(i>>16)/255,(i>>8&255)/255,(i&255)/255],Ho=[8014374,9067056,7027999,9726012,5977376,9265728,7816227,4860442].map(qt),Go=[6165524,7281176,1389603,1846090,2365461,4592158,2047797,8004631,2826560,3810322].map(qt),Ks=[14470048,13811086,15063220,13218949,14206879].map(qt),Ys=[2049590,2504287,8068894,4008530,4541478,9062943,1526357,2763308,8217128,5579834,3496570,4667692,9383714,4870980,2117449,9061666].map(qt),$s=[7150363,1912658,2310187,3749167,7299651,5002592,9194018,2903125,5775407,10193507,1842206,6967603].map(qt),Zs=[14273446,13085050,12173488,13612960,11122367,14209213,13209450,14734773].map(qt),ko=[8131858,1191967,1380879,5902352,1779523,7023122,2757133].map(qt);function js(i){let e=i[0];return e==="K"||e==="J"?[[R.Calf,6],[R.Buckram,3],[R.Quarter,1],[R.Morocco,1]]:i==="PA"||i==="BR"||i==="BX"||i==="BS"?[[R.Vellum,4],[R.Calf,4],[R.Morocco,2],[R.Quarter,1]]:i==="PZ"||i==="PS"?[[R.Victorian,7],[R.Buckram,2],[R.Wrapper,.7],[R.Morocco,1],[R.Quarter,1]]:i==="PQ"?[[R.Quarter,4],[R.Wrapper,2],[R.Morocco,3],[R.Calf,2],[R.Victorian,1]]:i==="PT"||i==="PH"?[[R.Quarter,3],[R.Victorian,4],[R.Buckram,2],[R.Calf,1]]:e==="D"||e==="E"||e==="F"||e==="C"?[[R.Calf,4],[R.Morocco,3],[R.Victorian,3],[R.Quarter,2],[R.Buckram,1]]:e==="Q"||e==="T"||e==="R"||e==="S"?[[R.Victorian,4],[R.Buckram,4],[R.Calf,2],[R.Quarter,2]]:e==="A"||e==="Z"?[[R.Buckram,4],[R.Quarter,3],[R.Calf,3]]:[[R.Calf,2],[R.Morocco,2],[R.Victorian,4],[R.Quarter,2],[R.Buckram,1.5],[R.Vellum,.5]]}var Qs={[R.Calf]:Ho,[R.Morocco]:Go,[R.Vellum]:Ks,[R.Victorian]:Ys,[R.Buckram]:$s,[R.Wrapper]:Zs,[R.Quarter]:[...Ho,...Go]};function Vo(i,e){let t=i.titles.length,n=new Array(t);for(let p=0;p<t;){let m=1,g=i.author[p],_=ct(i.id[p]*7+1),S=!/^(|Various|Anonymous|Unknown)$/i.test(i.surnames[g]);for(;p+m<t&&i.author[p+m]===g&&m<40;)m++;let T=1;m>=3&&_()<(S?.62:.8)&&(T=Math.min(m,3+Math.floor(_()*_()*14)));let v=i.id[p],x=i.classes[i.cls[p]][0],E=Lo(_(),js(x)),M=.8+.34*_(),b=(_()-.5)*.1,w=fn(_(),Qs[E]),L=w[0]*.3+w[1]*.6+w[2]*.1,O=w.map((W,N)=>Math.min(1,Math.max(0,(L+(W-L)*.86)*M*(1+b*(1-N))))),y=fn(_(),ko),C=_()<.5?y:fn(_(),ko),H=_(),P=Math.exp((_()-.5)*.9),I=_()*_(),z=E<=R.Vellum||E===R.Quarter?_()<.75?5:_()<.5?4:6:0,K=E===R.Vellum&&_()<.6;for(let W=0;W<T;W++,p++){let N=ct(i.id[p]*13+5),Ae=.0335*(T>1?P*(.85+.3*N()):Math.exp((N()+N()+N()-1.5)*.95));n[p]={n:p,style:E,seed:v,own:i.id[p],w:Math.min(.092,Math.max(.0115,Ae)),h:T>1?H:H*.35+N()*.65,d:0,cover:O,label:y,label2:C,bands:K?0:z,gilt:I*(.8+.4*N()),wear:Math.min(1,.15+.85*N()*N()+(E===R.Calf?.12:0)),round:0,at:e[0],row:0,x:0,y:0,turn:0,back:0,layer:0,u:0,v:0},E===R.Wrapper&&(n[p].w*=.62)}}let a=e.length*Rt.length*bt*.965,r=0;for(let p of n)r+=p.w+7e-4;let s=a/r,l=n.map(p=>p.w*s),o=n.map(p=>p.h),u=new Map,c=0,f=p=>{let m=!1;c=0,u.clear(),n.forEach((g,_)=>{g.w=l[_]*p,g.h=o[_]});for(let[g,_]of e.entries()){u.set(_,i.classes[i.cls[Math.min(c+200,t-1)]][1]);for(let S=Rt.length-1;S>=0;S--){let T=e.length*Rt.length-(g*Rt.length+(Rt.length-1-S)),v=ct(g*131+S*7+29),x=Rt[S],E=No+Gr;for(let P=0;P<S;P++)E+=Rt[P]+Gr;let M=0,b=T===1,w=-bt/2+.004,L=bt/2-.004,O=c,y=v()<.16?3+Math.floor(v()*3):0,C=v();for(;c<t;){let P=n[c],I=ct(P.own*17+11),z=(P.style===R.Wrapper?.6:.68)+.27*P.h,K=x*Math.min(.955,z),W=Math.min(dn-.045,K*(.66+.1*I()));if(y&&c-O>8&&w>-bt/2+C*bt*.8&&M===0){let Ae=E,Ee=0;for(let k=0;k<y&&c<t;k++){let J=n[c],Y=x*(.6+.12*qe(J.own)),ue=Math.min(dn-.05,Y*.7);if(Ae+J.w>E+x*.9||w+Y>L)break;Object.assign(J,{at:_,row:S,h:Y,d:ue,x:w+Y+.004+.012*I(),y:Ae,turn:Math.PI/2,back:.012+.02*I()}),Ae+=J.w+4e-4,Ee=Math.max(Ee,Y+.018),c++}if(M=1,Ee){w+=Ee+.006;continue}continue}if(w+P.w>L&&!b)break;let N=.006+.011*I()*I()+(I()<.03?.02*I():0)-(I()<.012?.022:0);Object.assign(P,{at:_,row:S,h:K,d:W,x:w,y:E,turn:0,back:N}),w+=P.w+3e-4+8e-4*I(),c++}let H=L-w;if(H>.012&&c-O>3){let P=Math.min(3,1+Math.floor(v()*3)),I=n[c-1].h,z=Math.min(.2,Math.asin(Math.min(.9,H*.72/I))),K=w-5e-4;for(let W=1;W<=P;W++){let N=n[c-W];if(N.turn)break;N.turn=-z,N.x=K-N.w*Math.cos(z),N.y=E+N.w*Math.sin(z),K-=N.w/Math.cos(z)}}b&&w>L&&(m=!0)}}return!m},d=.9,h=1.1;for(let p=0;p<9;p++){let m=(d+h)/2;f(m)?d=m:h=m}if(!f(d))throw new Error("the books do not fit");for(let p of n)p.w<.0212&&(p.bands=0);for(let p of n)p.round=p.style===R.Wrapper?4e-4:Math.min(.0085,p.w*(.13+.12*qe(p.seed)));return{books:n.slice(0,c),cases:e,subject:u}}function zr(i,e,t,n=6){let a=l=>Math.ceil(Js(l)*t)+n,r=l=>Math.ceil(l.h*t)+n,s=[];for(let l=0;l<i.length;){let o=0,u=l;for(;u<i.length&&o<e*e;)o+=a(i[u])*r(i[u]),u++;for(;;u-=Math.max(1,Math.ceil((u-l)*.004))){let c=i.slice(l,u).sort((m,g)=>g.h-m.h),f=0,d=0,h=0,p=!0;for(let m of c){let g=a(m),_=r(m);if(f+g>e&&(f=0,d+=h,h=0),h||=_,d+h>e){p=!1;break}m.layer=s.length,m.u=f+n/2,m.v=d+n/2,f+=g}if(p)break}s.push(u),l=u}return s}var Js=i=>i.w+i.round*i.round*8/(3*i.w);var vi=["Cinzel","EB Garamond","Playfair Display","Libre Baskerville","Old Standard","Unifraktur","Josefin Sans","IM Fell SC","Limelight","Noto Serif SC"],el=["Cinzel.ttf","EBGaramond.ttf","PlayfairDisplay.ttf","LibreBaskerville.ttf","OldStandard-Bold.ttf","UnifrakturMaguntia-Book.ttf","JosefinSans.ttf","IMFeENsc28P.ttf","Limelight-Regular.ttf","NotoSerifSC-subset.ttf"];var Un=i=>i>11904;var zo=(i="assets/fonts/")=>Promise.all(vi.map(async(e,t)=>{let n=new FontFace(e,`url(${i}${el[t]})`,{weight:"100 900"});document.fonts.add(await n.load())}));function Wo(i){let e=new Set,t=p=>{for(let m of p){e.add(m);for(let g of m.toUpperCase())e.add(g)}};i.titles.forEach(t),i.surnames.forEach(t),i.authors.forEach(t),t("ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,&\xB7-VOL");let n=[],a=[],r=[];for(let p of e){let m=p.codePointAt(0);m<=32||(Un(m)?r:m<592||m>=8208&&m<8240?n:m<1328||m>=7680&&m<8192?a:[]).push(p)}let s=document.createElement("canvas");s.width=s.height=4096;let l=s.getContext("2d",{willReadFrequently:!0});l.fillStyle="#000",l.fillRect(0,0,4096,4096),l.fillStyle="#fff",l.textBaseline="alphabetic";let o=Math.ceil(60*1.36),u=[],c=0,f=0;for(let p=0;p<vi.length;p++){let m=new Map;u.push(m),l.font=`${[600,600,700,700,700,400,600,400,400,700][p]} 60px "${vi[p]}"`;for(let g of p===9?r:p===1?[...n,...a]:n){let _=l.measureText(g).width,S=Math.ceil(_+2*.06*60);if(c+S+2>4096&&(c=0,f+=o+2),f+o>4096)throw new Error("the letters do not fit");l.fillText(g,c+.06*60,f+1.02*60),m.set(g,{x:c/4096,y:f/4096,w:S/4096,h:o/4096,adv:_/60}),c+=S+2}}let d=l.getImageData(0,0,4096,4096).data,h=new Uint8Array(4096*4096);for(let p=0;p<h.length;p++)h[p]=d[p*4];return s.width=s.height=1,{of:(p,m)=>u[p].get(m)??u[Un(m.codePointAt(0))?9:1].get(m),pixels:h,size:4096}}var Xo=`
struct Spine { rect: vec4f, mm: vec4f, cover: vec4f, label: vec4f, label2: vec4f, t: vec4f }
struct Frame { size: f32, ppmm: f32, pad: vec2f }
@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var<storage, read> spines: array<Spine>;
struct V { @builtin(position) at: vec4f, @location(0) p: vec2f, @location(1) @interpolate(flat) i: u32 }
@vertex fn vs(@builtin(vertex_index) v: u32, @builtin(instance_index) i: u32) -> V {
  let s = spines[i]; let c = vec2f(f32(v & 1u), f32(v >> 1u));
  // Two texels more all round, so that the filter never reaches a neighbour.
  let px = s.rect.xy - 2.0 + c * (s.rect.zw + 4.0);
  var o: V; o.at = vec4f(px / frame.size * 2.0 - 1.0, 0.0, 1.0); o.at.y = -o.at.y;
  o.p = vec2f((px.x - s.rect.x - s.rect.z * 0.5) / frame.ppmm, (s.rect.y + s.rect.w - px.y) / frame.ppmm); o.i = i; return o;
}
fn h11(n: f32) -> f32 { return fract(sin(n * 127.1) * 43758.5453); }
fn h21(p: vec2f) -> f32 { var q = fract(vec3f(p.xyx) * vec3f(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
fn h22(p: vec2f) -> vec2f { var q = fract(vec3f(p.xyx) * vec3f(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
fn noise(p: vec2f) -> f32 { let i = floor(p); let f = fract(p); let u = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2f(1, 0)), u.x), mix(h21(i + vec2f(0, 1)), h21(i + vec2f(1, 1)), u.x), u.y); }
fn fbm(q: vec2f) -> f32 { var p = q; var a = 0.5; var s = 0.0; for (var k = 0; k < 5; k++) { s += a * noise(p); p = mat2x2f(1.6, 1.2, -1.2, 1.6) * p + 17.3; a *= 0.5; } return s; }
fn cells(p: vec2f) -> vec2f { let i = floor(p); let f = fract(p); var a = 9.0; var b = 9.0;
  for (var y = -1; y <= 1; y++) { for (var x = -1; x <= 1; x++) { let g = vec2f(f32(x), f32(y)); let d = g + h22(i + g) - f; let l = dot(d, d); if (l < a) { b = a; a = l; } else if (l < b) { b = l; } } }
  return sqrt(vec2f(a, b)); }
fn line(d: f32, w: f32) -> f32 { let aa = 0.5 / frame.ppmm; return 1.0 - smoothstep(w * 0.5 - aa, w * 0.5 + aa, abs(d)); }
fn disc(d: f32) -> f32 { let aa = 0.5 / frame.ppmm; return 1.0 - smoothstep(-aa, aa, d); }
fn rot(a: f32) -> mat2x2f { return mat2x2f(cos(a), sin(a), -sin(a), cos(a)); }

/** A tooled ornament about the origin, some r millimetres across. */
fn ln(aa: f32, d: f32, w: f32) -> f32 { return 1.0 - smoothstep(w * 0.5 - aa, w * 0.5 + aa, abs(d)); }
fn ds(aa: f32, d: f32) -> f32 { return 1.0 - smoothstep(-aa, aa, d); }
fn flower(q: vec2f, r: f32, kind: i32) -> f32 {
  let p = vec2f(abs(q.x), abs(q.y)) / r; let l = length(p); let a = atan2(p.y, p.x); var g = 0.0; let w = 0.42 / r; let z = 0.5 / frame.ppmm / r;
  if (kind == 0) { // a rose of four petals
    let e = 0.52 + 0.26 * cos(4.0 * a); g = max(ln(z, l - e, w * 1.3), ds(z, l - 0.13)); g = max(g, ln(z, l - e * 0.62, w)); g = max(g, ds(z, length(p - vec2f(0.62, 0.62)) - 0.075));
  } else if (kind == 1) { // a lozenge with dots
    let d = p.x * 1.25 + p.y; g = max(ln(z, d - 0.95, w * 1.4), ln(z, d - 0.78, w)); g = max(g, ds(z, length(p - vec2f(0.0, 0.42)) - 0.09)); g = max(g, ds(z, length(p - vec2f(0.34, 0.0)) - 0.09)); g = max(g, ds(z, l - 0.12));
  } else if (kind == 2) { // a spray: stems that curl away from the middle
    let c = vec2f(0.34, 0.42); let v = p - c; let t = atan2(v.y, v.x); let s = length(v);
    g = ln(z, s - (0.10 + 0.035 * (t + 3.14159)), w * 1.5); g = max(g, ds(z, length(p - vec2f(0.0, 0.80)) - 0.10)); g = max(g, ds(z, length(p * vec2f(2.4, 1.0) - vec2f(0.0, 0.30)) - 0.30)); g = max(g, ds(z, length(p - vec2f(0.78, 0.0)) - 0.07));
  } else if (kind == 3) { // a fleuron of leaves
    let e = abs(sin(2.0 * a)); let o = 0.22 + 0.62 * e * e * e; g = ds(z, l - o) * (1.0 - ln(z, p.y - p.x, w * 1.1)); g = max(g, ln(z, l - 0.93, w));
  } else { // a star
    let e = 0.30 + 0.42 * pow(abs(cos(4.0 * a)), 6.0); g = max(ds(z, l - e) * (1.0 - ds(z, l - 0.12)), ln(z, l - 0.86, w * 1.2));
  }
  return g;
}
struct Out { @location(0) color: vec4f, @location(1) height: f32 }

@fragment fn fs(v: V) -> Out {
  let s = spines[v.i]; let p = v.p; let w = s.mm.x; let H = s.mm.y; let style = i32(s.mm.z); let bands = i32(s.mm.w); let seed = s.cover.w; let gilt = s.label.w; let wear = s.label2.w;
  let hw = w * 0.5; let edge = hw - abs(p.x); let o = vec2f(seed * 917.0, seed * 411.0); let P = p + o; let one = f32(v.i) * 0.37 + seed * 31.0;
  var c = s.cover.rgb; c = c * c * (0.35 + 0.65 * c) + c * 0.06; // to linear light, near enough
  var h = 0.0; var gold = 0.0; let big = fbm(P * 0.035); let mid = fbm(P * 0.16 + 7.0); let fine = noise(P * 1.9);
  let raised = style <= 2 || style == 6; let bare = s.t.x < -1.0; let cloth = style == 3 || style == 4;
  // How much hands and light have taken: at the joints, the head, the tail and what stands out.
  let rub = smoothstep(2.6, 0.0, edge) * 0.75 + smoothstep(5.0, 0.0, min(p.y, H - p.y)) * 0.8;
  var worn = clamp(rub * (0.25 + 1.1 * wear) * smoothstep(0.30, 0.75, mid + 0.25 * wear), 0.0, 1.0);
  var near = 99.0; var k0 = 0;
  if (raised) {
    if (style == 2) { // vellum: smooth, yellowed, a little cockled
      c *= mix(vec3f(0.80, 0.70, 0.52), vec3f(1.05), smoothstep(0.25, 0.7, big)); c *= 0.90 + 0.2 * mid; h += (big - 0.5) * 0.9;
      c *= mix(vec3f(1.0), vec3f(0.62, 0.50, 0.34), smoothstep(0.62, 0.86, fbm(P * 0.09 + 31.0)) * 0.7);
    } else {
      let g = cells(P * vec2f(0.62, 0.55)); let grain = smoothstep(0.02, 0.34, g.y - g.x);
      c *= 0.58 + 0.62 * big + 0.22 * mid; c *= 0.80 + 0.24 * grain; h += (grain - 0.6) * (0.055 + 0.05 * f32(style != 0));
      if (style == 0) { // calf: marbled with acid, and it cracks along the joints
        let tree = fbm(vec2f(P.x * 0.22, P.y * 0.055) + 3.0 * vec2f(fbm(P * 0.05), 0.0)); c *= mix(vec3f(0.50, 0.40, 0.32), vec3f(1.12, 1.06, 1.0), smoothstep(0.32, 0.58, tree));
        c *= 1.0 - 0.45 * smoothstep(0.78, 0.92, noise(P * 0.55 + 90.0)) * h11(one);
      }
      let crack = 1.0 - smoothstep(0.0, 0.035 + 0.02 * wear, abs(noise(vec2f(P.x * 0.75, P.y * 0.045)) - 0.5) / (0.25 + abs(p.x) / hw));
      let cracked = crack * smoothstep(0.45, 0.8, wear + 0.4 * mid); c *= 1.0 - 0.5 * cracked; h -= 0.10 * cracked;
    }
    // Bands: cords under the leather.
    for (var k = 1; k <= bands; k++) { let y = H * (0.06 + 0.94 * f32(k) / f32(bands + 1)); let d = p.y - y; if (abs(d) < abs(near)) { near = d; k0 = k; } }
    let bw = 2.1 + 0.02 * w; let b = 1.0 - smoothstep(bw * 0.45, bw, abs(near));
    h += b * 0.35; worn = max(worn, b * smoothstep(0.50, 0.92, mid + 0.40 * wear) * 0.8); c *= 1.0 - 0.38 * smoothstep(bw + 1.6, bw, abs(near)) * (1.0 - b);
    // Labels between the bands.
    var on = 0.0;
    for (var k = 0; k < 2; k++) {
      let r = select(s.t.xy, s.t.zw, k == 1); let has = r.y > r.x && s.t.y > 0.0;
      if (has) {
        let m = min(p.y - r.x, r.y - p.y); let l = disc(-m - 0.02) * smoothstep(0.1, 0.5, edge + (mid - 0.5) * 0.7 - 0.1);
        var lc = select(s.label.rgb, s.label2.rgb, k == 1); lc = lc * lc * 1.05 + 0.004;
        let chip = 1.0 - smoothstep(0.70, 0.76, fbm(P * 0.13 + f32(k) * 50.0) + 0.28 * wear - 0.12 + 0.3 * smoothstep(1.6, 0.0, m));
        let la = l * max(chip, 0.0) * f32(style != 1 || gilt > 0.45);
        c = mix(c, lc * (0.7 + 0.6 * big) * (0.85 + 0.3 * fine), la); h += la * 0.10; on = max(on, l);
        gold = max(gold, max(line(m - 1.0, 0.42), line(m - 1.9, 0.26)) * l);
      }
    }
    if (style != 2 || gilt > 0.3) {
      // Fillets beside the bands, a roll at the head and the tail.
      if (bands > 0) { let e = abs(near) - bw; gold = max(gold, line(e - 0.55, 0.40)); if (gilt > 0.18) { gold = max(gold, line(e - 1.35, 0.24)); } if (gilt > 0.5) { gold = max(gold, b * line(fract(p.x * 0.42 + near * 0.42) - 0.5, 0.20)); } }
      let q = min(p.y - 2.2, H - 2.2 - p.y); gold = max(gold, line(q, 0.4));
      if (gilt > 0.25) { let z = min(p.y - 5.0, H - 5.0 - p.y); let u = (fract(p.x / 2.9 + 0.5) - 0.5) * 2.9; gold = max(gold, line(length(vec2f(u, z + 0.9)) - 1.35, 0.34)); gold = max(gold, disc(length(vec2f(u, z - 1.0)) - 0.33)); gold = max(gold, line(z - 2.2, 0.28)); }
      // An ornament in every field without a label.
      if (bands > 0 && on < 0.5 && gilt > 0.12) {
        let step = 0.94 * H / f32(bands + 1); let field = floor((p.y - 0.06 * H) / step); var lo = 0.06 * H + field * step; var hi = lo + step; if (field < 0.0) { lo = 0.0; hi = 0.06 * H + step; } if (p.y < 0.06 * H + step) { lo = 6.0; hi = 0.06 * H + step; }
        let q2 = vec2f(p.x, p.y - (lo + hi) * 0.5); let r = min(hw * 0.74, (hi - lo) * 0.5 - bw - 2.2); if (r > 2.0) { gold = max(gold, flower(q2, r, i32(seed * 97.0) % 5)); 
          if (gilt > 0.42) { let cn = vec2f(hw - 1.4, (hi - lo) * 0.5 - bw - 2.0) - abs(q2); gold = max(gold, max(line(min(cn.x, cn.y), 0.3) * f32(min(cn.x, cn.y) > -0.3), disc(length(cn - 2.3) - 0.7))); } }
      }
    }
  } else if (cloth) {
    let k = select(1.15, 0.95, style == 4); var weave = 0.0; let kind = i32(seed * 53.0) % 4;
    if (style == 4 || kind == 0) { weave = 0.5 + 0.25 * (sin(p.x * 6.28 * k) + sin(p.y * 6.28 * k)); } // canvas
    else if (kind == 1) { weave = 0.5 + 0.5 * sin((p.x + p.y) * 5.0) * sin((p.x - p.y) * 1.3 + 2.0 * fine); } // ribbed
    else if (kind == 2) { let g = cells(P * 1.05); weave = smoothstep(0.0, 0.5, g.y - g.x); } // pebbled
    else { weave = 0.5 + 0.5 * sin(p.y * 7.0 + 0.7 * sin(p.x * 1.7)); }
    c *= 0.84 + 0.26 * weave * (0.7 + 0.6 * fine); h += (weave - 0.5) * 0.055;
    c *= 0.72 + 0.56 * big; // the sun takes the colour, unevenly
    let fade = smoothstep(0.35, 0.75, big + 0.35 * wear - 0.1) * (0.12 + 0.5 * wear); let grey = dot(c, vec3f(0.3, 0.6, 0.1)); c = mix(c, vec3f(grey) * vec3f(1.45, 1.25, 0.9), fade * 0.6);
    let q = min(p.y, H - p.y); let r = min(hw, 26.0);
    if (style == 3 && bare) { gold = max(gold, max(line(q - 3.0, 0.6), line(q - 4.4, 0.25))); } else if (style == 3) {
      let d = i32(seed * 131.0) % 5; // blocked in gold and blind
      gold = max(gold, line(q - 3.0, 0.7)); 
      if (d == 0) { gold = max(gold, line(q - 4.6, 0.3)); gold = max(gold, line(q - 12.5, 0.3)); let u = (fract(p.x / 6.4 + 0.5) - 0.5) * 6.4; gold = max(gold, flower(vec2f(u, q - 8.5), 3.1, 3) * f32(q < 12.4)); }
      if (d == 1) { let z = (q - 9.0); gold = max(gold, line(z - 3.2 * sin(p.x * 6.2832 / max(7.0, w / 3.0)), 0.55) * f32(q < 15.0)); gold = max(gold, line(q - 14.5, 0.5)); h -= 0.12 * line(q - 17.0, 0.8); }
      if (d == 2) { gold = max(gold, max(line(edge - 2.2, 0.45), line(edge - 3.4, 0.25)) * f32(q > 3.0)); gold = max(gold, flower(vec2f(p.x, p.y - H * 0.27), min(r * 0.7, H * 0.10), 2)); }
      if (d == 3) { gold = max(gold, flower(vec2f(p.x, p.y - H * 0.24), min(r * 0.62, H * 0.09), 0)); h -= 0.16 * (line(q - 6.0, 0.9) + line(q - 8.0, 0.5)); let u = (fract(p.y / 7.0) - 0.5) * 7.0; h -= 0.10 * line(length(vec2f(edge - 3.0, u)) - 1.6, 0.4) ; }
      if (d == 4) { let u = vec2f(p.x, p.y - H * 0.25); let l = length(u); let a = atan2(u.y, u.x); gold = max(gold, line(l - min(r * 0.62, 12.0), 0.5)); gold = max(gold, line(fract(a * 16.0 / 6.28318) - 0.5, 0.22) * f32(l < min(r * 0.62, 12.0) - 1.2 && l > min(r * 0.62, 12.0) * 0.45)); gold = max(gold, disc(l - min(r * 0.62, 12.0) * 0.32)); }
    } else { gold = max(gold, max(line(q - 4.0, 0.5), line(q - 5.6, 0.25))); }
    worn = max(worn, 0.8 * smoothstep(0.66, 0.9, mid + 0.2 * wear) * rub);
  } else { // paper: browned, foxed, creased
    c *= mix(vec3f(0.70, 0.56, 0.38), vec3f(1.0), smoothstep(0.0, 0.62, big + 0.012 * edge)); c *= 0.90 + 0.2 * fine; c *= 1.0 - 0.5 * smoothstep(0.80, 0.90, noise(P * 0.42)) * vec3f(0.3, 0.6, 0.9);
    let crease = 1.0 - smoothstep(0.0, 0.03, abs(noise(vec2f(P.x * 0.5, P.y * 0.03)) - 0.5)); c *= 1.0 - 0.35 * crease; h -= 0.12 * crease;
    let q = min(p.y, H - p.y); let ink = max(line(q - 6.0, 0.8), line(q - 7.4, 0.3)); c *= 1.0 - 0.9 * ink; 
  }
  // Rubbed places show what is under the surface.
  let under = select(select(vec3f(0.36, 0.20, 0.10), vec3f(0.62, 0.55, 0.42), style == 2), c * 1.7 + 0.035, !raised);
  worn *= select(1.0, 0.75 * smoothstep(0.35, 0.65, noise(P * 0.6 + 40.0) + 0.3 * rub), cloth);
  c = mix(c, under * (0.55 + 0.7 * fine), worn * 0.72); h -= worn * 0.05;
  // Gold goes first where the hand was, then in specks.
  gold *= 1.0 - smoothstep(0.52, 0.80, mid + 0.38 * wear + 0.35 * worn - 0.06); gold *= smoothstep(0.10, 0.30, noise(P * 1.1 + 5.0) + 0.5 - 0.42 * wear);
  let leaf = vec3f(0.89, 0.62, 0.24) * (0.80 + 0.35 * fine); c = mix(c, leaf, gold); h -= gold * 0.05;
  c *= 0.55 + 0.45 * smoothstep(0.0, 1.6, edge); // the joint lies in the shade of the boards
  c *= 1.0 - 0.35 * smoothstep(0.55, 0.9, fbm(P * 0.07 + 60.0)) * smoothstep(H * 0.5, H, p.y); // dust and soot from above
  return Out(vec4f(clamp(c, vec3f(0.0), vec3f(1.0)), gold), h);
}
/** The library's shelf mark: a piece of aged paper at the tail. */
struct M { @builtin(position) at: vec4f, @location(0) p: vec2f, @location(1) @interpolate(flat) b: vec4f }
struct Mark { rect: vec4f, mm: vec4f }
@group(0) @binding(2) var<storage, read> marks: array<Mark>;
@vertex fn mv(@builtin(vertex_index) v: u32, @builtin(instance_index) i: u32) -> M {
  let s = marks[i]; let c = vec2f(f32(v & 1u), f32(v >> 1u)); let px = s.rect.xy + c * s.rect.zw;
  var o: M; o.at = vec4f(px / frame.size * 2.0 - 1.0, 0.0, 1.0); o.at.y = -o.at.y; o.p = (c - 0.5) * s.rect.zw / frame.ppmm; o.b = s.mm; return o;
}
@fragment fn mf(v: M) -> Out {
  let q = abs(v.p) - v.b.xy * 0.5 + 1.4; let d = length(max(q, vec2f(0.0))) + min(max(q.x, q.y), 0.0) - 1.4 + (noise(v.p * 0.9 + v.b.z * 99.0) - 0.5) * 0.35;
  if (d > 0.0) { discard; }
  let P = v.p + v.b.z * 777.0; var c = mix(vec3f(0.50, 0.38, 0.21), vec3f(0.76, 0.68, 0.52), smoothstep(0.2, 0.65, fbm(P * 0.12))) * (0.9 + 0.15 * noise(P * 2.0));
  c *= 1.0 - 0.55 * line(d + 1.3, 0.3); c *= 0.75 + 0.25 * smoothstep(0.0, -0.8, d);
  return Out(vec4f(c, 0.0), 0.16);
}
`,qo=`
struct Frame { size: f32, ppmm: f32, pad: vec2f }
struct Letter { at: vec4f, uv: vec4f, ink: vec4f }
@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var<storage, read> letters: array<Letter>;
@group(0) @binding(2) var atlas: texture_2d<f32>;
@group(0) @binding(3) var smooth_: sampler;
struct V { @builtin(position) at: vec4f, @location(0) uv: vec2f, @location(1) p: vec2f, @location(2) @interpolate(flat) ink: vec4f }
@vertex fn vs(@builtin(vertex_index) v: u32, @builtin(instance_index) i: u32) -> V {
  let l = letters[i]; let c = vec2f(f32(v & 1u), f32(v >> 1u)); let turned = l.at.z < 0.0; let s = abs(l.at.zw); let q = (c - 0.5) * s;
  // Turned letters read downwards.
  let px = l.at.xy + select(q, vec2f(-q.y, q.x), turned);
  var o: V; o.at = vec4f(px / frame.size * 2.0 - 1.0, 0.0, 1.0); o.at.y = -o.at.y; o.uv = l.uv.xy + c * l.uv.zw; o.p = px / frame.ppmm; o.ink = l.ink; return o;
}
fn h21(p: vec2f) -> f32 { var q = fract(vec3f(p.xyx) * vec3f(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
fn noise(p: vec2f) -> f32 { let i = floor(p); let f = fract(p); let u = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2f(1, 0)), u.x), mix(h21(i + vec2f(0, 1)), h21(i + vec2f(1, 1)), u.x), u.y); }
struct Out { @location(0) color: vec4f, @location(1) height: f32 }
@fragment fn fs(v: V) -> Out {
  var a = smoothstep(0.30, 0.70, textureSampleBias(atlas, smooth_, v.uv, -0.6).r);
  let gone = smoothstep(0.62, 0.86, 0.6 * noise(v.p * 0.33) + 0.4 * noise(v.p * 1.7) + 0.24 * v.ink.w); a *= 1.0 - 0.85 * gone;
  let leaf = v.ink.rgb * (0.82 + 0.32 * noise(v.p * 1.9)); return Out(vec4f(leaf * a, a), -0.10 * a);
}
`,Ko=`
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var smooth_: sampler;
struct V { @builtin(position) at: vec4f, @location(0) uv: vec2f }
@vertex fn vs(@builtin(vertex_index) v: u32) -> V { let c = vec2f(f32((v << 1u) & 2u), f32(v & 2u)); return V(vec4f(c.x * 2.0 - 1.0, 1.0 - c.y * 2.0, 0.0, 1.0), c); }
@fragment fn fs(v: V) -> @location(0) vec4f { return textureSampleLevel(source, smooth_, v.uv, 0.0); }
`,Yo=`
struct Step { blocks: u32, row: u32, colour: u32, normal: u32, slope: f32, a: u32, b: u32, c: u32 }
@group(0) @binding(0) var<uniform> step_: Step;
@group(0) @binding(1) var colour: texture_2d<f32>;
@group(0) @binding(2) var height: texture_2d<f32>;
@group(0) @binding(3) var<storage, read_write> out: array<vec4u>;
fn srgb(c: vec3f) -> vec3f { return select(1.055 * pow(max(c, vec3f(1e-6)), vec3f(1.0 / 2.4)) - 0.055, c * 12.92, c < vec3f(0.0031308)); }
fn bc4(v: ptr<function, array<f32, 16>>) -> vec2u {
  var lo = 255.0; var hi = 0.0; for (var i = 0; i < 16; i++) { lo = min(lo, (*v)[i]); hi = max(hi, (*v)[i]); }
  let r1 = u32(floor(lo)); let r0 = u32(ceil(hi)); if (r0 == r1) { return vec2u(r0 | (r1 << 8u), 0u); }
  let k = 7.0 / f32(r0 - r1); var w = vec2u(r0 | (r1 << 8u), 0u);
  for (var i = 0u; i < 16u; i++) { let t = u32(round((f32(r0) - (*v)[i]) * k)); let code = select(select(t + 1u, 1u, t >= 7u), 0u, t == 0u); let at = 16u + i * 3u;
    if (at < 32u) { w.x |= code << at; if (at > 29u) { w.y |= code >> (32u - at); } } else { w.y |= code << (at - 32u); } }
  return w;
}
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= step_.blocks || id.y >= step_.blocks) { return; }
  let last = vec2i(i32(step_.blocks) * 4 - 1); let base = vec2i(id.xy) * 4;
  var t: array<vec4f, 16>; var mean = vec4f(0.0); var nx: array<f32, 16>; var ny: array<f32, 16>;
  for (var i = 0; i < 16; i++) {
    let p = base + vec2i(i & 3, i >> 2); let c = textureLoad(colour, p, 0); t[i] = vec4f(srgb(c.rgb), c.a) * 255.0; mean += t[i];
    let gx = textureLoad(height, clamp(p + vec2i(1, 0), vec2i(0), last), 0).r - textureLoad(height, clamp(p - vec2i(1, 0), vec2i(0), last), 0).r;
    let gy = textureLoad(height, clamp(p + vec2i(0, 1), vec2i(0), last), 0).r - textureLoad(height, clamp(p - vec2i(0, 1), vec2i(0), last), 0).r;
    let n = normalize(vec3f(-gx * step_.slope, gy * step_.slope, 1.0)); nx[i] = (n.x * 0.5 + 0.5) * 255.0; ny[i] = (n.y * 0.5 + 0.5) * 255.0;
  }
  mean /= 16.0;
  // The axis along which the block varies most, by a few steps of power iteration.
  var m0 = vec4f(0.0); var m1 = vec4f(0.0); var m2 = vec4f(0.0); var m3 = vec4f(0.0);
  for (var i = 0; i < 16; i++) { let d = t[i] - mean; m0 += d * d.x; m1 += d * d.y; m2 += d * d.z; m3 += d * d.w; }
  var axis = vec4f(1.0, 1.0, 1.0, 0.7); for (var k = 0; k < 5; k++) { let v = m0 * axis.x + m1 * axis.y + m2 * axis.z + m3 * axis.w; let l = max(max(abs(v.x), abs(v.y)), max(abs(v.z), abs(v.w))); if (l < 1e-3) { break; } axis = v / l; }
  axis = normalize(axis); var lo = 1e9; var hi = -1e9; for (var i = 0; i < 16; i++) { let d = dot(t[i] - mean, axis); lo = min(lo, d); hi = max(hi, d); }
  let inset = (hi - lo) / 48.0; var e0 = clamp(mean + axis * (lo + inset), vec4f(0.0), vec4f(255.0)); var e1 = clamp(mean + axis * (hi - inset), vec4f(0.0), vec4f(255.0));
  // 7 bits and one shared bit for each end: whichever is nearer.
  var q0: vec4u; var q1: vec4u; var b0 = 0u; var b1 = 0u;
  { let a = round((e0 - 0.0) / 2.0); let b = round((e0 - 1.0) / 2.0); let da = e0 - a * 2.0; let db = e0 - b * 2.0 - 1.0; b0 = select(0u, 1u, dot(db, db) < dot(da, da)); q0 = vec4u(clamp(select(a, b, b0 == 1u), vec4f(0.0), vec4f(127.0))); }
  { let a = round((e1 - 0.0) / 2.0); let b = round((e1 - 1.0) / 2.0); let da = e1 - a * 2.0; let db = e1 - b * 2.0 - 1.0; b1 = select(0u, 1u, dot(db, db) < dot(da, da)); q1 = vec4u(clamp(select(a, b, b1 == 1u), vec4f(0.0), vec4f(127.0))); }
  let f0 = vec4f(q0 * 2u + b0); let f1 = vec4f(q1 * 2u + b1); let d = f1 - f0; let len = max(dot(d, d), 1e-3);
  var idx: array<u32, 16>; for (var i = 0; i < 16; i++) { idx[i] = u32(clamp(round(dot(t[i] - f0, d) / len * 15.0), 0.0, 15.0)); }
  if (idx[0] >= 8u) { let q = q0; q0 = q1; q1 = q; let b = b0; b0 = b1; b1 = b; for (var i = 0; i < 16; i++) { idx[i] = 15u - idx[i]; } }
  var w = vec4u(64u | (q0.x << 7u) | (q1.x << 14u) | (q0.y << 21u) | (q1.y << 28u), (q1.y >> 4u) | (q0.z << 3u) | (q1.z << 10u) | (q0.w << 17u) | (q1.w << 24u) | (b0 << 31u), b1 | (idx[0] << 1u), 0u);
  for (var i = 1u; i < 8u; i++) { w.z |= idx[i] << (4u * i); } for (var i = 8u; i < 16u; i++) { w.w |= idx[i] << (4u * (i - 8u)); }
  let at = id.y * step_.row + id.x; out[step_.colour + at] = w; out[step_.normal + at] = vec4u(bc4(&nx), bc4(&ny));
}
`;var rl=[.92,.66,.27],Wr=[.018,.013,.01],al=[.8,.77,.7],Xr=class{constructor(e,t,n){this.type=e;this.ppmm=t;this.letters=n;this.gold=new Float32Array(12*n),this.ink=new Float32Array(12*n)}type;ppmm;letters;gold;ink;golds=0;inks=0;width(e,t,n=0){let a=0;for(let r of t)a+=(r===" "?.27:this.type.of(e,r)?.adv??0)+n;return a}fit(e,t,n,a,r,s,l=1.12,o=.02){let u=t.split(/\s+/).filter(Boolean).map(c=>({t:c,w:this.width(e,c,o)}));for(let c=r;c>=s;c*=.93){let f=[],d=!1;for(let{t:h,w:p}of u){if(p*c>n){d=!0;break}let m=f[f.length-1],g=m?m.width+.27+o+p:0;m&&g*c<=n?(m.text.push(h),m.width=g):f.push({text:[h],width:p})}if(!d&&f.length*c*l<=a)return{size:c,lines:f}}}put(e,t,n,a,r,s,l,o,u,c=!1,f=.02){let d=e?this.ink:this.gold,h=e??rl,p=this.ppmm,m=-this.width(t,n,f)*o/2;for(let g of n){if(g===" "){m+=(.27+f)*o;continue}let _=this.type.of(t,g);if(!_)continue;let S=(_.adv+2*.06)*o,T=1.36*o,v=m+_.adv*o/2,x=(1.02-1.36/2-.35)*o,E=c?a+(s-x)*p:a+(s+v)*p,M=c?r-(l-v)*p:r-(l+x)*p,b=e?this.inks:this.golds;if(b+12>d.length)throw new Error("a layer has too many letters");d[b++]=E,d[b++]=M,d[b++]=(c?-1:1)*S*p,d[b++]=T*p,d[b++]=_.x,d[b++]=_.y,d[b++]=_.w,d[b++]=_.h,d[b++]=h[0],d[b++]=h[1],d[b++]=h[2],d[b++]=u,e?this.inks=b:this.golds=b,m+=(_.adv+f)*o}}},ol={[R.Calf]:[0,7,1,4],[R.Morocco]:[0,2,4,3],[R.Vellum]:[7,5,1,0],[R.Victorian]:[2,0,8,4,3,5],[R.Buckram]:[3,6,1,8],[R.Wrapper]:[2,4,3,6],[R.Quarter]:[0,1,4,2]};function Zo(i,e,t,n,a,r,s){let l=t.split(/\s+/);for(let o=l.length;o>0;o--){for(;o>1&&/^(OF|THE|A|AN|AND|IN|TO|FOR|WITH|DE|LA|LE|DER|DIE|DAS|UND|ET|BY|ON|FROM|OR|&)$/i.test(l[o-1]);)o--;let u=i.fit(e,l.slice(0,o).join(" ").replace(/[,;:]$/,""),n,a,r,o>1?3:1.7,s);if(u)return u}}function sl(i,e,t,n,a){let r=i.w*1e3,s=i.h*1e3,l=n/1e3,o=ct(i.seed*3+7),u=[0,0,0,0],c=On(i,n),f=i.h*n,d=i.u+c/2,h=i.v+f,p=c/l,m=fn(o(),ol[i.style]);m===8&&r<40&&(m=0);let g=e.author[i.n],_=e.volume[i.n],S=e.titles[i.n],T=e.surnames[g].replace(/^(Various|Anonymous|Unknown)$/i,""),v=Un(S.codePointAt(0));v?m=9:m!==5&&(S=S.toUpperCase(),T=T.toUpperCase()),/[\u0370-\u052f\u1f00-\u1fff]/.test(S)&&(m=1);let x=i.style===R.Wrapper||i.style===R.Vellum&&i.gilt<.55?Wr:i.style===R.Buckram&&o()<.35?al:null,E=i.wear,M=p-(i.style===R.Wrapper?1.6:3.4),b=.06*s,w=i.bands,L=.94*s/(w+1),O=r>17&&ct(i.own*5+1)()<.62;if(O){let y=Math.min(19,r*.74),C=15.5,H=w?Math.max(12.5,(b+L)*.5):16,P=ct(i.own*5+2);a.push(d-y*l/2,h-(H+C/2)*l,y*l,C*l,y-.3,C-.3,P(),0);let I=[e.classes[e.cls[i.n]][0],String(e.id[i.n]),"."+(e.surnames[g].normalize("NFD").replace(/[^A-Za-z]/g,"").slice(0,1).toUpperCase()||"A")+(1+i.own%9)+(_?" v"+_.slice(0,3).toLowerCase():"")],z=Math.min(3.9,(y-3)/Math.max(...I.map(K=>t.width(3,K))));I.forEach((K,W)=>t.put(Wr,3,K,d,h,0,H+(1-W)*4.1,z,0))}if(v||r<21||w===0&&r<26&&S.length>16){let y=O?27:12,C=s-12,H=C-y;if(v){let P=[...S.replace(/\s/g,"")].slice(0,14),I=Math.min(M*.62,13,H*(T?.72:.95)/P.length/1.12);P.forEach((W,N)=>t.put(x,m,W,d,h,0,C-(N+.6)*I*1.12,I,E,!1,0));let z=[...T].filter(W=>Un(W.codePointAt(0))).slice(0,5),K=Math.min(I*.7,7);z.forEach((W,N)=>t.put(x,m,W,d,h,0,y+(z.length-N)*K*1.12,K,E,!1,0))}else{let P=T&&H>90?.68:1,I=t.fit(m,S,H*P-4,M*(M>14?.92:.86),Math.min(9.5,M*.72),2.3);if(I&&I.lines.forEach((z,K)=>t.put(x,m,z.text.join(" "),d,h,((I.lines.length-1)/2-K)*I.size*1.12,C-H*P/2,I.size,E,!0)),P<1){let z=t.fit(m,T,H*.28,M*.7,Math.min(6.5,M*.55),2);z&&t.put(x,m,z.lines.map(K=>K.text.join(" ")).join(" ").slice(0,26),d,h,0,y+H*.15,z.size,E,!0)}}return[-9,-9,0,0]}if(w){let y=W=>[b+L*W+2.7,b+L*(W+1)-2.7],[C,H]=y(w-1);u[0]=C,u[1]=H;let P=Zo(t,m,S,M-2.4,H-C-5.2,7.2,1.12);P&&P.lines.forEach((W,N)=>t.put(x,m,W.text.join(" "),d,h,0,(C+H)/2+((P.lines.length-1)/2-N)*P.size*1.12,P.size,E));let[I,z]=y(w-3),K=_&&i.seed!==i.own?`VOL. ${_}`:T;if(K&&w>3){u[2]=I,u[3]=z;let W=t.fit(m,K,M-2.4,z-I-5,6,1.8);W&&W.lines.forEach((N,Ae)=>t.put(x,m,N.text.join(" "),d,h,0,(I+z)/2+((W.lines.length-1)/2-Ae)*W.size*1.12,W.size,E))}}else{let y=s*(.78+.08*o()),C=Zo(t,m,S,M-1.5,s*.3,Math.min(11,r*.27),1.18);if(C){let H=C.lines.length*C.size*1.18;C.lines.forEach((z,K)=>t.put(x,m,z.text.join(" "),d,h,0,y+4-(K+.5)*C.size*1.18,C.size,E));let P=T?t.fit(m,T,M-2,s*.1,Math.min(6.4,C.size*.85),1.8):void 0,I=y-H-s*.045;P&&P.lines.forEach((z,K)=>t.put(x,m,z.text.join(" "),d,h,0,I-(K+.5)*P.size*1.15,P.size,E)),_&&t.put(x,m,_,d,h,0,s*.4,6,E)}}return u}function xi(i,e){let t=i.createShaderModule({code:e});return t.getCompilationInfo().then(n=>{for(let a of n.messages)a.type==="error"&&console.error(`shader ${a.lineNum}:${a.linePos} ${a.message}
${e.split(`
`)[a.lineNum-1]?.slice(0,400)}`)}),t}var On=(i,e)=>(i.w+i.round*i.round*8/(3*i.w))*e;function qr(i,e,t,n,a,r,s){let l=a.length,o=Math.log2(r)-1,u=GPUTextureUsage,c=s/1e3,f=(D,te)=>i.createTexture({label:te,size:[r,r,l],format:D,mipLevelCount:o,usage:u.TEXTURE_BINDING|u.COPY_DST}),d=f("bc7-rgba-unorm-srgb","spines: colour and gold"),h=f("bc5-rg-unorm","spines: normal"),p=0;for(let D=0;D<o;D++)p+=2*l*((r>>D)/4)**2*16;let m=D=>i.createTexture({size:[r,r],format:D,mipLevelCount:o,usage:u.TEXTURE_BINDING|u.RENDER_ATTACHMENT}),g=m("rgba8unorm-srgb"),_=m("r16float"),S=i.createSampler({magFilter:"linear",minFilter:"linear",mipmapFilter:"linear"}),T=(D,te)=>i.createBuffer({size:D,usage:te|GPUBufferUsage.COPY_DST}),v=T(16,GPUBufferUsage.UNIFORM);i.queue.writeBuffer(v,0,new Float32Array([r,c,0,0]));let x=GPUBufferUsage.STORAGE,E=Math.max(...a.map((D,te)=>D-(a[te-1]??0))),M=Math.max(9e4,E*80),b=T(E*96,x),w=T(E*32,x),L=T(48*M,x),O=T(48*M,x),y=e.size,C=i.createTexture({size:[y,y],format:"r8unorm",mipLevelCount:5,usage:u.TEXTURE_BINDING|u.COPY_DST|u.RENDER_ATTACHMENT});i.queue.writeTexture({texture:C},e.pixels,{bytesPerRow:y,rowsPerImage:y},[y,y]);let H=xi(i,Ko),P=new Map,I=(D,te,ae,Q,ye)=>{for(let he=Q;he<ye;he++){let rt=D.beginRenderPass({colorAttachments:[{view:te.createView({baseMipLevel:he,mipLevelCount:1}),loadOp:"clear",storeOp:"store"}]});rt.setPipeline(P.get(te.format)),rt.setBindGroup(0,ae[he-1]),rt.draw(3),rt.end()}},z=(D,te)=>{let ae=i.createRenderPipeline({layout:"auto",vertex:{module:H,entryPoint:"vs"},fragment:{module:H,entryPoint:"fs",targets:[{format:D.format}]},primitive:{topology:"triangle-list"}});return P.set(D.format,ae),Array.from({length:te-1},(Q,ye)=>i.createBindGroup({layout:ae.getBindGroupLayout(0),entries:[{binding:0,resource:D.createView({baseMipLevel:ye,mipLevelCount:1})},{binding:1,resource:S}]}))};{let D=i.createCommandEncoder();I(D,C,z(C,5),1,5),i.queue.submit([D.finish()])}let K=z(g,o),W=z(_,o),N=xi(i,Xo),Ae=xi(i,qo),Ee={topology:"triangle-strip"},k=["rgba8unorm-srgb","r16float"],J=k.map(D=>({format:D})),Y=i.createRenderPipeline({layout:"auto",vertex:{module:N,entryPoint:"vs"},fragment:{module:N,entryPoint:"fs",targets:J},primitive:Ee}),ue={srcFactor:"one",dstFactor:"one"},fe={srcFactor:"one",dstFactor:"one-minus-src-alpha"},we=i.createRenderPipeline({layout:"auto",vertex:{module:N,entryPoint:"mv"},fragment:{module:N,entryPoint:"mf",targets:J},primitive:Ee}),pt=D=>i.createRenderPipeline({layout:"auto",vertex:{module:Ae,entryPoint:"vs"},fragment:{module:Ae,entryPoint:"fs",targets:[{format:k[0],blend:{color:fe,alpha:D}},{format:k[1],blend:{color:ue,alpha:ue}}]},primitive:Ee}),ht=pt(fe),rn=pt({srcFactor:"zero",dstFactor:"one-minus-src-alpha"}),it=(D,te)=>i.createBindGroup({layout:D.getBindGroupLayout(0),entries:te.map(([ae,Q])=>({binding:ae,resource:Q}))}),Ut=it(Y,[[0,{buffer:v}],[1,{buffer:b}]]),En=it(we,[[0,{buffer:v}],[2,{buffer:w}]]),Sn=it(ht,[[0,{buffer:v}],[1,{buffer:L}],[2,C.createView()],[3,S]]),Mn=it(rn,[[0,{buffer:v}],[1,{buffer:O}],[2,C.createView()],[3,S]]),an=i.createComputePipeline({layout:"auto",compute:{module:xi(i,Yo),entryPoint:"main"}}),mt=0,Pe=Array.from({length:o},(D,te)=>{let ae=(r>>te)/4,Q=Math.max(16,ae),ye={blocks:ae,row:Q,colour:mt,normal:mt+Q*ae};return mt+=2*Q*ae,ye}),ki=i.createBuffer({size:mt*16,usage:x|GPUBufferUsage.COPY_SRC}),qs=Pe.map((D,te)=>{let ae=T(32,GPUBufferUsage.UNIFORM),Q=new DataView(new ArrayBuffer(32));return[D.blocks,D.row,D.colour,D.normal].forEach((ye,he)=>Q.setUint32(he*4,ye,!0)),Q.setFloat32(16,c/2**te/2*1.35,!0),i.queue.writeBuffer(ae,0,Q.buffer),i.createBindGroup({layout:an.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:ae}},{binding:1,resource:g.createView({baseMipLevel:te,mipLevelCount:1})},{binding:2,resource:_.createView({baseMipLevel:te,mipLevelCount:1})},{binding:3,resource:{buffer:ki}}]})}),Ya=(D,te,ae)=>{let Q=new Tr(D);return Q.isArrayTexture=!0,Q.format=te,Q.colorSpace=ae,Q.generateMipmaps=!1,Q.minFilter=sn,Q.magFilter=We,Q.anisotropy=8,Q.image={width:r,height:r,depth:l},Q},Le=new Xr(e,c,M),$a=new Float32Array(E*24);return{colour:Ya(d,ar,ve),normal:Ya(h,or,Ft),layers:l,size:r,bytes:p,bake(D){let te=n.slice(D?a[D-1]:0,a[D]),ae=[];Le.golds=Le.inks=0,te.forEach((ne,Ot)=>{let Vi=sl(ne,t,Le,s,ae),zi=ne.style===R.Quarter?R.Quarter:ne.style;$a.set([ne.u,ne.v,On(ne,s),ne.h*s,On(ne,s)/c,ne.h*1e3,zi,ne.bands,...ne.cover,ne.seed%9973/9973,...ne.label,Math.min(1,ne.gilt),...ne.label2,ne.wear,...Vi],Ot*24)});let Q=i.queue;Q.writeBuffer(b,0,$a,0,te.length*24),ae.length&&Q.writeBuffer(w,0,new Float32Array(ae)),Le.golds&&Q.writeBuffer(L,0,Le.gold,0,Le.golds),Le.inks&&Q.writeBuffer(O,0,Le.ink,0,Le.inks);let ye=i.createCommandEncoder({label:"spines"}),he=ye.beginRenderPass({colorAttachments:[{view:g.createView({baseMipLevel:0,mipLevelCount:1}),clearValue:[.05,.03,.02,0],loadOp:"clear",storeOp:"store"},{view:_.createView({baseMipLevel:0,mipLevelCount:1}),clearValue:[0,0,0,0],loadOp:"clear",storeOp:"store"}]});he.setPipeline(Y),he.setBindGroup(0,Ut),he.draw(4,te.length),ae.length&&(he.setPipeline(we),he.setBindGroup(0,En),he.draw(4,ae.length/8)),Le.golds&&(he.setPipeline(ht),he.setBindGroup(0,Sn),he.draw(4,Le.golds/12)),Le.inks&&(he.setPipeline(rn),he.setBindGroup(0,Mn),he.draw(4,Le.inks/12)),he.end(),I(ye,g,K,1,o),I(ye,_,W,1,o);let rt=ye.beginComputePass();rt.setPipeline(an),Pe.forEach((ne,Ot)=>{rt.setBindGroup(0,qs[Ot]),rt.dispatchWorkgroups(Math.ceil(ne.blocks/8),Math.ceil(ne.blocks/8))}),rt.end(),Pe.forEach((ne,Ot)=>{for(let[Vi,zi]of[[d,ne.colour],[h,ne.normal]])ye.copyBufferToTexture({buffer:ki,offset:zi*16,bytesPerRow:ne.row*16,rowsPerImage:ne.blocks},{texture:Vi,mipLevel:Ot,origin:[0,0,D]},[r>>Ot,r>>Ot,1])}),Q.submit([ye.finish()])},free(){this.done(),d.destroy(),h.destroy()},done(){for(let D of[g,_,C])D.destroy();for(let D of[b,w,L,O,ki,v])D.destroy()}}}var ll={[R.Calf]:3,[R.Morocco]:2,[R.Vellum]:2,[R.Victorian]:6,[R.Buckram]:7,[R.Wrapper]:7,[R.Quarter]:3},Yr=class{p;n;t;c;i;v=0;k=0;constructor(e,t){this.p=new Float32Array(e*3),this.n=new Float32Array(e*3),this.t=new Float32Array(e*2),this.c=new Float32Array(e*3),this.i=new Uint32Array(t)}},Kr=i=>i<=.04045?i/12.92:((i+.055)/1.055)**2.4;function cl(i,e,t,n,a){let r=e.at.frame.elements,s=Math.cos(e.turn),l=Math.sin(e.turn),{w:o,h:u,d:c,round:f}=e,d=On(e,n),h=u*n,p=ll[e.style],m=Kr(e.cover[0])*.8,g=Kr(e.cover[1])*.8,_=Kr(e.cover[2])*.8,S=e.style===R.Quarter?.35+.5*qe(e.seed):1,T=.75+.3*qe(e.own),v=(k,J,Y,ue,fe,we,pt,ht,rn,it,Ut)=>{let En=e.x+k*s-J*l,Sn=e.y+k*l+J*s,Mn=Y-e.back,an=ue*s-fe*l,mt=ue*l+fe*s,Pe=i.v*3;return i.p[Pe]=r[0]*En+r[4]*Sn+r[8]*Mn+r[12],i.p[Pe+1]=r[1]*En+r[5]*Sn+r[9]*Mn+r[13],i.p[Pe+2]=r[2]*En+r[6]*Sn+r[10]*Mn+r[14],i.n[Pe]=r[0]*an+r[4]*mt+r[8]*we,i.n[Pe+1]=r[1]*an+r[5]*mt+r[9]*we,i.n[Pe+2]=r[2]*an+r[6]*mt+r[10]*we,i.t[i.v*2]=pt,i.t[i.v*2+1]=ht,i.c[Pe]=rn,i.c[Pe+1]=it,i.c[Pe+2]=Ut,i.v++},x=(k,J,Y,ue)=>{let fe=i.i;fe[i.k++]=k,fe[i.k++]=J,fe[i.k++]=Y,fe[i.k++]=k,fe[i.k++]=Y,fe[i.k++]=ue},E=[];if(a){E.push([0,-.0012,-.6],[.0025,0,0]);let k=.0021+.02*o*.1;for(let J=1;J<=e.bands;J++){let Y=u*(.06+.94*J/(e.bands+1));E.push([Y-k,0,-.35],[Y-k*.45,.0013,-.45],[Y+k*.45,.0013,.45],[Y+k,0,.35])}E.push([u-.0025,0,0],[u,-.0012,.6])}else E.push([0,0,0],[u,0,0]);let M=a?6:2,b=i.v;for(let[k,J,Y]of E)for(let ue=0;ue<=M;ue++){let fe=ue/M,we=2*fe-1,pt=J*(1-we**6),ht=o*fe+4e-4*-we,rn=f*(1-we*we)-f+pt,it=4*f*we/o,Ut=1/Math.hypot(it,Y,1);v(ht,k,rn,it*Ut,Y*Ut,Ut,e.layer+(e.u+fe*d)/t,p+(e.v+h-k/u*h)/t,m,g,_)}for(let k=0;k+1<E.length;k++)for(let J=0;J<M;J++){let Y=b+k*(M+1)+J;x(Y,Y+1,Y+M+2,Y+M+1)}let w=e.style===R.Wrapper?6e-4:.0026,L=-f,O=-c,y=u,C=u-(e.style===R.Wrapper?4e-4:.0034),H=m*S,P=g*S,I=_*S,z=.52*T,K=.43*T,W=.29*T,N=(k,J,Y,ue=-1)=>{let fe=i.v;for(let[we,pt,ht]of k)v(we,pt,ht,...J,ue-.5,0,...Y);x(fe,fe+1,fe+2,fe+3)};if(N([[0,0,O],[0,0,L],[0,y,L],[0,y,O]],[-1,0,0],[H,P,I]),N([[o,0,L],[o,0,O],[o,y,O],[o,y,L]],[1,0,0],[H,P,I]),!a){N([[0,y,L],[o,y,L],[o,y,O],[0,y,O]],[0,1,0],[z*.8,K*.8,W*.8],-2);return}N([[0,y,L],[w,y,L],[w,y,O],[0,y,O]],[0,1,0],[H,P,I]),N([[o-w,y,L],[o,y,L],[o,y,O],[o-w,y,O]],[0,1,0],[H,P,I]),N([[w,C,L+f*.3],[o-w,C,L+f*.3],[o-w,C,O+.003],[w,C,O+.003]],[0,1,0],[z,K,W],-2),N([[w,C,O],[w,C,L],[w,y,L],[w,y,O]],[1,0,0],[H*.7,P*.7,I*.7]),N([[o-w,C,L],[o-w,C,O],[o-w,y,O],[o-w,y,L]],[-1,0,0],[H*.7,P*.7,I*.7]);let Ae=E.length-1,Ee=i.v;for(let k=0;k<=M;k++){let J=(b+Ae*(M+1)+k)*3,Y=k/M,ue=2*Y-1;v(o*Y,u,f*(1-ue*ue)-f-.0012*(1-ue**6),0,1,0,-1.5,0,m*.7,g*.7,_*.7),v(o*Y,u-.001,Math.min(-f,f*(1-ue*ue)-f-.0022),0,1,0,-1.5,0,m*.35,g*.35,_*.35)}for(let k=0;k<M;k++)x(Ee+k*2,Ee+k*2+2,Ee+k*2+3,Ee+k*2+1)}function $r(i,e,t,n){let a=0,r=0;for(let o of i){let u=n?4+o.bands*4:2,c=n?6:2;a+=u*(c+1)+(n?42:12),r+=((u-1)*c+(n?13:3))*6}let s=new Yr(a,r);for(let o of i)cl(s,o,e,t,n);if(s.v!==a||s.k!==r)throw new Error(`a book of another size: ${s.v}/${a} ${s.k}/${r}`);let l=new ot;return l.setAttribute("position",new He(s.p,3)),l.setAttribute("normal",new He(s.n,3)),l.setAttribute("uv",new He(s.t,2)),l.setAttribute("color",new He(s.c,3)),l.setIndex(new He(s.i,1)),l.computeBoundingBox(),l.computeBoundingSphere(),l}var Fn={mip:ee(0),split:ee(0)};function jo(i,e){let t=new Wt({vertexColors:!0,roughness:.62,metalness:0}),n=Dr("uv","vec2"),a=kt(n.x),r=vt(n.x.sub(a),n.y.fract()),s=n.x.greaterThanEqual(0),l=kt(n.y).div(8).add(.12),o=Fn.mip.exp2().mul(St(xo.x.lessThan(Fn.split),1,0)).div(i.size),u=S=>S.mul(me(1,o.div(me(co(S),1e-9)))),c=u(uo(r)),f=u(fo(r)),d=S=>ge(S,r).depth(Nn(me(a,0))).grad(c,f),h=d(i.colour),p=d(i.normal),m=me(mo(Dr("color","vec3")),se(.002)),g=St(s,h.a,0);t.colorNode=St(s,h.rgb.div(m),se(1)),t.metalnessNode=g.mul(.92),t.roughnessNode=Te(St(s,l,.85),.34,g);let _=ge(e,r.mul(i.size/2048/.16)).xy.mul(2).sub(1).mul(oe(.3).mul(g.oneMinus()));return t.normalNode=De(()=>{let S=p.rg.mul(2).sub(1).add(_).toVar(),T=lo(me(oe(1).sub(zt(S,S)),.05));return To(St(s,se(S,T).mul(.5).add(.5),se(.5,.5,1)))})(),t}var hl=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ml=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,gl=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_l=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vl=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xl=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,El=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Sl=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ml=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Tl=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bl=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rl=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Al=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,wl=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,yl=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Cl=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Pl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ll=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Il=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ul=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ol=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Fl=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Bl=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Hl=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gl=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kl=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zl="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wl=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xl=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ql=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Kl=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Yl=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$l=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Zl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ql=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jl=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ec=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,tc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ic=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rc=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,ac=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,oc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sc=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cc=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uc=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,fc=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,dc=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,pc=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,hc=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mc=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,gc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_c=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ec=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Tc=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ac=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wc=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cc=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Pc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ic=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Nc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Oc=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Fc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vc=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,zc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wc=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$c=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Zc=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,jc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Qc=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Jc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eu=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,tu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nu=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,iu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ru=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,au=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ou=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,su=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,lu=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,cu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,fu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,du=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hu=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gu=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_u=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xu=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Eu=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Su=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Mu=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Tu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ru=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Au=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,wu=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,yu=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cu=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pu=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lu=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Iu=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nu=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Du=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Uu=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ou=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fu=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Bu=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hu=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gu=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ku=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Vu=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zu=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wu=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xu=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,qu=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,X={alphahash_fragment:hl,alphahash_pars_fragment:ml,alphamap_fragment:gl,alphamap_pars_fragment:_l,alphatest_fragment:vl,alphatest_pars_fragment:xl,aomap_fragment:El,aomap_pars_fragment:Sl,batching_pars_vertex:Ml,batching_vertex:Tl,begin_vertex:bl,beginnormal_vertex:Rl,bsdfs:Al,iridescence_fragment:wl,bumpmap_pars_fragment:yl,clipping_planes_fragment:Cl,clipping_planes_pars_fragment:Pl,clipping_planes_pars_vertex:Ll,clipping_planes_vertex:Il,color_fragment:Nl,color_pars_fragment:Dl,color_pars_vertex:Ul,color_vertex:Ol,common:Fl,defaultnormal_vertex:Bl,displacementmap_pars_vertex:Hl,displacementmap_vertex:Gl,emissivemap_fragment:kl,emissivemap_pars_fragment:Vl,colorspace_fragment:zl,colorspace_pars_fragment:Wl,envmap_fragment:Xl,envmap_common_pars_fragment:ql,envmap_pars_fragment:Kl,envmap_pars_vertex:Yl,envmap_physical_pars_fragment:ac,envmap_vertex:$l,fog_vertex:Zl,fog_pars_vertex:jl,fog_fragment:Ql,fog_pars_fragment:Jl,gradientmap_pars_fragment:ec,lightmap_pars_fragment:tc,lights_lambert_fragment:nc,lights_lambert_pars_fragment:ic,lights_pars_begin:rc,lights_toon_fragment:oc,lights_toon_pars_fragment:sc,lights_phong_fragment:lc,lights_phong_pars_fragment:cc,lights_physical_fragment:uc,lights_physical_pars_fragment:fc,lights_fragment_begin:dc,lights_fragment_maps:pc,lights_fragment_end:hc,lightprobes_pars_fragment:mc,logdepthbuf_fragment:gc,logdepthbuf_pars_fragment:_c,logdepthbuf_pars_vertex:vc,logdepthbuf_vertex:xc,map_fragment:Ec,map_pars_fragment:Sc,map_particle_fragment:Mc,map_particle_pars_fragment:Tc,metalnessmap_fragment:bc,metalnessmap_pars_fragment:Rc,morphinstance_vertex:Ac,morphcolor_vertex:wc,morphnormal_vertex:yc,morphtarget_pars_vertex:Cc,morphtarget_vertex:Pc,normal_fragment_begin:Lc,normal_fragment_maps:Ic,normal_pars_fragment:Nc,normal_pars_vertex:Dc,normal_vertex:Uc,normalmap_pars_fragment:Oc,clearcoat_normal_fragment_begin:Fc,clearcoat_normal_fragment_maps:Bc,clearcoat_pars_fragment:Hc,iridescence_pars_fragment:Gc,opaque_fragment:kc,packing:Vc,premultiplied_alpha_fragment:zc,project_vertex:Wc,dithering_fragment:Xc,dithering_pars_fragment:qc,roughnessmap_fragment:Kc,roughnessmap_pars_fragment:Yc,shadowmap_pars_fragment:$c,shadowmap_pars_vertex:Zc,shadowmap_vertex:jc,shadowmask_pars_fragment:Qc,skinbase_vertex:Jc,skinning_pars_vertex:eu,skinning_vertex:tu,skinnormal_vertex:nu,specularmap_fragment:iu,specularmap_pars_fragment:ru,tonemapping_fragment:au,tonemapping_pars_fragment:ou,transmission_fragment:su,transmission_pars_fragment:lu,uv_pars_fragment:cu,uv_pars_vertex:uu,uv_vertex:fu,worldpos_vertex:du,background_vert:pu,background_frag:hu,backgroundCube_vert:mu,backgroundCube_frag:gu,cube_vert:_u,cube_frag:vu,depth_vert:xu,depth_frag:Eu,distance_vert:Su,distance_frag:Mu,equirect_vert:Tu,equirect_frag:bu,linedashed_vert:Ru,linedashed_frag:Au,meshbasic_vert:wu,meshbasic_frag:yu,meshlambert_vert:Cu,meshlambert_frag:Pu,meshmatcap_vert:Lu,meshmatcap_frag:Iu,meshnormal_vert:Nu,meshnormal_frag:Du,meshphong_vert:Uu,meshphong_frag:Ou,meshphysical_vert:Fu,meshphysical_frag:Bu,meshtoon_vert:Hu,meshtoon_frag:Gu,points_vert:ku,points_frag:Vu,shadow_vert:zu,shadow_frag:Wu,sprite_vert:Xu,sprite_frag:qu};var A={common:{diffuse:{value:new V(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q}},envmap:{envMap:{value:null},envMapRotation:{value:new q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new V(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new V(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0},uvTransform:{value:new q}},sprite:{diffuse:{value:new V(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}}},Qo={basic:{uniforms:Me([A.common,A.specularmap,A.envmap,A.aomap,A.lightmap,A.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:Me([A.common,A.specularmap,A.envmap,A.aomap,A.lightmap,A.emissivemap,A.bumpmap,A.normalmap,A.displacementmap,A.fog,A.lights,{emissive:{value:new V(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:Me([A.common,A.specularmap,A.envmap,A.aomap,A.lightmap,A.emissivemap,A.bumpmap,A.normalmap,A.displacementmap,A.fog,A.lights,{emissive:{value:new V(0)},specular:{value:new V(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:Me([A.common,A.envmap,A.aomap,A.lightmap,A.emissivemap,A.bumpmap,A.normalmap,A.displacementmap,A.roughnessmap,A.metalnessmap,A.fog,A.lights,{emissive:{value:new V(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:Me([A.common,A.aomap,A.lightmap,A.emissivemap,A.bumpmap,A.normalmap,A.displacementmap,A.gradientmap,A.fog,A.lights,{emissive:{value:new V(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:Me([A.common,A.bumpmap,A.normalmap,A.displacementmap,A.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:Me([A.points,A.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:Me([A.common,A.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:Me([A.common,A.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:Me([A.common,A.bumpmap,A.normalmap,A.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:Me([A.sprite,A.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:Me([A.common,A.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:Me([A.lights,A.fog,{color:{value:new V(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};Qo.physical={uniforms:Me([Qo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q},sheen:{value:0},sheenColor:{value:new V(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q},attenuationDistance:{value:0},attenuationColor:{value:new V(0)},specularColor:{value:new V(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var Ku=new q;Ku.set(-1,0,0,0,1,0,0,0,1);var M_={[qi]:"LINEAR_TONE_MAPPING",[Ki]:"REINHARD_TONE_MAPPING",[Yi]:"CINEON_TONE_MAPPING",[$i]:"ACES_FILMIC_TONE_MAPPING",[Tn]:"AGX_TONE_MAPPING",[ji]:"NEUTRAL_TONE_MAPPING",[Zi]:"CUSTOM_TONE_MAPPING"};var T_=new Float32Array(16),b_=new Float32Array(9),R_=new Float32Array(4);var A_={[qi]:"Linear",[Ki]:"Reinhard",[Yi]:"Cineon",[$i]:"ACESFilmic",[Tn]:"AgX",[ji]:"Neutral",[Zi]:"Custom"};var w_={[Za]:"SHADOWMAP_TYPE_PCF",[ja]:"SHADOWMAP_TYPE_VSM"};var y_={[to]:"ENVMAP_MODE_REFRACTION"};var C_={[Qa]:"ENVMAP_BLENDING_MULTIPLY",[Ja]:"ENVMAP_BLENDING_MIX",[eo]:"ENVMAP_BLENDING_ADD"};var Yu=new q;Yu.set(-1,0,0,0,1,0,0,0,1);var P_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var $u=new Float64Array(1),D_=new Int32Array($u.buffer);function Zr(i,e){if(e===lr)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ln||e===Rn){let t=i.getIndex();if(t===null){let r=[],s=i.getAttribute("position");if(s!==void 0){for(let l=0;l<s.count;l++)r.push(l);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,a=[];if(e===ln)for(let r=1;r<=n;r++)a.push(t.getX(0)),a.push(t.getX(r)),a.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(a.push(t.getX(r)),a.push(t.getX(r+1)),a.push(t.getX(r+2))):(a.push(t.getX(r+2)),a.push(t.getX(r+1)),a.push(t.getX(r)));return a.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(a),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Jo(i){let e=new Map,t=new Map,n=i.clone();return es(i,n,function(a,r){e.set(r,a),t.set(a,r)}),n.traverse(function(a){if(!a.isSkinnedMesh)return;let r=a,s=e.get(a),l=s.skeleton.bones;r.skeleton=s.skeleton.clone(),r.bindMatrix.copy(s.bindMatrix),r.skeleton.bones=l.map(function(o){return t.get(o)}),r.bind(r.skeleton,r.bindMatrix)}),n}function es(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)es(i.children[n],e.children[n],t)}var Ei=class extends yr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ia(t)}),this.register(function(t){return new ra(t)}),this.register(function(t){return new aa(t)}),this.register(function(t){return new ha(t)}),this.register(function(t){return new ma(t)}),this.register(function(t){return new ga(t)}),this.register(function(t){return new sa(t)}),this.register(function(t){return new la(t)}),this.register(function(t){return new ca(t)}),this.register(function(t){return new ua(t)}),this.register(function(t){return new na(t)}),this.register(function(t){return new fa(t)}),this.register(function(t){return new oa(t)}),this.register(function(t){return new pa(t)}),this.register(function(t){return new da(t)}),this.register(function(t){return new ea(t)}),this.register(function(t){return new Si(t,G.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Si(t,G.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new _a(t)})}load(e,t,n,a){let r=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let u=Gt.extractUrlBase(e);s=Gt.resolveURL(u,this.path)}else s=Gt.extractUrlBase(e);this.manager.itemStart(e);let l=function(u){a?a(u):console.error(u),r.manager.itemError(e),r.manager.itemEnd(e)},o=new di(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(u){try{r.parse(u,s,function(c){t(c),r.manager.itemEnd(e)},l)}catch(c){l(c)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,a){let r,s={},l={},o=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===as){try{s[G.KHR_BINARY_GLTF]=new va(e)}catch(f){a&&a(f);return}r=JSON.parse(s[G.KHR_BINARY_GLTF].content)}else r=JSON.parse(o.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){a&&a(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let u=new Ra(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});u.fileLoader.setRequestHeader(this.requestHeader);for(let c=0;c<this.pluginCallbacks.length;c++){let f=this.pluginCallbacks[c](u);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[f.name]=f,s[f.name]=!0}if(r.extensionsUsed)for(let c=0;c<r.extensionsUsed.length;++c){let f=r.extensionsUsed[c],d=r.extensionsRequired||[];switch(f){case G.KHR_MATERIALS_UNLIT:s[f]=new ta;break;case G.KHR_DRACO_MESH_COMPRESSION:s[f]=new xa(r,this.dracoLoader);break;case G.KHR_TEXTURE_TRANSFORM:s[f]=new Ea;break;case G.KHR_MESH_QUANTIZATION:s[f]=new Sa;break;default:d.indexOf(f)>=0&&l[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}u.setExtensions(s),u.setPlugins(l),u.parse(n,a)}parseAsync(e,t){let n=this;return new Promise(function(a,r){n.parse(e,t,a,r)})}};function Zu(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function ie(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var G={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ea=class{constructor(e){this.parser=e,this.name=G.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,a=t.length;n<a;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,a=t.cache.get(n);if(a)return a;let r=t.json,o=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],u,c=new V(16777215);o.color!==void 0&&c.setRGB(o.color[0],o.color[1],o.color[2],Ie);let f=o.range!==void 0?o.range:0;switch(o.type){case"directional":u=new In(c),u.target.position.set(0,0,-1),u.add(u.target);break;case"point":u=new lt(c),u.distance=f;break;case"spot":u=new un(c),u.distance=f,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,u.angle=o.spot.outerConeAngle,u.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,u.target.position.set(0,0,-1),u.add(u.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}return u.position.set(0,0,0),Je(u,o),o.intensity!==void 0&&(u.intensity=o.intensity),u.name=t.createUniqueName(o.name||"light_"+e),a=Promise.resolve(u),t.cache.add(n,a),a}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],l=(r.extensions&&r.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(o){return n._getNodeRef(t.cache,l,o)})}},ta=class{constructor(){this.name=G.KHR_MATERIALS_UNLIT}getMaterialType(){return Bt}extendParams(e,t,n){let a=[];e.color=new V(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let s=r.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],Ie),e.opacity=s[3]}r.baseColorTexture!==void 0&&a.push(n.assignTexture(e,"map",r.baseColorTexture,ve))}return Promise.all(a)}},na=class{constructor(e){this.parser=e,this.name=G.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=ie(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},ia=class{constructor(e){this.parser=e,this.name=G.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return ie(this.parser,e,this.name)!==null?Ne:null}extendMaterialParams(e,t){let n=ie(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(a.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new de(r,r)}return Promise.all(a)}},ra=class{constructor(e){this.parser=e,this.name=G.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return ie(this.parser,e,this.name)!==null?Ne:null}extendMaterialParams(e,t){let n=ie(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(a)}},aa=class{constructor(e){this.parser=e,this.name=G.KHR_MATERIALS_DISPERSION}getMaterialType(e){return ie(this.parser,e,this.name)!==null?Ne:null}extendMaterialParams(e,t){let n=ie(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},oa=class{constructor(e){this.parser=e,this.name=G.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return ie(this.parser,e,this.name)!==null?Ne:null}extendMaterialParams(e,t){let n=ie(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(a)}},sa=class{constructor(e){this.parser=e,this.name=G.KHR_MATERIALS_SHEEN}getMaterialType(e){return ie(this.parser,e,this.name)!==null?Ne:null}extendMaterialParams(e,t){let n=ie(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];if(t.sheenColor=new V(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Ie)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,ve)),n.sheenRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(a)}},la=class{constructor(e){this.parser=e,this.name=G.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return ie(this.parser,e,this.name)!==null?Ne:null}extendMaterialParams(e,t){let n=ie(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&a.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(a)}},ca=class{constructor(e){this.parser=e,this.name=G.KHR_MATERIALS_VOLUME}getMaterialType(e){return ie(this.parser,e,this.name)!==null?Ne:null}extendMaterialParams(e,t){let n=ie(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new V().setRGB(r[0],r[1],r[2],Ie),Promise.all(a)}},ua=class{constructor(e){this.parser=e,this.name=G.KHR_MATERIALS_IOR}getMaterialType(e){return ie(this.parser,e,this.name)!==null?Ne:null}extendMaterialParams(e,t){let n=ie(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},fa=class{constructor(e){this.parser=e,this.name=G.KHR_MATERIALS_SPECULAR}getMaterialType(e){return ie(this.parser,e,this.name)!==null?Ne:null}extendMaterialParams(e,t){let n=ie(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new V().setRGB(r[0],r[1],r[2],Ie),n.specularColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,ve)),Promise.all(a)}},da=class{constructor(e){this.parser=e,this.name=G.EXT_MATERIALS_BUMP}getMaterialType(e){return ie(this.parser,e,this.name)!==null?Ne:null}extendMaterialParams(e,t){let n=ie(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&a.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(a)}},pa=class{constructor(e){this.parser=e,this.name=G.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return ie(this.parser,e,this.name)!==null?Ne:null}extendMaterialParams(e,t){let n=ie(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&a.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(a)}},ha=class{constructor(e){this.parser=e,this.name=G.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,a=n.textures[e];if(!a.extensions||!a.extensions[this.name])return null;let r=a.extensions[this.name],s=t.options.ktx2Loader;if(!s){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,s)}},ma=class{constructor(e){this.parser=e,this.name=G.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,a=n.json,r=a.textures[e];if(!r.extensions||!r.extensions[t])return null;let s=r.extensions[t],l=a.images[s.source],o=n.textureLoader;if(l.uri){let u=n.options.manager.getHandler(l.uri);u!==null&&(o=u)}return n.loadTextureImage(e,s.source,o)}},ga=class{constructor(e){this.parser=e,this.name=G.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,a=n.json,r=a.textures[e];if(!r.extensions||!r.extensions[t])return null;let s=r.extensions[t],l=a.images[s.source],o=n.textureLoader;if(l.uri){let u=n.options.manager.getHandler(l.uri);u!==null&&(o=u)}return n.loadTextureImage(e,s.source,o)}},Si=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let a=n.extensions[this.name],r=this.parser.getDependency("buffer",a.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(l){let o=a.byteOffset||0,u=a.byteLength||0,c=a.count,f=a.byteStride,d=new Uint8Array(l,o,u);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(c,f,d,a.mode,a.filter).then(function(h){return h.buffer}):s.ready.then(function(){let h=new ArrayBuffer(c*f);return s.decodeGltfBuffer(new Uint8Array(h),c,f,d,a.mode,a.filter),h})})}else return null}},_a=class{constructor(e){this.name=G.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let a=t.meshes[n.mesh];for(let u of a.primitives)if(u.mode!==Ge.TRIANGLES&&u.mode!==Ge.TRIANGLE_STRIP&&u.mode!==Ge.TRIANGLE_FAN&&u.mode!==void 0)return null;let s=n.extensions[this.name].attributes,l=[],o={};for(let u in s)l.push(this.parser.getDependency("accessor",s[u]).then(c=>(o[u]=c,o[u])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(u=>{let c=u.pop(),f=c.isGroup?c.children:[c],d=u[0].count,h=[];for(let p of f){let m=new Se,g=new F,_=new gt,S=new F(1,1,1),T=new _t(p.geometry,p.material,d);for(let x=0;x<d;x++)o.TRANSLATION&&g.fromBufferAttribute(o.TRANSLATION,x),o.ROTATION&&_.fromBufferAttribute(o.ROTATION,x),o.SCALE&&S.fromBufferAttribute(o.SCALE,x),T.setMatrixAt(x,m.compose(g,_,S));let v=null;for(let x in o)if(x==="_COLOR_0"){let E=o[x];T.instanceColor=new Cn(E.array,E.itemSize,E.normalized)}else if(x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"){if(v===null){let M=T.geometry;v=new ot,v.name=M.name;for(let b in M.attributes)v.setAttribute(b,M.attributes[b]);for(let b in M.morphAttributes)v.morphAttributes[b]=M.morphAttributes[b];M.index!==null&&v.setIndex(M.index),v.morphTargetsRelative=M.morphTargetsRelative;for(let b of M.groups)v.addGroup(b.start,b.count,b.materialIndex);M.boundingBox!==null&&(v.boundingBox=M.boundingBox.clone()),M.boundingSphere!==null&&(v.boundingSphere=M.boundingSphere.clone()),v.drawRange.start=M.drawRange.start,v.drawRange.count=M.drawRange.count,v.userData=Object.assign({},M.userData),T.geometry=v}let E=o[x];v.setAttribute(x,new Cn(E.array,E.itemSize,E.normalized))}ri.prototype.copy.call(T,p),this.parser.assignFinalMaterial(T),h.push(T)}return c.isGroup?(c.clear(),c.add(...h),c):h[0]}))}},as="glTF",Bn=12,ts={JSON:1313821514,BIN:5130562},va=class{constructor(e){this.name=G.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Bn),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==as)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let a=this.header.length-Bn,r=new DataView(e,Bn),s=0;for(;s<a;){let l=r.getUint32(s,!0);s+=4;let o=r.getUint32(s,!0);if(s+=4,o===ts.JSON){let u=new Uint8Array(e,Bn+s,l);this.content=n.decode(u)}else if(o===ts.BIN){let u=Bn+s;this.body=e.slice(u,u+l)}s+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},xa=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=G.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,a=this.dracoLoader,r=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,l={},o={},u={};for(let c in s){let f=Ta[c]||c.toLowerCase();l[f]=s[c]}for(let c in e.attributes){let f=Ta[c]||c.toLowerCase();if(s[c]!==void 0){let d=n.accessors[e.attributes[c]],h=pn[d.componentType];u[f]=h.name,o[f]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(c){return new Promise(function(f,d){a.decodeDracoFile(c,function(h){for(let p in h.attributes){let m=h.attributes[p],g=o[p];g!==void 0&&(m.normalized=g)}f(h)},l,u,Ie,d)})})}},Ea=class{constructor(){this.name=G.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),a=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*a,e.offset.x,-e.repeat.x*a,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Sa=class{constructor(){this.name=G.KHR_MESH_QUANTIZATION}},Mi=class extends Ar{constructor(e,t,n,a){super(e,t,n,a)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,a=this.valueSize,r=e*a*3+a;for(let s=0;s!==a;s++)t[s]=n[r+s];return t}interpolate_(e,t,n,a){let r=this.resultBuffer,s=this.sampleValues,l=this.valueSize,o=l*2,u=l*3,c=a-t,f=(n-t)/c,d=f*f,h=d*f,p=e*u,m=p-u,g=-2*h+3*d,_=h-d,S=1-g,T=_-d+f;for(let v=0;v!==l;v++){let x=s[m+v+l],E=s[m+v+o]*c,M=s[p+v+l],b=s[p+v]*c;r[v]=S*x+T*E+g*M+_*b}return r}},ju=new gt,Ma=class extends Mi{interpolate_(e,t,n,a){let r=super.interpolate_(e,t,n,a);return ju.fromArray(r).normalize().toArray(r),r}},Ge={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},pn={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ns={9728:jn,9729:We,9984:tr,9985:ir,9986:nr,9987:sn},is={33071:Ji,33648:er,10497:at},jr={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ta={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},At={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Qu={CUBICSPLINE:void 0,LINEAR:Jn,STEP:sr},Qr={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ju(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new li({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Wi})),i.DefaultMaterial}function Kt(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Je(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ef(i,e,t){let n=!1,a=!1,r=!1;for(let u=0,c=e.length;u<c;u++){let f=e[u];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(a=!0),f.COLOR_0!==void 0&&(r=!0),n&&a&&r)break}if(!n&&!a&&!r)return Promise.resolve(i);let s=[],l=[],o=[];for(let u=0,c=e.length;u<c;u++){let f=e[u];if(n){let d=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;s.push(d)}if(a){let d=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;l.push(d)}if(r){let d=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;o.push(d)}}return Promise.all([Promise.all(s),Promise.all(l),Promise.all(o)]).then(function(u){let c=u[0],f=u[1],d=u[2];return n&&(i.morphAttributes.position=c),a&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function tf(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,a=t.length;n<a;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function nf(i){let e,t=i.extensions&&i.extensions[G.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Jr(t.attributes):e=i.indices+":"+Jr(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,a=i.targets.length;n<a;n++)e+=":"+Jr(i.targets[n]);return e}function Jr(i){let e="",t=Object.keys(i).sort();for(let n=0,a=t.length;n<a;n++)e+=t[n]+":"+i[t[n]]+";";return e}function ba(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function rf(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var af=new Se,Ra=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Zu,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,a=-1,r=!1,s=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;let o=l.match(/Version\/(\d+)/);a=n&&o?parseInt(o[1],10):-1,r=l.indexOf("Firefox")>-1,s=r?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&a<17||r&&s<98?(this.textureLoader=new Pn(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Pr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new di(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,a=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(s){let l={scene:s[0][a.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:a.asset,parser:n,userData:{}};return Kt(r,l,a),Je(l,a),Promise.all(n._invokeAll(function(o){return o.afterRoot&&o.afterRoot(l)})).then(function(){for(let o of l.scenes)o.updateMatrixWorld();e(l)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let a=0,r=t.length;a<r;a++){let s=t[a].joints;for(let l=0,o=s.length;l<o;l++)e[s[l]].isBone=!0}for(let a=0,r=e.length;a<r;a++){let s=e[a];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(n[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let a=n.clone(),r=(s,l)=>{let o=this.associations.get(s);o!=null&&this.associations.set(l,o);for(let[u,c]of s.children.entries())r(c,l.children[u])};return r(n,a),a.name+="_instance_"+e.uses[t]++,a}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let a=e(t[n]);if(a)return a}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let a=0;a<t.length;a++){let r=e(t[a]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,a=this.cache.get(n);if(!a){switch(e){case"scene":a=this.loadScene(t);break;case"node":a=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":a=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":a=this.loadAccessor(t);break;case"bufferView":a=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":a=this.loadBuffer(t);break;case"material":a=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":a=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":a=this.loadSkin(t);break;case"animation":a=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":a=this.loadCamera(t);break;default:if(a=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!a)throw new Error("Unknown type: "+e);break}this.cache.add(n,a)}return a}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,a=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(a.map(function(r,s){return n.getDependency(e,s)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[G.KHR_BINARY_GLTF].body);let a=this.options;return new Promise(function(r,s){n.load(Gt.resolveURL(t.uri,a.path),r,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let a=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+a)})}loadAccessor(e){let t=this,n=this.json,a=this.json.accessors[e];if(a.bufferView===void 0&&a.sparse===void 0){let s=jr[a.type],l=pn[a.componentType],o=a.normalized===!0,u=new l(a.count*s);return Promise.resolve(new He(u,s,o))}let r=[];return a.bufferView!==void 0?r.push(this.getDependency("bufferView",a.bufferView)):r.push(null),a.sparse!==void 0&&(r.push(this.getDependency("bufferView",a.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",a.sparse.values.bufferView))),Promise.all(r).then(function(s){let l=s[0],o=jr[a.type],u=pn[a.componentType],c=u.BYTES_PER_ELEMENT,f=c*o,d=a.byteOffset||0,h=a.bufferView!==void 0?n.bufferViews[a.bufferView].byteStride:void 0,p=a.normalized===!0,m,g;if(h&&h!==f){let _=Math.floor(d/h),S="InterleavedBuffer:"+a.bufferView+":"+a.componentType+":"+_+":"+a.count,T=t.cache.get(S);T||(m=new u(l,_*h,a.count*h/c),T=new ai(m,h/c),t.cache.add(S,T)),g=new oi(T,o,d%h/c,p)}else l===null?m=new u(a.count*o):m=new u(l,d,a.count*o),g=new He(m,o,p);if(a.sparse!==void 0){let _=jr.SCALAR,S=pn[a.sparse.indices.componentType],T=a.sparse.indices.byteOffset||0,v=a.sparse.values.byteOffset||0,x=new S(s[1],T,a.sparse.count*_),E=new u(s[2],v,a.sparse.count*o);l!==null&&(g=new He(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let M=0,b=x.length;M<b;M++){let w=x[M];if(g.setX(w,E[M*o]),o>=2&&g.setY(w,E[M*o+1]),o>=3&&g.setZ(w,E[M*o+2]),o>=4&&g.setW(w,E[M*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,s=t.images[r],l=this.textureLoader;if(s.uri){let o=n.manager.getHandler(s.uri);o!==null&&(l=o)}return this.loadTextureImage(e,r,l)}loadTextureImage(e,t,n){let a=this,r=this.json,s=r.textures[e],l=r.images[t],o=(l.uri||l.bufferView)+":"+s.sampler;if(this.textureCache[o])return this.textureCache[o];let u=this.loadImageSource(t,n).then(function(c){c.flipY=!1,c.name=s.name||l.name||"",c.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(c.name=l.uri);let d=(r.samplers||{})[s.sampler]||{};return c.magFilter=ns[d.magFilter]||We,c.minFilter=ns[d.minFilter]||sn,c.wrapS=is[d.wrapS]||at,c.wrapT=is[d.wrapT]||at,c.generateMipmaps=!c.isCompressedTexture&&c.minFilter!==jn&&c.minFilter!==We,a.associations.set(c,{textures:e}),c}).catch(function(){return null});return this.textureCache[o]=u,u}loadImageSource(e,t){let n=this,a=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let s=a.images[e],l=self.URL||self.webkitURL,o=s.uri||"",u=!1,c;if(t.isKTX2Loader===!0&&s.bufferView!==void 0)c=n.getDependency("bufferView",s.bufferView).then(function(d){return new Promise(function(h,p){t.parse(d,h,p)})});else{if(s.bufferView!==void 0)o=n.getDependency("bufferView",s.bufferView).then(function(d){u=!0;let h=new Blob([d],{type:s.mimeType});return o=l.createObjectURL(h),o});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");c=Promise.resolve(o).then(function(d){return new Promise(function(h,p){let m=h;t.isImageBitmapLoader===!0&&(m=function(g){let _=new ni(g);_.needsUpdate=!0,h(_)}),t.load(Gt.resolveURL(d,r.path),m,void 0,p)})})}let f=c.then(function(d){return u===!0&&l.revokeObjectURL(o),Je(d,s),d.userData.mimeType=s.mimeType||rf(s.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),d});return this.sourceCache[e]=f,f}assignTexture(e,t,n,a){let r=this;return this.getDependency("texture",n.index).then(function(s){if(!s)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(s=s.clone(),s.channel=n.texCoord),r.extensions[G.KHR_TEXTURE_TRANSFORM]){let l=n.extensions!==void 0?n.extensions[G.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let o=r.associations.get(s);s=r.extensions[G.KHR_TEXTURE_TRANSFORM].extendTexture(s,l),r.associations.set(s,o)}}return a!==void 0&&(s.colorSpace=a),e[t]=s,s})}assignFinalMaterial(e){let t=e.geometry,n=e.material,a=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,s=t.attributes.normal===void 0;if(e.isPoints){let l="PointsMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new Sr,yn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,o.sizeAttenuation=!1,this.cache.add(l,o)),n=o}else if(e.isLine){let l="LineBasicMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new _r,yn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,this.cache.add(l,o)),n=o}if(a||r||s){let l="ClonedMaterial:"+n.uuid+":";a&&(l+="derivative-tangents:"),r&&(l+="vertex-colors:"),s&&(l+="flat-shading:");let o=this.cache.get(l);o||(o=n.clone(),r&&(o.vertexColors=!0),s&&(o.flatShading=!0),a&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(l,o),this.associations.set(o,this.associations.get(n))),n=o}e.material=n}getMaterialType(){return li}loadMaterial(e){let t=this,n=this.json,a=this.extensions,r=n.materials[e],s,l={},o=r.extensions||{},u=[];if(o[G.KHR_MATERIALS_UNLIT]){let f=a[G.KHR_MATERIALS_UNLIT];s=f.getMaterialType(),u.push(f.extendParams(l,r,t))}else{let f=r.pbrMetallicRoughness||{};if(l.color=new V(1,1,1),l.opacity=1,Array.isArray(f.baseColorFactor)){let d=f.baseColorFactor;l.color.setRGB(d[0],d[1],d[2],Ie),l.opacity=d[3]}f.baseColorTexture!==void 0&&u.push(t.assignTexture(l,"map",f.baseColorTexture,ve)),l.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,l.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(u.push(t.assignTexture(l,"metalnessMap",f.metallicRoughnessTexture)),u.push(t.assignTexture(l,"roughnessMap",f.metallicRoughnessTexture))),s=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),u.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,l)})))}r.doubleSided===!0&&(l.side=on);let c=r.alphaMode||Qr.OPAQUE;if(c===Qr.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,c===Qr.MASK&&(l.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&s!==Bt&&(u.push(t.assignTexture(l,"normalMap",r.normalTexture)),l.normalScale=new de(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;l.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&s!==Bt&&(u.push(t.assignTexture(l,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&s!==Bt){let f=r.emissiveFactor;l.emissive=new V().setRGB(f[0],f[1],f[2],Ie)}return r.emissiveTexture!==void 0&&s!==Bt&&u.push(t.assignTexture(l,"emissiveMap",r.emissiveTexture,ve)),Promise.all(u).then(function(){let f=new s(l);return r.name&&(f.name=r.name),Je(f,r),t.associations.set(f,{materials:e}),r.extensions&&Kt(a,f,r),f})}createUniqueName(e){let t=Lr.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,a=this.primitiveCache;function r(l){return n[G.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(o){return rs(o,l,t)})}let s=[];for(let l=0,o=e.length;l<o;l++){let u=e[l],c=nf(u),f=a[c];if(f)s.push(f.promise);else{let d;u.extensions&&u.extensions[G.KHR_DRACO_MESH_COMPRESSION]?d=r(u):d=rs(new ot,u,t),u.mode===Ge.TRIANGLE_STRIP?d=d.then(h=>Zr(h,Rn)):u.mode===Ge.TRIANGLE_FAN&&(d=d.then(h=>Zr(h,ln))),a[c]={primitive:u,promise:d},s.push(d)}}return Promise.all(s)}loadMesh(e){let t=this,n=this.json,a=this.extensions,r=n.meshes[e],s=r.primitives,l=[];for(let o=0,u=s.length;o<u;o++){let c=s[o].material===void 0?Ju(this.cache):this.getDependency("material",s[o].material);l.push(c)}return l.push(t.loadGeometries(s)),Promise.all(l).then(async function(o){let u=o.slice(0,o.length-1),c=o[o.length-1],f=[];for(let h=0,p=c.length;h<p;h++){let m=c[h],g=s[h],_,S=u[h];if(g.mode===Ge.TRIANGLES||g.mode===Ge.TRIANGLE_STRIP||g.mode===Ge.TRIANGLE_FAN||g.mode===void 0){let T=r.isSkinnedMesh===!0,v=m.hasAttribute("skinIndex")&&m.hasAttribute("skinWeight");T&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),_=T&&v?new pr(m,S):new st(m,S),_.isSkinnedMesh===!0&&_.normalizeSkinWeights()}else if(g.mode===Ge.LINES)_=new xr(m,S);else if(g.mode===Ge.LINE_STRIP)_=new vr(m,S);else if(g.mode===Ge.LINE_LOOP)_=new Er(m,S);else if(g.mode===Ge.POINTS)_=new Mr(m,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(_.geometry.morphAttributes).length>0&&tf(_,r),_.name=t.createUniqueName(r.name||"mesh_"+e),Je(_,r),g.extensions&&Kt(a,_,g),t.assignFinalMaterial(_),f.push(_)}for(let h=0,p=f.length;h<p;h++)t.associations.set(f[h],{meshes:e,primitives:h});if(f.length===1)return r.extensions&&Kt(a,f[0],r),f[0];let d=new wn;r.extensions&&Kt(a,d,r),t.associations.set(d,{meshes:e});for(let h=0,p=f.length;h<p;h++)d.add(f[h]);return d})}loadCamera(e){let t,n=this.json.cameras[e],a=n[n.type];if(!a){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ln(ei.radToDeg(a.yfov),a.aspectRatio||1,a.znear||1,a.zfar||2e6):n.type==="orthographic"&&(t=new Cr(-a.xmag,a.xmag,a.ymag,-a.ymag,a.znear,a.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Je(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let a=0,r=t.joints.length;a<r;a++)n.push(this._loadNodeShallow(t.joints[a]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(a){let r=a.pop(),s=a,l=[],o=[];for(let u=0,c=s.length;u<c;u++){let f=s[u];if(f){l.push(f);let d=new Se;r!==null&&d.fromArray(r.array,u*16),o.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[u])}return new gr(l,o)})}loadAnimation(e){let t=this.json,n=this,a=t.animations[e],r=a.name?a.name:"animation_"+e,s=[],l=[],o=[],u=[],c=[];for(let f=0,d=a.channels.length;f<d;f++){let h=a.channels[f],p=a.samplers[h.sampler],m=h.target,g=m.node,_=a.parameters!==void 0?a.parameters[p.input]:p.input,S=a.parameters!==void 0?a.parameters[p.output]:p.output;m.node!==void 0&&(s.push(this.getDependency("node",g)),l.push(this.getDependency("accessor",_)),o.push(this.getDependency("accessor",S)),u.push(p),c.push(m))}return Promise.all([Promise.all(s),Promise.all(l),Promise.all(o),Promise.all(u),Promise.all(c)]).then(function(f){let d=f[0],h=f[1],p=f[2],m=f[3],g=f[4],_=[];for(let T=0,v=d.length;T<v;T++){let x=d[T],E=h[T],M=p[T],b=m[T],w=g[T];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let L=n._createAnimationTracks(x,E,M,b,w);if(L)for(let O=0;O<L.length;O++)_.push(L[O])}let S=new wr(r,void 0,_);return Je(S,a),S})}createNodeMesh(e){let t=this.json,n=this,a=t.nodes[e];return a.mesh===void 0?null:n.getDependency("mesh",a.mesh).then(function(r){let s=n._getNodeRef(n.meshCache,a.mesh,r);return a.weights!==void 0&&s.traverse(function(l){if(l.isMesh)for(let o=0,u=a.weights.length;o<u;o++)l.morphTargetInfluences[o]=a.weights[o]}),s})}loadNode(e){let t=this.json,n=this,a=t.nodes[e],r=n._loadNodeShallow(e),s=[],l=a.children||[];for(let u=0,c=l.length;u<c;u++)s.push(n.getDependency("node",l[u]));let o=a.skin===void 0?Promise.resolve(null):n.getDependency("skin",a.skin);return Promise.all([r,Promise.all(s),o]).then(function(u){let c=u[0],f=u[1],d=u[2];d!==null&&c.traverse(function(h){h.isSkinnedMesh&&h.bind(d,af)});for(let h=0,p=f.length;h<p;h++)c.add(f[h]);if(c.userData.pivot!==void 0&&f.length>0){let h=c.userData.pivot,p=f[0];c.pivot=new F().fromArray(h),c.position.x-=h[0],c.position.y-=h[1],c.position.z-=h[2],p.position.set(0,0,0),delete c.userData.pivot}return c})}_loadNodeShallow(e){let t=this.json,n=this.extensions,a=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],s=r.name?a.createUniqueName(r.name):"",l=[],o=a._invokeOne(function(u){return u.createNodeMesh&&u.createNodeMesh(e)});return o&&l.push(o),r.camera!==void 0&&l.push(a.getDependency("camera",r.camera).then(function(u){return a._getNodeRef(a.cameraCache,r.camera,u)})),a._invokeAll(function(u){return u.createNodeAttachment&&u.createNodeAttachment(e)}).forEach(function(u){l.push(u)}),this.nodeCache[e]=Promise.all(l).then(function(u){let c;if(r.isBone===!0?c=new hr:u.length>1?c=new wn:u.length===1?c=u[0]:c=new ri,c!==u[0])for(let f=0,d=u.length;f<d;f++)c.add(u[f]);if(r.name&&(c.userData.name=r.name,c.name=s),Je(c,r),r.extensions&&Kt(n,c,r),r.matrix!==void 0){let f=new Se;f.fromArray(r.matrix),c.applyMatrix4(f)}else r.translation!==void 0&&c.position.fromArray(r.translation),r.rotation!==void 0&&c.quaternion.fromArray(r.rotation),r.scale!==void 0&&c.scale.fromArray(r.scale);if(!a.associations.has(c))a.associations.set(c,{});else if(r.mesh!==void 0&&a.meshCache.refs[r.mesh]>1){let f=a.associations.get(c);a.associations.set(c,{...f})}return a.associations.get(c).nodes=e,c}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],a=this,r=new wn;n.name&&(r.name=a.createUniqueName(n.name)),Je(r,n),n.extensions&&Kt(t,r,n);let s=n.nodes||[],l=[];for(let o=0,u=s.length;o<u;o++)l.push(a.getDependency("node",s[o]));return Promise.all(l).then(function(o){for(let c=0,f=o.length;c<f;c++){let d=o[c];d.parent!==null?r.add(Jo(d)):r.add(d)}let u=c=>{let f=new Map;for(let[d,h]of a.associations)(d instanceof yn||d instanceof ni)&&f.set(d,h);return c.traverse(d=>{let h=a.associations.get(d);h!=null&&f.set(d,h)}),f};return a.associations=u(r),r})}_createAnimationTracks(e,t,n,a,r){let s=[],l=e.name?e.name:e.uuid,o=[];function u(h){h.morphTargetInfluences&&o.push(h.name?h.name:h.uuid)}At[r.path]===At.weights?(u(e),e.isGroup&&e.children.forEach(u)):o.push(l);let c;switch(At[r.path]){case At.weights:c=ci;break;case At.rotation:c=ui;break;case At.translation:case At.scale:c=fi;break;default:n.itemSize===1?c=ci:c=fi;break}let f=a.interpolation!==void 0?Qu[a.interpolation]:Jn,d=this._getArrayFromAccessor(n);for(let h=0,p=o.length;h<p;h++){let m=new c(o[h]+"."+At[r.path],t.array,d,f);a.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),s.push(m)}return s}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ba(t.constructor),a=new Float32Array(t.length);for(let r=0,s=t.length;r<s;r++)a[r]=t[r]*n;t=a}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let a=this instanceof ui?Ma:Mi;return new a(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function of(i,e,t){let n=e.attributes,a=new ur;if(n.POSITION!==void 0){let l=t.json.accessors[n.POSITION],o=l.min,u=l.max;if(o!==void 0&&u!==void 0){if(a.set(new F(o[0],o[1],o[2]),new F(u[0],u[1],u[2])),l.normalized){let c=ba(pn[l.componentType]);a.min.multiplyScalar(c),a.max.multiplyScalar(c)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let l=new F,o=new F;for(let u=0,c=r.length;u<c;u++){let f=r[u];if(f.POSITION!==void 0){let d=t.json.accessors[f.POSITION],h=d.min,p=d.max;if(h!==void 0&&p!==void 0){if(o.setX(Math.max(Math.abs(h[0]),Math.abs(p[0]))),o.setY(Math.max(Math.abs(h[1]),Math.abs(p[1]))),o.setZ(Math.max(Math.abs(h[2]),Math.abs(p[2]))),d.normalized){let m=ba(pn[d.componentType]);o.multiplyScalar(m)}l.max(o)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(l)}i.boundingBox=a;let s=new fr;a.getCenter(s.center),s.radius=a.min.distanceTo(a.max)/2,i.boundingSphere=s}function rs(i,e,t){let n=e.attributes,a=[];function r(s,l){return t.getDependency("accessor",s).then(function(o){i.setAttribute(l,o)})}for(let s in n){let l=Ta[s]||s.toLowerCase();l in i.attributes||a.push(r(n[s],l))}if(e.indices!==void 0&&!i.index){let s=t.getDependency("accessor",e.indices).then(function(l){i.setIndex(l)});a.push(s)}return ti.workingColorSpace!==Ie&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ti.workingColorSpace}" not supported.`),Je(i,e),of(i,e,t),Promise.all(a).then(function(){return e.targets!==void 0?ef(i,e.targets,t):i})}var _e=F,Hn=(i,e,t,n=0,a=1)=>new Se().compose(new _e(i,e,t),new gt().setFromAxisAngle(new _e(0,1,0),n),new _e(a,a,a)),sf=3.3,os=1.3,Ti=.765;function lf(i){let e=sf/2,t=os/2,n=Ti;i.mould("walnut",[[-t,n-.042],[t,n-.042],[t+.006,n-.036],[t+.016,n-.03],[t+.02,n-.018],[t+.014,n-.006],[t+.004,n],[t-.1,n]],-e,e,!1),i.push(new Se().makeRotationY(Math.PI)),i.mould("walnut",[[0,n-.042],[t,n-.042],[t+.006,n-.036],[t+.016,n-.03],[t+.02,n-.018],[t+.014,n-.006],[t+.004,n],[t-.1,n]],-e,e),i.pop();for(let r of[-1,1])i.box("walnut",r>0?e-.001:-e-.014,r>0?e+.014:-e+.001,n-.042,n,-t,t,.006,2);for(let r of[-1,1])i.box("walnut",r>0?e-.1:-e,r>0?e:-e+.1,n-.01,n,-t+.1,t-.1,0,2,"ulrfb");i.face("desk",[[-e+.1,n-.0015,t-.1],[e-.1,n-.0015,t-.1],[e-.1,n-.0015,-t+.1],[-e+.1,n-.0015,-t+.1]]);for(let[r,s]of[[.113,.005],[.124,.0016]])for(let l of[-1,1])i.box("gold",-e+r,e-r,n-.003,n-.001,l*(t-r)-s/2,l*(t-r)+s/2,0,0,"ulr"),i.box("gold",l*(e-r)-s/2,l*(e-r)+s/2,n-.003,n-.001,-t+r,t-r,0,2,"ufb");for(let r of[-1,1])i.box("walnut",-e+.12,e-.12,n-.15,n-.04,r*(t-.13)-.013,r*(t-.13)+.013,.003,0,"tlr"),i.box("walnut",r*(e-.13)-.013,r*(e-.13)+.013,n-.15,n-.04,-t+.12,t-.12,.003,2,"tfb");for(let r of[-1,1])for(let s of[-1,0,1])i.with([s*.98,n-.095,r*(t-.117),r>0?0:Math.PI],()=>{i.box("walnut",-.3,.3,-.04,.04,0,.007,.004,0,"b"),i.with([0,0,.007],()=>i.dome("brass",.011,.014,14))});let a=[[.026,0],[.034,.012],[.034,.03],[.022,.052],[.024,.075],[.046,.13],[.05,.17],[.04,.22],[.031,.27],[.031,.285],[.042,.295],[.042,.312],[.03,.325],[.034,.44],[.044,.52],[.03,.555],[.03,.565],[.043,.575],[.043,.6]];for(let r of[-e+.13,0,e-.13])for(let s of[-1,1]){let l=s*(t-.13);i.with([r,0,l],()=>{i.lathe("walnut",a,24),i.lathe("brass",[[.02,0],[.036,.004],[.036,.022]],20),i.box("walnut",-.048,.048,.6,n-.04,-.048,.048,.004,1,"t")})}for(let r of[-1,1])i.box("walnut",-e+.16,e-.16,.15,.19,r*0-.03,r*0+.03,.006,0,"lr");for(let r of[-e+.13,0,e-.13])i.box("walnut",r-.026,r+.026,.146,.186,-t+.15,t-.15,.006,2,"fb")}function cf(i){i.lathe(e=>e===3?"gold":"brass",[[.001,0],[.098,0],[.102,.006],[.098,.016],[.08,.022],[.04,.03],[.02,.046],[.014,.075],[.022,.095],[.022,.108],[.012,.125],[.0095,.2],[.0095,.34],[.018,.352],[.018,.366],[.008,.38],[.006,.4],[.012,.412],[.001,.426]],28);for(let e of[-1,1]){i.tube("brass",Array.from({length:13},(c,f)=>{let d=f/12*Math.PI*.62;return new _e(0,.355+.055*Math.sin(d*1.6),e*(.01+.175*(f/12)))}),.0055,10);let t=.165,n=.088,a=18,r=.33,s=e*.185,l=(c,f,d,h=1)=>{let p=d/a*Math.PI*1.02-.03;return new _e(f*h,r+Math.sin(p)*c*.8,s+Math.cos(p)*c)},o=[-1,-.985,-.94,-.85,0,.85,.94,.985,1],u=c=>n*(.05+.95*Math.pow(Math.max(0,1-Math.pow(Math.abs(c),9)),.45));i.skin("shade",o.map(c=>Array.from({length:a+1},(f,d)=>l(u(c),c*t,d))),!1,void 0,!0),i.skin("glow",o.map(c=>Array.from({length:a+1},(f,d)=>l(u(c)*.955,c*t,d,.985)))),i.tube("brass",[0,1].flatMap(c=>Array.from({length:2},(f,d)=>new _e((c?1-d*2:-1+d*2)*t*.9,r-.001,s+(c?-1:1)*n*.985))).concat([new _e(-t*.9,r-.001,s+n*.985)]),.0032,6),i.with([0,r+.055,s],()=>i.lathe("bulb",Array.from({length:9},(c,f)=>{let d=-Math.PI/2+f/8*Math.PI;return[Math.max(1e-4,Math.cos(d)*.019),Math.sin(d)*.026-.02]}),14)),i.tube("brass",[new _e(.055,.328,s),new _e(.055,.29,s),new _e(.055,.252,s)],.0012,5),i.with([.055,.246,s],()=>i.lathe("brass",[[.001,-.007],[.005,-.004],[.005,.003],[.001,.007]],10))}}function uf(i){let a=(r,s)=>.004+.021*Math.pow(Math.sin(Math.min(1,r*1.06+.1)*Math.PI*.93),.8)*(s>0?1:.82)*(1-.35*r);for(let r of[-1,1]){let s=c=>Array.from({length:15},(f,d)=>{let h=r>0?d/14:1-d/14;return new _e(r*h*.165,a(h,r),c)});i.skin("page",[s(.245/2),s(-.245/2)],!1,(c,f)=>[r>0?.5+f/14*.5:f/14*.5,c]);let l=c=>s(c).map(f=>new _e(f.x,.003,f.z));i.skin("leaves",[l(.245/2),s(.245/2)]),i.skin("leaves",[s(-.245/2),l(-.245/2)]);let o=r>0?s(.245/2)[14]:s(.245/2)[0],u=r>0?s(-.245/2)[14]:s(-.245/2)[0];i.face("leaves",r>0?[[o.x,.003,o.z],[u.x,.003,u.z],[u.x,u.y,u.z],[o.x,o.y,o.z]]:[[u.x,.003,u.z],[o.x,.003,o.z],[o.x,o.y,o.z],[u.x,u.y,u.z]]),i.box("cloth",r>0?.004:-.165-.005,r>0?.165+.005:-.004,0,.003,-.245/2-.004,.245/2+.004,8e-4,2)}i.box("cloth",-.006,.006,0,.002,-.245/2-.004,.245/2+.004,0,2)}function ff(i){i.box("stone",-.21-.05,.21+.05,0,.09,-.21-.05,.21+.05,.005),i.box("stone",-.21-.025,.21+.025,.09,.125,-.21-.025,.21+.025,.012),i.box("stone",-.21,.21,.125,1.1,-.21,.21,.004,1),i.box("gold",-.21-.004,.21+.004,.125,.133,-.21-.004,.21+.004,.002),i.box("stone",-.21-.02,.21+.02,1.1,1.125,-.21-.02,.21+.02,.008),i.box("stone",-.21-.045,.21+.045,1.125,1.175,-.21-.045,.21+.045,.006);for(let t=0;t<4;t++)i.with([0,0,0,t*Math.PI/2],()=>{for(let[n,a,r,s]of[[-.15,.15,.2,.206],[-.15,.15,1.02,1.026],[-.15,-.144,.2,1.026],[.144,.15,.2,1.026]])i.box("gold",n,a,r,s,.21,.21+.002,0,0,"b")})}function df(i){i.lathe("brass",[[.001,-.1],[.04,-.095],[.055,-.07],[.055,.07],[.04,.095],[.001,.1]],18),i.tube("brass",Array.from({length:14},(e,t)=>{let n=t/13;return new _e(0,-.02-.1*Math.sin(n*Math.PI),.04+.22*n)}),.011,10),i.with([0,.02,.26],()=>{i.lathe("brass",[[.012,-.05],[.05,-.02],[.062,0],[.058,.012]],20)})}async function ss(i,e,t,n){let a=[],r=new Ei,s=(g,_,S)=>{if(g==="lamp"||g==="table"){n.push(new Oo(i,e,g,_,S,8));return}let T=new Uo;_(T),T.build(i,e,S,g)},l=async(g,_,S)=>{let{scene:T}=await r.loadAsync(`assets/models/${g}/${g}.gltf`);T.updateMatrixWorld(!0),T.traverse(v=>{let x=v;if(!x.isMesh)return;let E=x.material;for(let b of[E.map,E.normalMap,E.roughnessMap])b&&(b.anisotropy=8);S?.(E);let M=new _t(x.geometry,E,_.length);_.forEach((b,w)=>M.setMatrixAt(w,b.clone().multiply(x.matrixWorld))),M.computeBoundingSphere(),M.castShadow=M.receiveShadow=!0,M.name=g,i.add(M)})},o=[],u=[],c=[],f=[];for(let g=0;g<6;g++)for(let _ of[-1,1]){let S=Hn(_*3.05,0,(g-2.5)*3.35),T=g*2+(_>0?1:0);o.push(S);let v=(x,E,M,b=0,w=1)=>S.clone().multiply(Hn(x,E,M,b,w));for(let x of[-.82,.82])u.push(v(x,Ti,0,0));a.push({at:new _e(0,Ti+.62,0).applyMatrix4(S),power:.26,reach:3.6,angle:1.45});for(let x of[-1.02,0,1.02])for(let E of[-1,1]){let M=qe(T*31+x*7+E*3),b=M<.25?.34:.12;c.push(v(x+(M-.5)*.1,0,E*(os/2+b),(E>0?Math.PI:0)+(qe(T*17+x+E*5)-.5)*(M<.25?.7:.1))),qe(T*13+x*5+E*9)<.4&&f.push(v(x+(M-.5)*.2,Ti,E*.36,(E>0?0:Math.PI)+(M-.5)*.5,.92+.3*qe(T+x*3+E)))}}s("table",lf,o),s("lamp",cf,u),s("open book",uf,f);let d=[-1,1].flatMap(g=>[-1,1].map(_=>Hn(g*(U/2-1.15),0,_*(j/2-1.15),Math.atan2(-g,-_))));s("plinth",ff,d);let h=U/2+Tt+dn,p=j/2+Tt+dn,m=[];for(let g=0;g<Ke;g++)for(let _ of[-1,1])for(let S of[-1,1])m.push(Hn(_*(h-.13),g*B+2.75,S*(p-.13),Math.atan2(-_,-S)));s("sconce",df,m),s("sconce globe",g=>g.with([0,.115,.26],()=>g.lathe("opal",Array.from({length:13},(_,S)=>{let T=-Math.PI*.4+S/12*Math.PI*.9;return[Math.max(1e-4,Math.cos(T)*.11),Math.sin(T)*.11]}),22)),m);for(let g of m)a.push({at:new _e(0,.115,.3).applyMatrix4(g),power:.8,reach:5.2,angle:0});return pf(i,e,t),await Promise.all([l("gallinera_chair",c,g=>{g.color.setRGB(3.4,2.5,1.9),g.roughness=.75}),l("marble_bust_01",d.map(g=>g.clone().multiply(Hn(0,1.175+.03*1.35,0,0,1.35))))]),a}var Aa=new Map;function pf(i,e,t){let r=Math.ceil(t.length/4),s=document.createElement("canvas");s.width=1024*4,s.height=118*r;let l=s.getContext("2d");l.fillStyle="#fff",l.fillRect(0,0,s.width,s.height),l.fillStyle="#000",l.textAlign="center",l.textBaseline="middle",t.forEach((S,T)=>{let v=(Aa.get(S)??"").replace(/:.*$/,"").toUpperCase(),x=56,E=T%4*1024+1024/2,M=Math.floor(T/4)*118+118/2,b=["I","II","III","IV","V"][S.tier];do x-=2,l.font=`600 ${x}px Cinzel`;while(l.measureText(v).width>1024*.8&&x>26);for(;l.measureText(v).width>1024*.82;)v=v.replace(/\s*\S+$/,"");l.fillText(v,E,M+2),l.font="500 24px Cinzel",l.fillText(b,E-1024*.455,M+2),l.fillText(String(t.filter(w=>w.tier===S.tier).indexOf(S)+1),E+1024*.455,M+2)});let o=new Ht(s);o.anisotropy=8,o.colorSpace=ve;let u=e.plate;u.map=o,u.needsUpdate=!0;let c=[],f=[],d=[],h=[],p=new _e,m=new _e;t.forEach((S,T)=>{let v=T%4/4,x=1-(Math.floor(T/4)+1)/r,E=c.length/3;m.set(0,0,1).transformDirection(S.frame);for(let[M,b]of[[0,0],[1,0],[1,1],[0,1]])p.set((M-.5)*1.19,_i+.0375+b*.131,.0475).applyMatrix4(S.frame),c.push(p.x,p.y,p.z),f.push(m.x,m.y,m.z),d.push(v+M/4,x+b/r);h.push(E,E+1,E+2,E,E+2,E+3)});let g=new ot;g.setAttribute("position",new cn(c,3)),g.setAttribute("normal",new cn(f,3)),g.setAttribute("uv",new cn(d,2)),g.setIndex(h);let _=new st(g,u);_.name="plates",_.receiveShadow=!0,i.add(_)}var wa=async(i,e)=>{let t=await new Pn().loadAsync(`assets/tex/${i}.jpg`);return t.wrapS=t.wrapT=at,t.anisotropy=8,t.colorSpace=e?ve:Ft,t},bi=ee(1),Gn=ee(5),ls=bi.mul(Dn(Gn.sub(kt(Ur.y.div(B))),0,1));async function cs(){let i=["walnut_veneer_02","european_walnut_veneer_04","herringbone_parquet"],e={};await Promise.all([...i.flatMap(c=>[["diff",!0],["nor",!1],["rough",!1]].map(async([f,d])=>{e[`${c}_${f}`]=await wa(`${c}_${f}`,d)})),(async()=>{e.leather=await wa("leather_red_03_nor",!1)})(),(async()=>{e.marble_01_diff=await wa("marble_01_diff",!0)})()]);let t=c=>new Wt(c),n=(c,f,d,h)=>{let p=t({color:d}),m=["diff","nor","rough"].map(g=>{let _=e[`${c}_${g}`].clone();return _.repeat.set(1/f,1/f),_.needsUpdate=!0,_});return p.map=m[0],p.normalMap=m[1],p.roughnessMap=m[2],p.roughness=h,p.normalScale.set(.6,.6),p},a=t({roughness:.16});{let c=Ur.xz,f=.62,d=vt(c.x.add(c.y),c.x.sub(c.y)).div(f*Math.SQRT2),h=vt(c.x,c.y).div(f),p=Xe(oe(U/2-1.05).sub(xt(c.x)),oe(j/2-1.05).sub(xt(c.y))),m=Et(0,p),g=Te(kt(h),kt(d),m),_=Te(Vt(h),Vt(d),m),S=g.x.add(g.y).mod(2).abs(),T=Et(-.3,p).mul(Et(p,0)),v=Et(-.4,p).mul(Et(p,-.34)),x=Xe(Xe(_.x,_.x.oneMinus()),Xe(_.y,_.y.oneMinus())).mul(f),E=c.div(1.9).add(vt(g.x.mul(.37).add(g.y.mul(.11)),g.y.mul(.29).add(g.x.mul(.17)))),M=ge(e.marble_01_diff,E).rgb,b=M.r.mul(.3).add(M.g.mul(.6)).add(M.b.mul(.1)),w=M.mul(se(.98,.94,.86)).mul(.92),L=Qe(.62,.4,b),O=Te(se(.012,.012,.013),se(.26,.24,.21),L.mul(.55)),y=Dn(me(St(p.lessThan(0).and(p.greaterThan(-.4)),0,S),me(T,0)).sub(v),0,1),C=Qe(8e-4,.0026,x).max(Et(-.4,p).mul(Et(p,0)));a.colorNode=Te(w,O,y).mul(C.mul(.6).add(.4)),a.roughnessNode=Te(oe(.42),Te(oe(.13),oe(.09),y).add(b.oneMinus().mul(.08)),C)}let r=new Wt({color:16773596,roughness:.35});r.emissiveNode=se(1,.76,.5).mul(ls).mul(9);let s=t({color:1323562,roughness:.66});{let c=e.leather.clone();c.repeat.set(4,4),c.needsUpdate=!0,s.normalMap=c,s.normalScale.set(.7,.7)}let l=t({roughness:.34,color:15327956});{let c=e.marble_01_diff.clone();c.repeat.set(.7,.7),c.needsUpdate=!0,l.map=c}let o=(c,f,d,h,p={})=>{let m=t({roughness:.3,...p});return m.emissiveNode=se(c,f,d).mul(ls).mul(h),m};return{M:{iron:t({color:14471867,roughness:.46}),frieze:t({color:1915451,roughness:.6}),cove:t({color:3956840,roughness:.75}),frame:t({color:5857884,roughness:.5}),gold:t({color:new V(.95,.68,.3),roughness:.34,metalness:1}),brass:t({color:new V(.78,.55,.24),roughness:.24,metalness:1}),walnut:n("walnut_veneer_02",.9,10125682,.62),dark:n("european_walnut_veneer_04",1.2,5910039,1),parquet:n("herringbone_parquet",2.2,11048318,.7),desk:s,stone:l,plate:t({color:new V(.8,.58,.28),roughness:.36,metalness:.85}),leaves:t({color:13482901,roughness:.9}),cloth:t({color:4855316,roughness:.7}),page:t({map:hf(),roughness:.86,side:on}),shade:o(.01,.085,.03,.55,{color:471067,roughness:.1}),glow:o(1,.78,.5,5,{color:16774368}),bulb:o(1,.7,.38,22,{color:16777215}),floor:a,wall:t({color:3877410,roughness:.9,side:on}),opal:r},T:e}}function hf(){let i=document.createElement("canvas");i.width=1536,i.height=1140;let e=i.getContext("2d");e.fillStyle="#e6d9ba",e.fillRect(0,0,1536,1140);for(let[s,l]of[[0,90],[700,68],[768,80],[1450,86]]){let o=e.createLinearGradient(s,0,s+l,0),u=s===0||s===768?1:0;o.addColorStop(u?0:1,"rgba(120,84,40,0.26)"),o.addColorStop(u?1:0,"rgba(120,84,40,0)"),e.fillStyle=o,e.fillRect(s,0,l,1140)}e.fillStyle="#1d1712";let t="It is a truth universally acknowledged, that a single man in possession of a good fortune must be in want of a wife. However little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families, that he is considered as the rightful property of some one or other of their daughters. \u201CMy dear Mr. Bennet,\u201D said his lady to him one day, \u201Chave you heard that Netherfield Park is let at last?\u201D Mr. Bennet replied that he had not. \u201CBut it is,\u201D returned she; \u201Cfor Mrs. Long has just been here, and she told me all about it.\u201D Mr. Bennet made no answer. \u201CDo not you want to know who has taken it?\u201D cried his wife, impatiently. \u201CYou want to tell me, and I have no objection to hearing it.\u201D This was invitation enough. \u201CWhy, my dear, you must know, Mrs. Long says that Netherfield is taken by a young man of large fortune from the north of England; that he came down on Monday in a chaise and four to see the place, and was so much delighted with it that he agreed with Mr. Morris immediately; that he is to take possession before Michaelmas, and some of his servants are to be in the house by the end of next week.\u201D \u201CWhat is his name?\u201D \u201CBingley.\u201D \u201CIs he married or single?\u201D \u201COh, single, my dear, to be sure! A single man of large fortune; four or five thousand a year. What a fine thing for our girls!\u201D".split(" "),n=0,a=(s,l,o,u)=>{e.font='400 25px "EB Garamond"';for(let c=0;c<u;c++){let f=[];for(;e.measureText([...f,t[n%t.length]].join(" ")).width<o;)f.push(t[n++%t.length]);let d=(o-f.reduce((p,m)=>p+e.measureText(m).width,0))/Math.max(1,f.length-1),h=s;for(let p of f)e.fillText(p,h,l+c*32.5),h+=e.measureText(p).width+d}};e.textAlign="center",e.font='600 40px "EB Garamond"',e.fillText("CHAPTER I",394,250),e.fillRect(334,282,120,2),e.font='400 21px "EB Garamond"',e.fillText("PRIDE AND PREJUDICE",1146,92),e.fillText("2",1146,1088),e.textAlign="left",a(118,352,552,21),a(866,146,552,27);let r=new Ht(i);return r.colorSpace=ve,r.anisotropy=8,r}var be={morning:{sun:[62,47],sunColor:[1,.86,.66],sunPower:19,top:[.2,.42,.86],low:[.72,.8,.88],cloud:[1.5,1.42,1.32],cover:.5,sky:4.6,lamps:.55,exposure:1.12},noon:{sun:[20,68],sunColor:[1,.95,.86],sunPower:24,top:[.17,.4,.9],low:[.68,.8,.92],cloud:[1.6,1.58,1.55],cover:.42,sky:5.4,lamps:.38,exposure:.98},dusk:{sun:[80,24],sunColor:[1,.55,.26],sunPower:13,top:[.16,.22,.5],low:[1,.56,.34],cloud:[1.35,.72,.5],cover:.52,sky:1.7,lamps:.9,exposure:1.15},night:{sun:[-50,52],sunColor:[.45,.6,1],sunPower:.55,top:[.012,.022,.06],low:[.03,.04,.08],cloud:[.05,.06,.1],cover:.5,sky:1,lamps:.8,exposure:1.5}},Ri=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},mf=(i,e)=>{let t=Math.floor(i),n=Math.floor(e),a=i-t,r=e-n,s=a*a*(3-2*a),l=r*r*(3-2*r);return(Ri(t,n)*(1-s)+Ri(t+1,n)*s)*(1-l)+(Ri(t,n+1)*(1-s)+Ri(t+1,n+1)*s)*l},us=(i,e)=>{let t=0,n=.5;for(let a=0;a<6;a++){t+=n*mf(i,e);let r=i*1.6-e*1.2;e=i*1.2+e*1.6,i=r+5.1,n*=.5}return t},Ai=class{map;data;field;constructor(e=1024){let t=e/2;this.data=new Float32Array(e*t*4).fill(1),this.field=new Float32Array(e*t*3/2);for(let a=0,r=0;a<t/2;a++)for(let s=0;s<e;s++){let l=(.5-(a+.5)/t)*Math.PI,o=((s+.5)/e-.5)*2*Math.PI,u=Math.cos(l)/(Math.max(.02,Math.sin(l))+.16),c=Math.cos(o)*u*1.7,f=Math.sin(o)*u*1.7,d=us(c+3,f+9);this.field[r++]=d,this.field[r++]=.62+.5*Math.min(1,Math.max(0,(us(c+3.16,f+9.1)-d)*-4+.5)),this.field[r++]=(1-Math.sin(l))**3}let n=this.map=new mr(this.data,e,t,rr,Qn);n.mapping=Qi,n.minFilter=n.magFilter=We,n.wrapS=at,n.colorSpace=Ie,n.flipY=!0}paint(e){let{data:t,field:n}=this,a=n.length/3;for(let r=0;r<3;r++){let s=e.top[r]*e.sky,l=e.low[r]*e.sky,o=e.cloud[r]*e.sky;for(let u=0;u<a;u++){let c=Math.min(1,Math.max(0,(n[u*3]-e.cover)/.17)),f=n[u*3+2];t[u*4+r]=(s*(1-f)+l*f)*(1-c)+o*n[u*3+1]*c}for(let u=a;u<a*2;u++)t[u*4+r]=l*.25}this.map.needsUpdate=!0}};function wi(i,e,t){let n=(o,u)=>o+(u-o)*t,a=(o,u)=>o.map((c,f)=>n(c,u[f])),r=Math.abs(i.sun[0]-e.sun[0])>60,s=t<.5?i:e,l=Math.abs(1-2*t);return{sun:r?[s.sun[0],s.sun[1]*(.4+.6*l)]:[n(i.sun[0],e.sun[0]),n(i.sun[1],e.sun[1])],sunColor:r?s.sunColor:a(i.sunColor,e.sunColor),sunPower:r?s.sunPower*l:n(i.sunPower,e.sunPower),top:a(i.top,e.top),low:a(i.low,e.low),cloud:a(i.cloud,e.cloud),cover:n(i.cover,e.cover),sky:n(i.sky,e.sky),lamps:n(i.lamps,e.lamps),exposure:n(i.exposure,e.exposure),dust:n(i.dust??1,e.dust??1)}}var ya=i=>new F().setFromSphericalCoords(1,Math.PI/2-i.sun[1]*Math.PI/180,i.sun[0]*Math.PI/180);var $e=new bo,gf=new de,_f=new de(1,0),vf=new de(0,1),Ca,xf=De(({input:i,threshold:e,smoothWidth:t})=>{let n=Ro(i).toConst(),a=Ao(n.rgb).toConst(),r=Qe(e,e.add(t),a).toConst();return Te(xe(0),n,r)}),Pa=class extends io{static get type(){return"BloomNode"}constructor(e,t=1,n=0,a=0){super("vec4"),this.inputNode=e,this.strength=t.isNode?t:ee(t),this.radius=n.isNode?n:ee(n),this.threshold=a.isNode?a:ee(a),this.smoothWidth=ee(.01),this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this._resolutionScale=.5,this.highPassFn=xf,this._renderTargetsHorizontal=[],this._renderTargetsVertical=[],this._nMips=5,this._renderTargetBright=new An(1,1,{depthBuffer:!1,type:bn}),this._renderTargetBright.texture.name="Unreal Bloom / Bright",this._renderTargetBright.texture.generateMipmaps=!1;for(let r=0;r<this._nMips;r++){let s=new An(1,1,{depthBuffer:!1,type:bn});s.texture.name="Unreal Bloom / Horizontal "+r,s.texture.generateMipmaps=!1,this._renderTargetsHorizontal.push(s);let l=new An(1,1,{depthBuffer:!1,type:bn});l.texture.name="Unreal Bloom / Vertical "+r,l.texture.generateMipmaps=!1,this._renderTargetsVertical.push(l)}this._compositeMaterial=null,this._highPassFilterMaterial=null,this._separableBlurMaterials=[],this._textureNodeBright=ge(this._renderTargetBright.texture),this._textureNodeBlur0=ge(this._renderTargetsVertical[0].texture),this._textureNodeBlur1=ge(this._renderTargetsVertical[1].texture),this._textureNodeBlur2=ge(this._renderTargetsVertical[2].texture),this._textureNodeBlur3=ge(this._renderTargetsVertical[3].texture),this._textureNodeBlur4=ge(this._renderTargetsVertical[4].texture),this._textureOutput=yo(this,this._renderTargetsHorizontal[0].texture),this.updateBeforeType=no.FRAME}getTextureNode(){return this._textureOutput}setResolutionScale(e){return this._resolutionScale=e,this}getResolutionScale(){return this._resolutionScale}setSize(e,t){let n=Math.floor(e*this._resolutionScale),a=Math.floor(t*this._resolutionScale);this._renderTargetBright.setSize(n,a);for(let r=0;r<this._nMips;r++)this._renderTargetsHorizontal[r].setSize(n,a),this._renderTargetsVertical[r].setSize(n,a),this._separableBlurMaterials[r].invSize.value.set(1/n,1/a),n=Math.floor(n/2),a=Math.floor(a/2)}updateBefore(e){let{renderer:t}=e;Ca=Or.resetRendererState(t,Ca);let n=t.getDrawingBufferSize(gf);this.setSize(n.width,n.height),t.setRenderTarget(this._renderTargetBright),$e.material=this._highPassFilterMaterial,$e.name="Bloom / High Pass",$e.render(t);let a=this._renderTargetBright;for(let r=0;r<this._nMips;r++)$e.material=this._separableBlurMaterials[r],this._separableBlurMaterials[r].colorTexture.value=a.texture,this._separableBlurMaterials[r].direction.value=_f,t.setRenderTarget(this._renderTargetsHorizontal[r]),$e.name=`Bloom / Blur / Mip ${r} / Horizontal`,$e.render(t),this._separableBlurMaterials[r].colorTexture.value=this._renderTargetsHorizontal[r].texture,this._separableBlurMaterials[r].direction.value=vf,t.setRenderTarget(this._renderTargetsVertical[r]),$e.name=`Bloom / Blur / Mip ${r} / Vertical`,$e.render(t),a=this._renderTargetsVertical[r];t.setRenderTarget(this._renderTargetsHorizontal[0]),$e.material=this._compositeMaterial,$e.name="Bloom / Composite",$e.render(t),Or.restoreRendererState(t,Ca)}setup(e){let t=ho(e.getSharedContext());this._highPassFilterMaterial=this._highPassFilterMaterial||new gi,this._highPassFilterMaterial.contextNode=t,this._highPassFilterMaterial.fragmentNode=this.highPassFn({input:this.inputNode,threshold:this.threshold,smoothWidth:this.smoothWidth}),this._highPassFilterMaterial.name="Bloom_highPass",this._highPassFilterMaterial.needsUpdate=!0;let n=[6,10,14,18,22];for(let l=0;l<this._nMips;l++)this._separableBlurMaterials.push(this._getSeparableBlurMaterial(t,n[l]));let a=pi([1,.8,.6,.4,.2]),r=_o(this.bloomTintColors),s=De(()=>{let l=kn(a.element(0),this.radius).mul(xe(r.element(0),1)).mul(this._textureNodeBlur0),o=kn(a.element(1),this.radius).mul(xe(r.element(1),1)).mul(this._textureNodeBlur1),u=kn(a.element(2),this.radius).mul(xe(r.element(2),1)).mul(this._textureNodeBlur2),c=kn(a.element(3),this.radius).mul(xe(r.element(3),1)).mul(this._textureNodeBlur3),f=kn(a.element(4),this.radius).mul(xe(r.element(4),1)).mul(this._textureNodeBlur4);return l.add(o).add(u).add(c).add(f).mul(this.strength)});return this._compositeMaterial=this._compositeMaterial||new gi,this._compositeMaterial.contextNode=t,this._compositeMaterial.fragmentNode=s(),this._compositeMaterial.name="Bloom_comp",this._compositeMaterial.needsUpdate=!0,this._textureOutput}dispose(){super.dispose();for(let e=0;e<this._renderTargetsHorizontal.length;e++)this._renderTargetsHorizontal[e].dispose();for(let e=0;e<this._renderTargetsVertical.length;e++)this._renderTargetsVertical[e].dispose();this._renderTargetBright.dispose(),this._highPassFilterMaterial!==null&&this._highPassFilterMaterial.dispose(),this._compositeMaterial!==null&&this._compositeMaterial.dispose();for(let e=0;e<this._separableBlurMaterials.length;e++)this._separableBlurMaterials[e].dispose()}_getSeparableBlurMaterial(e,t){let n=[],a=t/3;for(let _=0;_<t;_++)n.push(.39894*Math.exp(-.5*_*_/(a*a))/a);let r=n[0],s=[],l=[];for(let _=1;_<t;_+=2){let S=n[_],T=_+1<t?n[_+1]:0,v=S+T;s.push((_*S+(_+1)*T)/v),l.push(v)}let o=ge(null),u=pi(s),c=pi(l),f=ee(new de),d=ee(new de(.5,.5)),h=Mt(),p=_=>o.sample(_),m=De(()=>{let _=p(h).rgb.mul(r).toVar();return mi({start:Nn(0),end:Nn(s.length),type:"int",condition:"<"},({i:S})=>{let T=c.element(S),v=d.mul(f).mul(u.element(S)),x=p(h.add(v)).rgb,E=p(h.sub(v)).rgb;_.addAssign(oo(x,E).mul(T))}),xe(_,1)}),g=new gi;return g.contextNode=e,g.fragmentNode=m(),g.name="Bloom_separable",g.needsUpdate=!0,g.colorTexture=o,g.direction=d,g.invSize=f,g}},kn=De(({factor:i,radius:e})=>{let t=oe(1.2).sub(i);return Te(i,t,e)},{factor:"float",radius:"float",return:"float"}),fs=(i,e,t,n)=>new Pa(ro(i),e,t,n);var wt={sun:ee(new F(0,1,0)),light:ee(new F),haze:ee(new F),dust:ee(.0055)},Ef=U/2-kr,La=j/2-kr,Ia=40;function ds(i,e){let t=ee(e.matrixWorld),n=ee(new de),a=i.getViewZNode();n.onRenderUpdate(()=>{n.value.set(e.aspect*Math.tan(e.fov*Math.PI/360),Math.tan(e.fov*Math.PI/360))});let r=Fr(De(()=>{let s=Mt().mul(2).sub(1),l=se(s.x.mul(n.x),s.y.negate().mul(n.y),-1).toVar(),o=Xe(a.negate(),60).toVar(),u=t.mul(xe(0,0,0,1)).xyz.toVar(),c=t.mul(xe(l,0)).xyz.toVar(),f=se(-U/2,0,-j/2).sub(u).div(c),d=se(U/2,Hr,j/2).sub(u).div(c),h=Xe(f,d),p=me(f,d),m=me(me(me(h.x,h.y),h.z),0).toVar(),g=Xe(Xe(Xe(p.x,p.y),p.z),o).toVar(),_=me(g.sub(m),0).toVar(),S=Vt(Vt(zt(vo.xy,se(.06711056,.00583715,0).xy)).mul(52.9829189)),T=oe(0).toVar(),v=_.div(Ia),x=wt.sun;mi(Ia,({i:y})=>{let C=u.add(c.mul(m.add(v.mul(oe(y).add(S))))),H=oe(Hr).sub(C.y).div(me(x.y,.05)),P=C.xz.add(x.xz.mul(H)),I=H.mul(.012).add(.03),z=Qe(I.negate(),I,oe(Ef).sub(xt(P.x))).mul(Qe(I.negate(),I,oe(La).sub(xt(P.y)))),K=2*La/12,W=xt(Vt(P.y.add(La).div(K).add(.5)).sub(.5)).mul(K),N=Qe(0,H.mul(.018).add(.12),W).mul(.62).add(.38),Ae=Qe(0,H.mul(.02).add(.16),xt(P.x)).mul(.5).add(.5),Ee=hi(C.x.mul(.9).add(C.y.mul(.37))).mul(hi(C.z.mul(.7).sub(C.y.mul(.5)))).mul(.16).add(hi(P.y.mul(1.3)).mul(.14)).add(.86);T.addAssign(z.mul(N).mul(Ae).mul(Ee))});let E=zt(c.normalize(),x),M=oe(.75).div(po(oe(1.36).sub(E.mul(.72)),1.2)),b=c.length(),w=_.mul(b).mul(wt.dust),L=wt.light.mul(T.div(Ia)).mul(M).add(wt.haze).mul(w),O=w.mul(.8).negate().exp();return xe(L,O)})(),null,null,{resolutionScale:.5});return i.getTextureNode().rgb.mul(r.a).add(r.rgb)}var Vn={contrast:ee(1),saturation:ee(1.08),exposure:ee(1)};function ps(i,e,t=!0,n){let a=fs(xe(i,1),.07,.6,2);a.setResolutionScale(.25);let r=go(xe(t?i.add(a.rgb):i,1),Tn,ve);return De(()=>{let s=Dn(n?r.rgb.add(n.r.mul(0)):r.rgb,0,1).toVar(),l=zt(s,se(.2126,.7152,.0722)),o=me(Te(se(l),s,Vn.saturation),0).toVar(),u=Te(o,o.mul(o).mul(oe(3).sub(o.mul(2))),Vn.contrast.mul(.72)).toVar(),c=Mt().sub(.5).length().pow(2).mul(.42).oneMinus();return u.mulAssign(c),e&&u.assign(u.mul(oe(1).sub(e.a)).add(e.rgb)),xe(u,1)})()}function hs(i){let n=Fr(De(()=>{let r=oe(0).toVar();for(let s of[-.375,-.125,.125,.375])for(let l of[-.375,-.125,.125,.375])r.addAssign(so(me(zt(i.getTextureNode().sample(Mt().add(vt(s/32,l/18))).rgb,se(.2126,.7152,.0722)),1e-4)));return xe(r.div(16),0,0,1)})(),32,18),a=!1;return{node:n,read(r,s){a||(a=!0,r.readRenderTargetPixelsAsync(n.renderTarget,0,0,32,18).then(l=>{let o=0,u=0;for(let c=0;c<18;c++)for(let f=0;f<32;f++){let d=Nr.fromHalfFloat(l[(c*32+f)*4]),h=Math.exp(-3*((f/31.5-.5)**2+(c/17.5-.5)**2));d>-13&&(o+=d*h,u+=h)}a=!1,u&&s(2**(o/u))},()=>{a=!1}))}}}var Na=i=>i.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Yt=class{text=[];rows=new Map;cat;books;cases;constructor(e,t,n){this.cat=e,this.books=t,this.cases=n;for(let a of t){let r=this.rows.get(a.at);r||this.rows.set(a.at,r=[]),(r[a.row]??=[]).push(a)}}search(e,t=7){this.text.length||(this.text=this.books.map(s=>Na(this.cat.titles[s.n])+`
`+Na(this.cat.authors[this.cat.author[s.n]]??"")));let n=Na(e).split(/\s+/).filter(Boolean),a=n.join(" ");if(!n.length)return[];let r=[];for(let s=0;s<this.text.length;s++){let l=this.text[s];if(!n.every(f=>l.includes(f)))continue;let o=l.indexOf(`
`),u=l.indexOf(a),c=(u===0?0:u>0&&u<o?8:u>o?16:30)+Math.min(24,o*.25)+(this.cat.langs[this.cat.lang[this.books[s].n]]==="en"?0:12);(r.length<t||c<r[r.length-1][0])&&(r.push([c,this.books[s]]),r.sort((f,d)=>f[0]-d[0]),r.length>t&&r.pop())}return r.map(s=>s[1])}pick(e,t=30){let n=new Se,a=new dr,r=t,s;for(let l of this.cases){if(a.copy(e).applyMatrix4(n.copy(l.frame).invert()),a.direction.z>-.001)continue;let o=-a.origin.z/a.direction.z;if(o<0||o>r)continue;let u=a.origin.x+o*a.direction.x,c=a.origin.y+o*a.direction.y;if(Math.abs(u)>bt/2||c<.4||c>_i)continue;if(a.origin.z>Tt){let d=(Tt-a.origin.z)/a.direction.z,h=a.origin.x+d*a.direction.x,p=a.origin.y+d*a.direction.y;if(p>3.05||l.tier&&p<.97||Math.abs((h/Xt+100.5)%1-.5)>.44)continue}else if(a.origin.y<0||a.origin.y>B)continue;let f=(this.rows.get(l)??[]).flat().find(d=>{let h=(-d.back-a.origin.z)/a.direction.z,p=a.origin.x+h*a.direction.x-d.x,m=a.origin.y+h*a.direction.y-d.y,g=Math.cos(d.turn),_=Math.sin(d.turn),S=p*g+m*_,T=m*g-p*_;return S>=-5e-4&&S<=d.w+5e-4&&T>=0&&T<=d.h});r=o,s=f}return s}static spine(e){let t=Math.cos(e.turn),n=Math.sin(e.turn),a=e.x+(e.w*t-e.h*n)/2,r=e.y+(e.w*n+e.h*t)/2;return{at:new F(a,r,-e.back).applyMatrix4(e.at.frame),out:new F(0,0,1).transformDirection(e.at.frame)}}where(e){let t=this.cases.filter(n=>n.tier===e.at.tier);return{tier:e.at.tier+1,press:t.indexOf(e.at)+1,shelf:8-e.row}}};var ms=/^zh/i.test(globalThis.VIEW?.lang??navigator.language??"en"),yt=i=>i.toLocaleString("en-US"),pe=ms?{title:"\u5927\u56FE\u4E66\u9986",sub:i=>`\u53E4\u767B\u5821\u8BA1\u5212\u5168\u90E8 ${yt(i)} \u90E8\u4E66\uFF0C\u6BCF\u90E8\u4E00\u518C\uFF0C\u4E66\u810A\u5404\u4E0D\u76F8\u540C`,memory:"\u8FDB\u7A0B\u5185\u5B58\u5360\u7528",textures:"\u4E66\u810A\u8D34\u56FE\u5360\u7528",line:"4 GiB\uFF0C32 \u4F4D\u7684\u4E0A\u9650",spines:(i,e,t)=>`\u4E66\u810A\u8D34\u56FE ${i} GiB\uFF1A${e} \u5F20 ${t} \xD7 ${t}\uFF0C\u5168\u90E8\u5E38\u9A7B`,printed:(i,e)=>`\u5DF2\u5370\u4E66\u810A ${i} / ${e} GiB\uFF0C\u8D34\u56FE\u7A7A\u95F4\u4E00\u6B21\u5907\u597D`,rest:i=>`\u51E0\u4F55\u3001\u5149\u7EBF\u52A0\u901F\u7ED3\u6784\u3001\u753B\u9762\u4E0E\u7A0B\u5E8F ${i} GiB`,filling:(i,e)=>`\u6B63\u5728\u5370\u5236\u4E66\u810A\u5E76\u4E0A\u67B6\u3000${yt(i)} / ${yt(e)}`,place:(i,e,t,n)=>`\u7B2C ${i} \u5C42\u3000\u7B2C ${e} \u67B6\u3000\u7B2C ${t} \u683C\u3000Gutenberg \u2116${n}`,keys:[["\u62D6\u52A8","\u73AF\u987E"],["W A S D  Q E","\u884C\u8D70\u3001\u964D\u3001\u5347"],["\u70B9\u51FB\u4E66\u810A","\u98DE\u5230\u4E66\u524D"],["/","\u68C0\u7D22\u4E66\u540D\u6216\u4F5C\u8005"],["\u7A7A\u683C","\u968F\u4FBF\u62BD\u4E00\u672C"],["C","\u5BF9\u7167 4 GiB \u9884\u7B97"],["1 \u2013 4","\u6668\u3001\u5348\u3001\u660F\u3001\u591C"],["T","\u8BA9\u4E00\u5929\u8FC7\u53BB"],["H","\u9690\u85CF\u754C\u9762"]],back:[["Esc","\u9000\u56DE\u539F\u5904"],["\u7A7A\u683C","\u968F\u4FBF\u62BD\u4E00\u672C"],["C","\u5BF9\u7167 4 GiB \u9884\u7B97"]],left:"4 GiB \u7684\u8FDB\u7A0B\uFF08\u6A21\u62DF\uFF09",kind:"\uFF0C\u5DF2\u4ECE\u5BBD",right:"\u5168\u90E8\u5E38\u9A7B",density:i=>`\u4E66\u810A\u6BCF\u7C73 ${yt(i)} \u50CF\u7D20`,search:"\u8F93\u5165\u4E66\u540D\u6216\u4F5C\u8005\uFF0C\u56DE\u8F66\u524D\u5F80",none:"\u6CA1\u6709\u627E\u5230"}:{title:"The Great Library",sub:i=>`All ${yt(i)} texts of Project Gutenberg, one volume each, no two spines alike`,memory:"Memory in use by this process",textures:"Memory in use by the spines",line:"4 GiB, the limit of 32 bits",spines:(i,e,t)=>`Spines ${i} GiB: ${e} textures of ${t} \xD7 ${t}, all resident`,printed:(i,e)=>`Spines printed ${i} / ${e} GiB, room for all taken at once`,rest:i=>`Geometry, ray tracing structures, frame and program ${i} GiB`,filling:(i,e)=>`Printing and shelving   ${yt(i)} / ${yt(e)}`,place:(i,e,t,n)=>`Tier ${i}   Press ${e}   Shelf ${t}   Gutenberg \u2116${n}`,keys:[["Drag","look around"],["W A S D  Q E","walk, sink, rise"],["Click a spine","go to the book"],["/","find a title or author"],["Space","any book"],["C","compare with 4 GiB"],["1 \u2013 4","morning to night"],["T","let a day pass"],["H","hide this"]],back:[["Esc","go back"],["Space","any book"],["C","compare with 4 GiB"]],left:"A process of 4 GiB (simulated)",kind:", generously",right:"All resident",density:i=>`${yt(i)} pixels per metre of spine`,search:"Type a title or an author, Enter to go there",none:"Nothing found"},re=ms?'"Songti SC", "Noto Serif SC", serif':'"EB Garamond", "Noto Serif SC", serif';var Ct="#e8bf6a",et="#f3ead6",ut="rgba(243,234,214,0.66)",Ce=2**30,yi=class{canvas=document.createElement("canvas");node;g;map;last="";w=0;h=0;visible=!0;constructor(){this.g=this.canvas.getContext("2d"),this.canvas.width=this.canvas.height=4,this.make(),this.node=ge(this.map)}make(){let e=this.map;this.map=new Ht(this.canvas),this.map.colorSpace=Ft,this.map.premultiplyAlpha=!0,this.map.flipY=!1,this.map.generateMipmaps=!1,this.map.minFilter=this.map.magFilter=We,this.node&&(this.node.value=this.map),e?.dispose()}size(e,t,n){this.w=e,this.h=t,this.canvas.width=Math.round(e*n),this.canvas.height=Math.round(t*n),this.g=this.canvas.getContext("2d"),this.g.setTransform(n,0,0,n,0,0),this.make(),this.last=""}write(e,t,n,a,r,s="left",l=0){let o=this.g;o.font=a,o.fillStyle=r,o.textAlign=s,o.textBaseline="alphabetic",o.letterSpacing=`${l}px`,o.fillText(e,t,n);let u=o.measureText(e).width;return o.letterSpacing="0px",u}cut(e,t,n){if(this.g.font=t,this.g.measureText(e).width<=n)return e;for(;e.length>4&&this.g.measureText(e+"\u2026").width>n;)e=e.slice(0,-1).trimEnd();return e+"\u2026"}draw(e){let t=JSON.stringify([e,this.visible],(v,x)=>v==="bytes"&&x||v==="spines"?Math.round(x/Ce*100):v==="split"||v==="title"?Math.round(x*500):x);if(t===this.last)return;this.last=t;let{g:n,w:a,h:r}=this,s=Math.round(Math.min(a,r)*.045),l=Math.min(1.25,Math.max(.8,r/900)),o=v=>Math.round(v*l*10)/10;if(n.clearRect(0,0,a,r),this.map.needsUpdate=!0,!this.visible)return;let u=(v,x,E)=>{let M=n.createLinearGradient(0,v,0,x);M.addColorStop(0,"rgba(10,7,4,0)"),M.addColorStop(1,`rgba(10,7,4,${E})`),n.fillStyle=M,n.fillRect(0,Math.min(v,x),a,Math.abs(x-v))};u(r-o(260),r,.8),e.title>.01&&u(o(200),0,.62*e.title),e.title>.01&&(n.globalAlpha=e.title,this.write(pe.title,s,s+o(30),`600 ${o(34)}px ${re}`,et,"left",o(3)),this.write(pe.sub(e.books),s,s+o(56),`400 ${o(15)}px ${re}`,ut,"left",.3),n.globalAlpha=1);let c=s,f=Math.min(o(470),a*.42),d=r-s-o(30),h=Math.max(16,Math.ceil((e.bytes??0)/Ce/4)*4),p=v=>c+v/Ce/h*f,m=e.bytes??e.spines,g=Math.max(0,m-e.spines),_=m>4*Ce;this.write(e.bytes===null?pe.textures:pe.memory,c,d-o(96),`400 ${o(14)}px ${re}`,ut,"left",.5);let S=this.write((m/Ce).toFixed(2),c,d-o(48),`500 ${o(50)}px "EB Garamond"`,_?Ct:et);this.write("GiB",c+S+o(8),d-o(48),`500 ${o(22)}px "EB Garamond"`,_?Ct:et),n.fillStyle="rgba(243,234,214,0.20)",n.fillRect(c,d,f,o(7)),n.fillStyle="rgba(243,234,214,0.75)",n.fillRect(c,d,p(m)-c,o(7)),n.fillStyle=Ct,n.fillRect(c,d,p(e.spines)-c,o(7));for(let v=0;v<=h;v+=4)n.fillStyle=v===4?"#fff":"rgba(243,234,214,0.5)",v===4?(n.fillRect(p(4*Ce)-.75,d-o(30),1.5,o(43)),this.write(pe.line,p(4*Ce)+o(6),d-o(20),`400 ${o(12.5)}px ${re}`,"#fff")):n.fillRect(p(v*Ce)-.5,d+o(7),1,o(4)),v&&v!==4&&this.write(String(v),p(v*Ce),d-o(6),`400 ${o(12)}px "EB Garamond"`,ut,"center");let T=(v,x,E)=>{n.fillStyle=v,n.fillRect(x,E-o(8),o(8),o(8))};if(T(Ct,c,d+o(27)),this.write(e.shelved<e.books?pe.printed((e.spines/Ce).toFixed(2),(e.full/Ce).toFixed(2)):pe.spines((e.spines/Ce).toFixed(2),e.layers,e.size),c+o(14),d+o(27),`400 ${o(13)}px ${re}`,et),e.bytes!==null&&e.shelved===e.books&&(T("rgba(243,234,214,0.75)",c,d+o(46)),this.write(pe.rest((g/Ce).toFixed(2)),c+o(14),d+o(46),`400 ${o(13)}px ${re}`,ut)),e.shelved<e.books)this.write(pe.filling(e.shelved,e.books),a-s,r-s,`400 ${o(18)}px ${re}`,et,"right",.5);else{let v=(e.near?pe.back:pe.keys).filter(x=>x[0]!=="C"||!e.small);if((e.keys||e.near)&&v.forEach(([x,E],M)=>{let b=r-s-(v.length-1-M)*o(20)+o(12);this.write(E,a-s,b,`400 ${o(13)}px ${re}`,ut,"right"),n.font=`400 ${o(13)}px ${re}`,this.write(x,a-s-o(128),b,`400 ${o(13)}px ${re}`,et,"right")}),e.book&&!e.find){let x=c+f+o(28),E=a-s-o(230)-x,M=x+E/2;this.write(this.cut(e.book.title,`500 ${o(25)}px "EB Garamond", ${re}`,E),M,r-s-o(34),`500 ${o(25)}px "EB Garamond", ${re}`,et,"center"),this.write(this.cut(e.book.author,`italic 400 ${o(17)}px "EB Garamond", ${re}`,E),M,r-s-o(10),`400 ${o(17)}px "EB Garamond", ${re}`,Ct,"center"),this.write(e.book.place,M,r-s+o(12),`400 ${o(13)}px ${re}`,ut,"center")}}if(e.split>.002&&e.split<.999){let v=Math.round(e.split*a);n.fillStyle="rgba(255,255,255,0.9)",n.fillRect(v-1,0,2,r),n.beginPath(),n.arc(v,r*.5,o(15),0,7),n.fillStyle="rgba(20,14,8,0.85)",n.fill(),n.strokeStyle="#fff",n.lineWidth=1.5,n.stroke(),this.write("\u2039 \u203A",v,r*.5+o(6),`500 ${o(19)}px "EB Garamond"`,"#fff","center");let x=(E,M,b,w,L)=>{let O=o(236),y=L==="right"?b-O:b,C=s;n.fillStyle="rgba(14,10,6,0.74)",n.fillRect(y,C,O,o(60)),this.write(E,b+(L==="right"?-o(14):o(14)),C+o(26),`600 ${o(17)}px ${re}`,w,L),this.write(M,b+(L==="right"?-o(14):o(14)),C+o(47),`400 ${o(13)}px ${re}`,ut,L)};x(pe.left,pe.density(e.ppm[0])+pe.kind,v-o(16),et,"right"),x(pe.right,pe.density(e.ppm[1]),v+o(16),Ct,"left")}if(e.find){let v=Math.min(o(720),a-2*s),x=(a-v)/2,E=r*.16,M=o(46),b=Math.max(1,e.find.list.length),w=o(74)+(e.find.text?b*M+o(10):0);n.fillStyle="rgba(14,10,6,0.86)",n.fillRect(x,E,v,w),n.strokeStyle="rgba(232,191,106,0.5)",n.lineWidth=1,n.strokeRect(x+.5,E+.5,v,w);let L=this.write(e.find.text||pe.search,x+o(24),E+o(46),`400 ${o(26)}px "EB Garamond", ${re}`,e.find.text?et:"rgba(243,234,214,0.4)");n.fillStyle=Ct,n.fillRect(x+o(24)+(e.find.text?L+3:-5),E+o(23),1.5,o(30)),e.find.text&&!e.find.list.length&&this.write(pe.none,x+o(24),E+o(74)+o(28),`400 ${o(17)}px ${re}`,ut),e.find.list.forEach((O,y)=>{let C=E+o(74)+y*M;y===e.find.at&&(n.fillStyle="rgba(232,191,106,0.16)",n.fillRect(x+1,C,v-1,M));let H=`500 ${o(18)}px "EB Garamond", ${re}`;this.write(this.cut(O.title,H,v-o(48)),x+o(24),C+o(21),H,y===e.find.at?Ct:et),this.write(this.cut(O.author,`400 ${o(14)}px "EB Garamond", ${re}`,v-o(48)),x+o(24),C+o(38),`400 ${o(14)}px "EB Garamond", ${re}`,ut)})}}};var hn=F,Da=i=>i*i*i*(i*(6*i-15)+10),Ua=(i,e)=>new gt().setFromRotationMatrix(new Se().lookAt(i,e,new hn(0,1,0))),Pt=i=>Math.max(Math.abs(i.x)-U/2,Math.abs(i.z)-j/2),zn=class i{keys=new Set;speed=new hn;flight;home;at;yaw=0;pitch=0;busy=0;fov=58;camera;constructor(e){this.camera=e}set(e){this.flight=void 0,this.camera.position.copy(e.eye),this.camera.quaternion.copy(Ua(e.eye,e.look)),this.fov=e.fov,this.lens(e.fov),this.read()}lens(e){Math.abs(this.camera.fov-e)>1e-4&&(this.camera.fov=e,this.camera.updateProjectionMatrix())}read(){let e=new ii().setFromQuaternion(this.camera.quaternion,"YXZ");this.yaw=e.y,this.pitch=e.x}turn(e,t){if(this.flight)return;let n=this.camera.fov/58*.0032;this.yaw+=e*n,this.pitch=Math.max(-1.45,Math.min(1.45,this.pitch+t*n)),this.camera.quaternion.setFromEuler(new ii(this.pitch,this.yaw,0,"YXZ"))}go(e,t,n){let a=this.camera.position.clone(),r=e.eye,s=[a],l=(g,_)=>{let S=Math.abs(g.x)-U/2>Math.abs(g.z)-j/2,T=S?Br:4,v=S?g.z:g.x,x=Math.max(-(T-1)/2,Math.min((T-1)/2,Math.round(v/Xt+(T-1)/2)-(T-1)/2))*Xt,E=Math.sign(S?g.x:g.z),M=Math.max(0,Math.min(Ke-1,Math.floor(g.y/B))),b=Math.max(g.y,M*B+1.75),w=(S?U:j)/2-_;return S?new hn(E*w,Math.min(b,M*B+2.4),x):new hn(x,Math.min(b,M*B+2.4),E*w)},o=Pt(a)>-.3,u=Pt(r)>-.3,c=g=>Math.abs(g.x)-U/2>Math.abs(g.z)-j/2?Math.sign(g.x):2*Math.sign(g.z),f=o===u&&a.distanceTo(r)<7&&(!o||Math.floor(a.y/B)===Math.floor(r.y/B)&&c(a)===c(r));f||(o&&s.push(l(a,0),l(a,1.6)),u&&s.push(l(r,1.9),l(r,0))),s.push(r.clone());let d=s.filter((g,_)=>!_||g.distanceTo(s[_-1])>.05);d.length<2&&d.push(r.clone().addScalar(.001));let h=new br(d,!1,"centripetal"),p=h.getLength(),m=!f&&p>6?Ua(d[Math.floor((d.length-1)/2)],e.look):void 0;this.flight={path:h,from:this.camera.quaternion.clone(),to:Ua(e.eye,e.look),...m?{mid:m}:{},fov:[this.camera.fov,e.fov],t:0,time:t??Math.min(6.5,Math.max(1.2,1.4+p*.17)),...n?{done:n}:{}}}static before(e,t=.42){let{at:n,out:a}=Yt.spine(e),r=n.clone().addScaledVector(a,t);return r.y+=.05,r.x+=a.z*.1,r.z-=a.x*.1,{eye:r,look:n,fov:42}}pose(){let e=this.camera;return{eye:e.position.clone(),look:e.position.clone().add(new hn(0,0,-5).applyQuaternion(e.quaternion)),fov:e.fov}}open(e,t){this.at||(this.home=this.pose()),this.at=e,this.go(i.before(e),t)}back(){this.home&&(this.go(this.home),this.home=void 0,this.at=void 0)}step(e){let t=this.flight,n=this.camera;if(t){t.t=Math.min(1,t.t+e/t.time);let c=Da(t.t);if(t.path.getPointAt(c,n.position),t.mid){let f=Da(Math.min(1,c/.62)),d=Da(Math.max(0,(c-.3)/.7));n.quaternion.slerpQuaternions(t.from,t.mid,f).slerp(t.to,d)}else n.quaternion.slerpQuaternions(t.from,t.to,c);this.lens(t.fov[0]+(t.fov[1]-t.fov[0])*c),t.t>=1&&(this.flight=void 0,this.fov=t.fov[1],this.read(),t.done?.());return}let a=this.keys,r=new hn(+(a.has("KeyD")||a.has("ArrowRight"))-+(a.has("KeyA")||a.has("ArrowLeft")),0,+(a.has("KeyS")||a.has("ArrowDown"))-+(a.has("KeyW")||a.has("ArrowUp"))),s=+a.has("KeyE")-+a.has("KeyQ"),l=a.has("ShiftLeft")||a.has("ShiftRight")?3:1;(r.lengthSq()||s)&&(this.at=void 0,this.home=void 0),r.applyQuaternion(n.quaternion),r.y+=s,r.lengthSq()>1&&r.normalize();let o=2.6*l*(Pt(n.position)>.9?.45:1);this.speed.lerp(r.multiplyScalar(o),1-Math.exp(-e*7));let u=n.position.clone();n.position.addScaledVector(this.speed,e),this.hold(u),!this.at&&Math.abs(n.fov-this.fov)>.01&&this.lens(n.fov+(this.fov-n.fov)*(1-Math.exp(-e*6)))}hold(e){let t=this.camera.position,n=Tt-.22;if(t.x=Math.max(-U/2-n,Math.min(U/2+n,t.x)),t.z=Math.max(-j/2-n,Math.min(j/2+n,t.z)),t.y=Math.max(.35,Math.min(Io+1.2,t.y)),Pt(t)>-.25){let a=Math.min(Ke-1,Math.floor(t.y/B)),r=a*B;if(t.y=Math.max(r+.35,Math.min(r+(Pt(t)>.15?3.25:2.75),t.y)),Math.abs(Pt(t))<.25){let s=Math.abs(t.x)-U/2>Math.abs(t.z)-j/2,l=s?t.z:t.x,o=(s?Br:4)%2?.5:0,u=((l/Xt+o+100)%1+1)%1;Math.min(u,1-u)*Xt<.34&&Pt(e)*Pt(t)!==0?t.copy(e):a&&(t.y=Math.max(t.y,r+1.12))}}}},Wn=[{eye:[.4,1.75,j/2-.6],look:[-.8,8.2,-6],fov:72,time:0},{eye:[1.6,11.2,5],look:[-3.6,7.6,-9],fov:64,time:11},{eye:[-U/2-.8,B*2+1.7,6.4],look:[-U/2-1.15,B*2+1.5,-6],fov:56,time:8},{eye:[-U/2-.62,B*2+1.62,1.4],look:[-U/2-1.8,B*2+1.58,.1],fov:46,time:6}];var Xn=F,Ci=i=>Math.max(0,Math.min(1,i)),Oa=i=>(e=>e*e*(3-2*e))(Ci(i)),xs=(i,e,t)=>i+(e-i)*t,gs=66.4*Math.PI/180;function Sf(i){let e=i*Math.PI/180,t=Math.cos(e),n=Math.sin(e)*Math.sin(gs),a=Math.sin(e)*Math.cos(gs);return[Math.atan2(t,a)*180/Math.PI,Math.asin(n)*180/Math.PI]}var $t={lamps:0,dust:.3},Fa=[[0,53,be.morning],[.17,65,{...be.morning,...$t,sunPower:27,sky:3}],[.36,84,{...be.noon,...$t,sunColor:[1,.85,.62],sunPower:36,sky:1.8}],[.5,99,{...be.noon,...$t,sunColor:[1,.76,.46],sunPower:38,sky:1.5}],[.65,114,{...be.dusk,...$t,sunColor:[1,.58,.26],sunPower:40,sky:1.1,dust:.45}],[.84,131,{...be.dusk,...$t,sunColor:[1,.35,.11],sunPower:40,sky:.8,dust:.8}],[.94,145,{...be.dusk,...$t,sunColor:[1,.22,.06],sunPower:22,sky:.45,dust:.8}],[1,157,{...be.night,...$t,sunColor:[1,.18,.05],sunPower:0}]];function Es(i){i=Ci(i);let e=Math.max(1,Fa.findIndex(c=>c[0]>=i)),[t,n,a]=Fa[e-1],[r,s,l]=Fa[e],o=(i-t)/(r-t),u=Sf(xs(n,s,o));return{...wi({...a,sun:u},{...l,sun:u},o),sun:u}}var Mf=[[.047,.056],[.052,.06],[.046,.068],[.026,.08],[.012,.086],[.009,.098],[.015,.104],[.009,.112],[1e-4,.114]],Ba=new V(1,.79,.57),Zt=[new V(1,.4,.06),new V(1,.1,.2),new V(.2,.2,1),new V(.04,.6,.75)],_s=.075,Ss=(i,e,t)=>{let n=new Wt({color:4207914,roughness:.25});return n.emissiveNode=i.mul(Mo.dot(Eo).max(0).pow(5).mul(t).add(e)),n},vs=[.977,.38],qn=class i{lights=[];bodies;caps;tint=Zt.map(()=>ee(new V));list;p=new Xn;q=new Xn;m=new Se;static HOME=3.5;static STOREY=.41;static WAY=1.7;static SPEED=1.05;static END=i.HOME+(Ke-1)*i.STOREY+.2;constructor(e,t,n){let a=Zt.map(()=>0);this.list=t.map(({at:s,tier:l},o)=>{let u=Math.abs(s.x)-U/2>Math.abs(s.z)-j/2,c=s.clone(),f=s.clone().setY(l*B+2),d=i.HOME+l*i.STOREY;u?c.x=Math.sign(s.x)*(U/2-2.4):c.z=Math.sign(s.z)*(j/2-2.4),c.y=l*B+1.9;let h=Math.atan2(s.z/j,s.x/U)-i.SPEED*(d-i.WAY/2),p=Math.floor(h/(2*Math.PI)%1*Zt.length+2*Zt.length)%Zt.length;return{at:s,gate:c,under:f,arrive:d,turn:h,far:.24+.7*Math.sqrt((o*.61803+vs[0])%1),high:Math.max(1.8,Math.min(Ke*B-.6,s.y-1+8*((o*.7548777+vs[1])%1-.5))),hue:p,slot:a[p]++}});let r=new si(_s,24,16);this.bodies=this.tint.map((s,l)=>{let o=new _t(r,Ss(se(s),1.6,14),a[l]);return o.frustumCulled=!1,o.name=`lanterns ${l}`,e.add(o),o}),this.caps=new _t(new Rr(Mf.map(([s,l])=>new de(s,l)),20),n,t.length),this.caps.frustumCulled=!1,this.caps.receiveShadow=!0,this.caps.name="lanterns' caps",e.add(this.caps);for(let s of t){let l=new lt(Ba.clone(),0,.01,2);l.castShadow=!0,l.userData.radius=_s,this.lights.push(l),e.add(l)}this.at(-1,new Xn,new Xn)}at(e,t,n,a=30){let{p:r,q:s,m:l}=this,{HOME:o,STOREY:u,WAY:c,SPEED:f}=i,d=Oa((e-o+.7)/1.4);this.tint.forEach((m,g)=>m.value.copy(Zt[g]).lerp(Ba,d)),this.list.forEach((m,g)=>{let _=this.lights[g];if(_.intensity=0,_.distance=.01,l.makeScale(1e-4,1e-4,1e-4).setPosition(m.at),e>0&&e<m.arrive){let S=m.turn+e*f,T=1-(1-Ci(e/1.5))**3,v=1-Oa((e-m.arrive+c)/c);s.set(Math.cos(S)*m.far*(U/2-.6),m.high+Math.sin(e*1.3+g)*.25,Math.sin(S)*m.far*(j/2-1)),r.copy(t).lerp(s,T),v<1&&r.multiplyScalar(v**3).addScaledVector(m.gate,3*(1-v)*v*v).addScaledVector(m.under,3*(1-v)**2*v).addScaledVector(m.at,(1-v)**3);let x=s.copy(r).sub(n).length();x<.8&&r.addScaledVector(s.normalize(),.8-x),_.position.copy(r),_.color.copy(Zt[m.hue]).lerp(Ba,d),_.intensity=a*Oa(e/.35),_.distance=7;let E=xs(.35,1,T);l.makeScale(E,E,E).setPosition(r)}this.bodies[m.hue].setMatrixAt(m.slot,l),this.caps.setMatrixAt(g,l)});for(let m of[...this.bodies,this.caps])m.instanceMatrix.needsUpdate=!0;let h=(e-o)/u,p=Math.floor(h);return h<0?0:Math.min(Ke,p+Ci((h-p)*u/.12))}},Pi=class{light=new lt(new V(1,.68,.34),0,34,2);body;glow=ee(0);constructor(e){this.body=new st(new si(.055,32,20),Ss(se(1,.68,.34).mul(this.glow),.15,1)),this.body.name="guide",this.light.castShadow=!0,this.light.userData.radius=.06,e.add(this.light,this.body),this.at(new Xn,0)}at(e,t){this.light.position.copy(e),this.light.intensity=t,this.body.position.copy(e),this.body.scale.setScalar(t>.01?1:1e-4),this.glow.value=Math.min(40,8+t*.3)}};var Li=[[0,[8.5,10.66,-7.62],[8.96,10.65,-7.52],40],[1.5,[8.46,10.66,-6.6],[8.96,10.62,-6.65],42],[2.7,[8.2,10.35,-3.7],[9.05,10.4,-5.4],54],[3.6,[7.4,9.95,-.35],[7.6,9.9,-5.5],65],[4.7,[4.6,10.8,4.4],[2.6,9.8,-4.5],74],[6.4,[-1.8,15,8.2],[.2,5.6,-7],74],[8,[-2.8,16.4,3.6],[.7,.6,-3.4],76],[9.5,[.1,8.6,7.6],[.2,1.6,-3.6],74],[10.6,[.2,2.1,10],[0,3,-8],72],[11.4,[.05,1.42,8],[.2,3.4,-10],69],[12.3,[.3,1.9,3.6],[1.2,4.8,-11.6],65],[13.6,[3.3,6.9,-6.4],[5.2,9.9,-14.4],57],[14.5,[5.25,10,-11.9],[5.55,10.55,-14.4],48],[15.2,[5.66,10.6,-13.45],[5.62,10.63,-14.36],41],[16.2,[5.72,10.68,-13.97],[5.62,10.63,-14.36],37],[17.6,[5.62,10.67,-13.96],[5.55,10.63,-14.36],37],[18.6,[5.42,10.3,-12.9],[5.3,10.5,-14.4],46],[19.6,[4.4,9.4,-9.6],[3.6,10.9,-14],59],[21,[.8,8.2,-2.4],[.9,12.4,-12],71],[22.4,[-2,6.4,3.8],[.5,10.6,-9],74],[23.8,[-1.3,3.1,6.6],[.6,5.4,-8],72],[25,[.25,1.6,5],[1.3,3.2,-7],67],[26.5,[.75,1.42,1.9],[2,2.6,-8],62]],Tf=[[15.1,0],[15.9,.72],[16.9,.72],[18.1,0]],bf=[[5,1],[6.8,.85],[9.4,.85],[10.4,1],[12,.6],[13.8,.6],[15,1],[18,1],[19,.6],[21.4,.5],[23.4,.5],[25.6,1]],Rf=[[4.3,0],[4.8,1],[9.2,1],[9.8,0]],Ha=[3.6,11.9],Ga=[[10.6,[.1,1.25,1.2],0],[11.5,[.1,1.3,1],45],[12.1,[.1,1.5,.2],100],[12.7,[.9,3,-7],130],[13.2,[2.3,6,-10.2],80],[13.7,[4.6,9.4,-10.9],52],[14.1,[5.45,10.3,-12.6],24],[14.5,[5.95,10.85,-13.7],14],[15.2,[5.98,10.92,-13.92],2.2],[16.4,[5.7,10.98,-13.96],1.8],[17.6,[5.28,10.93,-13.92],2],[18.2,[4.9,10.85,-13.7],4],[18.8,[3.6,10.6,-13.45],18],[19.5,[1,10.55,-13.4],26],[20,[-1.2,10.4,-13.1],34],[20.35,[-1.6,10.3,-11.4],90],[20.75,[-.6,11.2,-8.6],260]],Ni={t:20.75,at:new F(-.6,11.2,-8.6)},Af=(i,e)=>[...e].map((t,n)=>[i+n*.055,a=>a.key(t)]),ka=[[.3,i=>i.book("alice's adventures in wonderland")],[1.9,i=>i.book(void 0)],[10.3,i=>i.key("/")],...Af(10.6,"pride and prejudice"),[12.1,i=>i.key("Enter")],[18.9,i=>i.book(void 0)]],wf=Li[Li.length-1][0],yf=i=>i*i*i*(i*(6*i-15)+10),Va=(i,e)=>{let t=i.findIndex(l=>l[0]>e);if(t===0)return i[0][1];if(t<0)return i[i.length-1][1];let[n,a]=i[t-1],[r,s]=i[t];return a+(s-a)*yf((e-n)/(r-n))};function Ms(i,e){let t=i.length,n=new Array(t).fill(0),a=new Array(t).fill(0),r=s=>(e[s+1]-e[s])/(i[s+1]-i[s]);for(let s=1;s<t-1;s++){let l=i[s]-i[s-1],o=i[s+1]-i[s],u=2*(l+o)-l*a[s-1];a[s]=o/u,n[s]=(6*(r(s)-r(s-1))-l*n[s-1])/u}for(let s=t-2;s>0;s--)n[s]-=a[s]*n[s+1];return s=>{let l=0;for(;l<t-2&&s>i[l+1];)l++;let o=i[l+1]-i[l],u=(s-i[l])/o,c=1-u;return c*e[l]+u*e[l+1]+((c**3-c)*n[l]+(u**3-u)*n[l+1])*(o*o/6)}}var Ii=class{next=0;curves;guides;constructor(){let e=Li.map(a=>a[0]),t=Li.map(([,a,r,s])=>[...a,...r,s]);this.curves=t[0].map((a,r)=>Ms(e,t.map(s=>s[r])));let n=Ga.map(([,a,r])=>[...a,Math.log(1+r)]);this.guides=n[0].map((a,r)=>Ms(Ga.map(s=>s[0]),n.map(s=>s[r])))}day(e){return(e-Ha[0])/(Ha[1]-Ha[0])}guide(e){let[t,n,a,r]=this.guides.map(l=>l(e)),s=e>Ga[0][0]&&e<Ni.t+.12;return{at:new F(t,n,a),power:s?Math.exp(r)-1:0}}pose(e){let[t,n,a,r,s,l,o]=this.curves.map(u=>u(Math.max(0,Math.min(e,wf))));return{eye:new F(t,n,a),look:new F(r,s,l),fov:o}}line(e){return Va(Tf,e)}dim(e){return Va(bf,e)}title(e){return Va(Rf,e)}play(e,t){for(;this.next<ka.length&&ka[this.next][0]<=e;)ka[this.next++][1](t)}};var ze=globalThis.BROWSER,Z={ppm:0,budget:0,hour:"morning",view:"",scale:1,hybrid:{},hud:!0,near:7,pace:2,split:0,glow:!0,book:"",find:"",take:!1,step:0,from:0,...globalThis.VIEW},tn=4096,nn=!!Z.view||!!Z.book,Ve=new Co({antialias:!1,hybrid:{quality:"high",nearLights:!0,maxShadowLights:4,...nn||Z.step?{renderScale:.67}:{renderScale:.58,targetFps:40,minRenderPixels:960*540},...Z.hybrid}});document.body.appendChild(Ve.domElement);ze?.prepare(Ve);Ve.toneMapping=Xi;var Ts=()=>Math.min(devicePixelRatio,2,Math.sqrt(1920*1080/(innerWidth*innerHeight)))*Z.scale,Ps=()=>{Ve.setPixelRatio(Ts()),Ve.setSize(innerWidth,innerHeight),Re.aspect=innerWidth/innerHeight,Re.updateProjectionMatrix(),vn.size(innerWidth,innerHeight,ze?Math.min(devicePixelRatio,2):Ts())},Be=new cr,Re=new Ln(58,innerWidth/innerHeight,.04,90),vn=new yi,$=new zn(Re);await Ve.init();Ps();addEventListener("resize",Ps);var en=Ve.backend.device,Ls=()=>!ze&&ThreeRT.capabilities.memory.includes("gpu")?ThreeRT.memory.footprint():null,bs=performance.now(),$n=i=>{let e=performance.now();console.log(`${i}: ${(e-bs).toFixed(0)} ms`),bs=e},[nt]=await Promise.all([fetch("assets/catalog.json").then(i=>i.json()),zo()]),{M:Wa,T:Pf}=await cs();$n("catalogue, typefaces, materials");var Bi=Do(),{books:je,subject:Lf}=Vo(nt,Bi);Lf.forEach((i,e)=>Aa.set(e,i));$n("shelves");var gn=Fo(Be,Wa,Bi),If=await ss(Be,Wa,Bi,gn.many);$n("hall and furniture");var Is=Wo(nt);ze&&en.pushErrorScope("out-of-memory");var ke=Z.ppm||(Z.budget?Vr(Z.budget*2**30-Bo):2048),xn=zr(je,tn,ke),ce=qr(en,Is,nt,je,xn,tn,ke);for(;ze&&await en.popErrorScope()&&ke>256;)ce.free(),en.pushErrorScope("out-of-memory"),ke=Vr(ce.bytes/3),xn=zr(je,tn,ke),ce=qr(en,Is,nt,je,xn,tn,ke);var Nf=jo(ce,Pf.leather);console.log(`${ke} pixels per metre: ${ce.layers} layers, ${(ce.bytes/2**30).toFixed(2)} GiB of spines`);$n("letters");var Dt=new Yt(nt,je,Bi),It=new In;It.castShadow=!0;It.userData.angularDiameter=.8;Be.add(It,It.target);ze?.sun(It);var Ns=[],Ds=(i,e,t,n,a,r)=>{let s=new V(1,.79,.57),l=n?new un(s,1,t,n,.35,2):new lt(s,1,t,2);l.position.copy(i),l instanceof un&&(l.target.position.copy(i).y-=1,Be.add(l.target)),l.castShadow=a,l.userData.radius=r,Be.add(l),Ns.push([l,e])};for(let{at:i}of gn.lamps)Ds(i,34,5.2,1.42,!0,.11);for(let i of If)Ds(i.at,i.power*34,i.reach,i.angle,i.angle>0,.1);var Lt=new lt(new V(1,.83,.64),0,2.4,2);Lt.userData.radius=.06;Be.add(Lt);function Df(i){let e=$.at,t=e&&!Ue&&(nn||!$.flight||$.flight.t>.6)?1.1*bi.value:0;if(Lt.intensity+=(t-Lt.intensity)*(nn?1:1-Math.exp(-i*3)),!e)return;let{at:n,out:a}=Yt.spine(e);Lt.position.copy(n).addScaledVector(a,.46),Lt.position.x-=a.z*.34,Lt.position.z+=a.x*.34,Lt.position.y+=.2}var Us=new qn(Be,gn.lamps,Wa.brass),Uf=new Pi(Be),Xa=new Ai;Be.environment=Xa.map;Be.backgroundNode=ge(Xa.map,So());var Hi=be[Z.hour],Oi;function Gi(i){Hi=i,Xa.paint(i),bi.value=i.lamps,It.color.setRGB(...i.sunColor),It.intensity=i.sunPower,ze?.hour(i),It.position.copy(ya(i)).multiplyScalar(60),wt.sun.value.copy(ya(i)),wt.light.value.set(...i.sunColor).multiplyScalar(i.sunPower*.13*(i.dust??1)),wt.haze.value.set(...i.top).lerp(new F(...i.low),.5).multiplyScalar(i.sky*.03);for(let[e,t]of Ns)e.intensity=t*i.lamps*Math.max(0,Math.min(1,Gn.value-Math.floor(e.position.y/B)))}Gi(Hi);function Os(i,e,t){let n=Es(i);Gn.value=e<0?n.lamps?Ke:0:Us.at(e,t,Re.position),Gi(e<0?n:{...n,lamps:be.night.lamps})}var dt,Rs=8.5,Of=.6,Fs=new F(0,10,-1);function Ff(i){if(dt===void 0||(dt+=i,dt<0))return;let e=dt-Rs-Of;Os(dt/Rs,e,Fs),!(e<qn.END)&&(dt=void 0,Gi(be.night))}var Bs=()=>{Hs("morning",1),dt=-1.1},Hs=(i,e=3)=>{dt!==void 0&&(dt=void 0,Gn.value=Us.at(1e9,Fs,Re.position)),Oi={from:Hi,to:be[i],t:0,seconds:e}};function Bf(i){if(!Oi)return;let e=Oi;e.t=Math.min(1,e.t+i/e.seconds),Gi(e.t<1?wi(e.from,e.to,e.t*e.t*(3-2*e.t)):e.to),e.t===1&&(Oi=void 0)}var Fe=[];function Gs(){let i=Fe.length;ce.bake(i);let e=je.slice(i?xn[i-1]:0,xn[i]),t=$r(e,tn,ke,!1),n=new st(t,Nf);n.castShadow=n.receiveShadow=!0,n.name=`books ${i}`,Be.add(n),Fe.push({mesh:n,run:e,far:t,box:t.boundingBox,fine:!1}),Fe.length===ce.layers&&en.queue.onSubmittedWorkDone().then(()=>{ce.done(),$n("all spines printed and shelved")})}function Hf(i=1){for(let e of Fe){let t=e.box.distanceToPoint(Re.position),n=t<(e.fine?Z.near+2:Z.near);if(n&&!e.near){if(i--<=0)continue;e.near=$r(e.run,tn,ke,!0)}n!==e.fine?(e.fine=n,e.mesh.geometry=n?e.near:e.far):!n&&e.near&&t>Z.near+6&&(e.near.dispose(),e.near=void 0)}}var ks=()=>Fe.length?xn[Fe.length-1]:0,Gf={court:[[.4,1.75,j/2-.4],[-.8,8.2,-6],72],high:[[U/2-.55,3*B+1.72,j/2-1.6],[-U/2,B*1.7,-j/2+4],66],gallery:[[-U/2-.85,B+1.65,6.6],[-U/2-1.2,B+1.5,-8],55],shelf:[[-U/2-.55,B+1.55,1.2],[-U/2-1.75,B+1.5,.4],50],spine:[[-U/2-1.33,B+1.62,.3],[-U/2-1.75,B+1.6,.22],40],across:[[-U/2-.25,2*B+1.65,.7],[U/2,2*B+1.2,-1.5],50],table:[[.6,1.5,3.2],[3.6,.75,1],48],up:[[0,1.6,3],[0,20,-1.5],84],column:[[-U/2+1.4,B+2.6,1],[-U/2,B+2.75,0],48],desk:[[1.9,1.32,2.7],[2.5,.8,1.7],40],corner:[[U/2-3.5,B*2+1.8,j/2-4],[U/2+1.5,B*2+1.2,j/2+1.5],55],plate:[[-U/2-.2,B+2.4,.5],[-U/2-1.75,B+2.95,0],40]},za=([i,e,t])=>({eye:new F(...i),look:new F(...e),fov:t??58}),Nt,le,_n=Z.split,tt=Z.split,Ze=nn?-1:0,As=0,Kn=1,Oe,qa=()=>je[Math.floor(Math.random()*je.length)],Yn=(i,e)=>{Nt=i,$.open(i,e)};function kf(i){if(!(Ze<0||$.flight)){if(Ze<Wn.length-1){let e=Wn[++Ze];$.go(za([e.eye,e.look,e.fov]),e.time);return}ks()<je.length||(As+=i)<3.5||(As=0,$.at=void 0,Ze++,Yn(Ze===Wn.length?Dt.search("pride and prejudice")[0]:qa()))}}var Zn=()=>{Ze=-1};Array.isArray(Z.view)?$.set(za(Z.view)):$.set(za(Gf[Z.view||"court"]));if(Z.book){let i=Dt.search(Z.book)[0];if(i){$.set(zn.before(i)),$.at=Nt=i;let e=ce.bytes/ce.layers*i.layer;console.log(`"${nt.titles[i.n]}" is in layer ${i.layer} of ${ce.layers}, ${(e/2**30).toFixed(2)} GiB into the spines, ${(i.layer*1.3333*2**24/2**30).toFixed(2)} GiB into each texture`)}}Z.find&&(le={text:Z.find,list:Dt.search(Z.find),at:0});var Ka=new Ir,Vs=i=>Ka.setFromCamera(new de(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),Re),zs=Ve.domElement,Vf=i=>tt>.01&&Math.abs(i.clientX-tt*innerWidth)<16;zs.addEventListener("pointerdown",i=>{Oe={x:i.clientX,y:i.clientY,far:0,line:Vf(i)}});addEventListener("pointermove",i=>{if(Oe){let e=i.clientX-Oe.x,t=i.clientY-Oe.y;Oe.far+=Math.abs(e)+Math.abs(t),Oe.x=i.clientX,Oe.y=i.clientY,Oe.line?_n=tt=Math.max(.03,Math.min(.97,i.clientX/innerWidth)):Oe.far>4&&(Zn(),$.turn(e,t))}else!$.flight&&!$.at&&Ze<0&&(Vs(i),Nt=Dt.pick(Ka.ray))});addEventListener("pointerup",i=>{if(Oe&&Oe.far<=4&&!Oe.line){Zn(),Vs(i);let e=Dt.pick(Ka.ray);e&&e!==$.at?Yn(e):$.at&&($.back(),Nt=void 0)}Oe=void 0});zs.addEventListener("wheel",i=>{Zn(),$.fov=Math.max(14,Math.min(80,Re.fov*Math.exp(i.deltaY*.0012))),$.flight||(Re.fov=$.fov,Re.updateProjectionMatrix()),i.preventDefault()},{passive:!1});var Ue=Z.take?new Ii:void 0,zf={key:i=>dispatchEvent(new KeyboardEvent("keydown",{key:i})),book:i=>{$.at=Nt=i?Dt.search(i)[0]:void 0}},Wf=Object.keys(be);ze?.show({hud:Z.hud?vn.canvas:void 0,ppm:ke,day:Bs,book:()=>(Zn(),Yn(qa())),touched:()=>Ze<0});addEventListener("keydown",i=>{if(!(i.metaKey||i.ctrlKey)){if(le){if(i.key==="Escape")le=void 0;else if(i.key==="Enter"){let e=le.list[le.at];e&&(le=void 0,Yn(e))}else if(i.key==="ArrowDown")le.at=Math.min(le.list.length-1,le.at+1);else if(i.key==="ArrowUp")le.at=Math.max(0,le.at-1);else{if(i.key==="Backspace")le.text=[...le.text].slice(0,-1).join("");else if([...i.key].length===1)le.text+=i.key;else return;le.list=Dt.search(le.text),le.at=0}i.preventDefault();return}Zn(),$.keys.add(i.code),/^(Key[WASDQE]|Arrow)/.test(i.code)&&(Nt=void 0),i.key==="/"?(le={text:"",list:[],at:0},$.keys.clear(),i.preventDefault()):i.code==="Space"?Yn(qa()):i.key==="Escape"?$.at&&($.back(),Nt=void 0):i.code==="KeyC"&&Jt?_n=_n?0:.5:i.code==="KeyH"?vn.visible=!vn.visible:i.code==="KeyT"?Bs():/^Digit[1-4]$/.test(i.code)&&Hs(Wf[+i.code[5]-1])}});addEventListener("keyup",i=>$.keys.delete(i.code));addEventListener("blur",()=>$.keys.clear());var Jt=0;for(;ce.bytes/4**Jt>4*2**30;)Jt++;var Fi=ze?ze.view(Be,Re,je):wo(Be,Re);"renderTarget"in Fi&&(Fi.renderTarget.texture.userData.threeRTMainView=!0);var Ws=hs(Fi),Xs=new Po(Ve,ps(ds(Fi,Re).mul(Vn.exposure),Z.hud&&!ze?vn.node:void 0,Z.glow,Ws.node));Xs.outputColorTransform=!1;var ws=performance.now(),jt=0,ft=Z.from,Di=Ls(),Qt=0,mn=0,ys=!1,Cs=0,Ui=[];if(nn||Ue)for(;Fe.length<ce.layers;)Gs(),Fe.length%8===0&&await en.queue.onSubmittedWorkDone();Ve.setAnimationLoop(()=>{let i=performance.now(),e=Z.step||Math.min(.1,(i-ws)/1e3);ws=i,Ui.push(e*1e3),ze?.pace(i,Fe.length===ce.layers),Ui.length>120&&Ui.shift();for(let l=0;l<Z.pace&&Fe.length<ce.layers;l++)Gs();if(ft+=e,Ue){Ue.play(ft,zf),$.set(Ue.pose(ft)),_n=tt=Ue.line(ft),Kn=Ue.title(ft);let{at:l,power:o}=Ue.guide(ft);Uf.at(l,o),Os(Ue.day(ft),ft-Ni.t,Ni.at)}else kf(e),$.step(e);if(Bf(e),Ff(e),Df(e),Hf(nn?1e9:1),jt%3===0&&gn.many[jt/3%gn.many.length].update(Re.position),!jt)for(let l of gn.many)l.update(Re.position);jt%6===3&&Ws.read(Ve,l=>{mn=l});let{exposure:t}=Hi,n=mn?t*Math.min(2.6,Math.max(.42,(.088/(mn*t))**.72)):t;Qt=Qt&&mn&&ys?Qt+(n-Qt)*(1-Math.exp(-e*(n<Qt?6:2))):n,ys||=!!mn,Vn.exposure.value=Qt*(Ue?.dim(ft)??1),tt+=(_n-tt)*(1-Math.exp(-e*6)),_n===0&&tt<.002&&(tt=0),Fn.split.value=tt,jt%15===0&&(Di=Ls()),Fe.length===ce.layers&&(Fn.mip.value=Jt),Ue||(Kn=Math.max(0,Kn-(Fe.length===ce.layers&&(Ze<0||Ze>=Wn.length)?e/1.5:0))),nn&&(Kn=Z.view==="court"?1:0);let a=l=>({title:nt.titles[l.n],author:nt.authors[nt.author[l.n]]??""}),r=Nt,s=r&&Dt.where(r);if(vn.draw({bytes:Di,spines:ce.bytes*Fe.length/ce.layers,full:ce.bytes,layers:ce.layers,size:tn,books:je.length,shelved:ks(),book:r&&s&&{...a(r),place:pe.place(s.tier,s.press,s.shelf,nt.id[r.n])},near:!!$.at&&!Ue,split:tt,ppm:[ke/2**Jt,ke],find:le&&{text:le.text,list:le.list.map(a),at:le.at},keys:Ze<0&&!Ue,small:!Jt,title:Kn}),Xs.render(),jt++,i-Cs>5e3&&jt>30){Cs=i;let l=Ve.getHybridStats?.(),o=[...Ui].sort((u,c)=>u-c);console.log(`light ${mn.toFixed(3)}, exposure ${Qt.toFixed(2)}`),console.log(`frame ${o[o.length>>1].toFixed(1)} ms, slowest ${o[o.length-1].toFixed(0)} ms, memory ${Di?(Di/2**30).toFixed(2):"?"} GiB, mip ${Jt}`,JSON.stringify(l&&{active:l.active,why:l.rasterReason,tri:l.triangles,lights:l.lights,skipped:l.skippedMeshes,partial:l.partialMaterials,fallback:l.fallbackMaterials,gpu:l.viewGpuMs,dyn:l.dynamicResolution,level:l.rayBudgetLevel,rw:l.renderWidth}))}});
/*! For license information please see main-EZZAB6UD.js.LEGAL.txt */
