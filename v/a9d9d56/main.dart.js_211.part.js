((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,A,C={
cXQ(d){return A.f.aJ(A.k.k(B.au(d)),2,"0")+"/"+A.f.aJ(A.k.k(B.aj(d)),2,"0")+"/"+B.aB(d)},
ec_(d){var x,w,v=A.k.aQ(new B.a9(Date.now(),0,!1).cm(d).a,864e8)
if(v<30)return"conta h\xe1 "+(v<1?1:v)+" dias"
if(v<365)return"conta h\xe1 "+A.j.ep(v/30)+" meses"
x=A.j.ep(v/365)
w=x===1?"ano":"anos"
return"conta h\xe1 "+x+" "+w},
abD:function abD(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
bCB:function bCB(d,e){this.a=d
this.b=e},
aSs:function aSs(d,e,f){this.c=d
this.d=e
this.a=f},
aU4:function aU4(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aU5:function aU5(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D,F,G,H,I,E
B=c[0]
A=c[2]
C=a.updateHolder(c[205],C)
D=c[433]
F=c[474]
G=c[439]
H=c[438]
I=c[259]
E=c[493]
C.abD.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c,h=k.f
if(h){x=B.a([C.ec_(i.as)],y.h)
w=i.at
if(w!=null)x.push("evento a "+C.cXQ(w))
w=i.ax
if(w!=null&&w.length!==0)x.push(w)
w=i.ay
if(w!=null)x.push("~"+B.o(w)+" convidados")
v=A.e.Z(x,", ")}else if(k.x){x=B.a([],y.h)
w=i.ax
if(w!=null&&w.length!==0)x.push(A.e.gI(w.split(", ")))
w=i.at
if(w==null)w=i.f
x.push(A.es[B.aj(w)-1]+" "+B.aB(w))
x=A.e.Z(x,", ")
v=x}else{x=C.cXQ(i.f)
v=x}x=k.x
w=x?A.iP:A.bp
if(x)u=A.qT
else{u=B.X(22)
u=new B.L(A.u,j,B.aX(A.bf,A.K,1),u,j,j,A.x)}t=!h
s=t&&i.y!=null?new C.bCB(d,i):j
r=i.z
q=h?44:40
p=y.e
o=B.a([new B.cM(1,A.aT,B.f(r,1,A.N,j,j,A.Q,j,j),j)],p)
if(t&&i.y!=null)A.e.n(o,B.a([H.ab_,D.Rg],p))
s=B.a([B.T(B.as(B.z(B.a([new B.cn(r,q,i.Q,!1,!0,j),A.af,B.T(B.x(B.a([B.z(o,A.r,A.h,A.i,0,j),B.f(v,j,j,j,j,A.G,j,j)],p),A.A,A.h,A.i),1)],p),A.r,A.h,A.i,0,j),s,j),1)],p)
if(t)A.e.n(s,B.a([A.a7,new C.aSs(i.d,x,j)],p))
s=B.a([B.z(s,A.r,A.h,A.i,0,j)],p)
if(!t||i.x!=="published"){r=B.a([],p)
for(q=i.d,n=1;n<=5;++n)r.push(B.b3(n<=q?A.dV:A.fY,D.Ou,j,j,18))
if(h)A.e.n(r,B.a([A.a7,B.f(C.cXQ(i.f),j,j,j,j,A.G,j,j)],p))
q=i.x
if(q!=="published"){q=q==="flagged"
o=q?A.bN.cC(0.12):A.ab
m=B.X(99)
l=q?"Denunciada":"Removida"
A.e.n(r,B.a([A.a7,B.v(j,B.f(l,j,j,j,j,B.aI(j,j,q?A.bN:A.a1,j,j,j,j,j,j,j,j,10,j,j,A.B,j,j,!0,j,j,j,j,j,j,j,j),j,j),A.m,j,j,new B.L(o,j,j,m,j,j,A.x),j,j,j,I.ED,j,j,j)],p))}A.e.n(s,B.a([A.ag,B.z(r,A.r,A.h,A.i,0,j)],p))}r=i.e
if(r!=null&&A.f.C(r).length!==0){r=A.f.C(r)
q=x?A.i3:A.aC
A.e.n(s,B.a([A.ag,B.f(r,j,j,j,j,B.aI(j,j,x?A.z:A.cg,j,j,j,j,j,j,j,j,14,j,j,A.bm,j,1.45,!0,j,j,j,j,j,j,j,j),q,j)],p))}r=i.r
q=r==null
if(!q&&A.f.C(r).length!==0){o=B.a([A.R],p)
x=x&&t
t=k.d
m=k.e
l=i.w
if(x)o.push(new C.aU5(t,m,A.f.C(r),l,j))
else o.push(new C.aU4(t,m,A.f.C(r),l,h,j))
A.e.n(s,o)}if(h)h=k.r!=null||k.w!=null
else h=!1
if(h){h=B.a([],p)
x=k.r
if(x!=null)h.push(new B.OK(q?"Responder":"Editar resposta",x,!0,j))
h.push(A.cb)
x=k.w
if(x!=null&&i.x==="published")h.push(B.as(D.cnE,x,j))
A.e.n(s,B.a([A.R,B.z(h,A.r,A.h,A.i,0,j)],p))}return B.v(j,B.x(s,A.A,A.h,A.i),A.m,j,j,u,j,j,j,w,j,j,j)}}
C.aSs.prototype={
t(d){var x=null,w=this.d,v=B.b3(A.dV,w?A.z:A.aqG,x,x,13),u=B.aA(x,x,w?4:3)
return B.z(B.a([v,u,B.f(""+this.c+",0",x,x,x,x,B.aI(x,x,A.z,x,x,x,x,x,x,x,x,w?12:13,x,x,A.B,x,x,!0,x,x,x,x,x,x,x,x),x,x)],y.e),A.r,A.h,A.I,0,x)}}
C.aU4.prototype={
t(d){var x=this,w=null,v=B.v(w,w,A.m,w,w,new B.L(D.an_,w,w,B.X(2),w,w,A.x),w,w,D.awv,w,w,w,2),u=x.c,t=y.e,s=B.a([new B.cM(1,A.aT,B.f(x.r?"A tua resposta":u,1,A.N,w,w,A.hw,w,w),w),A.b2,B.b3(A.ik,$.aL,w,w,14)],t),r=x.f
if(r!=null)A.e.n(s,B.a([A.b2,B.f(C.cXQ(r),w,w,w,w,G.Kz,w,w)],t))
return new B.mO(B.z(B.a([v,B.T(B.z(B.a([new B.cn(u,30,x.d,!1,!0,w),A.a7,B.T(B.v(w,B.x(B.a([B.z(s,A.r,A.h,A.i,0,w),A.kI,B.f(x.e,w,w,w,w,D.cef,w,w)],t),A.A,A.h,A.i),A.m,w,w,D.ajh,w,w,w,D.av7,w,w,w),1)],t),A.A,A.h,A.i,0,w),1)],t),A.C,A.h,A.i,0,w),w)}}
C.aU5.prototype={
t(d){var x,w=this,v=null,u=B.X(18),t=B.aX(A.bf,A.K,1),s=w.c,r=y.e
s=B.a([B.z(B.a([new B.cn(s,24,w.d,!1,!0,v),A.a7,new B.cM(1,A.aT,B.f(s,1,A.N,v,v,A.da,v,v),v),A.JR,B.b3(A.ik,$.aL,"Verificado",v,16),A.a7,B.v(v,D.cir,A.m,v,v,new B.L(A.ea,v,v,B.X(999),v,v,A.x),v,v,v,A.ll,v,v,v)],r),A.r,A.h,A.i,0,v),A.av,B.f(w.e,v,v,v,v,F.AE,A.i3,v)],r)
x=w.f
if(x!=null)A.e.n(s,B.a([A.av,B.f("Respondeu em "+A.es[B.aj(x)-1]+" "+B.aB(x),v,v,v,v,A.bK,v,v)],r))
return B.v(v,B.x(s,A.A,A.h,A.i),A.m,v,v,new B.L(A.u,v,t,u,v,v,A.x),v,v,v,A.dJ,v,v,1/0)}}
var z=a.updateTypes([])
C.bCB.prototype={
$0(){return B.ac(this.a).af("/u/"+B.o(this.b.y),null,y.a)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.F,[C.abD,C.aSs,C.aU4,C.aU5])
w(C.bCB,B.bM)})()
B.bt(b.typeUniverse,JSON.parse('{"abD":{"F":[],"e":[],"h":[]},"aSs":{"F":[],"e":[],"h":[]},"aU4":{"F":[],"e":[],"h":[]},"aU5":{"F":[],"e":[],"h":[]}}'))
var y={h:B.B("p<c>"),e:B.B("p<e>"),a:B.B("P?")};(function constants(){D.ahP=new B.cb(A.fZ,E.lR,E.lR,E.lR)
D.ajh=new B.L(A.ab,null,null,D.ahP,null,null,A.x)
D.an_=new B.a6(1,0.8941176470588236,0.8862745098039215,0.8627450980392157,A.J)
D.Ou=new B.a6(1,0.9490196078431372,0.7019607843137254,0.23921568627450981,A.J)
D.av7=new B.Z(12,9,12,10)
D.awv=new B.Z(21,0,12,18)
D.Rg=new B.b0(A.eE,14,A.a1,null,null,null)
D.cef=new B.Q(!0,A.z,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cir=new B.A("Parceiro",null,A.jQ,null,null,null,null,null,null,null)
D.cnE=new B.A("Denunciar",null,A.da,null,null,null,null,null,null,null)})()};
(a=>{a["afUZh/bKHtmJtU5IlukHSGT4sfk="]=a.current})($__dart_deferred_initializers__);