((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dno(d){if(D.bXr.v(0,d))return"no "+d
if(D.bXq.v(0,d))return"na "+d
if(D.bXY.v(0,d))return"nos "+d
return"em "+d},
dVx(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j="P\xf4r",i="Feito"
if(d.z)x="em todo o pa\xeds"
else{w=A.a([],y.s)
v=d.x
if(v.length!==0)w.push(B.dno(v))
v=d.y
if(v!=null)w.push("at\xe9 "+A.o(v)+" km")
x=C.e.Y(w,", ")}w=d.Q
u=w.length===0?"":C.e.gI(w)
w=d.c
v=d.a
t=v?new A.a6(A.a([u,x],y.s),new B.cU6(),y.U).Y(0," "):"O nome, o que fazes e onde"
s=d.b
r=s?i:"O teu log\xf3tipo ou uma foto tua"
q=w>=3
if(q)w=""+w+" fotos"
else w=w===0?"A primeira \xe9 a capa do cart\xe3o":"Faltam "+(3-w)+" de 3 fotos"
p=d.d
o=p?i:"O que fazes, em 50 letras ou mais"
n=d.e
m=n?i:"Com pre\xe7o recebes mais pedidos"
l=d.f
if(l&&d.r)k=i
else k=l?"Falta o IBAN e ativar os pagamentos":"NIF e IBAN"
l=l&&d.r
return A.a([new A.lt("Nome, categoria e zona",t,v,j,C.yv),new A.lt("Foto de perfil",r,s,j,C.a2H),new A.lt("Fotos do teu trabalho",w,q,"Juntar",C.a2I),new A.lt("Descri\xe7\xe3o",o,p,j,C.yv),new A.lt("Pre\xe7os",m,n,j,C.H_),new A.lt("Dados banc\xe1rios",k,l,j,C.H0)],y.S)},
cU6:function cU6(){},
deX(d){return new B.Bh(d,null)},
Bh:function Bh(d,e){this.d=d
this.a=e},
ahm:function ahm(d,e,f,g){var _=this
_.w=$
_.x=!1
_.y=d
_.z=e
_.Q=f
_.as=g
_.at=null
_.ax="50 km"
_.ch=_.ay=null
_.d=$
_.c=_.a=null},
coK:function coK(d,e,f){this.a=d
this.b=e
this.c=f},
coJ:function coJ(d,e){this.a=d
this.b=e},
coZ:function coZ(d){this.a=d},
coY:function coY(d,e){this.a=d
this.b=e},
coW:function coW(d){this.a=d},
coX:function coX(){},
coP:function coP(d,e,f){this.a=d
this.b=e
this.c=f},
coG:function coG(d){this.a=d},
coH:function coH(d){this.a=d},
coI:function coI(d){this.a=d},
coM:function coM(d){this.a=d},
coL:function coL(){},
coN:function coN(d){this.a=d},
coV:function coV(d){this.a=d},
coS:function coS(d){this.a=d},
coR:function coR(d,e){this.a=d
this.b=e},
coT:function coT(d){this.a=d},
coQ:function coQ(d,e){this.a=d
this.b=e},
coU:function coU(d){this.a=d},
coO:function coO(d){this.a=d},
aEL:function aEL(d){this.a=d},
bLg:function bLg(d){this.a=d},
bLh:function bLh(d){this.a=d},
asL:function asL(d,e){this.c=d
this.a=e},
pz:function pz(d,e,f){this.c=d
this.d=e
this.a=f},
Ty:function Ty(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.r=g
_.a=h},
b9r:function b9r(d){this.a=d},
b9q:function b9q(d,e){this.a=d
this.b=e}},D,E,F,G,H
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[435]
E=c[392]
F=c[148]
G=c[436]
H=c[252]
B.Bh.prototype={
R(){var x=$.ac()
return new B.ahm(new A.aJ(C.at,x),new A.aJ(C.at,x),E.WU,A.a([],y.s))}}
B.ahm.prototype={
af(){var x,w,v,u=this
u.ar()
x=u.gP().a_(0,$.b8(),y.D).b
w=x==null
v=w?null:x.r
u.w=v===!0?3:C.k.ad(u.a.d,0,3)
v=w?null:x.x
if(v==null)v=""
u.y.sbx(0,v)
if(!w&&J.dL(x.as))u.z.sbx(0,J.f8(x.as))
A.k0(u.gb8Q(),y.H)},
Tq(){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Tq=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=s.gP()
x=7
return A.d(p.a_(0,$.rW().gaZ(),y.r).Oi(),$async$Tq)
case 7:r=e
if(s.c==null){x=1
break}p=p.a_(0,$.b8(),y.D).b
o=p==null?null:p.Q
q=o==null?C.a7:o
s.p(new B.coK(s,r,q))
u=2
x=6
break
case 4:u=3
m=t.pop()
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Tq,w)},
m(){var x=this.y,w=$.ac()
x.a0$=w
x.X$=0
x=this.z
x.a0$=w
x.X$=0
this.a8()},
KT(d){return this.p(new B.coJ(this,d))},
bmL(d){this.p(new B.coY(this,J.d1J(this.Q,new B.coZ(d))))},
gbfB(){if(this.as.length===0)return""
return J.d1K(this.Q,new B.coW(this),new B.coX()).b},
gDm(){var x,w=this.at
if(w!=null){x=w.f
return x.length!==0?x:w.a}return C.f.B(this.z.a.a)},
KY(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$KY=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(new A.ml().pO(C.fC),$async$KY)
case 3:s=e
if(s==null){x=1
break}x=4
return A.d(s.jN(),$async$KY)
case 4:t=e
if(u.c==null){x=1
break}u.p(new B.coP(u,s,t))
case 1:return A.l(v,w)}})
return A.m($async$KY,w)},
rL(){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$rL=A.j(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:d=r.ay
if(d==null){x=1
break}r.p(new B.coG(r))
u=4
i=r.gP()
h=$.b8()
q=i.a_(0,h.gaZ(),y.A)
x=q.x!=null?7:8
break
case 7:x=9
return A.d(q.pl(),$async$rL)
case 9:case 8:p=C.f.B(r.y.a.a)
o=i.a_(0,$.rW().gaZ(),y.r)
g=y.D
f=i.a_(0,h,g).b
f=f==null?null:f.b
x=C.f.B(f==null?"":f).length===0?10:11
break
case 10:x=12
return A.d(q.Hu(p),$async$rL)
case 12:case 11:f=J.dM(r.Q,new B.coH(r))
f=A.W(f,f.$ti.i("z.E"))
x=13
return A.d(o.yO(f),$async$rL)
case 13:x=14
return A.d(o.yx(d),$async$rL)
case 14:n=r.ax==="Todo o pa\xeds"
m=A.a([],y.s)
if(r.gDm().length!==0)J.bc(m,r.gDm())
f=n?null:A.e2(C.e.gI(r.ax.split(" ")),null)
x=15
return A.d(o.bFK(p,f,m,n),$async$rL)
case 15:g=i.a_(0,h,g).b
l=g==null?null:g.a
k=r.at
x=l!=null&&k!=null?16:17
break
case 16:u=19
x=22
return A.d(F.aYd(l,k.aE7()),$async$rL)
case 22:i.ai($.aZ9())
u=4
x=21
break
case 19:u=18
a0=t.pop()
x=21
break
case 18:x=4
break
case 21:case 17:x=23
return A.d(q.Xf(),$async$rL)
case 23:i.ai($.Dj())
if(r.c!=null)r.KT(3)
s.push(6)
x=5
break
case 4:u=3
a1=t.pop()
m=A.a9(a1)
if(m instanceof A.wb){j=m
m=r.c
if(m!=null)m.O(y.q).f.a3(A.c1(null,null,null,null,null,C.x,null,A.f(j.a,null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))}else{m=r.c
if(m!=null)m.O(y.q).f.a3(D.c0Y)}s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new B.coI(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$rL,w)},
t(d){var x,w=this,v=w.w
v===$&&A.b()
switch(v){case 0:x=w.ba8()
break
case 1:x=w.bff()
break
case 2:x=w.beS()
break
default:x=D.cov
break}return new A.wg(v,v,x,null)},
ba8(){var x,w,v,u=this,t=null,s=u.y,r=C.f.B(s.a.a).length!==0&&u.as.length!==0,q=A.aN(y.N)
for(x=J.ag(u.Q),w=u.as;x.q();){v=x.gD(x)
if(C.e.v(w,v.a))q.C(0,v.b)}s=A.xK(t,!1,s,t,"O nome que os clientes veem",t,!1,t,new B.coM(u),t,t)
if(J.dw(u.Q))q=D.c_c
else{x=A.a([],y.s)
for(w=J.ag(u.Q);w.q();)x.push(w.gD(w).b)
q=new B.Ty(x,q,3,u.gbmK(),t)}q=A.w(A.a([new B.pz("Nome do neg\xf3cio",s,t),C.i9,new B.pz("O que fazes (at\xe9 3)",q,t)],y.p),C.C,C.h,C.j)
return A.qS(t,"\xc0 Nossa!",!1,q,new A.nO("Continuar",r?new B.coN(u):t,!1,t),3,0,t,t,t,t,C.u,"Como se chama o teu neg\xf3cio?",t)},
bff(){var x,w=this,v=null,u=w.at,t=A.a12(!0,w.z,v,!1,"Cidade ou morada",v,new B.coS(w),"Onde est\xe1s?"),s=A.a2(22),r=u==null
if((r?v:u.w)!=null){x=(r?v:u.x)!=null
r=x}else r=!1
t=A.w(A.a([new B.pz("Onde est\xe1s",t,v),C.V,A.xp(s,r?new A.uk(w.gDm(),v,u.w,u.x,170,v):A.x(C.H,D.aEp,C.p,C.ah,v,v,v,170,v,v,v,v,v)),C.i9,new B.pz("Deslocas-te at\xe9",new B.Ty(D.bE6,A.ez([w.ax],y.N),2,new B.coT(w),v),v)],y.p),C.C,C.h,C.j)
return A.qS(v,"\xc0 Nossa!",!1,t,new A.nO("Continuar",w.gDm().length!==0?new B.coU(w):v,!1,v),3,1,v,v,new B.coV(w),v,C.u,"Onde trabalhas?",v)},
beS(){var x,w,v,u,t,s=this,r=null,q=C.f.B(s.y.a.a),p=s.ch,o=s.gbfB(),n=A.a([],y.s)
if(o.length!==0)n.push(o)
if(s.gDm().length!==0)n.push(B.dno(s.gDm()))
x=C.e.Y(n," ")
n=A.aX(C.y,1.5)
w=p==null
v=w?r:A.dxW(C.bh,new A.B1(p,1),r)
u=w?D.aEO:r
t=y.p
n=A.az(A.aB(A.bv(C.an,A.a([A.x(C.H,u,C.p,r,r,new A.R(C.u,v,n,r,r,r,C.ar),r,180,r,r,r,r,180),A.c9(4,A.x(C.H,H.w1,C.p,r,r,C.fu,r,44,r,r,r,r,44),r,r,r,4,r,r)],t),C.x,C.ax,r),180,180),s.gbf_(),"Escolher foto de perfil")
v=A.ee(A.a2(22),C.bb)
u=A.a([],t)
if(!w)u.push(A.Sr(A.aum(p,!1,C.bh,!1,44,44)))
else u.push(new A.ce(q.length===0?"?":q,44,r,!1,!0,r))
u.push(C.a6)
w=A.a([A.G(A.a([new A.cX(1,C.b0,A.f(q,1,C.N,r,r,C.a2,r,r),r),C.d_,A.b2(C.hZ,$.aI,r,r,18)],t),C.t,C.h,C.j,0,r)],t)
if(x.length!==0)w.push(A.f(x,1,C.N,r,r,C.J,r,r))
u.push(A.V(A.w(w,C.F,C.h,C.I),1))
n=A.w(A.a([n,C.br,A.x(r,A.G(u,C.t,C.h,C.j,0,r),C.p,r,r,new A.cw(C.u,r,r,r,v),r,r,r,C.fx,r,r,r)],t),C.t,C.h,C.I)
w=s.x
return A.qS(r,"\xc0 Nossa!",!0,n,new A.nO("Criar o meu perfil",s.ay==null?r:s.gbe_(),w,r),3,2,r,r,new B.coO(s),r,C.u,"A tua foto de perfil",r)}}
B.aEL.prototype={
b8(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=e.F($.Dj(),y.i),k=l.gu(l)
if(k==null)x=D.bB0
else{l=A.a([],y.s)
for(w=B.dVx(k),v=0;v<6;++v){u=w[v]
if(!u.c)l.push(u.a)}x=l}t=x.length
l=t===0
if(l)w="O teu perfil est\xe1 criado e completo. J\xe1 podes pedir a verifica\xe7\xe3o."
else w="O teu perfil est\xe1 criado. Completa "+(t===1?"este passo":"estes "+t+" passos")+" e pede a verifica\xe7\xe3o."
s=y.p
r=A.a([],s)
if(t>0){q=A.ee(A.a2(18),C.bb)
p=A.a([],s)
for(o=x.length,v=0;v<x.length;x.length===o||(0,A.J)(x),++v){u=x[v]
n=new A.be(C.cN,2,C.ai,-1)
p.push(new A.bI(m,40,A.G(A.a([A.x(m,m,C.p,m,m,new A.R(m,m,new A.dN(n,n,n,n),m,m,m,C.ar),m,20,m,m,m,m,20),C.af,A.f(u,m,m,m,m,C.bT,m,m)],s),C.t,C.h,C.j,0,m),m))}C.e.n(r,A.a([A.x(m,A.w(p,C.t,C.h,C.j),C.p,m,m,new A.cw(C.u,m,m,m,q),m,m,m,G.Oc,m,m,m),C.i9],s))}l=l?"Pedir a verifica\xe7\xe3o":"Completar o perfil"
r.push(new A.nO(l,new B.bLg(d),!1,m))
return A.qS(w,"\xc0 Nossa!",!0,D.aBF,A.w(r,C.C,C.h,C.I),3,2,new A.to("Preferes fazer depois?","Ir para o In\xedcio",new B.bLh(d),m),m,m,m,C.u,"J\xe1 est\xe1 quase!",m)}}
B.asL.prototype={
t(d){var x=null
return A.f(this.c.toUpperCase(),x,x,x,x,C.aI,x,x)}}
B.pz.prototype={
t(d){return A.w(A.a([new B.asL(this.c,null),C.M,this.d],y.p),C.C,C.h,C.I)}}
B.Ty.prototype={
t(d){return A.jp(new B.b9r(this))}}
var z=a.updateTypes(["E<~>()","~(c)"])
B.cU6.prototype={
$1(d){return d.length!==0},
$S:6}
B.coK.prototype={
$0(){var x,w,v=this.a,u=this.b
v.Q=u
for(u=J.ag(u),w=this.c,v=v.as;u.q();){x=u.gD(u)
if(C.e.v(w,x.b)&&v.length<3)v.push(x.a)}},
$S:0}
B.coJ.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.coZ.prototype={
$1(d){return d.b===this.a},
$S:98}
B.coY.prototype={
$0(){var x=this.a,w=x.as,v=this.b.a
if(C.e.v(w,v))C.e.M(w,v)
else if(w.length<3)w.push(v)
else x.c.O(y.q).f.a3(D.c0Q)},
$S:0}
B.coW.prototype={
$1(d){return d.a===C.e.gI(this.a.as)},
$S:98}
B.coX.prototype={
$0(){return D.bNl},
$S:1567}
B.coP.prototype={
$0(){var x=this.a
x.ay=this.b
x.ch=this.c},
$S:0}
B.coG.prototype={
$0(){return this.a.x=!0},
$S:0}
B.coH.prototype={
$1(d){return C.e.v(this.a.as,d.a)},
$S:98}
B.coI.prototype={
$0(){return this.a.x=!1},
$S:0}
B.coM.prototype={
$1(d){return this.a.p(new B.coL())},
$S:3}
B.coL.prototype={
$0(){},
$S:0}
B.coN.prototype={
$0(){return this.a.KT(1)},
$S:0}
B.coV.prototype={
$0(){return this.a.KT(0)},
$S:0}
B.coS.prototype={
$1(d){var x=this.a
return x.p(new B.coR(x,d))},
$S:137}
B.coR.prototype={
$0(){return this.a.at=this.b},
$S:0}
B.coT.prototype={
$1(d){var x=this.a
return x.p(new B.coQ(x,d))},
$S:3}
B.coQ.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.coU.prototype={
$0(){return this.a.KT(2)},
$S:0}
B.coO.prototype={
$0(){return this.a.KT(1)},
$S:0}
B.bLg.prototype={
$0(){return A.ad(this.a).bQ(0,"/partner-home",null)},
$S:0}
B.bLh.prototype={
$0(){return A.ad(this.a).bQ(0,"/partner-home",null)},
$S:0}
B.b9r.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null,p=this.a,o=p.e,n=(e.b-8*(o-1))/o
o=A.a([],y.p)
for(x=p.c,w=x.length,v=p.d,u=0;u<x.length;x.length===w||(0,A.J)(x),++u){t=x[u]
s=v.v(0,t)?C.y:C.u
r=v.v(0,t)?C.u:C.y
o.push(new A.bI(n,q,new A.fF(A.eV(C.H,A.f(t,1,C.N,q,q,new A.O(!0,r,q,q,q,q,14,C.D,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),C.a4,q),q,C.aL,new A.cw(s,q,q,q,C.pd),C.cf,q,44,q,C.kV,q),new B.b9q(p,t),t,q),q))}return A.ex(C.bq,o,C.p,C.bA,8,8)},
$S:208}
B.b9q.prototype={
$0(){return this.a.r.$1(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_0u,w=a._instance_1u
var v
x(v=B.ahm.prototype,"gb8Q","Tq",0)
w(v,"gbmK","bmL",1)
x(v,"gbf_","KY",0)
x(v,"gbe_","rL",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bA,[B.cU6,B.coZ,B.coW,B.coH,B.coM,B.coS,B.coT])
w(B.Bh,A.dH)
w(B.ahm,A.dB)
x(A.bQ,[B.coK,B.coJ,B.coY,B.coX,B.coP,B.coG,B.coI,B.coL,B.coN,B.coV,B.coR,B.coQ,B.coU,B.coO,B.bLg,B.bLh,B.b9q])
w(B.aEL,A.eT)
x(A.F,[B.asL,B.pz,B.Ty])
w(B.b9r,A.cC)})()
A.bD(b.typeUniverse,JSON.parse('{"Bh":{"I":[],"e":[],"h":[]},"ahm":{"Z":["Bh"]},"aEL":{"I":[],"e":[],"h":[]},"asL":{"F":[],"e":[],"h":[]},"pz":{"F":[],"e":[],"h":[]},"Ty":{"F":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.D
return{i:x("au<yl?>"),A:x("pm"),D:x("cM"),M:x("e5<c>"),S:x("r<lt>"),s:x("r<c>"),p:x("r<e>"),r:x("pP"),N:x("c"),U:x("a6<c>"),q:x("di"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aBF=new A.As(C.fV,200,null)
D.aEp=new A.aY(C.f9,32,C.Z,null,null,null)
D.aEO=new A.aY(C.iC,40,C.Z,null,null,null)
D.bB0=x(["Fotos do teu trabalho","Pre\xe7os","Dados banc\xe1rios"],y.s)
D.bE6=x(["10 km","25 km","50 km","Todo o pa\xeds"],y.s)
D.bNl=new A.ie("","","")
D.bJG={Maia:0,Amadora:1,"Figueira da Foz":2,"P\xf3voa de Varzim":3,"Covilh\xe3":4,Guarda:5,"Nazar\xe9":6,Ericeira:7,Madeira:8,Trofa:9,"Lourinh\xe3":10,Batalha:11,"Goleg\xe3":12}
D.bXq=new A.e5(D.bJG,13,y.M)
D.bK0={Porto:0,Funchal:1,Algarve:2,Cartaxo:3,Entroncamento:4,Montijo:5,Seixal:6,Barreiro:7}
D.bXr=new A.e5(D.bK0,8,y.M)
D.bJP={"A\xe7ores":0}
D.bXY=new A.e5(D.bJP,1,y.M)
D.c_c=new A.l4(null,148,20,C.hk,0,null)
D.cep=new A.C("Escolhe at\xe9 3.",null,null,null,null,null,null,null,null,null)
D.c0Q=new A.bJ(D.cep,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)
D.cba=new A.C("N\xe3o foi poss\xedvel criar o perfil. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.c0Y=new A.bJ(D.cba,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)
D.cov=new B.aEL(null)})()};
(a=>{a["dWPqeL4IGI68wrUAY7MknVk1TU8="]=a.current})($__dart_deferred_initializers__);