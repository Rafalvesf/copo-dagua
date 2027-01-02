((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dtK(d){if(D.bYL.v(0,d))return"no "+d
if(D.bYK.v(0,d))return"na "+d
if(D.bZh.v(0,d))return"nos "+d
return"em "+d},
e1s(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j="P\xf4r",i="Feito"
if(d.z)x="em todo o pa\xeds"
else{w=A.a([],y.s)
v=d.x
if(v.length!==0)w.push(B.dtK(v))
v=d.y
if(v!=null)w.push("at\xe9 "+A.p(v)+" km")
x=C.e.a_(w,", ")}w=d.Q
u=w.length===0?"":C.e.gI(w)
w=d.c
v=d.a
t=v?new A.a5(A.a([u,x],y.s),new B.cZK(),y.U).a_(0," "):"O nome, o que fazes e onde"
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
return A.a([new A.lD("Nome, categoria e zona",t,v,j,C.yV),new A.lD("Foto de perfil",r,s,j,C.a3F),new A.lD("Fotos do teu trabalho",w,q,"Juntar",C.a3G),new A.lD("Descri\xe7\xe3o",o,p,j,C.yV),new A.lD("Pre\xe7os",m,n,j,C.HI),new A.lD("Dados banc\xe1rios",k,l,j,C.HJ)],y.S)},
cZK:function cZK(){},
dlf(d){return new B.BX(d,null)},
BX:function BX(d,e){this.d=d
this.a=e},
aiU:function aiU(d,e,f,g){var _=this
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
ctD:function ctD(d,e,f){this.a=d
this.b=e
this.c=f},
ctC:function ctC(d,e){this.a=d
this.b=e},
ctS:function ctS(d){this.a=d},
ctR:function ctR(d,e){this.a=d
this.b=e},
ctP:function ctP(d){this.a=d},
ctQ:function ctQ(){},
ctI:function ctI(d,e,f){this.a=d
this.b=e
this.c=f},
ctz:function ctz(d){this.a=d},
ctA:function ctA(d){this.a=d},
ctB:function ctB(d){this.a=d},
ctF:function ctF(d){this.a=d},
ctE:function ctE(){},
ctG:function ctG(d){this.a=d},
ctO:function ctO(d){this.a=d},
ctL:function ctL(d){this.a=d},
ctK:function ctK(d,e){this.a=d
this.b=e},
ctM:function ctM(d){this.a=d},
ctJ:function ctJ(d,e){this.a=d
this.b=e},
ctN:function ctN(d){this.a=d},
ctH:function ctH(d){this.a=d},
aGS:function aGS(d){this.a=d},
bPm:function bPm(d){this.a=d},
bPn:function bPn(d){this.a=d},
auz:function auz(d,e){this.c=d
this.a=e},
pT:function pT(d,e,f){this.c=d
this.d=e
this.a=f},
Uj:function Uj(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.r=g
_.a=h},
bbR:function bbR(d){this.a=d},
bbQ:function bbQ(d,e){this.a=d
this.b=e}},D,E,F,G,H
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[449]
E=c[408]
F=c[154]
G=c[450]
H=c[262]
B.BX.prototype={
O(){var x=$.ab()
return new B.aiU(new A.aL(C.at,x),new A.aL(C.at,x),E.XL,A.a([],y.s))}}
B.aiU.prototype={
ad(){var x,w,v,u=this
u.aq()
x=u.gP().a1(0,$.b8(),y.D).b
w=x==null
v=w?null:x.r
u.w=v===!0?3:C.l.aa(u.a.d,0,3)
v=w?null:x.x
if(v==null)v=""
u.y.sbA(0,v)
if(!w&&J.dO(x.as))u.z.sbA(0,J.fj(x.as))
A.ke(u.gbbI(),y.H)},
Ua(){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Ua=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=s.gP()
x=7
return A.d(p.a1(0,$.tp().gb0(),y.r).P0(),$async$Ua)
case 7:r=e
if(s.c==null){x=1
break}p=p.a1(0,$.b8(),y.D).b
o=p==null?null:p.Q
q=o==null?C.a9:o
s.p(new B.ctD(s,r,q))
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
return A.m($async$Ua,w)},
m(){var x=this.y,w=$.ab()
x.a0$=w
x.X$=0
x=this.z
x.a0$=w
x.X$=0
this.a8()},
Lw(d){return this.p(new B.ctC(this,d))},
bqB(d){this.p(new B.ctR(this,J.d7v(this.Q,new B.ctS(d))))},
gbjd(){if(this.as.length===0)return""
return J.d7w(this.Q,new B.ctP(this),new B.ctQ()).b},
gDM(){var x,w=this.at
if(w!=null){x=w.f
return x.length!==0?x:w.a}return C.f.B(this.z.a.a)},
LB(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$LB=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(new A.mE().q1(C.fC),$async$LB)
case 3:s=e
if(s==null){x=1
break}x=4
return A.d(s.k_(),$async$LB)
case 4:t=e
if(u.c==null){x=1
break}u.p(new B.ctI(u,s,t))
case 1:return A.l(v,w)}})
return A.m($async$LB,w)},
t9(){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$t9=A.j(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:d=r.ay
if(d==null){x=1
break}r.p(new B.ctz(r))
u=4
i=r.gP()
h=$.b8()
q=i.a1(0,h.gb0(),y.A)
x=q.x!=null?7:8
break
case 7:x=9
return A.d(q.pz(),$async$t9)
case 9:case 8:p=C.f.B(r.y.a.a)
o=i.a1(0,$.tp().gb0(),y.r)
g=y.D
f=i.a1(0,h,g).b
f=f==null?null:f.b
x=C.f.B(f==null?"":f).length===0?10:11
break
case 10:x=12
return A.d(q.I1(p),$async$t9)
case 12:case 11:f=J.dw(r.Q,new B.ctA(r))
f=A.W(f,f.$ti.i("z.E"))
x=13
return A.d(o.z8(f),$async$t9)
case 13:x=14
return A.d(o.yR(d),$async$t9)
case 14:n=r.ax==="Todo o pa\xeds"
m=A.a([],y.s)
if(r.gDM().length!==0)J.bc(m,r.gDM())
f=n?null:A.e6(C.e.gI(r.ax.split(" ")),null)
x=15
return A.d(o.bJY(p,f,m,n),$async$t9)
case 15:g=i.a1(0,h,g).b
l=g==null?null:g.a
k=r.at
x=l!=null&&k!=null?16:17
break
case 16:u=19
x=22
return A.d(F.b_t(l,k.aGd()),$async$t9)
case 22:i.aj($.b0l())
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
return A.d(q.Y_(),$async$t9)
case 23:i.aj($.DW())
if(r.c!=null)r.Lw(3)
s.push(6)
x=5
break
case 4:u=3
a1=t.pop()
m=A.a9(a1)
if(m instanceof A.wI){j=m
m=r.c
if(m!=null)m.R(y.q).f.a3(A.c5(null,null,null,null,null,C.x,null,A.f(j.a,null,null,null,null,null,null,null),null,C.W,null,null,null,null,null,null,null,null,null,null))}else{m=r.c
if(m!=null)m.R(y.q).f.a3(D.c2h)}s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new B.ctB(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$t9,w)},
t(d){var x,w=this,v=w.w
v===$&&A.b()
switch(v){case 0:x=w.bd4()
break
case 1:x=w.biP()
break
case 2:x=w.biq()
break
default:x=D.cpW
break}return new A.wN(v,v,x,null)},
bd4(){var x,w,v,u=this,t=null,s=u.y,r=C.f.B(s.a.a).length!==0&&u.as.length!==0,q=A.aO(y.N)
for(x=J.ah(u.Q),w=u.as;x.q();){v=x.gD(x)
if(C.e.v(w,v.a))q.C(0,v.b)}s=A.yo(t,!1,s,t,"O nome que os clientes veem",t,!1,t,new B.ctF(u),t,t)
if(J.dN(u.Q))q=D.c0v
else{x=A.a([],y.s)
for(w=J.ah(u.Q);w.q();)x.push(w.gD(w).b)
q=new B.Uj(x,q,3,u.gbqA(),t)}q=A.w(A.a([new B.pT("Nome do neg\xf3cio",s,t),C.ic,new B.pT("O que fazes (at\xe9 3)",q,t)],y.p),C.B,C.h,C.i)
return A.rj(t,"\xc0 Nossa!",!1,q,new A.o2("Continuar",r?new B.ctG(u):t,!1,t),3,0,t,t,t,t,C.u,"Como se chama o teu neg\xf3cio?",t)},
biP(){var x,w=this,v=null,u=w.at,t=A.a23(!0,w.z,v,!1,"Cidade ou morada",v,new B.ctL(w),"Onde est\xe1s?"),s=A.Z(22),r=u==null
if((r?v:u.w)!=null){x=(r?v:u.x)!=null
r=x}else r=!1
t=A.w(A.a([new B.pT("Onde est\xe1s",t,v),C.V,A.y1(s,r?new A.uO(w.gDM(),v,u.w,u.x,170,v):A.x(C.E,D.aFq,C.n,C.ah,v,v,v,170,v,v,v,v,v)),C.ic,new B.pT("Deslocas-te at\xe9",new B.Uj(D.bFf,A.eA([w.ax],y.N),2,new B.ctM(w),v),v)],y.p),C.B,C.h,C.i)
return A.rj(v,"\xc0 Nossa!",!1,t,new A.o2("Continuar",w.gDM().length!==0?new B.ctN(w):v,!1,v),3,1,v,v,new B.ctO(w),v,C.u,"Onde trabalhas?",v)},
biq(){var x,w,v,u,t,s=this,r=null,q=C.f.B(s.y.a.a),p=s.ch,o=s.gbjd(),n=A.a([],y.s)
if(o.length!==0)n.push(o)
if(s.gDM().length!==0)n.push(B.dtK(s.gDM()))
x=C.e.a_(n," ")
n=A.aY(C.y,C.J,1.5)
w=p==null
v=w?r:A.dEs(C.bk,new A.BF(p,1),r)
u=w?D.aFP:r
t=y.p
n=A.ax(A.az(A.bs(C.al,A.a([A.x(C.E,u,C.n,r,r,new A.Q(C.u,v,n,r,r,r,C.aq),r,180,r,r,r,r,180),A.c_(4,A.x(C.E,H.wl,C.n,r,r,C.fw,r,44,r,r,r,r,44),r,r,r,4,r,r)],t),C.x,C.au,r),180,180),s.gbiy(),"Escolher foto de perfil")
v=A.ec(A.Z(22),C.bb)
u=A.a([],t)
if(!w)u.push(A.a3m(A.aw8(p,!1,C.bk,!1,44,44)))
else u.push(new A.co(q.length===0?"?":q,44,r,!1,!0,r))
u.push(C.a7)
w=A.a([A.G(A.a([new A.cY(1,C.b_,A.f(q,1,C.O,r,r,C.a1,r,r),r),C.cC,A.b1(C.i0,$.aJ,r,r,18)],t),C.t,C.h,C.i,0,r)],t)
if(x.length!==0)w.push(A.f(x,1,C.O,r,r,C.K,r,r))
u.push(A.V(A.w(w,C.F,C.h,C.I),1))
n=A.w(A.a([n,C.br,A.x(r,A.G(u,C.t,C.h,C.i,0,r),C.n,r,r,new A.cw(C.u,r,r,r,v),r,r,r,C.fe,r,r,r)],t),C.t,C.h,C.I)
w=s.x
return A.rj(r,"\xc0 Nossa!",!0,n,new A.o2("Criar o meu perfil",s.ay==null?r:s.gbhx(),w,r),3,2,r,r,new B.ctH(s),r,C.u,"A tua foto de perfil",r)}}
B.aGS.prototype={
bb(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=e.F($.DW(),y.i),k=l.gu(l)
if(k==null)x=D.bC8
else{l=A.a([],y.s)
for(w=B.e1s(k),v=0;v<6;++v){u=w[v]
if(!u.c)l.push(u.a)}x=l}t=x.length
l=t===0
if(l)w="O teu perfil est\xe1 criado e completo. J\xe1 podes pedir a verifica\xe7\xe3o."
else w="O teu perfil est\xe1 criado. Completa "+(t===1?"este passo":"estes "+t+" passos")+" e pede a verifica\xe7\xe3o."
s=y.p
r=A.a([],s)
if(t>0){q=A.ec(A.Z(18),C.bb)
p=A.a([],s)
for(o=x.length,v=0;v<x.length;x.length===o||(0,A.K)(x),++v){u=x[v]
n=new A.bg(C.cv,2,C.J,-1)
p.push(new A.bJ(m,40,A.G(A.a([A.x(m,m,C.n,m,m,new A.Q(m,m,new A.dR(n,n,n,n),m,m,m,C.aq),m,20,m,m,m,m,20),C.ag,A.f(u,m,m,m,m,C.bU,m,m)],s),C.t,C.h,C.i,0,m),m))}C.e.n(r,A.a([A.x(m,A.w(p,C.t,C.h,C.i),C.n,m,m,new A.cw(C.u,m,m,m,q),m,m,m,G.P2,m,m,m),C.ic],s))}l=l?"Pedir a verifica\xe7\xe3o":"Completar o perfil"
r.push(new A.o2(l,new B.bPm(d),!1,m))
return A.rj(w,"\xc0 Nossa!",!0,D.aCF,A.w(r,C.B,C.h,C.I),3,2,new A.tO("Preferes fazer depois?","Ir para o In\xedcio",new B.bPn(d),m),m,m,m,C.u,"J\xe1 est\xe1 quase!",m)}}
B.auz.prototype={
t(d){var x=null
return A.f(this.c.toUpperCase(),x,x,x,x,C.aG,x,x)}}
B.pT.prototype={
t(d){return A.w(A.a([new B.auz(this.c,null),C.N,this.d],y.p),C.B,C.h,C.I)}}
B.Uj.prototype={
t(d){return A.jA(new B.bbR(this))}}
var z=a.updateTypes(["F<~>()","~(c)"])
B.cZK.prototype={
$1(d){return d.length!==0},
$S:6}
B.ctD.prototype={
$0(){var x,w,v=this.a,u=this.b
v.Q=u
for(u=J.ah(u),w=this.c,v=v.as;u.q();){x=u.gD(u)
if(C.e.v(w,x.b)&&v.length<3)v.push(x.a)}},
$S:0}
B.ctC.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.ctS.prototype={
$1(d){return d.b===this.a},
$S:98}
B.ctR.prototype={
$0(){var x=this.a,w=x.as,v=this.b.a
if(C.e.v(w,v))C.e.M(w,v)
else if(w.length<3)w.push(v)
else x.c.R(y.q).f.a3(D.c29)},
$S:0}
B.ctP.prototype={
$1(d){return d.a===C.e.gI(this.a.as)},
$S:98}
B.ctQ.prototype={
$0(){return D.bOF},
$S:1584}
B.ctI.prototype={
$0(){var x=this.a
x.ay=this.b
x.ch=this.c},
$S:0}
B.ctz.prototype={
$0(){return this.a.x=!0},
$S:0}
B.ctA.prototype={
$1(d){return C.e.v(this.a.as,d.a)},
$S:98}
B.ctB.prototype={
$0(){return this.a.x=!1},
$S:0}
B.ctF.prototype={
$1(d){return this.a.p(new B.ctE())},
$S:3}
B.ctE.prototype={
$0(){},
$S:0}
B.ctG.prototype={
$0(){return this.a.Lw(1)},
$S:0}
B.ctO.prototype={
$0(){return this.a.Lw(0)},
$S:0}
B.ctL.prototype={
$1(d){var x=this.a
return x.p(new B.ctK(x,d))},
$S:137}
B.ctK.prototype={
$0(){return this.a.at=this.b},
$S:0}
B.ctM.prototype={
$1(d){var x=this.a
return x.p(new B.ctJ(x,d))},
$S:3}
B.ctJ.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.ctN.prototype={
$0(){return this.a.Lw(2)},
$S:0}
B.ctH.prototype={
$0(){return this.a.Lw(1)},
$S:0}
B.bPm.prototype={
$0(){return A.ad(this.a).bR(0,"/partner-home",null)},
$S:0}
B.bPn.prototype={
$0(){return A.ad(this.a).bR(0,"/partner-home",null)},
$S:0}
B.bbR.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null,p=this.a,o=p.e,n=(e.b-8*(o-1))/o
o=A.a([],y.p)
for(x=p.c,w=x.length,v=p.d,u=0;u<x.length;x.length===w||(0,A.K)(x),++u){t=x[u]
s=v.v(0,t)?C.y:C.u
r=v.v(0,t)?C.u:C.y
o.push(new A.bJ(n,q,new A.fE(A.f2(C.E,A.f(t,1,C.O,q,q,new A.P(!0,r,q,q,q,q,14,C.D,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),C.a5,q),q,C.aM,new A.cw(s,q,q,q,C.pD),C.ch,q,44,q,C.l2,q),new B.bbQ(p,t),t,q),q))}return A.eE(C.bq,o,C.n,C.bC,8,8)},
$S:301}
B.bbQ.prototype={
$0(){return this.a.r.$1(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_0u,w=a._instance_1u
var v
x(v=B.aiU.prototype,"gbbI","Ua",0)
w(v,"gbqA","bqB",1)
x(v,"gbiy","LB",0)
x(v,"gbhx","t9",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bz,[B.cZK,B.ctS,B.ctP,B.ctA,B.ctF,B.ctL,B.ctM])
w(B.BX,A.dD)
w(B.aiU,A.dx)
x(A.bQ,[B.ctD,B.ctC,B.ctR,B.ctQ,B.ctI,B.ctz,B.ctB,B.ctE,B.ctG,B.ctO,B.ctK,B.ctJ,B.ctN,B.ctH,B.bPm,B.bPn,B.bbQ])
w(B.aGS,A.eF)
x(A.E,[B.auz,B.pT,B.Uj])
w(B.bbR,A.cs)})()
A.bB(b.typeUniverse,JSON.parse('{"BX":{"I":[],"e":[],"h":[]},"aiU":{"Y":["BX"]},"aGS":{"I":[],"e":[],"h":[]},"auz":{"E":[],"e":[],"h":[]},"pT":{"E":[],"e":[],"h":[]},"Uj":{"E":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.B
return{i:x("av<z2?>"),A:x("pG"),D:x("cH"),M:x("e8<c>"),S:x("r<lD>"),s:x("r<c>"),p:x("r<e>"),r:x("qc"),N:x("c"),U:x("a5<c>"),q:x("dm"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aCF=new A.B5(C.fX,200,null)
D.aFq=new A.b_(C.fh,32,C.a_,null,null,null)
D.aFP=new A.b_(C.iB,40,C.a_,null,null,null)
D.bC8=x(["Fotos do teu trabalho","Pre\xe7os","Dados banc\xe1rios"],y.s)
D.bFf=x(["10 km","25 km","50 km","Todo o pa\xeds"],y.s)
D.bOF=new A.im("","","")
D.bKW={Maia:0,Amadora:1,"Figueira da Foz":2,"P\xf3voa de Varzim":3,"Covilh\xe3":4,Guarda:5,"Nazar\xe9":6,Ericeira:7,Madeira:8,Trofa:9,"Lourinh\xe3":10,Batalha:11,"Goleg\xe3":12}
D.bYK=new A.e8(D.bKW,13,y.M)
D.bLg={Porto:0,Funchal:1,Algarve:2,Cartaxo:3,Entroncamento:4,Montijo:5,Seixal:6,Barreiro:7}
D.bYL=new A.e8(D.bLg,8,y.M)
D.bL4={"A\xe7ores":0}
D.bZh=new A.e8(D.bL4,1,y.M)
D.c0v=new A.lh(null,148,20,C.hm,0,null)
D.cfQ=new A.D("Escolhe at\xe9 3.",null,null,null,null,null,null,null,null,null)
D.c29=new A.bL(D.cfQ,null,null,null,null,null,null,null,null,null,null,null,null,C.W,!1,null,null,null,C.x,null)
D.ccA=new A.D("N\xe3o foi poss\xedvel criar o perfil. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.c2h=new A.bL(D.ccA,null,null,null,null,null,null,null,null,null,null,null,null,C.W,!1,null,null,null,C.x,null)
D.cpW=new B.aGS(null)})()};
(a=>{a["LHLz0R2JZqBFFX9hJSuTthyR66Y="]=a.current})($__dart_deferred_initializers__);