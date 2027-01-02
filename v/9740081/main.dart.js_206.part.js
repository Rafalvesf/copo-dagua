((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,A,C={
cXk(d){return A.f.aI(A.k.k(B.as(d)),2,"0")+"/"+A.f.aI(A.k.k(B.ag(d)),2,"0")+"/"+B.aA(d)},
eb1(d){var x,w,v=A.k.aQ(new B.a9(Date.now(),0,!1).ca(d).a,864e8)
if(v<30)return"conta h\xe1 "+(v<1?1:v)+" dias"
if(v<365)return"conta h\xe1 "+A.j.eo(v/30)+" meses"
x=A.j.eo(v/365)
w=x===1?"ano":"anos"
return"conta h\xe1 "+x+" "+w},
abw:function abw(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
bCx:function bCx(d,e){this.a=d
this.b=e},
aSn:function aSn(d,e,f){this.c=d
this.d=e
this.a=f},
aU_:function aU_(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aU0:function aU0(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D,F,G,H,I,E
B=c[0]
A=c[2]
C=a.updateHolder(c[202],C)
D=c[430]
F=c[471]
G=c[436]
H=c[435]
I=c[256]
E=c[489]
C.abw.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c,h=k.f
if(h){x=B.a([C.eb1(i.as)],y.h)
w=i.at
if(w!=null)x.push("evento a "+C.cXk(w))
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
v=x}else{x=C.cXk(i.f)
v=x}x=k.x
w=x?A.ie:A.bq
if(x)u=A.qR
else{u=B.X(22)
u=new B.L(A.u,j,B.aX(A.bf,A.K,1),u,j,j,A.x)}t=!h
s=t&&i.y!=null?new C.bCx(d,i):j
r=i.z
q=h?44:40
p=y.e
o=B.a([new B.cR(1,A.aV,B.f(r,1,A.O,j,j,A.Q,j,j),j)],p)
if(t&&i.y!=null)A.e.n(o,B.a([H.aaY,D.Re],p))
s=B.a([B.T(B.at(B.z(B.a([new B.cp(r,q,i.Q,!1,!0,j),A.af,B.T(B.x(B.a([B.z(o,A.r,A.h,A.i,0,j),B.f(v,j,j,j,j,A.H,j,j)],p),A.A,A.h,A.i),1)],p),A.r,A.h,A.i,0,j),s,j),1)],p)
if(t)A.e.n(s,B.a([A.a7,new C.aSn(i.d,x,j)],p))
s=B.a([B.z(s,A.r,A.h,A.i,0,j)],p)
if(!t||i.x!=="published"){r=B.a([],p)
for(q=i.d,n=1;n<=5;++n)r.push(B.b3(n<=q?A.dW:A.fX,D.Or,j,j,18))
if(h)A.e.n(r,B.a([A.a7,B.f(C.cXk(i.f),j,j,j,j,A.H,j,j)],p))
q=i.x
if(q!=="published"){q=q==="flagged"
o=q?A.bP.cv(0.12):A.ab
m=B.X(99)
l=q?"Denunciada":"Removida"
A.e.n(r,B.a([A.a7,B.v(j,B.f(l,j,j,j,j,B.aJ(j,j,q?A.bP:A.a_,j,j,j,j,j,j,j,j,10,j,j,A.B,j,j,!0,j,j,j,j,j,j,j,j),j,j),A.m,j,j,new B.L(o,j,j,m,j,j,A.x),j,j,j,I.EC,j,j,j)],p))}A.e.n(s,B.a([A.ag,B.z(r,A.r,A.h,A.i,0,j)],p))}r=i.e
if(r!=null&&A.f.C(r).length!==0){r=A.f.C(r)
q=x?A.i4:A.aB
A.e.n(s,B.a([A.ag,B.f(r,j,j,j,j,B.aJ(j,j,x?A.z:A.cd,j,j,j,j,j,j,j,j,14,j,j,A.bm,j,1.45,!0,j,j,j,j,j,j,j,j),q,j)],p))}r=i.r
q=r==null
if(!q&&A.f.C(r).length!==0){o=B.a([A.R],p)
x=x&&t
t=k.d
m=k.e
l=i.w
if(x)o.push(new C.aU0(t,m,A.f.C(r),l,j))
else o.push(new C.aU_(t,m,A.f.C(r),l,h,j))
A.e.n(s,o)}if(h)h=k.r!=null||k.w!=null
else h=!1
if(h){h=B.a([],p)
x=k.r
if(x!=null)h.push(new B.OG(q?"Responder":"Editar resposta",x,!0,j))
h.push(A.c6)
x=k.w
if(x!=null&&i.x==="published")h.push(B.at(D.cnF,x,j))
A.e.n(s,B.a([A.R,B.z(h,A.r,A.h,A.i,0,j)],p))}return B.v(j,B.x(s,A.A,A.h,A.i),A.m,j,j,u,j,j,j,w,j,j,j)}}
C.aSn.prototype={
t(d){var x=null,w=this.d,v=B.b3(A.dW,w?A.z:A.aqI,x,x,13),u=B.aB(x,x,w?4:3)
return B.z(B.a([v,u,B.f(""+this.c+",0",x,x,x,x,B.aJ(x,x,A.z,x,x,x,x,x,x,x,x,w?12:13,x,x,A.B,x,x,!0,x,x,x,x,x,x,x,x),x,x)],y.e),A.r,A.h,A.J,0,x)}}
C.aU_.prototype={
t(d){var x=this,w=null,v=B.v(w,w,A.m,w,w,new B.L(D.an0,w,w,B.X(2),w,w,A.x),w,w,D.awz,w,w,w,2),u=x.c,t=y.e,s=B.a([new B.cR(1,A.aV,B.f(x.r?"A tua resposta":u,1,A.O,w,w,A.hu,w,w),w),A.b5,B.b3(A.ik,$.aK,w,w,14)],t),r=x.f
if(r!=null)A.e.n(s,B.a([A.b5,B.f(C.cXk(r),w,w,w,w,G.Kw,w,w)],t))
return new B.ml(B.z(B.a([v,B.T(B.z(B.a([new B.cp(u,30,x.d,!1,!0,w),A.a7,B.T(B.v(w,B.x(B.a([B.z(s,A.r,A.h,A.i,0,w),A.kG,B.f(x.e,w,w,w,w,D.ceq,w,w)],t),A.A,A.h,A.i),A.m,w,w,D.ajg,w,w,w,D.avb,w,w,w),1)],t),A.A,A.h,A.i,0,w),1)],t),A.C,A.h,A.i,0,w),w)}}
C.aU0.prototype={
t(d){var x,w=this,v=null,u=B.X(18),t=B.aX(A.bf,A.K,1),s=w.c,r=y.e
s=B.a([B.z(B.a([new B.cp(s,24,w.d,!1,!0,v),A.a7,new B.cR(1,A.aV,B.f(s,1,A.O,v,v,A.d9,v,v),v),A.JO,B.b3(A.ik,$.aK,"Verificado",v,16),A.a7,B.v(v,D.ciD,A.m,v,v,new B.L(A.e9,v,v,B.X(999),v,v,A.x),v,v,v,A.lj,v,v,v)],r),A.r,A.h,A.i,0,v),A.av,B.f(w.e,v,v,v,v,F.AE,A.i4,v)],r)
x=w.f
if(x!=null)A.e.n(s,B.a([A.av,B.f("Respondeu em "+A.dr[B.ag(x)-1]+" "+B.aA(x),v,v,v,v,A.bG,v,v)],r))
return B.v(v,B.x(s,A.A,A.h,A.i),A.m,v,v,new B.L(A.u,v,t,u,v,v,A.x),v,v,v,A.dx,v,v,1/0)}}
var z=a.updateTypes([])
C.bCx.prototype={
$0(){return B.ac(this.a).ag("/u/"+B.o(this.b.y),null,y.a)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.F,[C.abw,C.aSn,C.aU_,C.aU0])
w(C.bCx,B.bN)})()
B.bw(b.typeUniverse,JSON.parse('{"abw":{"F":[],"e":[],"h":[]},"aSn":{"F":[],"e":[],"h":[]},"aU_":{"F":[],"e":[],"h":[]},"aU0":{"F":[],"e":[],"h":[]}}'))
var y={h:B.B("p<c>"),e:B.B("p<e>"),a:B.B("O?")};(function constants(){D.ahO=new B.cg(A.fZ,E.lP,E.lP,E.lP)
D.ajg=new B.L(A.ab,null,null,D.ahO,null,null,A.x)
D.an0=new B.a5(1,0.8941176470588236,0.8862745098039215,0.8627450980392157,A.I)
D.Or=new B.a5(1,0.9490196078431372,0.7019607843137254,0.23921568627450981,A.I)
D.avb=new B.a_(12,9,12,10)
D.awz=new B.a_(21,0,12,18)
D.Re=new B.b0(A.eE,14,A.a_,null,null,null)
D.ceq=new B.Q(!0,A.z,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ciD=new B.A("Parceiro",null,A.jS,null,null,null,null,null,null,null)
D.cnF=new B.A("Denunciar",null,A.d9,null,null,null,null,null,null,null)})()};
(a=>{a["tLil+VBfBp2/kbL+39vPnQy1JKE="]=a.current})($__dart_deferred_initializers__);