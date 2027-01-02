((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,A,C={
cYa(d){return A.f.aI(A.k.k(B.at(d)),2,"0")+"/"+A.f.aI(A.k.k(B.ag(d)),2,"0")+"/"+B.aA(d)},
ech(d){var x,w,v=A.k.aO(new B.a9(Date.now(),0,!1).ca(d).a,864e8)
if(v<30)return"conta h\xe1 "+(v<1?1:v)+" dias"
if(v<365)return"conta h\xe1 "+A.j.eo(v/30)+" meses"
x=A.j.eo(v/365)
w=x===1?"ano":"anos"
return"conta h\xe1 "+x+" "+w},
abE:function abE(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
bCO:function bCO(d,e){this.a=d
this.b=e},
aSC:function aSC(d,e,f){this.c=d
this.d=e
this.a=f},
aUe:function aUe(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aUf:function aUf(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D,F,G,H,I,E
B=c[0]
A=c[2]
C=a.updateHolder(c[205],C)
D=c[435]
F=c[476]
G=c[441]
H=c[440]
I=c[259]
E=c[494]
C.abE.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c,h=k.f
if(h){x=B.a([C.ech(i.as)],y.h)
w=i.at
if(w!=null)x.push("evento a "+C.cYa(w))
w=i.ax
if(w!=null&&w.length!==0)x.push(w)
w=i.ay
if(w!=null)x.push("~"+B.o(w)+" convidados")
v=A.e.Z(x,", ")}else if(k.x){x=B.a([],y.h)
w=i.ax
if(w!=null&&w.length!==0)x.push(A.e.gI(w.split(", ")))
w=i.at
if(w==null)w=i.f
x.push(A.dr[B.ag(w)-1]+" "+B.aA(w))
x=A.e.Z(x,", ")
v=x}else{x=C.cYa(i.f)
v=x}x=k.x
w=x?A.ih:A.bq
if(x)u=A.qS
else{u=B.W(22)
u=new B.L(A.u,j,B.aX(A.bf,A.K,1),u,j,j,A.x)}t=!h
s=t&&i.y!=null?new C.bCO(d,i):j
r=i.z
q=h?44:40
p=y.e
o=B.a([new B.cN(1,A.aU,B.f(r,1,A.O,j,j,A.Q,j,j),j)],p)
if(t&&i.y!=null)A.e.n(o,B.a([H.ab3,D.Rj],p))
s=B.a([B.T(B.ar(B.z(B.a([new B.cm(r,q,i.Q,!1,!0,j),A.af,B.T(B.x(B.a([B.z(o,A.r,A.h,A.i,0,j),B.f(v,j,j,j,j,A.G,j,j)],p),A.A,A.h,A.i),1)],p),A.r,A.h,A.i,0,j),s,j),1)],p)
if(t)A.e.n(s,B.a([A.a7,new C.aSC(i.d,x,j)],p))
s=B.a([B.z(s,A.r,A.h,A.i,0,j)],p)
if(!t||i.x!=="published"){r=B.a([],p)
for(q=i.d,n=1;n<=5;++n)r.push(B.b2(n<=q?A.dX:A.fZ,D.Ov,j,j,18))
if(h)A.e.n(r,B.a([A.a7,B.f(C.cYa(i.f),j,j,j,j,A.G,j,j)],p))
q=i.x
if(q!=="published"){q=q==="flagged"
o=q?A.bP.cv(0.12):A.ab
m=B.W(99)
l=q?"Denunciada":"Removida"
A.e.n(r,B.a([A.a7,B.v(j,B.f(l,j,j,j,j,B.aG(j,j,q?A.bP:A.a_,j,j,j,j,j,j,j,j,10,j,j,A.B,j,j,!0,j,j,j,j,j,j,j,j),j,j),A.m,j,j,new B.L(o,j,j,m,j,j,A.x),j,j,j,I.EF,j,j,j)],p))}A.e.n(s,B.a([A.ag,B.z(r,A.r,A.h,A.i,0,j)],p))}r=i.e
if(r!=null&&A.f.C(r).length!==0){r=A.f.C(r)
q=x?A.i5:A.aC
A.e.n(s,B.a([A.ag,B.f(r,j,j,j,j,B.aG(j,j,x?A.z:A.cf,j,j,j,j,j,j,j,j,14,j,j,A.bm,j,1.45,!0,j,j,j,j,j,j,j,j),q,j)],p))}r=i.r
q=r==null
if(!q&&A.f.C(r).length!==0){o=B.a([A.R],p)
x=x&&t
t=k.d
m=k.e
l=i.w
if(x)o.push(new C.aUf(t,m,A.f.C(r),l,j))
else o.push(new C.aUe(t,m,A.f.C(r),l,h,j))
A.e.n(s,o)}if(h)h=k.r!=null||k.w!=null
else h=!1
if(h){h=B.a([],p)
x=k.r
if(x!=null)h.push(new B.OK(q?"Responder":"Editar resposta",x,!0,j))
h.push(A.c6)
x=k.w
if(x!=null&&i.x==="published")h.push(B.ar(D.cnX,x,j))
A.e.n(s,B.a([A.R,B.z(h,A.r,A.h,A.i,0,j)],p))}return B.v(j,B.x(s,A.A,A.h,A.i),A.m,j,j,u,j,j,j,w,j,j,j)}}
C.aSC.prototype={
t(d){var x=null,w=this.d,v=B.b2(A.dX,w?A.z:A.aqO,x,x,13),u=B.aB(x,x,w?4:3)
return B.z(B.a([v,u,B.f(""+this.c+",0",x,x,x,x,B.aG(x,x,A.z,x,x,x,x,x,x,x,x,w?12:13,x,x,A.B,x,x,!0,x,x,x,x,x,x,x,x),x,x)],y.e),A.r,A.h,A.I,0,x)}}
C.aUe.prototype={
t(d){var x=this,w=null,v=B.v(w,w,A.m,w,w,new B.L(D.an6,w,w,B.W(2),w,w,A.x),w,w,D.awE,w,w,w,2),u=x.c,t=y.e,s=B.a([new B.cN(1,A.aU,B.f(x.r?"A tua resposta":u,1,A.O,w,w,A.hz,w,w),w),A.b6,B.b2(A.io,$.aL,w,w,14)],t),r=x.f
if(r!=null)A.e.n(s,B.a([A.b6,B.f(C.cYa(r),w,w,w,w,G.Ky,w,w)],t))
return new B.lK(B.z(B.a([v,B.T(B.z(B.a([new B.cm(u,30,x.d,!1,!0,w),A.a7,B.T(B.v(w,B.x(B.a([B.z(s,A.r,A.h,A.i,0,w),A.kI,B.f(x.e,w,w,w,w,D.cey,w,w)],t),A.A,A.h,A.i),A.m,w,w,D.ajn,w,w,w,D.avh,w,w,w),1)],t),A.A,A.h,A.i,0,w),1)],t),A.C,A.h,A.i,0,w),w)}}
C.aUf.prototype={
t(d){var x,w=this,v=null,u=B.W(18),t=B.aX(A.bf,A.K,1),s=w.c,r=y.e
s=B.a([B.z(B.a([new B.cm(s,24,w.d,!1,!0,v),A.a7,new B.cN(1,A.aU,B.f(s,1,A.O,v,v,A.db,v,v),v),A.JQ,B.b2(A.io,$.aL,"Verificado",v,16),A.a7,B.v(v,D.ciN,A.m,v,v,new B.L(A.ea,v,v,B.W(999),v,v,A.x),v,v,v,A.lm,v,v,v)],r),A.r,A.h,A.i,0,v),A.au,B.f(w.e,v,v,v,v,F.AG,A.i5,v)],r)
x=w.f
if(x!=null)A.e.n(s,B.a([A.au,B.f("Respondeu em "+A.dr[B.ag(x)-1]+" "+B.aA(x),v,v,v,v,A.bG,v,v)],r))
return B.v(v,B.x(s,A.A,A.h,A.i),A.m,v,v,new B.L(A.u,v,t,u,v,v,A.x),v,v,v,A.dx,v,v,1/0)}}
var z=a.updateTypes([])
C.bCO.prototype={
$0(){return B.ac(this.a).ag("/u/"+B.o(this.b.y),null,y.a)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.E,[C.abE,C.aSC,C.aUe,C.aUf])
w(C.bCO,B.bN)})()
B.bt(b.typeUniverse,JSON.parse('{"abE":{"E":[],"e":[],"h":[]},"aSC":{"E":[],"e":[],"h":[]},"aUe":{"E":[],"e":[],"h":[]},"aUf":{"E":[],"e":[],"h":[]}}'))
var y={h:B.B("p<c>"),e:B.B("p<e>"),a:B.B("P?")};(function constants(){D.ahV=new B.cg(A.h0,E.lS,E.lS,E.lS)
D.ajn=new B.L(A.ab,null,null,D.ahV,null,null,A.x)
D.an6=new B.a5(1,0.8941176470588236,0.8862745098039215,0.8627450980392157,A.J)
D.Ov=new B.a5(1,0.9490196078431372,0.7019607843137254,0.23921568627450981,A.J)
D.avh=new B.Z(12,9,12,10)
D.awE=new B.Z(21,0,12,18)
D.Rj=new B.b0(A.eF,14,A.a_,null,null,null)
D.cey=new B.Q(!0,A.z,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ciN=new B.A("Parceiro",null,A.jV,null,null,null,null,null,null,null)
D.cnX=new B.A("Denunciar",null,A.db,null,null,null,null,null,null,null)})()};
(a=>{a["i7c/MS5oSZlrnXlr+0RFHNUPYAo="]=a.current})($__dart_deferred_initializers__);