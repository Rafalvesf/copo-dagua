((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,A,C={
cV1(d){return A.f.aP(A.l.k(B.at(d)),2,"0")+"/"+A.f.aP(A.l.k(B.aj(d)),2,"0")+"/"+B.aC(d)},
e8r(d){var x,w,v=A.l.aQ(new B.a9(Date.now(),0,!1).cf(d).a,864e8)
if(v<30)return"conta h\xe1 "+(v<1?1:v)+" dias"
if(v<365)return"conta h\xe1 "+A.j.en(v/30)+" meses"
x=A.j.en(v/365)
w=x===1?"ano":"anos"
return"conta h\xe1 "+x+" "+w},
abl:function abl(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
bC_:function bC_(d,e){this.a=d
this.b=e},
aRP:function aRP(d,e,f){this.c=d
this.d=e
this.a=f},
aTr:function aTr(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aTs:function aTs(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D,F,G,H,I,E
B=c[0]
A=c[2]
C=a.updateHolder(c[200],C)
D=c[423]
F=c[463]
G=c[429]
H=c[428]
I=c[253]
E=c[480]
C.abl.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c,h=k.f
if(h){x=B.a([C.e8r(i.as)],y.h)
w=i.at
if(w!=null)x.push("evento a "+C.cV1(w))
w=i.ax
if(w!=null&&w.length!==0)x.push(w)
w=i.ay
if(w!=null)x.push("~"+B.o(w)+" convidados")
v=A.e.Z(x,", ")}else if(k.x){x=B.a([],y.h)
w=i.ax
if(w!=null&&w.length!==0)x.push(A.e.gI(w.split(", ")))
w=i.at
if(w==null)w=i.f
x.push(A.dn[B.aj(w)-1]+" "+B.aC(w))
x=A.e.Z(x,", ")
v=x}else{x=C.cV1(i.f)
v=x}x=k.x
w=x?A.i6:A.bp
if(x)u=A.qI
else{u=B.Y(22)
u=new B.N(A.u,j,B.aX(A.be,A.K,1),u,j,j,A.y)}t=!h
s=t&&i.y!=null?new C.bC_(d,i):j
r=i.z
q=h?44:40
p=y.e
o=B.a([new B.cQ(1,A.aU,B.f(r,1,A.O,j,j,A.S,j,j),j)],p)
if(t&&i.y!=null)A.e.m(o,B.a([H.aaL,D.R1],p))
s=B.a([B.U(B.aw(B.B(B.a([new B.co(r,q,i.Q,!1,!0,j),A.ag,B.U(B.x(B.a([B.B(o,A.t,A.h,A.i,0,j),B.f(v,j,j,j,j,A.J,j,j)],p),A.A,A.h,A.i),1)],p),A.t,A.h,A.i,0,j),s,j),1)],p)
if(t)A.e.m(s,B.a([A.a8,new C.aRP(i.d,x,j)],p))
s=B.a([B.B(s,A.t,A.h,A.i,0,j)],p)
if(!t||i.x!=="published"){r=B.a([],p)
for(q=i.d,n=1;n<=5;++n)r.push(B.b2(n<=q?A.dR:A.fP,D.Og,j,j,18))
if(h)A.e.m(r,B.a([A.a8,B.f(C.cV1(i.f),j,j,j,j,A.J,j,j)],p))
q=i.x
if(q!=="published"){q=q==="flagged"
o=q?A.bL.ct(0.12):A.ab
m=B.Y(99)
l=q?"Denunciada":"Removida"
A.e.m(r,B.a([A.a8,B.v(j,B.f(l,j,j,j,j,B.aK(j,j,q?A.bL:A.Z,j,j,j,j,j,j,j,j,10,j,j,A.D,j,j,!0,j,j,j,j,j,j,j,j),j,j),A.m,j,j,new B.N(o,j,j,m,j,j,A.y),j,j,j,I.Et,j,j,j)],p))}A.e.m(s,B.a([A.af,B.B(r,A.t,A.h,A.i,0,j)],p))}r=i.e
if(r!=null&&A.f.B(r).length!==0){r=A.f.B(r)
q=x?A.hZ:A.aA
A.e.m(s,B.a([A.af,B.f(r,j,j,j,j,B.aK(j,j,x?A.z:A.cd,j,j,j,j,j,j,j,j,14,j,j,A.bm,j,1.45,!0,j,j,j,j,j,j,j,j),q,j)],p))}r=i.r
q=r==null
if(!q&&A.f.B(r).length!==0){o=B.a([A.V],p)
x=x&&t
t=k.d
m=k.e
l=i.w
if(x)o.push(new C.aTs(t,m,A.f.B(r),l,j))
else o.push(new C.aTr(t,m,A.f.B(r),l,h,j))
A.e.m(s,o)}if(h)h=k.r!=null||k.w!=null
else h=!1
if(h){h=B.a([],p)
x=k.r
if(x!=null)h.push(new B.Oz(q?"Responder":"Editar resposta",x,!0,j))
h.push(A.c5)
x=k.w
if(x!=null&&i.x==="published")h.push(B.aw(D.cmy,x,j))
A.e.m(s,B.a([A.V,B.B(h,A.t,A.h,A.i,0,j)],p))}return B.v(j,B.x(s,A.A,A.h,A.i),A.m,j,j,u,j,j,j,w,j,j,j)}}
C.aRP.prototype={
t(d){var x=null,w=this.d,v=B.b2(A.dR,w?A.z:A.aqn,x,x,13),u=B.aB(x,x,w?4:3)
return B.B(B.a([v,u,B.f(""+this.c+",0",x,x,x,x,B.aK(x,x,A.z,x,x,x,x,x,x,x,x,w?12:13,x,x,A.D,x,x,!0,x,x,x,x,x,x,x,x),x,x)],y.e),A.t,A.h,A.I,0,x)}}
C.aTr.prototype={
t(d){var x=this,w=null,v=B.v(w,w,A.m,w,w,new B.N(D.amH,w,w,B.Y(2),w,w,A.y),w,w,D.awb,w,w,w,2),u=x.c,t=y.e,s=B.a([new B.cQ(1,A.aU,B.f(x.r?"A tua resposta":u,1,A.O,w,w,A.ho,w,w),w),A.b8,B.b2(A.ic,$.aJ,w,w,14)],t),r=x.f
if(r!=null)A.e.m(s,B.a([A.b8,B.f(C.cV1(r),w,w,w,w,G.Ko,w,w)],t))
return new B.mm(B.B(B.a([v,B.U(B.B(B.a([new B.co(u,30,x.d,!1,!0,w),A.a8,B.U(B.v(w,B.x(B.a([B.B(s,A.t,A.h,A.i,0,w),A.kD,B.f(x.e,w,w,w,w,D.cdA,w,w)],t),A.A,A.h,A.i),A.m,w,w,D.aiW,w,w,w,D.auO,w,w,w),1)],t),A.A,A.h,A.i,0,w),1)],t),A.C,A.h,A.i,0,w),w)}}
C.aTs.prototype={
t(d){var x,w=this,v=null,u=B.Y(18),t=B.aX(A.be,A.K,1),s=w.c,r=y.e
s=B.a([B.B(B.a([new B.co(s,24,w.d,!1,!0,v),A.a8,new B.cQ(1,A.aU,B.f(s,1,A.O,v,v,A.di,v,v),v),A.JE,B.b2(A.ic,$.aJ,"Verificado",v,16),A.a8,B.v(v,D.chH,A.m,v,v,new B.N(A.e3,v,v,B.Y(999),v,v,A.y),v,v,v,A.lg,v,v,v)],r),A.t,A.h,A.i,0,v),A.av,B.f(w.e,v,v,v,v,F.Ax,A.hZ,v)],r)
x=w.f
if(x!=null)A.e.m(s,B.a([A.av,B.f("Respondeu em "+A.dn[B.aj(x)-1]+" "+B.aC(x),v,v,v,v,A.bF,v,v)],r))
return B.v(v,B.x(s,A.A,A.h,A.i),A.m,v,v,new B.N(A.u,v,t,u,v,v,A.y),v,v,v,A.el,v,v,1/0)}}
var z=a.updateTypes([])
C.bC_.prototype={
$0(){return B.ac(this.a).ah("/u/"+B.o(this.b.y),null,y.a)},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.F,[C.abl,C.aRP,C.aTr,C.aTs])
w(C.bC_,B.bN)})()
B.bw(b.typeUniverse,JSON.parse('{"abl":{"F":[],"e":[],"h":[]},"aRP":{"F":[],"e":[],"h":[]},"aTr":{"F":[],"e":[],"h":[]},"aTs":{"F":[],"e":[],"h":[]}}'))
var y={h:B.A("q<c>"),e:B.A("q<e>"),a:B.A("O?")};(function constants(){D.ahu=new B.ck(A.fQ,E.lJ,E.lJ,E.lJ)
D.aiW=new B.N(A.ab,null,null,D.ahu,null,null,A.y)
D.amH=new B.a6(1,0.8941176470588236,0.8862745098039215,0.8627450980392157,A.H)
D.Og=new B.a6(1,0.9490196078431372,0.7019607843137254,0.23921568627450981,A.H)
D.auO=new B.a1(12,9,12,10)
D.awb=new B.a1(21,0,12,18)
D.R1=new B.b_(A.ey,14,A.Z,null,null,null)
D.cdA=new B.R(!0,A.z,null,null,null,null,12,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.chH=new B.C("Parceiro",null,A.jN,null,null,null,null,null,null,null)
D.cmy=new B.C("Denunciar",null,A.di,null,null,null,null,null,null,null)})()};
(a=>{a["038i6gTGDcq5UlIUdCvNMEQ7axk="]=a.current})($__dart_deferred_initializers__);