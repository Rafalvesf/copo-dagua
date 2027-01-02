((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dCb(d){if(D.c06.v(0,d))return"no "+d
if(D.c05.v(0,d))return"na "+d
if(D.c0E.v(0,d))return"nos "+d
return"em "+d},
eag(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j="P\xf4r",i="Feito"
if(d.z)x="em todo o pa\xeds"
else{w=A.a([],y.s)
v=d.x
if(v.length!==0)w.push(B.dCb(v))
v=d.y
if(v!=null)w.push("at\xe9 "+A.o(v)+" km")
x=C.e.Z(w,", ")}w=d.Q
u=w.length===0?"":C.e.gI(w)
w=d.c
v=d.a
t=v?new A.a3(A.a([u,x],y.s),new B.d6p(),y.U).Z(0," "):"O nome, o que fazes e onde"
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
return A.a([new A.lP("Nome, categoria e zona",t,v,j,C.zm),new A.lP("Foto de perfil",r,s,j,C.a4q),new A.lP("Fotos do teu trabalho",w,q,"Juntar",C.a4r),new A.lP("Descri\xe7\xe3o",o,p,j,C.zm),new A.lP("Pre\xe7os",m,n,j,C.Ih),new A.lP("Dados banc\xe1rios",k,l,j,C.Ii)],y.S)},
d6p:function d6p(){},
dtv(d){return new B.Cn(d,null)},
Cn:function Cn(d,e){this.d=d
this.a=e},
ajY:function ajY(d,e,f,g){var _=this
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
cye:function cye(d,e,f){this.a=d
this.b=e
this.c=f},
cyd:function cyd(d,e){this.a=d
this.b=e},
cyt:function cyt(d){this.a=d},
cys:function cys(d,e){this.a=d
this.b=e},
cyq:function cyq(d){this.a=d},
cyr:function cyr(){},
cyj:function cyj(d,e,f){this.a=d
this.b=e
this.c=f},
cya:function cya(d){this.a=d},
cyb:function cyb(d){this.a=d},
cyc:function cyc(d){this.a=d},
cyg:function cyg(d){this.a=d},
cyf:function cyf(){},
cyh:function cyh(d){this.a=d},
cyp:function cyp(d){this.a=d},
cym:function cym(d){this.a=d},
cyl:function cyl(d,e){this.a=d
this.b=e},
cyn:function cyn(d){this.a=d},
cyk:function cyk(d,e){this.a=d
this.b=e},
cyo:function cyo(d){this.a=d},
cyi:function cyi(d){this.a=d},
aIn:function aIn(d){this.a=d},
bSc:function bSc(d){this.a=d},
bSd:function bSd(d){this.a=d},
avZ:function avZ(d,e){this.c=d
this.a=e},
qc:function qc(d,e,f){this.c=d
this.d=e
this.a=f},
V9:function V9(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.r=g
_.a=h},
ben:function ben(d){this.a=d},
bem:function bem(d,e){this.a=d
this.b=e}},D,E,F,G,H
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[491]
E=c[442]
F=c[167]
G=c[492]
H=c[286]
B.Cn.prototype={
R(){var x=$.ad()
return new B.ajY(new A.aP(C.ax,x),new A.aP(C.ax,x),E.Yw,A.a([],y.s))}}
B.ajY.prototype={
ad(){var x,w,v,u=this
u.ap()
x=u.gN().V(0,$.bc(),y.D).b
w=x==null
v=w?null:x.r
u.w=v===!0?3:C.k.a9(u.a.d,0,3)
v=w?null:x.x
if(v==null)v=""
u.y.sbu(0,v)
if(!w&&J.dV(x.as))u.z.sbu(0,J.fq(x.as))
A.jB(u.gbez(),y.H)},
V6(){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$V6=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=s.gN()
x=7
return A.d(p.V(0,$.tQ().gaZ(),y.r).PO(),$async$V6)
case 7:r=e
if(s.c==null){x=1
break}p=p.V(0,$.bc(),y.D).b
o=p==null?null:p.Q
q=o==null?C.ad:o
s.m(new B.cye(s,r,q))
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
return A.m($async$V6,w)},
q(){var x=this.y,w=$.ad()
x.a_$=w
x.X$=0
x=this.z
x.a_$=w
x.X$=0
this.a7()},
Mb(d){return this.m(new B.cyd(this,d))},
bu0(d){this.m(new B.cys(this,J.dfv(this.Q,new B.cyt(d))))},
gbmp(){if(this.as.length===0)return""
return J.dfw(this.Q,new B.cyq(this),new B.cyr()).b},
gE9(){var x,w=this.at
if(w!=null){x=w.f
return x.length!==0?x:w.a}return C.f.C(this.z.a.a)},
Mh(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Mh=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(new A.mk().q9(C.fA),$async$Mh)
case 3:s=e
if(s==null){x=1
break}x=4
return A.d(s.jO(),$async$Mh)
case 4:t=e
if(u.c==null){x=1
break}u.m(new B.cyj(u,s,t))
case 1:return A.l(v,w)}})
return A.m($async$Mh,w)},
te(){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$te=A.j(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:d=r.ay
if(d==null){x=1
break}r.m(new B.cya(r))
u=4
i=r.gN()
h=$.bc()
q=i.V(0,h.gaZ(),y.A)
x=q.x!=null?7:8
break
case 7:x=9
return A.d(q.pG(),$async$te)
case 9:case 8:p=C.f.C(r.y.a.a)
o=i.V(0,$.tQ().gaZ(),y.r)
g=y.D
f=i.V(0,h,g).b
f=f==null?null:f.b
x=C.f.C(f==null?"":f).length===0?10:11
break
case 10:x=12
return A.d(q.IC(p),$async$te)
case 12:case 11:f=J.dq(r.Q,new B.cyb(r))
f=A.W(f,f.$ti.i("D.E"))
x=13
return A.d(o.zt(f),$async$te)
case 13:x=14
return A.d(o.zc(d),$async$te)
case 14:n=r.ax==="Todo o pa\xeds"
m=A.a([],y.s)
if(r.gE9().length!==0)J.b6(m,r.gE9())
f=n?null:A.e2(C.e.gI(r.ax.split(" ")),null)
x=15
return A.d(o.bNE(p,f,m,n),$async$te)
case 15:g=i.V(0,h,g).b
l=g==null?null:g.a
k=r.at
x=l!=null&&k!=null?16:17
break
case 16:u=19
x=22
return A.d(F.b1t(l,k.aId()),$async$te)
case 22:i.ab($.b2r())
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
return A.d(q.Za(),$async$te)
case 23:i.ab($.Ep())
if(r.c!=null)r.Mb(3)
s.push(6)
x=5
break
case 4:u=3
a1=t.pop()
m=A.aa(a1)
if(m instanceof A.x7){j=m
m=r.c
if(m!=null)m.S(y.q).f.a2(A.c7(null,null,null,null,null,C.y,null,A.f(j.a,null,null,null,null,null,null,null),null,C.X,null,null,null,null,null,null,null,null,null,null))}else{m=r.c
if(m!=null)m.S(y.q).f.a2(D.c4I)}s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.m(new B.cyc(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$te,w)},
t(d){var x,w=this,v=w.w
v===$&&A.b()
switch(v){case 0:x=w.bkE()
break
case 1:x=w.bm0()
break
case 2:x=w.blz()
break
default:x=D.ctI
break}return new A.tk(v,v,x,null)},
bkE(){var x,w,v,u=this,t=null,s=u.y,r=C.f.C(s.a.a).length!==0&&u.as.length!==0,q=A.aM(y.N)
for(x=J.ab(u.Q),w=u.as;x.p();){v=x.gB(x)
if(C.e.v(w,v.a))q.D(0,v.b)}s=A.yM(t,!1,s,t,"O nome que os clientes veem",t,!1,t,new B.cyg(u),t,t)
if(J.dz(u.Q))q=D.c2W
else{x=A.a([],y.s)
for(w=J.ab(u.Q);w.p();)x.push(w.gB(w).b)
q=new B.V9(x,q,3,u.gbu_(),t)}q=A.x(A.a([new B.qc("Nome do neg\xf3cio",s,t),C.hq,new B.qc("O que fazes (at\xe9 3)",q,t)],y.p),C.C,C.h,C.i)
return A.rB(t,"\xc0 Nossa!",!1,q,new A.oh("Continuar",r?new B.cyh(u):t,!1,t),3,0,t,t,t,t,C.u,"Como se chama o teu neg\xf3cio?",t)},
bm0(){var x,w=this,v=null,u=w.at,t=A.a3_(!0,w.z,v,!1,"Cidade ou morada",v,new B.cym(w),"Onde est\xe1s?"),s=A.X(22),r=u==null
if((r?v:u.w)!=null){x=(r?v:u.x)!=null
r=x}else r=!1
t=A.x(A.a([new B.qc("Onde est\xe1s",t,v),C.R,A.yn(s,r?new A.vg(w.gE9(),v,u.w,u.x,170,v):A.v(C.E,D.aGK,C.m,C.ab,v,v,v,170,v,v,v,v,v)),C.hq,new B.qc("Deslocas-te at\xe9",new B.V9(D.bGT,A.eE([w.ax],y.N),2,new B.cyn(w),v),v)],y.p),C.C,C.h,C.i)
return A.rB(v,"\xc0 Nossa!",!1,t,new A.oh("Continuar",w.gE9().length!==0?new B.cyo(w):v,!1,v),3,1,v,v,new B.cyp(w),v,C.u,"Onde trabalhas?",v)},
blz(){var x,w,v,u,t,s=this,r=null,q=C.f.C(s.y.a.a),p=s.ch,o=s.gbmp(),n=A.a([],y.s)
if(o.length!==0)n.push(o)
if(s.gE9().length!==0)n.push(B.dCb(s.gE9()))
x=C.e.Z(n," ")
n=A.aX(C.z,C.K,1.5)
w=p==null
v=w?r:A.dN4(C.ba,new A.C7(p,1),r)
u=w?D.aH7:r
t=y.p
n=A.at(A.aB(A.bp(C.ak,A.a([A.v(C.E,u,C.m,r,r,new A.L(C.u,v,n,r,r,r,C.aq),r,180,r,r,r,r,180),A.bS(4,A.v(C.E,H.wQ,C.m,r,r,C.fP,r,44,r,r,r,r,44),r,r,r,4,r,r)],t),C.y,C.at,r),180,180),s.gblI(),"Escolher foto de perfil")
v=A.e7(A.X(22),C.bd)
u=A.a([],t)
if(!w)u.push(A.a4h(A.axz(p,!1,C.ba,!1,44,44)))
else u.push(new A.cp(q.length===0?"?":q,44,r,!1,!0,r))
u.push(C.a3)
w=A.a([A.z(A.a([new A.cR(1,C.aV,A.f(q,1,C.O,r,r,C.Q,r,r),r),C.cm,A.b3(C.ik,$.aK,r,r,18)],t),C.r,C.h,C.i,0,r)],t)
if(x.length!==0)w.push(A.f(x,1,C.O,r,r,C.H,r,r))
u.push(A.T(A.x(w,C.A,C.h,C.J),1))
n=A.x(A.a([n,C.bu,A.v(r,A.z(u,C.r,C.h,C.i,0,r),C.m,r,r,new A.cy(C.u,r,r,r,v),r,r,r,C.dx,r,r,r)],t),C.r,C.h,C.J)
w=s.x
return A.rB(r,"\xc0 Nossa!",!0,n,new A.oh("Criar o meu perfil",s.ay==null?r:s.gbkD(),w,r),3,2,r,r,new B.cyi(s),r,C.u,"A tua foto de perfil",r)}}
B.aIn.prototype={
b8(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=e.E($.Ep(),y.i),k=l.gu(l)
if(k==null)x=D.bDK
else{l=A.a([],y.s)
for(w=B.eag(k),v=0;v<6;++v){u=w[v]
if(!u.c)l.push(u.a)}x=l}t=x.length
l=t===0
if(l)w="O teu perfil est\xe1 criado e completo. J\xe1 podes pedir a verifica\xe7\xe3o."
else w="O teu perfil est\xe1 criado. Completa "+(t===1?"este passo":"estes "+t+" passos")+" e pede a verifica\xe7\xe3o."
s=y.p
r=A.a([],s)
if(t>0){q=A.e7(A.X(18),C.bd)
p=A.a([],s)
for(o=x.length,v=0;v<x.length;x.length===o||(0,A.G)(x),++v){u=x[v]
n=new A.bf(C.ce,2,C.K,-1)
p.push(new A.bG(m,40,A.z(A.a([A.v(m,m,C.m,m,m,new A.L(m,m,new A.dA(n,n,n,n),m,m,m,C.aq),m,20,m,m,m,m,20),C.af,A.f(u,m,m,m,m,C.bY,m,m)],s),C.r,C.h,C.i,0,m),m))}C.e.n(r,A.a([A.v(m,A.x(p,C.r,C.h,C.i),C.m,m,m,new A.cy(C.u,m,m,m,q),m,m,m,G.PG,m,m,m),C.hq],s))}l=l?"Pedir a verifica\xe7\xe3o":"Completar o perfil"
r.push(new A.oh(l,new B.bSc(d),!1,m))
return A.rB(w,"\xc0 Nossa!",!0,D.aDX,A.x(r,C.C,C.h,C.J),3,2,new A.uh("Preferes fazer depois?","Ir para o In\xedcio",new B.bSd(d),m),m,m,m,C.u,"J\xe1 est\xe1 quase!",m)}}
B.avZ.prototype={
t(d){var x=null
return A.f(this.c.toUpperCase(),x,x,x,x,C.aA,x,x)}}
B.qc.prototype={
t(d){return A.x(A.a([new B.avZ(this.c,null),C.N,this.d],y.p),C.C,C.h,C.J)}}
B.V9.prototype={
t(d){return A.jG(new B.ben(this))}}
var z=a.updateTypes(["E<~>()","~(c)"])
B.d6p.prototype={
$1(d){return d.length!==0},
$S:5}
B.cye.prototype={
$0(){var x,w,v=this.a,u=this.b
v.Q=u
for(u=J.ab(u),w=this.c,v=v.as;u.p();){x=u.gB(u)
if(C.e.v(w,x.b)&&v.length<3)v.push(x.a)}},
$S:0}
B.cyd.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.cyt.prototype={
$1(d){return d.b===this.a},
$S:96}
B.cys.prototype={
$0(){var x=this.a,w=x.as,v=this.b.a
if(C.e.v(w,v))C.e.K(w,v)
else if(w.length<3)w.push(v)
else x.c.S(y.q).f.a2(D.c4A)},
$S:0}
B.cyq.prototype={
$1(d){return d.a===C.e.gI(this.a.as)},
$S:96}
B.cyr.prototype={
$0(){return D.bQQ},
$S:1615}
B.cyj.prototype={
$0(){var x=this.a
x.ay=this.b
x.ch=this.c},
$S:0}
B.cya.prototype={
$0(){return this.a.x=!0},
$S:0}
B.cyb.prototype={
$1(d){return C.e.v(this.a.as,d.a)},
$S:96}
B.cyc.prototype={
$0(){return this.a.x=!1},
$S:0}
B.cyg.prototype={
$1(d){return this.a.m(new B.cyf())},
$S:3}
B.cyf.prototype={
$0(){},
$S:0}
B.cyh.prototype={
$0(){return this.a.Mb(1)},
$S:0}
B.cyp.prototype={
$0(){return this.a.Mb(0)},
$S:0}
B.cym.prototype={
$1(d){var x=this.a
return x.m(new B.cyl(x,d))},
$S:167}
B.cyl.prototype={
$0(){return this.a.at=this.b},
$S:0}
B.cyn.prototype={
$1(d){var x=this.a
return x.m(new B.cyk(x,d))},
$S:3}
B.cyk.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.cyo.prototype={
$0(){return this.a.Mb(2)},
$S:0}
B.cyi.prototype={
$0(){return this.a.Mb(1)},
$S:0}
B.bSc.prototype={
$0(){return A.ac(this.a).bS(0,"/partner-home",null)},
$S:0}
B.bSd.prototype={
$0(){return A.ac(this.a).bS(0,"/partner-home",null)},
$S:0}
B.ben.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null,p=this.a,o=p.e,n=(e.b-8*(o-1))/o
o=A.a([],y.p)
for(x=p.c,w=x.length,v=p.d,u=0;u<x.length;x.length===w||(0,A.G)(x),++u){t=x[u]
s=v.v(0,t)?C.z:C.u
r=v.v(0,t)?C.u:C.z
o.push(new A.bG(n,q,new A.eO(A.et(C.E,A.f(t,1,C.O,q,q,new A.Q(!0,r,q,q,q,q,14,C.B,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),C.a6,q),q,C.aH,new A.cy(s,q,q,q,C.q3),C.cg,q,44,q,C.lh,q),new B.bem(p,t),t,q),q))}return A.eD(C.br,o,C.m,C.bE,8,8)},
$S:306}
B.bem.prototype={
$0(){return this.a.r.$1(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_0u,w=a._instance_1u
var v
x(v=B.ajY.prototype,"gbez","V6",0)
w(v,"gbu_","bu0",1)
x(v,"gblI","Mh",0)
x(v,"gbkD","te",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bu,[B.d6p,B.cyt,B.cyq,B.cyb,B.cyg,B.cym,B.cyn])
w(B.Cn,A.dF)
w(B.ajY,A.dB)
x(A.bN,[B.cye,B.cyd,B.cys,B.cyr,B.cyj,B.cya,B.cyc,B.cyf,B.cyh,B.cyp,B.cyl,B.cyk,B.cyo,B.cyi,B.bSc,B.bSd,B.bem])
w(B.aIn,A.ev)
x(A.F,[B.avZ,B.qc,B.V9])
w(B.ben,A.cj)})()
A.bw(b.typeUniverse,JSON.parse('{"Cn":{"K":[],"e":[],"h":[]},"ajY":{"a0":["Cn"]},"aIn":{"K":[],"e":[],"h":[]},"avZ":{"F":[],"e":[],"h":[]},"qc":{"F":[],"e":[],"h":[]},"V9":{"F":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.B
return{i:x("ar<zr?>"),A:x("oT"),D:x("cJ"),M:x("e8<c>"),S:x("p<lP>"),s:x("p<c>"),p:x("p<e>"),r:x("qv"),N:x("c"),U:x("a3<c>"),q:x("dk"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aDX=new A.Bx(C.fS,200,null)
D.aGK=new A.b0(C.fy,32,C.a_,null,null,null)
D.aH7=new A.b0(C.ij,40,C.a_,null,null,null)
D.bDK=x(["Fotos do teu trabalho","Pre\xe7os","Dados banc\xe1rios"],y.s)
D.bGT=x(["10 km","25 km","50 km","Todo o pa\xeds"],y.s)
D.bQQ=new A.ir("","","")
D.bML={Maia:0,Amadora:1,"Figueira da Foz":2,"P\xf3voa de Varzim":3,"Covilh\xe3":4,Guarda:5,"Nazar\xe9":6,Ericeira:7,Madeira:8,Trofa:9,"Lourinh\xe3":10,Batalha:11,"Goleg\xe3":12}
D.c05=new A.e8(D.bML,13,y.M)
D.bN6={Porto:0,Funchal:1,Algarve:2,Cartaxo:3,Entroncamento:4,Montijo:5,Seixal:6,Barreiro:7}
D.c06=new A.e8(D.bN6,8,y.M)
D.bMU={"A\xe7ores":0}
D.c0E=new A.e8(D.bMU,1,y.M)
D.c2W=new A.lt(null,148,20,C.hE,0,null)
D.ciW=new A.A("Escolhe at\xe9 3.",null,null,null,null,null,null,null,null,null)
D.c4A=new A.bL(D.ciW,null,null,null,null,null,null,null,null,null,null,null,null,C.X,!1,null,null,null,C.y,null)
D.cfo=new A.A("N\xe3o foi poss\xedvel criar o perfil. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.c4I=new A.bL(D.cfo,null,null,null,null,null,null,null,null,null,null,null,null,C.X,!1,null,null,null,C.y,null)
D.ctI=new B.aIn(null)})()};
(a=>{a["ZzpUdbuiGgWY4lk1XwSTZAyoi/o="]=a.current})($__dart_deferred_initializers__);