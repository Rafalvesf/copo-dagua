((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,A,F,C={
cFe(d){return A.f.aP(A.j.k(B.av(d)),2,"0")+"/"+A.f.aP(A.j.k(B.ao(d)),2,"0")+"/"+B.az(d)},
dPd(d){var x,w,v=A.j.aL(new B.ab(Date.now(),0,!1).cd(d).a,864e8)
if(v<30)return"conta h\xe1 "+(v<1?1:v)+" dias"
if(v<365)return"conta h\xe1 "+A.l.eO(v/30)+" meses"
x=A.l.eO(v/365)
w=x===1?"ano":"anos"
return"conta h\xe1 "+x+" "+w},
a8A:function a8A(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
bvp:function bvp(d,e){this.a=d
this.b=e},
aN3:function aN3(d,e,f){this.c=d
this.d=e
this.a=f},
aOA:function aOA(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aOB:function aOB(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D,G,H,I,E
B=c[0]
A=c[2]
F=c[260]
C=a.updateHolder(c[175],C)
D=c[234]
G=c[424]
H=c[387]
I=c[386]
E=c[436]
C.a8A.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c,h=k.f
if(h){x=B.a([C.dPd(i.as)],y.h)
w=i.at
if(w!=null)x.push("evento a "+C.cFe(w))
w=i.ax
if(w!=null&&w.length!==0)x.push(w)
w=i.ay
if(w!=null)x.push("~"+B.p(w)+" convidados")
v=A.e.a2(x,", ")}else if(k.x){x=B.a([],y.h)
w=i.ax
if(w!=null&&w.length!==0)x.push(A.e.gJ(w.split(", ")))
w=i.at
if(w==null)w=i.f
x.push(F.fL[B.ao(w)-1]+" "+B.az(w))
x=A.e.a2(x,", ")
v=x}else{x=C.cFe(i.f)
v=x}x=k.x
w=x?A.i8:A.bw
if(x)u=A.mZ
else{u=B.a5(22)
u=new B.R(A.t,j,B.aV(A.bg,1),u,j,j,A.z)}t=!h
s=t&&i.y!=null?new C.bvp(d,i):j
r=i.z
q=h?44:40
p=y.e
o=B.a([new B.d4(1,A.b5,B.h(r,1,A.V,j,j,A.a6,j,j),j)],p)
if(t&&i.y!=null)A.e.n(o,B.a([I.HU,D.P6],p))
s=B.a([B.a2(B.aM(B.K(B.a([new B.cm(r,q,i.Q,!1,!0,j),A.af,B.a2(B.x(B.a([B.K(o,A.u,A.h,A.k,0,j),B.h(v,j,j,j,j,A.L,j,j)],p),A.G,A.h,A.k),1)],p),A.u,A.h,A.k,0,j),s,j),1)],p)
if(t)A.e.n(s,B.a([A.ab,new C.aN3(i.d,x,j)],p))
s=B.a([B.K(s,A.u,A.h,A.k,0,j)],p)
if(!t||i.x!=="published"){r=B.a([],p)
for(q=i.d,n=1;n<=5;++n)r.push(B.aY(n<=q?A.eY:A.eG,D.Mm,j,j,18))
if(h)A.e.n(r,B.a([A.ab,B.h(C.cFe(i.f),j,j,j,j,A.L,j,j)],p))
q=i.x
if(q!=="published"){q=q==="flagged"
o=q?A.bT.c3(0.12):A.an
m=B.a5(99)
l=q?"Denunciada":"Removida"
A.e.n(r,B.a([A.ab,B.y(j,B.h(l,j,j,j,j,B.aH(j,j,q?A.bT:A.Y,j,j,j,j,j,j,j,j,10,j,j,A.F,j,j,!0,j,j,j,j,j,j,j,j),j,j),A.r,j,j,new B.R(o,j,j,m,j,j,A.z),j,j,j,D.NS,j,j,j)],p))}A.e.n(s,B.a([A.ac,B.K(r,A.u,A.h,A.k,0,j)],p))}r=i.e
if(r!=null&&A.f.B(r).length!==0){r=A.f.B(r)
q=x?A.hX:A.ay
A.e.n(s,B.a([A.ac,B.h(r,j,j,j,j,B.aH(j,j,x?A.y:A.cD,j,j,j,j,j,j,j,j,14,j,j,A.bl,j,1.45,!0,j,j,j,j,j,j,j,j),q,j)],p))}r=i.r
q=r==null
if(!q&&A.f.B(r).length!==0){o=B.a([A.S],p)
x=x&&t
t=k.d
m=k.e
l=i.w
if(x)o.push(new C.aOB(t,m,A.f.B(r),l,j))
else o.push(new C.aOA(t,m,A.f.B(r),l,h,j))
A.e.n(s,o)}if(h)h=k.r!=null||k.w!=null
else h=!1
if(h){h=B.a([],p)
x=k.r
if(x!=null)h.push(new B.MS(q?"Responder":"Editar resposta",x,!0,j))
h.push(A.c3)
x=k.w
if(x!=null&&i.x==="published")h.push(B.aM(D.cfW,x,j))
A.e.n(s,B.a([A.S,B.K(h,A.u,A.h,A.k,0,j)],p))}return B.y(j,B.x(s,A.G,A.h,A.k),A.r,j,j,u,j,j,j,w,j,j,j)}}
C.aN3.prototype={
t(d){var x=null,w=this.d,v=B.aY(A.eY,w?A.y:A.ao9,x,x,13),u=B.aF(x,x,w?4:3)
return B.K(B.a([v,u,B.h(""+this.c+",0",x,x,x,x,B.aH(x,x,A.y,x,x,x,x,x,x,x,x,w?12:13,x,x,A.F,x,x,!0,x,x,x,x,x,x,x,x),x,x)],y.e),A.u,A.h,A.J,0,x)}}
C.aOA.prototype={
t(d){var x=this,w=null,v=B.y(w,w,A.r,w,w,new B.R(D.akc,w,w,B.a5(2),w,w,A.z),w,w,D.atU,w,w,w,2),u=x.c,t=y.e,s=B.a([new B.d4(1,A.b5,B.h(x.r?"A tua resposta":u,1,A.V,w,w,A.iA,w,w),w),A.be,B.aY(A.hK,$.ay,w,w,14)],t),r=x.f
if(r!=null)A.e.n(s,B.a([A.be,B.h(C.cFe(r),w,w,w,w,H.Iy,w,w)],t))
return new B.tq(B.K(B.a([v,B.a2(B.K(B.a([new B.cm(u,30,x.d,!1,!0,w),A.ab,B.a2(B.y(w,B.x(B.a([B.K(s,A.u,A.h,A.k,0,w),A.jn,B.h(x.e,w,w,w,w,D.c82,w,w)],t),A.G,A.h,A.k),A.r,w,w,D.agc,w,w,w,D.asu,w,w,w),1)],t),A.G,A.h,A.k,0,w),1)],t),A.E,A.h,A.k,0,w),w)}}
C.aOB.prototype={
t(d){var x,w=this,v=null,u=B.a5(18),t=B.aV(A.bg,1),s=w.c,r=y.e
s=B.a([B.K(B.a([new B.cm(s,24,w.d,!1,!0,v),A.ab,new B.d4(1,A.b5,B.h(s,1,A.V,v,v,A.dC,v,v),v),A.bXW,B.aY(A.hK,$.ay,"Verificado",v,16),A.ab,B.y(v,D.cbK,A.r,v,v,new B.R(A.dr,v,v,B.a5(999),v,v,A.z),v,v,v,A.D7,v,v,v)],r),A.u,A.h,A.k,0,v),A.aD,B.h(w.e,v,v,v,v,G.Ix,A.hX,v)],r)
x=w.f
if(x!=null)A.e.n(s,B.a([A.aD,B.h("Respondeu em "+F.fL[B.ao(x)-1]+" "+B.az(x),v,v,v,v,A.bm,v,v)],r))
return B.y(v,B.x(s,A.G,A.h,A.k),A.r,v,v,new B.R(A.t,v,t,u,v,v,A.z),v,v,v,A.eT,v,v,1/0)}}
var z=a.updateTypes([])
C.bvp.prototype={
$0(){return B.ae(this.a).ag("/u/"+B.p(this.b.y),null,y.a)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.G,[C.a8A,C.aN3,C.aOA,C.aOB])
w(C.bvp,B.bR)})()
B.bE(b.typeUniverse,JSON.parse('{"a8A":{"G":[],"e":[],"f":[]},"aN3":{"G":[],"e":[],"f":[]},"aOA":{"G":[],"e":[],"f":[]},"aOB":{"G":[],"e":[],"f":[]}}'))
var y={h:B.C("r<c>"),e:B.C("r<e>"),a:B.C("N?")};(function constants(){D.aeU=new B.cI(A.fR,E.kU,E.kU,E.kU)
D.agc=new B.R(A.an,null,null,D.aeU,null,null,A.z)
D.akc=new B.X(1,0.8941176470588236,0.8862745098039215,0.8627450980392157,A.C)
D.Mm=new B.X(1,0.9490196078431372,0.7019607843137254,0.23921568627450981,A.C)
D.asu=new B.a0(12,9,12,10)
D.atU=new B.a0(21,0,12,18)
D.NS=new B.a0(8,2,8,2)
D.P6=new B.b2(A.fH,14,A.Y,null,null,null)
D.c82=new B.O(!0,A.y,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cbK=new B.E("Parceiro",null,A.ju,null,null,null,null,null,null,null)
D.cfW=new B.E("Denunciar",null,A.dC,null,null,null,null,null,null,null)})()};
(a=>{a["heLVY2HdUzdZtmIExCGr+OUzGl4="]=a.current})($__dart_deferred_initializers__);