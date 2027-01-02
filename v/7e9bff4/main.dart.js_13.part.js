((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dDa(d){if(D.c_X.v(0,d))return"no "+d
if(D.c_W.v(0,d))return"na "+d
if(D.c0t.v(0,d))return"nos "+d
return"em "+d},
ebl(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j="P\xf4r",i="Feito"
if(d.z)x="em todo o pa\xeds"
else{w=A.a([],y.s)
v=d.x
if(v.length!==0)w.push(B.dDa(v))
v=d.y
if(v!=null)w.push("at\xe9 "+A.o(v)+" km")
x=C.e.Z(w,", ")}w=d.Q
u=w.length===0?"":C.e.gI(w)
w=d.c
v=d.a
t=v?new A.a3(A.a([u,x],y.s),new B.d74(),y.U).Z(0," "):"O nome, o que fazes e onde"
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
return A.a([new A.lO("Nome, categoria e zona",t,v,j,C.zo),new A.lO("Foto de perfil",r,s,j,C.a4u),new A.lO("Fotos do teu trabalho",w,q,"Juntar",C.a4v),new A.lO("Descri\xe7\xe3o",o,p,j,C.zo),new A.lO("Pre\xe7os",m,n,j,C.Ii),new A.lO("Dados banc\xe1rios",k,l,j,C.Ij)],y.S)},
d74:function d74(){},
duu(d){return new B.Cq(d,null)},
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
cyR:function cyR(d,e,f){this.a=d
this.b=e
this.c=f},
cyQ:function cyQ(d,e){this.a=d
this.b=e},
cz5:function cz5(d){this.a=d},
cz4:function cz4(d,e){this.a=d
this.b=e},
cz2:function cz2(d){this.a=d},
cz3:function cz3(){},
cyW:function cyW(d,e,f){this.a=d
this.b=e
this.c=f},
cyN:function cyN(d){this.a=d},
cyO:function cyO(d){this.a=d},
cyP:function cyP(d){this.a=d},
cyT:function cyT(d){this.a=d},
cyS:function cyS(){},
cyU:function cyU(d){this.a=d},
cz1:function cz1(d){this.a=d},
cyZ:function cyZ(d){this.a=d},
cyY:function cyY(d,e){this.a=d
this.b=e},
cz_:function cz_(d){this.a=d},
cyX:function cyX(d,e){this.a=d
this.b=e},
cz0:function cz0(d){this.a=d},
cyV:function cyV(d){this.a=d},
aIy:function aIy(d){this.a=d},
bSj:function bSj(d){this.a=d},
bSk:function bSk(d){this.a=d},
aw8:function aw8(d,e){this.c=d
this.a=e},
qc:function qc(d,e,f){this.c=d
this.d=e
this.a=f},
Ve:function Ve(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.r=g
_.a=h},
bew:function bew(d){this.a=d},
bev:function bev(d,e){this.a=d
this.b=e}},D,E,F,G,H
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[496]
E=c[445]
F=c[170]
G=c[497]
H=c[492]
B.Cq.prototype={
P(){var x=$.ae()
return new B.ak6(new A.aO(C.aw,x),new A.aO(C.aw,x),E.YA,A.a([],y.s))}}
B.ak6.prototype={
ac(){var x,w,v,u=this
u.an()
x=u.gN().W(0,$.bb(),y.D).b
w=x==null
v=w?null:x.r
u.w=v===!0?3:C.k.a7(u.a.d,0,3)
v=w?null:x.x
if(v==null)v=""
u.y.sbu(0,v)
if(!w&&J.dV(x.as))u.z.sbu(0,J.fq(x.as))
A.jG(u.gbeQ(),y.H)},
Va(){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Va=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=s.gN()
x=7
return A.d(p.W(0,$.tR().gaZ(),y.r).PQ(),$async$Va)
case 7:r=e
if(s.c==null){x=1
break}p=p.W(0,$.bb(),y.D).b
o=p==null?null:p.Q
q=o==null?C.ae:o
s.m(new B.cyR(s,r,q))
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
x.X$=0
x=this.z
x.a_$=w
x.X$=0
this.a8()},
Mf(d){return this.m(new B.cyQ(this,d))},
bui(d){this.m(new B.cz4(this,J.dgn(this.Q,new B.cz5(d))))},
gbmL(){if(this.as.length===0)return""
return J.dgo(this.Q,new B.cz2(this),new B.cz3()).b},
gEb(){var x,w=this.at
if(w!=null){x=w.f
return x.length!==0?x:w.a}return C.f.C(this.z.a.a)},
Ml(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Ml=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(new A.ml().q9(C.fB),$async$Ml)
case 3:s=e
if(s==null){x=1
break}x=4
return A.d(s.jO(),$async$Ml)
case 4:t=e
if(u.c==null){x=1
break}u.m(new B.cyW(u,s,t))
case 1:return A.l(v,w)}})
return A.m($async$Ml,w)},
te(){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$te=A.j(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:d=r.ay
if(d==null){x=1
break}r.m(new B.cyN(r))
u=4
i=r.gN()
h=$.bb()
q=i.W(0,h.gaZ(),y.A)
x=q.x!=null?7:8
break
case 7:x=9
return A.d(q.pG(),$async$te)
case 9:case 8:p=C.f.C(r.y.a.a)
o=i.W(0,$.tR().gaZ(),y.r)
g=y.D
f=i.W(0,h,g).b
f=f==null?null:f.b
x=C.f.C(f==null?"":f).length===0?10:11
break
case 10:x=12
return A.d(q.IB(p),$async$te)
case 12:case 11:f=J.dm(r.Q,new B.cyO(r))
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
return A.d(o.bNX(p,f,m,n),$async$te)
case 15:g=i.W(0,h,g).b
l=g==null?null:g.a
k=r.at
x=l!=null&&k!=null?16:17
break
case 16:u=19
x=22
return A.d(F.b1A(l,k.aIn()),$async$te)
case 22:i.aa($.b2z())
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
if(m!=null)m.S(y.q).f.a2(D.c4u)}s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.m(new B.cyP(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$te,w)},
t(d){var x,w=this,v=w.w
v===$&&A.b()
switch(v){case 0:x=w.bl0()
break
case 1:x=w.bmm()
break
case 2:x=w.blV()
break
default:x=D.ctC
break}return new A.tl(v,v,x,null)},
bl0(){var x,w,v,u=this,t=null,s=u.y,r=C.f.C(s.a.a).length!==0&&u.as.length!==0,q=A.aM(y.N)
for(x=J.ab(u.Q),w=u.as;x.p();){v=x.gB(x)
if(C.e.v(w,v.a))q.D(0,v.b)}s=A.yM(t,!1,s,t,"O nome que os clientes veem",t,!1,t,new B.cyT(u),t,t)
if(J.ds(u.Q))q=D.c2I
else{x=A.a([],y.s)
for(w=J.ab(u.Q);w.p();)x.push(w.gB(w).b)
q=new B.Ve(x,q,3,u.gbuh(),t)}q=A.x(A.a([new B.qc("Nome do neg\xf3cio",s,t),C.hs,new B.qc("O que fazes (at\xe9 3)",q,t)],y.p),C.C,C.h,C.i)
return A.rE(t,"\xc0 Nossa!",!1,q,new A.og("Continuar",r?new B.cyU(u):t,!1,t),3,0,t,t,t,t,C.u,"Como se chama o teu neg\xf3cio?",t)},
bmm(){var x,w=this,v=null,u=w.at,t=A.a33(!0,w.z,v,!1,"Cidade ou morada",v,new B.cyZ(w),"Onde est\xe1s?"),s=A.X(22),r=u==null
if((r?v:u.w)!=null){x=(r?v:u.x)!=null
r=x}else r=!1
t=A.x(A.a([new B.qc("Onde est\xe1s",t,v),C.R,A.B7(s,r?new A.vi(w.gEb(),v,u.w,u.x,170,v):A.v(C.E,D.aGz,C.m,C.ab,v,v,v,170,v,v,v,v,v)),C.hs,new B.qc("Deslocas-te at\xe9",new B.Ve(D.bGJ,A.eG([w.ax],y.N),2,new B.cz_(w),v),v)],y.p),C.C,C.h,C.i)
return A.rE(v,"\xc0 Nossa!",!1,t,new A.og("Continuar",w.gEb().length!==0?new B.cz0(w):v,!1,v),3,1,v,v,new B.cz1(w),v,C.u,"Onde trabalhas?",v)},
blV(){var x,w,v,u,t,s=this,r=null,q=C.f.C(s.y.a.a),p=s.ch,o=s.gbmL(),n=A.a([],y.s)
if(o.length!==0)n.push(o)
if(s.gEb().length!==0)n.push(B.dDa(s.gEb()))
x=C.e.Z(n," ")
n=A.aX(C.z,C.K,1.5)
w=p==null
v=w?r:A.dO6(C.ba,new A.Ca(p,1),r)
u=w?D.aGX:r
t=y.p
n=A.as(A.aA(A.bn(C.aj,A.a([A.v(C.E,u,C.m,r,r,new A.L(C.u,v,n,r,r,r,C.as),r,180,r,r,r,r,180),A.bO(4,A.v(C.E,H.FM,C.m,r,r,C.iH,r,44,r,r,r,r,44),r,r,r,4,r,r)],t),C.y,C.aq,r),180,180),s.gbm3(),"Escolher foto de perfil")
v=A.ek(A.X(22),C.b7)
u=A.a([],t)
if(!w)u.push(A.a4l(A.axJ(p,!1,C.ba,!1,44,44)))
else u.push(new A.cn(q.length===0?"?":q,44,r,!1,!0,r))
u.push(C.a3)
w=A.a([A.z(A.a([new A.cJ(1,C.aR,A.f(q,1,C.N,r,r,C.Q,r,r),r),C.cb,A.b3(C.ij,$.aL,r,r,18)],t),C.r,r,C.h,C.i,0,r)],t)
if(x.length!==0)w.push(A.f(x,1,C.N,r,r,C.G,r,r))
u.push(A.T(A.x(w,C.A,C.h,C.I),1))
n=A.x(A.a([n,C.bs,A.v(r,A.z(u,C.r,r,C.h,C.i,0,r),C.m,r,r,new A.cH(C.u,r,r,r,v),r,r,r,C.dJ,r,r,r)],t),C.r,C.h,C.I)
w=s.x
return A.rE(r,"\xc0 Nossa!",!0,n,new A.og("Criar o meu perfil",s.ay==null?r:s.gbl_(),w,r),3,2,r,r,new B.cyV(s),r,C.u,"A tua foto de perfil",r)}}
B.aIy.prototype={
b8(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=e.E($.Et(),y.i),k=l.gu(l)
if(k==null)x=D.bDB
else{l=A.a([],y.s)
for(w=B.ebl(k),v=0;v<6;++v){u=w[v]
if(!u.c)l.push(u.a)}x=l}t=x.length
l=t===0
if(l)w="O teu perfil est\xe1 criado e completo. J\xe1 podes pedir a verifica\xe7\xe3o."
else w="O teu perfil est\xe1 criado. Completa "+(t===1?"este passo":"estes "+t+" passos")+" e pede a verifica\xe7\xe3o."
s=y.p
r=A.a([],s)
if(t>0){q=A.ek(A.X(18),C.b7)
p=A.a([],s)
for(o=x.length,v=0;v<x.length;x.length===o||(0,A.G)(x),++v){u=x[v]
n=new A.be(C.co,2,C.K,-1)
p.push(new A.bF(m,40,A.z(A.a([A.v(m,m,C.m,m,m,new A.L(m,m,new A.dz(n,n,n,n),m,m,m,C.as),m,20,m,m,m,m,20),C.af,A.f(u,m,m,m,m,C.bX,m,m)],s),C.r,m,C.h,C.i,0,m),m))}C.e.n(r,A.a([A.v(m,A.x(p,C.r,C.h,C.i),C.m,m,m,new A.cH(C.u,m,m,m,q),m,m,m,G.PH,m,m,m),C.hs],s))}l=l?"Pedir a verifica\xe7\xe3o":"Completar o perfil"
r.push(new A.og(l,new B.bSj(d),!1,m))
return A.rE(w,"\xc0 Nossa!",!0,D.aDR,A.x(r,C.C,C.h,C.I),3,2,new A.uk("Preferes fazer depois?","Ir para o In\xedcio",new B.bSk(d),m),m,m,m,C.u,"J\xe1 est\xe1 quase!",m)}}
B.aw8.prototype={
t(d){var x=null
return A.f(this.c.toUpperCase(),x,x,x,x,C.aA,x,x)}}
B.qc.prototype={
t(d){return A.x(A.a([new B.aw8(this.c,null),C.O,this.d],y.p),C.C,C.h,C.I)}}
B.Ve.prototype={
t(d){return A.jm(new B.bew(this))}}
var z=a.updateTypes(["E<~>()","~(c)"])
B.d74.prototype={
$1(d){return d.length!==0},
$S:5}
B.cyR.prototype={
$0(){var x,w,v=this.a,u=this.b
v.Q=u
for(u=J.ab(u),w=this.c,v=v.as;u.p();){x=u.gB(u)
if(C.e.v(w,x.b)&&v.length<3)v.push(x.a)}},
$S:0}
B.cyQ.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.cz5.prototype={
$1(d){return d.b===this.a},
$S:98}
B.cz4.prototype={
$0(){var x=this.a,w=x.as,v=this.b.a
if(C.e.v(w,v))C.e.K(w,v)
else if(w.length<3)w.push(v)
else x.c.S(y.q).f.a2(D.c4m)},
$S:0}
B.cz2.prototype={
$1(d){return d.a===C.e.gI(this.a.as)},
$S:98}
B.cz3.prototype={
$0(){return D.bQG},
$S:1619}
B.cyW.prototype={
$0(){var x=this.a
x.ay=this.b
x.ch=this.c},
$S:0}
B.cyN.prototype={
$0(){return this.a.x=!0},
$S:0}
B.cyO.prototype={
$1(d){return C.e.v(this.a.as,d.a)},
$S:98}
B.cyP.prototype={
$0(){return this.a.x=!1},
$S:0}
B.cyT.prototype={
$1(d){return this.a.m(new B.cyS())},
$S:3}
B.cyS.prototype={
$0(){},
$S:0}
B.cyU.prototype={
$0(){return this.a.Mf(1)},
$S:0}
B.cz1.prototype={
$0(){return this.a.Mf(0)},
$S:0}
B.cyZ.prototype={
$1(d){var x=this.a
return x.m(new B.cyY(x,d))},
$S:145}
B.cyY.prototype={
$0(){return this.a.at=this.b},
$S:0}
B.cz_.prototype={
$1(d){var x=this.a
return x.m(new B.cyX(x,d))},
$S:3}
B.cyX.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.cz0.prototype={
$0(){return this.a.Mf(2)},
$S:0}
B.cyV.prototype={
$0(){return this.a.Mf(1)},
$S:0}
B.bSj.prototype={
$0(){return A.ac(this.a).bO(0,"/partner-home",null)},
$S:0}
B.bSk.prototype={
$0(){return A.ac(this.a).bO(0,"/partner-home",null)},
$S:0}
B.bew.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null,p=this.a,o=p.e,n=(e.b-8*(o-1))/o
o=A.a([],y.p)
for(x=p.c,w=x.length,v=p.d,u=0;u<x.length;x.length===w||(0,A.G)(x),++u){t=x[u]
s=v.v(0,t)?C.z:C.u
r=v.v(0,t)?C.u:C.z
o.push(new A.bF(n,q,new A.eI(A.eo(C.E,A.f(t,1,C.N,q,q,new A.R(!0,r,q,q,q,q,14,C.B,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),C.a5,q),q,C.aH,new A.cH(s,q,q,q,C.q3),C.c8,q,44,q,C.lj,q),new B.bev(p,t),t,q),q))}return A.eE(C.br,o,C.m,C.bF,8,8)},
$S:249}
B.bev.prototype={
$0(){return this.a.r.$1(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_0u,w=a._instance_1u
var v
x(v=B.ak6.prototype,"gbeQ","Va",0)
w(v,"gbuh","bui",1)
x(v,"gbm3","Ml",0)
x(v,"gbl_","te",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bs,[B.d74,B.cz5,B.cz2,B.cyO,B.cyT,B.cyZ,B.cz_])
w(B.Cq,A.dG)
w(B.ak6,A.dA)
x(A.bM,[B.cyR,B.cyQ,B.cz4,B.cz3,B.cyW,B.cyN,B.cyP,B.cyS,B.cyU,B.cz1,B.cyY,B.cyX,B.cz0,B.cyV,B.bSj,B.bSk,B.bev])
w(B.aIy,A.ew)
x(A.F,[B.aw8,B.qc,B.Ve])
w(B.bew,A.cj)})()
A.bt(b.typeUniverse,JSON.parse('{"Cq":{"K":[],"e":[],"h":[]},"ak6":{"a1":["Cq"]},"aIy":{"K":[],"e":[],"h":[]},"aw8":{"F":[],"e":[],"h":[]},"qc":{"F":[],"e":[],"h":[]},"Ve":{"F":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.B
return{i:x("ar<zr?>"),A:x("oS"),D:x("cI"),M:x("e9<c>"),S:x("p<lO>"),s:x("p<c>"),p:x("p<e>"),r:x("qx"),N:x("c"),U:x("a3<c>"),q:x("dh"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aDR=new A.BA(C.fU,200,null)
D.aGz=new A.b0(C.fz,32,C.a1,null,null,null)
D.aGX=new A.b0(C.ii,40,C.a1,null,null,null)
D.bDB=x(["Fotos do teu trabalho","Pre\xe7os","Dados banc\xe1rios"],y.s)
D.bGJ=x(["10 km","25 km","50 km","Todo o pa\xeds"],y.s)
D.bQG=new A.is("","","")
D.bMB={Maia:0,Amadora:1,"Figueira da Foz":2,"P\xf3voa de Varzim":3,"Covilh\xe3":4,Guarda:5,"Nazar\xe9":6,Ericeira:7,Madeira:8,Trofa:9,"Lourinh\xe3":10,Batalha:11,"Goleg\xe3":12}
D.c_W=new A.e9(D.bMB,13,y.M)
D.bMX={Porto:0,Funchal:1,Algarve:2,Cartaxo:3,Entroncamento:4,Montijo:5,Seixal:6,Barreiro:7}
D.c_X=new A.e9(D.bMX,8,y.M)
D.bMK={"A\xe7ores":0}
D.c0t=new A.e9(D.bMK,1,y.M)
D.c2I=new A.ls(null,148,20,C.hG,0,null)
D.ciF=new A.A("Escolhe at\xe9 3.",null,null,null,null,null,null,null,null,null)
D.c4m=new A.bL(D.ciF,null,null,null,null,null,null,null,null,null,null,null,null,C.W,!1,null,null,null,C.y,null)
D.cf8=new A.A("N\xe3o foi poss\xedvel criar o perfil. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.c4u=new A.bL(D.cf8,null,null,null,null,null,null,null,null,null,null,null,null,C.W,!1,null,null,null,C.y,null)
D.ctC=new B.aIy(null)})()};
(a=>{a["3UKnbOXXujveFK1bHPfqewhkPkg="]=a.current})($__dart_deferred_initializers__);