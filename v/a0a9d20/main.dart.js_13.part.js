((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
du2(d){if(D.bYT.v(0,d))return"no "+d
if(D.bYS.v(0,d))return"na "+d
if(D.bZp.v(0,d))return"nos "+d
return"em "+d},
e1N(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j="P\xf4r",i="Feito"
if(d.z)x="em todo o pa\xeds"
else{w=A.a([],y.s)
v=d.x
if(v.length!==0)w.push(B.du2(v))
v=d.y
if(v!=null)w.push("at\xe9 "+A.o(v)+" km")
x=C.e.Y(w,", ")}w=d.Q
u=w.length===0?"":C.e.gI(w)
w=d.c
v=d.a
t=v?new A.a4(A.a([u,x],y.s),new B.d_2(),y.U).Y(0," "):"O nome, o que fazes e onde"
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
return A.a([new A.lF("Nome, categoria e zona",t,v,j,C.yX),new A.lF("Foto de perfil",r,s,j,C.a3N),new A.lF("Fotos do teu trabalho",w,q,"Juntar",C.a3O),new A.lF("Descri\xe7\xe3o",o,p,j,C.yX),new A.lF("Pre\xe7os",m,n,j,C.HL),new A.lF("Dados banc\xe1rios",k,l,j,C.HM)],y.S)},
d_2:function d_2(){},
dly(d){return new B.BW(d,null)},
BW:function BW(d,e){this.d=d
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
ctH:function ctH(d,e,f){this.a=d
this.b=e
this.c=f},
ctG:function ctG(d,e){this.a=d
this.b=e},
ctW:function ctW(d){this.a=d},
ctV:function ctV(d,e){this.a=d
this.b=e},
ctT:function ctT(d){this.a=d},
ctU:function ctU(){},
ctM:function ctM(d,e,f){this.a=d
this.b=e
this.c=f},
ctD:function ctD(d){this.a=d},
ctE:function ctE(d){this.a=d},
ctF:function ctF(d){this.a=d},
ctJ:function ctJ(d){this.a=d},
ctI:function ctI(){},
ctK:function ctK(d){this.a=d},
ctS:function ctS(d){this.a=d},
ctP:function ctP(d){this.a=d},
ctO:function ctO(d,e){this.a=d
this.b=e},
ctQ:function ctQ(d){this.a=d},
ctN:function ctN(d,e){this.a=d
this.b=e},
ctR:function ctR(d){this.a=d},
ctL:function ctL(d){this.a=d},
aGT:function aGT(d){this.a=d},
bPj:function bPj(d){this.a=d},
bPk:function bPk(d){this.a=d},
auz:function auz(d,e){this.c=d
this.a=e},
pV:function pV(d,e,f){this.c=d
this.d=e
this.a=f},
Um:function Um(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.r=g
_.a=h},
bbW:function bbW(d){this.a=d},
bbV:function bbV(d,e){this.a=d
this.b=e}},D,E,F,G,H
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[456]
E=c[412]
F=c[156]
G=c[457]
H=c[265]
B.BW.prototype={
O(){var x=$.ab()
return new B.aiU(new A.aK(C.at,x),new A.aK(C.at,x),E.XU,A.a([],y.s))}}
B.aiU.prototype={
ad(){var x,w,v,u=this
u.aq()
x=u.gP().a1(0,$.b9(),y.D).b
w=x==null
v=w?null:x.r
u.w=v===!0?3:C.l.aa(u.a.d,0,3)
v=w?null:x.x
if(v==null)v=""
u.y.sbz(0,v)
if(!w&&J.dO(x.as))u.z.sbz(0,J.fj(x.as))
A.kf(u.gbbK(),y.H)},
Ub(){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Ub=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=s.gP()
x=7
return A.d(p.a1(0,$.tq().gb0(),y.r).P1(),$async$Ub)
case 7:r=e
if(s.c==null){x=1
break}p=p.a1(0,$.b9(),y.D).b
o=p==null?null:p.Q
q=o==null?C.a9:o
s.p(new B.ctH(s,r,q))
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
return A.m($async$Ub,w)},
m(){var x=this.y,w=$.ab()
x.a0$=w
x.X$=0
x=this.z
x.a0$=w
x.X$=0
this.a8()},
Lx(d){return this.p(new B.ctG(this,d))},
bqH(d){this.p(new B.ctV(this,J.d7Q(this.Q,new B.ctW(d))))},
gbjf(){if(this.as.length===0)return""
return J.d7R(this.Q,new B.ctT(this),new B.ctU()).b},
gDM(){var x,w=this.at
if(w!=null){x=w.f
return x.length!==0?x:w.a}return C.f.B(this.z.a.a)},
LC(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$LC=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(new A.mc().q2(C.fj),$async$LC)
case 3:s=e
if(s==null){x=1
break}x=4
return A.d(s.jL(),$async$LC)
case 4:t=e
if(u.c==null){x=1
break}u.p(new B.ctM(u,s,t))
case 1:return A.l(v,w)}})
return A.m($async$LC,w)},
t9(){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$t9=A.j(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:d=r.ay
if(d==null){x=1
break}r.p(new B.ctD(r))
u=4
i=r.gP()
h=$.b9()
q=i.a1(0,h.gb0(),y.A)
x=q.x!=null?7:8
break
case 7:x=9
return A.d(q.pA(),$async$t9)
case 9:case 8:p=C.f.B(r.y.a.a)
o=i.a1(0,$.tq().gb0(),y.r)
g=y.D
f=i.a1(0,h,g).b
f=f==null?null:f.b
x=C.f.B(f==null?"":f).length===0?10:11
break
case 10:x=12
return A.d(q.I3(p),$async$t9)
case 12:case 11:f=J.dx(r.Q,new B.ctE(r))
f=A.W(f,f.$ti.i("z.E"))
x=13
return A.d(o.z8(f),$async$t9)
case 13:x=14
return A.d(o.yS(d),$async$t9)
case 14:n=r.ax==="Todo o pa\xeds"
m=A.a([],y.s)
if(r.gDM().length!==0)J.ba(m,r.gDM())
f=n?null:A.e6(C.e.gI(r.ax.split(" ")),null)
x=15
return A.d(o.bK5(p,f,m,n),$async$t9)
case 15:g=i.a1(0,h,g).b
l=g==null?null:g.a
k=r.at
x=l!=null&&k!=null?16:17
break
case 16:u=19
x=22
return A.d(F.b_w(l,k.aGe()),$async$t9)
case 22:i.ai($.b0q())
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
return A.d(q.Y1(),$async$t9)
case 23:i.ai($.DW())
if(r.c!=null)r.Lx(3)
s.push(6)
x=5
break
case 4:u=3
a1=t.pop()
m=A.a9(a1)
if(m instanceof A.wM){j=m
m=r.c
if(m!=null)m.R(y.q).f.a2(A.c5(null,null,null,null,null,C.x,null,A.f(j.a,null,null,null,null,null,null,null),null,C.W,null,null,null,null,null,null,null,null,null,null))}else{m=r.c
if(m!=null)m.R(y.q).f.a2(D.c2p)}s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new B.ctF(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$t9,w)},
t(d){var x,w=this,v=w.w
v===$&&A.b()
switch(v){case 0:x=w.bd6()
break
case 1:x=w.biR()
break
case 2:x=w.bis()
break
default:x=D.cqa
break}return new A.wR(v,v,x,null)},
bd6(){var x,w,v,u=this,t=null,s=u.y,r=C.f.B(s.a.a).length!==0&&u.as.length!==0,q=A.aP(y.N)
for(x=J.ag(u.Q),w=u.as;x.q();){v=x.gD(x)
if(C.e.v(w,v.a))q.C(0,v.b)}s=A.yp(t,!1,s,t,"O nome que os clientes veem",t,!1,t,new B.ctJ(u),t,t)
if(J.dN(u.Q))q=D.c0D
else{x=A.a([],y.s)
for(w=J.ag(u.Q);w.q();)x.push(w.gD(w).b)
q=new B.Um(x,q,3,u.gbqG(),t)}q=A.x(A.a([new B.pV("Nome do neg\xf3cio",s,t),C.ij,new B.pV("O que fazes (at\xe9 3)",q,t)],y.p),C.B,C.h,C.i)
return A.rj(t,"\xc0 Nossa!",!1,q,new A.o2("Continuar",r?new B.ctK(u):t,!1,t),3,0,t,t,t,t,C.u,"Como se chama o teu neg\xf3cio?",t)},
biR(){var x,w=this,v=null,u=w.at,t=A.a26(!0,w.z,v,!1,"Cidade ou morada",v,new B.ctP(w),"Onde est\xe1s?"),s=A.Y(22),r=u==null
if((r?v:u.w)!=null){x=(r?v:u.x)!=null
r=x}else r=!1
t=A.x(A.a([new B.pV("Onde est\xe1s",t,v),C.V,A.y2(s,r?new A.uV(w.gDM(),v,u.w,u.x,170,v):A.w(C.E,D.aFy,C.n,C.ah,v,v,v,170,v,v,v,v,v)),C.ij,new B.pV("Deslocas-te at\xe9",new B.Um(D.bFp,A.eB([w.ax],y.N),2,new B.ctQ(w),v),v)],y.p),C.B,C.h,C.i)
return A.rj(v,"\xc0 Nossa!",!1,t,new A.o2("Continuar",w.gDM().length!==0?new B.ctR(w):v,!1,v),3,1,v,v,new B.ctS(w),v,C.u,"Onde trabalhas?",v)},
bis(){var x,w,v,u,t,s=this,r=null,q=C.f.B(s.y.a.a),p=s.ch,o=s.gbjf(),n=A.a([],y.s)
if(o.length!==0)n.push(o)
if(s.gDM().length!==0)n.push(B.du2(s.gDM()))
x=C.e.Y(n," ")
n=A.aY(C.z,C.K,1.5)
w=p==null
v=w?r:A.dEL(C.bh,new A.BE(p,1),r)
u=w?D.aFX:r
t=y.p
n=A.ax(A.aA(A.br(C.al,A.a([A.w(C.E,u,C.n,r,r,new A.P(C.u,v,n,r,r,r,C.aq),r,180,r,r,r,r,180),A.bW(4,A.w(C.E,H.wo,C.n,r,r,C.fx,r,44,r,r,r,r,44),r,r,r,4,r,r)],t),C.x,C.au,r),180,180),s.gbiA(),"Escolher foto de perfil")
v=A.ec(A.Y(22),C.bb)
u=A.a([],t)
if(!w)u.push(A.a3p(A.aw9(p,!1,C.bh,!1,44,44)))
else u.push(new A.cm(q.length===0?"?":q,44,r,!1,!0,r))
u.push(C.a7)
w=A.a([A.E(A.a([new A.cY(1,C.b0,A.f(q,1,C.O,r,r,C.Z,r,r),r),C.cu,A.b1(C.i5,$.aJ,r,r,18)],t),C.t,C.h,C.i,0,r)],t)
if(x.length!==0)w.push(A.f(x,1,C.O,r,r,C.J,r,r))
u.push(A.U(A.x(w,C.F,C.h,C.I),1))
n=A.x(A.a([n,C.br,A.w(r,A.E(u,C.t,C.h,C.i,0,r),C.n,r,r,new A.cx(C.u,r,r,r,v),r,r,r,C.eX,r,r,r)],t),C.t,C.h,C.I)
w=s.x
return A.rj(r,"\xc0 Nossa!",!0,n,new A.o2("Criar o meu perfil",s.ay==null?r:s.gbhz(),w,r),3,2,r,r,new B.ctL(s),r,C.u,"A tua foto de perfil",r)}}
B.aGT.prototype={
b8(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=e.F($.DW(),y.i),k=l.gu(l)
if(k==null)x=D.bCi
else{l=A.a([],y.s)
for(w=B.e1N(k),v=0;v<6;++v){u=w[v]
if(!u.c)l.push(u.a)}x=l}t=x.length
l=t===0
if(l)w="O teu perfil est\xe1 criado e completo. J\xe1 podes pedir a verifica\xe7\xe3o."
else w="O teu perfil est\xe1 criado. Completa "+(t===1?"este passo":"estes "+t+" passos")+" e pede a verifica\xe7\xe3o."
s=y.p
r=A.a([],s)
if(t>0){q=A.ec(A.Y(18),C.bb)
p=A.a([],s)
for(o=x.length,v=0;v<x.length;x.length===o||(0,A.K)(x),++v){u=x[v]
n=new A.bg(C.cw,2,C.K,-1)
p.push(new A.bJ(m,40,A.E(A.a([A.w(m,m,C.n,m,m,new A.P(m,m,new A.dR(n,n,n,n),m,m,m,C.aq),m,20,m,m,m,m,20),C.ag,A.f(u,m,m,m,m,C.bU,m,m)],s),C.t,C.h,C.i,0,m),m))}C.e.n(r,A.a([A.w(m,A.x(p,C.t,C.h,C.i),C.n,m,m,new A.cx(C.u,m,m,m,q),m,m,m,G.Pa,m,m,m),C.ij],s))}l=l?"Pedir a verifica\xe7\xe3o":"Completar o perfil"
r.push(new A.o2(l,new B.bPj(d),!1,m))
return A.rj(w,"\xc0 Nossa!",!0,D.aCL,A.x(r,C.B,C.h,C.I),3,2,new A.tS("Preferes fazer depois?","Ir para o In\xedcio",new B.bPk(d),m),m,m,m,C.u,"J\xe1 est\xe1 quase!",m)}}
B.auz.prototype={
t(d){var x=null
return A.f(this.c.toUpperCase(),x,x,x,x,C.aG,x,x)}}
B.pV.prototype={
t(d){return A.x(A.a([new B.auz(this.c,null),C.N,this.d],y.p),C.B,C.h,C.I)}}
B.Um.prototype={
t(d){return A.jA(new B.bbW(this))}}
var z=a.updateTypes(["G<~>()","~(c)"])
B.d_2.prototype={
$1(d){return d.length!==0},
$S:6}
B.ctH.prototype={
$0(){var x,w,v=this.a,u=this.b
v.Q=u
for(u=J.ag(u),w=this.c,v=v.as;u.q();){x=u.gD(u)
if(C.e.v(w,x.b)&&v.length<3)v.push(x.a)}},
$S:0}
B.ctG.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.ctW.prototype={
$1(d){return d.b===this.a},
$S:98}
B.ctV.prototype={
$0(){var x=this.a,w=x.as,v=this.b.a
if(C.e.v(w,v))C.e.L(w,v)
else if(w.length<3)w.push(v)
else x.c.R(y.q).f.a2(D.c2h)},
$S:0}
B.ctT.prototype={
$1(d){return d.a===C.e.gI(this.a.as)},
$S:98}
B.ctU.prototype={
$0(){return D.bOO},
$S:1586}
B.ctM.prototype={
$0(){var x=this.a
x.ay=this.b
x.ch=this.c},
$S:0}
B.ctD.prototype={
$0(){return this.a.x=!0},
$S:0}
B.ctE.prototype={
$1(d){return C.e.v(this.a.as,d.a)},
$S:98}
B.ctF.prototype={
$0(){return this.a.x=!1},
$S:0}
B.ctJ.prototype={
$1(d){return this.a.p(new B.ctI())},
$S:3}
B.ctI.prototype={
$0(){},
$S:0}
B.ctK.prototype={
$0(){return this.a.Lx(1)},
$S:0}
B.ctS.prototype={
$0(){return this.a.Lx(0)},
$S:0}
B.ctP.prototype={
$1(d){var x=this.a
return x.p(new B.ctO(x,d))},
$S:138}
B.ctO.prototype={
$0(){return this.a.at=this.b},
$S:0}
B.ctQ.prototype={
$1(d){var x=this.a
return x.p(new B.ctN(x,d))},
$S:3}
B.ctN.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.ctR.prototype={
$0(){return this.a.Lx(2)},
$S:0}
B.ctL.prototype={
$0(){return this.a.Lx(1)},
$S:0}
B.bPj.prototype={
$0(){return A.ad(this.a).bR(0,"/partner-home",null)},
$S:0}
B.bPk.prototype={
$0(){return A.ad(this.a).bR(0,"/partner-home",null)},
$S:0}
B.bbW.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null,p=this.a,o=p.e,n=(e.b-8*(o-1))/o
o=A.a([],y.p)
for(x=p.c,w=x.length,v=p.d,u=0;u<x.length;x.length===w||(0,A.K)(x),++u){t=x[u]
s=v.v(0,t)?C.z:C.u
r=v.v(0,t)?C.u:C.z
o.push(new A.bJ(n,q,new A.fG(A.f2(C.E,A.f(t,1,C.O,q,q,new A.Q(!0,r,q,q,q,q,14,C.D,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),C.a5,q),q,C.aM,new A.cx(s,q,q,q,C.pG),C.cg,q,44,q,C.l2,q),new B.bbV(p,t),t,q),q))}return A.eA(C.bq,o,C.n,C.bA,8,8)},
$S:307}
B.bbV.prototype={
$0(){return this.a.r.$1(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_0u,w=a._instance_1u
var v
x(v=B.aiU.prototype,"gbbK","Ub",0)
w(v,"gbqG","bqH",1)
x(v,"gbiA","LC",0)
x(v,"gbhz","t9",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.by,[B.d_2,B.ctW,B.ctT,B.ctE,B.ctJ,B.ctP,B.ctQ])
w(B.BW,A.dD)
w(B.aiU,A.dy)
x(A.bP,[B.ctH,B.ctG,B.ctV,B.ctU,B.ctM,B.ctD,B.ctF,B.ctI,B.ctK,B.ctS,B.ctO,B.ctN,B.ctR,B.ctL,B.bPj,B.bPk,B.bbV])
w(B.aGT,A.eF)
x(A.F,[B.auz,B.pV,B.Um])
w(B.bbW,A.cr)})()
A.bA(b.typeUniverse,JSON.parse('{"BW":{"I":[],"e":[],"h":[]},"aiU":{"Z":["BW"]},"aGT":{"I":[],"e":[],"h":[]},"auz":{"F":[],"e":[],"h":[]},"pV":{"F":[],"e":[],"h":[]},"Um":{"F":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.A
return{i:x("au<z2?>"),A:x("pJ"),D:x("cH"),M:x("e9<c>"),S:x("r<lF>"),s:x("r<c>"),p:x("r<e>"),r:x("qc"),N:x("c"),U:x("a4<c>"),q:x("dm"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aCL=new A.B4(C.fY,200,null)
D.aFy=new A.aZ(C.fh,32,C.a0,null,null,null)
D.aFX=new A.aZ(C.i4,40,C.a0,null,null,null)
D.bCi=x(["Fotos do teu trabalho","Pre\xe7os","Dados banc\xe1rios"],y.s)
D.bFp=x(["10 km","25 km","50 km","Todo o pa\xeds"],y.s)
D.bOO=new A.im("","","")
D.bL4={Maia:0,Amadora:1,"Figueira da Foz":2,"P\xf3voa de Varzim":3,"Covilh\xe3":4,Guarda:5,"Nazar\xe9":6,Ericeira:7,Madeira:8,Trofa:9,"Lourinh\xe3":10,Batalha:11,"Goleg\xe3":12}
D.bYS=new A.e9(D.bL4,13,y.M)
D.bLp={Porto:0,Funchal:1,Algarve:2,Cartaxo:3,Entroncamento:4,Montijo:5,Seixal:6,Barreiro:7}
D.bYT=new A.e9(D.bLp,8,y.M)
D.bLd={"A\xe7ores":0}
D.bZp=new A.e9(D.bLd,1,y.M)
D.c0D=new A.lj(null,148,20,C.hp,0,null)
D.cg1=new A.C("Escolhe at\xe9 3.",null,null,null,null,null,null,null,null,null)
D.c2h=new A.bK(D.cg1,null,null,null,null,null,null,null,null,null,null,null,null,C.W,!1,null,null,null,C.x,null)
D.ccL=new A.C("N\xe3o foi poss\xedvel criar o perfil. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.c2p=new A.bK(D.ccL,null,null,null,null,null,null,null,null,null,null,null,null,C.W,!1,null,null,null,C.x,null)
D.cqa=new B.aGT(null)})()};
(a=>{a["sJyC82yHbvhv5N1rp82id8vTPsc="]=a.current})($__dart_deferred_initializers__);