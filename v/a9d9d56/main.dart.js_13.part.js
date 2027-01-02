((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dD3(d){if(D.c0_.v(0,d))return"no "+d
if(D.c_Z.v(0,d))return"na "+d
if(D.c0w.v(0,d))return"nos "+d
return"em "+d},
ebe(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j="P\xf4r",i="Feito"
if(d.z)x="em todo o pa\xeds"
else{w=A.a([],y.s)
v=d.x
if(v.length!==0)w.push(B.dD3(v))
v=d.y
if(v!=null)w.push("at\xe9 "+A.o(v)+" km")
x=C.e.Z(w,", ")}w=d.Q
u=w.length===0?"":C.e.gI(w)
w=d.c
v=d.a
t=v?new A.a3(A.a([u,x],y.s),new B.d6Y(),y.U).Z(0," "):"O nome, o que fazes e onde"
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
return A.a([new A.lO("Nome, categoria e zona",t,v,j,C.zp),new A.lO("Foto de perfil",r,s,j,C.a4t),new A.lO("Fotos do teu trabalho",w,q,"Juntar",C.a4u),new A.lO("Descri\xe7\xe3o",o,p,j,C.zp),new A.lO("Pre\xe7os",m,n,j,C.Ik),new A.lO("Dados banc\xe1rios",k,l,j,C.Il)],y.S)},
d6Y:function d6Y(){},
dum(d){return new B.Cq(d,null)},
Cq:function Cq(d,e){this.d=d
this.a=e},
ak6:function ak6(d,e,f,g){var _=this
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
cyK:function cyK(d,e,f){this.a=d
this.b=e
this.c=f},
cyJ:function cyJ(d,e){this.a=d
this.b=e},
cyZ:function cyZ(d){this.a=d},
cyY:function cyY(d,e){this.a=d
this.b=e},
cyW:function cyW(d){this.a=d},
cyX:function cyX(){},
cyP:function cyP(d,e,f){this.a=d
this.b=e
this.c=f},
cyG:function cyG(d){this.a=d},
cyH:function cyH(d){this.a=d},
cyI:function cyI(d){this.a=d},
cyM:function cyM(d){this.a=d},
cyL:function cyL(){},
cyN:function cyN(d){this.a=d},
cyV:function cyV(d){this.a=d},
cyS:function cyS(d){this.a=d},
cyR:function cyR(d,e){this.a=d
this.b=e},
cyT:function cyT(d){this.a=d},
cyQ:function cyQ(d,e){this.a=d
this.b=e},
cyU:function cyU(d){this.a=d},
cyO:function cyO(d){this.a=d},
aIx:function aIx(d){this.a=d},
bSg:function bSg(d){this.a=d},
bSh:function bSh(d){this.a=d},
aw7:function aw7(d,e){this.c=d
this.a=e},
qd:function qd(d,e,f){this.c=d
this.d=e
this.a=f},
Vd:function Vd(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.r=g
_.a=h},
beu:function beu(d){this.a=d},
bet:function bet(d,e){this.a=d
this.b=e}},D,E,F,G,H
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[495]
E=c[445]
F=c[170]
G=c[496]
H=c[491]
B.Cq.prototype={
P(){var x=$.ae()
return new B.ak6(new A.aO(C.aw,x),new A.aO(C.aw,x),E.Yz,A.a([],y.s))}}
B.ak6.prototype={
ac(){var x,w,v,u=this
u.an()
x=u.gN().X(0,$.bb(),y.D).b
w=x==null
v=w?null:x.r
u.w=v===!0?3:C.k.a7(u.a.d,0,3)
v=w?null:x.x
if(v==null)v=""
u.y.sbu(0,v)
if(!w&&J.dV(x.as))u.z.sbu(0,J.fq(x.as))
A.jF(u.gbeO(),y.H)},
Va(){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Va=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=s.gN()
x=7
return A.d(p.X(0,$.tR().gaZ(),y.r).PQ(),$async$Va)
case 7:r=e
if(s.c==null){x=1
break}p=p.X(0,$.bb(),y.D).b
o=p==null?null:p.Q
q=o==null?C.ae:o
s.m(new B.cyK(s,r,q))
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
return A.m($async$Va,w)},
q(){var x=this.y,w=$.ae()
x.a_$=w
x.W$=0
x=this.z
x.a_$=w
x.W$=0
this.a8()},
Mf(d){return this.m(new B.cyJ(this,d))},
bug(d){this.m(new B.cyY(this,J.dgh(this.Q,new B.cyZ(d))))},
gbmJ(){if(this.as.length===0)return""
return J.dgi(this.Q,new B.cyW(this),new B.cyX()).b},
gEb(){var x,w=this.at
if(w!=null){x=w.f
return x.length!==0?x:w.a}return C.f.C(this.z.a.a)},
Ml(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Ml=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(new A.ml().q9(C.fA),$async$Ml)
case 3:s=e
if(s==null){x=1
break}x=4
return A.d(s.jO(),$async$Ml)
case 4:t=e
if(u.c==null){x=1
break}u.m(new B.cyP(u,s,t))
case 1:return A.l(v,w)}})
return A.m($async$Ml,w)},
te(){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$te=A.j(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:d=r.ay
if(d==null){x=1
break}r.m(new B.cyG(r))
u=4
i=r.gN()
h=$.bb()
q=i.X(0,h.gaZ(),y.A)
x=q.x!=null?7:8
break
case 7:x=9
return A.d(q.pG(),$async$te)
case 9:case 8:p=C.f.C(r.y.a.a)
o=i.X(0,$.tR().gaZ(),y.r)
g=y.D
f=i.X(0,h,g).b
f=f==null?null:f.b
x=C.f.C(f==null?"":f).length===0?10:11
break
case 10:x=12
return A.d(q.IB(p),$async$te)
case 12:case 11:f=J.dm(r.Q,new B.cyH(r))
f=A.W(f,f.$ti.i("D.E"))
x=13
return A.d(o.zv(f),$async$te)
case 13:x=14
return A.d(o.ze(d),$async$te)
case 14:n=r.ax==="Todo o pa\xeds"
m=A.a([],y.s)
if(r.gEb().length!==0)J.b4(m,r.gEb())
f=n?null:A.e2(C.e.gI(r.ax.split(" ")),null)
x=15
return A.d(o.bNV(p,f,m,n),$async$te)
case 15:g=i.X(0,h,g).b
l=g==null?null:g.a
k=r.at
x=l!=null&&k!=null?16:17
break
case 16:u=19
x=22
return A.d(F.b1z(l,k.aIm()),$async$te)
case 22:i.aa($.b2y())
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
return A.d(q.Zf(),$async$te)
case 23:i.aa($.Et())
if(r.c!=null)r.Mf(3)
s.push(6)
x=5
break
case 4:u=3
a1=t.pop()
m=A.aa(a1)
if(m instanceof A.x7){j=m
m=r.c
if(m!=null)m.S(y.q).f.a2(A.c3(null,null,null,null,null,C.y,null,A.f(j.a,null,null,null,null,null,null,null),null,C.W,null,null,null,null,null,null,null,null,null,null))}else{m=r.c
if(m!=null)m.S(y.q).f.a2(D.c4y)}s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.m(new B.cyI(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$te,w)},
t(d){var x,w=this,v=w.w
v===$&&A.b()
switch(v){case 0:x=w.bkZ()
break
case 1:x=w.bmk()
break
case 2:x=w.blT()
break
default:x=D.ctH
break}return new A.tl(v,v,x,null)},
bkZ(){var x,w,v,u=this,t=null,s=u.y,r=C.f.C(s.a.a).length!==0&&u.as.length!==0,q=A.aM(y.N)
for(x=J.ab(u.Q),w=u.as;x.p();){v=x.gB(x)
if(C.e.v(w,v.a))q.D(0,v.b)}s=A.yM(t,!1,s,t,"O nome que os clientes veem",t,!1,t,new B.cyM(u),t,t)
if(J.dr(u.Q))q=D.c2M
else{x=A.a([],y.s)
for(w=J.ab(u.Q);w.p();)x.push(w.gB(w).b)
q=new B.Vd(x,q,3,u.gbuf(),t)}q=A.x(A.a([new B.qd("Nome do neg\xf3cio",s,t),C.hr,new B.qd("O que fazes (at\xe9 3)",q,t)],y.p),C.C,C.h,C.i)
return A.rD(t,"\xc0 Nossa!",!1,q,new A.og("Continuar",r?new B.cyN(u):t,!1,t),3,0,t,t,t,t,C.u,"Como se chama o teu neg\xf3cio?",t)},
bmk(){var x,w=this,v=null,u=w.at,t=A.a33(!0,w.z,v,!1,"Cidade ou morada",v,new B.cyS(w),"Onde est\xe1s?"),s=A.X(22),r=u==null
if((r?v:u.w)!=null){x=(r?v:u.x)!=null
r=x}else r=!1
t=A.x(A.a([new B.qd("Onde est\xe1s",t,v),C.R,A.B7(s,r?new A.vi(w.gEb(),v,u.w,u.x,170,v):A.v(C.E,D.aGD,C.m,C.ab,v,v,v,170,v,v,v,v,v)),C.hr,new B.qd("Deslocas-te at\xe9",new B.Vd(D.bGM,A.eF([w.ax],y.N),2,new B.cyT(w),v),v)],y.p),C.C,C.h,C.i)
return A.rD(v,"\xc0 Nossa!",!1,t,new A.og("Continuar",w.gEb().length!==0?new B.cyU(w):v,!1,v),3,1,v,v,new B.cyV(w),v,C.u,"Onde trabalhas?",v)},
blT(){var x,w,v,u,t,s=this,r=null,q=C.f.C(s.y.a.a),p=s.ch,o=s.gbmJ(),n=A.a([],y.s)
if(o.length!==0)n.push(o)
if(s.gEb().length!==0)n.push(B.dD3(s.gEb()))
x=C.e.Z(n," ")
n=A.aX(C.z,C.K,1.5)
w=p==null
v=w?r:A.dO_(C.ba,new A.Ca(p,1),r)
u=w?D.aH0:r
t=y.p
n=A.as(A.aA(A.bn(C.aj,A.a([A.v(C.E,u,C.m,r,r,new A.L(C.u,v,n,r,r,r,C.as),r,180,r,r,r,r,180),A.bQ(4,A.v(C.E,H.FN,C.m,r,r,C.hC,r,44,r,r,r,r,44),r,r,r,4,r,r)],t),C.y,C.aq,r),180,180),s.gbm1(),"Escolher foto de perfil")
v=A.ej(A.X(22),C.b9)
u=A.a([],t)
if(!w)u.push(A.a4l(A.axI(p,!1,C.ba,!1,44,44)))
else u.push(new A.cn(q.length===0?"?":q,44,r,!1,!0,r))
u.push(C.a3)
w=A.a([A.z(A.a([new A.cM(1,C.aT,A.f(q,1,C.N,r,r,C.Q,r,r),r),C.cf,A.b3(C.ik,$.aL,r,r,18)],t),C.r,C.h,C.i,0,r)],t)
if(x.length!==0)w.push(A.f(x,1,C.N,r,r,C.G,r,r))
u.push(A.T(A.x(w,C.A,C.h,C.I),1))
n=A.x(A.a([n,C.bs,A.v(r,A.z(u,C.r,C.h,C.i,0,r),C.m,r,r,new A.cH(C.u,r,r,r,v),r,r,r,C.dJ,r,r,r)],t),C.r,C.h,C.I)
w=s.x
return A.rD(r,"\xc0 Nossa!",!0,n,new A.og("Criar o meu perfil",s.ay==null?r:s.gbkY(),w,r),3,2,r,r,new B.cyO(s),r,C.u,"A tua foto de perfil",r)}}
B.aIx.prototype={
b8(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=e.E($.Et(),y.i),k=l.gu(l)
if(k==null)x=D.bDE
else{l=A.a([],y.s)
for(w=B.ebe(k),v=0;v<6;++v){u=w[v]
if(!u.c)l.push(u.a)}x=l}t=x.length
l=t===0
if(l)w="O teu perfil est\xe1 criado e completo. J\xe1 podes pedir a verifica\xe7\xe3o."
else w="O teu perfil est\xe1 criado. Completa "+(t===1?"este passo":"estes "+t+" passos")+" e pede a verifica\xe7\xe3o."
s=y.p
r=A.a([],s)
if(t>0){q=A.ej(A.X(18),C.b9)
p=A.a([],s)
for(o=x.length,v=0;v<x.length;x.length===o||(0,A.G)(x),++v){u=x[v]
n=new A.be(C.cm,2,C.K,-1)
p.push(new A.bH(m,40,A.z(A.a([A.v(m,m,C.m,m,m,new A.L(m,m,new A.dz(n,n,n,n),m,m,m,C.as),m,20,m,m,m,m,20),C.af,A.f(u,m,m,m,m,C.bX,m,m)],s),C.r,C.h,C.i,0,m),m))}C.e.n(r,A.a([A.v(m,A.x(p,C.r,C.h,C.i),C.m,m,m,new A.cH(C.u,m,m,m,q),m,m,m,G.PI,m,m,m),C.hr],s))}l=l?"Pedir a verifica\xe7\xe3o":"Completar o perfil"
r.push(new A.og(l,new B.bSg(d),!1,m))
return A.rD(w,"\xc0 Nossa!",!0,D.aDR,A.x(r,C.C,C.h,C.I),3,2,new A.uk("Preferes fazer depois?","Ir para o In\xedcio",new B.bSh(d),m),m,m,m,C.u,"J\xe1 est\xe1 quase!",m)}}
B.aw7.prototype={
t(d){var x=null
return A.f(this.c.toUpperCase(),x,x,x,x,C.aA,x,x)}}
B.qd.prototype={
t(d){return A.x(A.a([new B.aw7(this.c,null),C.O,this.d],y.p),C.C,C.h,C.I)}}
B.Vd.prototype={
t(d){return A.jl(new B.beu(this))}}
var z=a.updateTypes(["E<~>()","~(c)"])
B.d6Y.prototype={
$1(d){return d.length!==0},
$S:6}
B.cyK.prototype={
$0(){var x,w,v=this.a,u=this.b
v.Q=u
for(u=J.ab(u),w=this.c,v=v.as;u.p();){x=u.gB(u)
if(C.e.v(w,x.b)&&v.length<3)v.push(x.a)}},
$S:0}
B.cyJ.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.cyZ.prototype={
$1(d){return d.b===this.a},
$S:103}
B.cyY.prototype={
$0(){var x=this.a,w=x.as,v=this.b.a
if(C.e.v(w,v))C.e.K(w,v)
else if(w.length<3)w.push(v)
else x.c.S(y.q).f.a2(D.c4q)},
$S:0}
B.cyW.prototype={
$1(d){return d.a===C.e.gI(this.a.as)},
$S:103}
B.cyX.prototype={
$0(){return D.bQJ},
$S:1617}
B.cyP.prototype={
$0(){var x=this.a
x.ay=this.b
x.ch=this.c},
$S:0}
B.cyG.prototype={
$0(){return this.a.x=!0},
$S:0}
B.cyH.prototype={
$1(d){return C.e.v(this.a.as,d.a)},
$S:103}
B.cyI.prototype={
$0(){return this.a.x=!1},
$S:0}
B.cyM.prototype={
$1(d){return this.a.m(new B.cyL())},
$S:3}
B.cyL.prototype={
$0(){},
$S:0}
B.cyN.prototype={
$0(){return this.a.Mf(1)},
$S:0}
B.cyV.prototype={
$0(){return this.a.Mf(0)},
$S:0}
B.cyS.prototype={
$1(d){var x=this.a
return x.m(new B.cyR(x,d))},
$S:168}
B.cyR.prototype={
$0(){return this.a.at=this.b},
$S:0}
B.cyT.prototype={
$1(d){var x=this.a
return x.m(new B.cyQ(x,d))},
$S:3}
B.cyQ.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.cyU.prototype={
$0(){return this.a.Mf(2)},
$S:0}
B.cyO.prototype={
$0(){return this.a.Mf(1)},
$S:0}
B.bSg.prototype={
$0(){return A.ac(this.a).bO(0,"/partner-home",null)},
$S:0}
B.bSh.prototype={
$0(){return A.ac(this.a).bO(0,"/partner-home",null)},
$S:0}
B.beu.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null,p=this.a,o=p.e,n=(e.b-8*(o-1))/o
o=A.a([],y.p)
for(x=p.c,w=x.length,v=p.d,u=0;u<x.length;x.length===w||(0,A.G)(x),++u){t=x[u]
s=v.v(0,t)?C.z:C.u
r=v.v(0,t)?C.u:C.z
o.push(new A.bH(n,q,new A.eH(A.en(C.E,A.f(t,1,C.N,q,q,new A.Q(!0,r,q,q,q,q,14,C.B,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),C.a5,q),q,C.aH,new A.cH(s,q,q,q,C.q4),C.c8,q,44,q,C.lj,q),new B.bet(p,t),t,q),q))}return A.eE(C.br,o,C.m,C.bF,8,8)},
$S:241}
B.bet.prototype={
$0(){return this.a.r.$1(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_0u,w=a._instance_1u
var v
x(v=B.ak6.prototype,"gbeO","Va",0)
w(v,"gbuf","bug",1)
x(v,"gbm1","Ml",0)
x(v,"gbkY","te",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bs,[B.d6Y,B.cyZ,B.cyW,B.cyH,B.cyM,B.cyS,B.cyT])
w(B.Cq,A.dG)
w(B.ak6,A.dA)
x(A.bM,[B.cyK,B.cyJ,B.cyY,B.cyX,B.cyP,B.cyG,B.cyI,B.cyL,B.cyN,B.cyV,B.cyR,B.cyQ,B.cyU,B.cyO,B.bSg,B.bSh,B.bet])
w(B.aIx,A.ev)
x(A.F,[B.aw7,B.qd,B.Vd])
w(B.beu,A.ci)})()
A.bt(b.typeUniverse,JSON.parse('{"Cq":{"K":[],"e":[],"h":[]},"ak6":{"a1":["Cq"]},"aIx":{"K":[],"e":[],"h":[]},"aw7":{"F":[],"e":[],"h":[]},"qd":{"F":[],"e":[],"h":[]},"Vd":{"F":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.B
return{i:x("ar<zr?>"),A:x("oT"),D:x("cI"),M:x("e9<c>"),S:x("p<lO>"),s:x("p<c>"),p:x("p<e>"),r:x("qx"),N:x("c"),U:x("a3<c>"),q:x("dh"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aDR=new A.BA(C.fT,200,null)
D.aGD=new A.b0(C.fy,32,C.a1,null,null,null)
D.aH0=new A.b0(C.ij,40,C.a1,null,null,null)
D.bDE=x(["Fotos do teu trabalho","Pre\xe7os","Dados banc\xe1rios"],y.s)
D.bGM=x(["10 km","25 km","50 km","Todo o pa\xeds"],y.s)
D.bQJ=new A.is("","","")
D.bME={Maia:0,Amadora:1,"Figueira da Foz":2,"P\xf3voa de Varzim":3,"Covilh\xe3":4,Guarda:5,"Nazar\xe9":6,Ericeira:7,Madeira:8,Trofa:9,"Lourinh\xe3":10,Batalha:11,"Goleg\xe3":12}
D.c_Z=new A.e9(D.bME,13,y.M)
D.bN_={Porto:0,Funchal:1,Algarve:2,Cartaxo:3,Entroncamento:4,Montijo:5,Seixal:6,Barreiro:7}
D.c0_=new A.e9(D.bN_,8,y.M)
D.bMN={"A\xe7ores":0}
D.c0w=new A.e9(D.bMN,1,y.M)
D.c2M=new A.ls(null,148,20,C.hG,0,null)
D.ciK=new A.A("Escolhe at\xe9 3.",null,null,null,null,null,null,null,null,null)
D.c4q=new A.bL(D.ciK,null,null,null,null,null,null,null,null,null,null,null,null,C.W,!1,null,null,null,C.y,null)
D.cfd=new A.A("N\xe3o foi poss\xedvel criar o perfil. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.c4y=new A.bL(D.cfd,null,null,null,null,null,null,null,null,null,null,null,null,C.W,!1,null,null,null,C.y,null)
D.ctH=new B.aIx(null)})()};
(a=>{a["J0uKzsr95yNINJ5Ry5AeXyD0rFs="]=a.current})($__dart_deferred_initializers__);