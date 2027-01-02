((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dnT(d){if(D.bXM.v(0,d))return"no "+d
if(D.bXL.v(0,d))return"na "+d
if(D.bYi.v(0,d))return"nos "+d
return"em "+d},
dVY(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j="P\xf4r",i="Feito"
if(d.z)x="em todo o pa\xeds"
else{w=A.a([],y.s)
v=d.x
if(v.length!==0)w.push(B.dnT(v))
v=d.y
if(v!=null)w.push("at\xe9 "+A.p(v)+" km")
x=C.e.Z(w,", ")}w=d.Q
u=w.length===0?"":C.e.gI(w)
w=d.c
v=d.a
t=v?new A.a6(A.a([u,x],y.s),new B.cUt(),y.U).Z(0," "):"O nome, o que fazes e onde"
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
return A.a([new A.lp("Nome, categoria e zona",t,v,j,C.yv),new A.lp("Foto de perfil",r,s,j,C.a2Y),new A.lp("Fotos do teu trabalho",w,q,"Juntar",C.a2Z),new A.lp("Descri\xe7\xe3o",o,p,j,C.yv),new A.lp("Pre\xe7os",m,n,j,C.H7),new A.lp("Dados banc\xe1rios",k,l,j,C.H8)],y.S)},
cUt:function cUt(){},
dfv(d){return new B.Bj(d,null)},
Bj:function Bj(d,e){this.d=d
this.a=e},
ahs:function ahs(d,e,f,g){var _=this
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
cpe:function cpe(d,e,f){this.a=d
this.b=e
this.c=f},
cpd:function cpd(d,e){this.a=d
this.b=e},
cpt:function cpt(d){this.a=d},
cps:function cps(d,e){this.a=d
this.b=e},
cpq:function cpq(d){this.a=d},
cpr:function cpr(){},
cpj:function cpj(d,e,f){this.a=d
this.b=e
this.c=f},
cpa:function cpa(d){this.a=d},
cpb:function cpb(d){this.a=d},
cpc:function cpc(d){this.a=d},
cpg:function cpg(d){this.a=d},
cpf:function cpf(){},
cph:function cph(d){this.a=d},
cpp:function cpp(d){this.a=d},
cpm:function cpm(d){this.a=d},
cpl:function cpl(d,e){this.a=d
this.b=e},
cpn:function cpn(d){this.a=d},
cpk:function cpk(d,e){this.a=d
this.b=e},
cpo:function cpo(d){this.a=d},
cpi:function cpi(d){this.a=d},
aEQ:function aEQ(d){this.a=d},
bLi:function bLi(d){this.a=d},
bLj:function bLj(d){this.a=d},
asV:function asV(d,e){this.c=d
this.a=e},
py:function py(d,e,f){this.c=d
this.d=e
this.a=f},
Tz:function Tz(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.r=g
_.a=h},
b9t:function b9t(d){this.a=d},
b9s:function b9s(d,e){this.a=d
this.b=e}},D,E,F,G,H
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[443]
E=c[403]
F=c[152]
G=c[444]
H=c[259]
B.Bj.prototype={
P(){var x=$.ac()
return new B.ahs(new A.aJ(C.at,x),new A.aJ(C.at,x),E.X7,A.a([],y.s))}}
B.ahs.prototype={
af(){var x,w,v,u=this
u.au()
x=u.gO().a_(0,$.b8(),y.D).b
w=x==null
v=w?null:x.r
u.w=v===!0?3:C.k.ad(u.a.d,0,3)
v=w?null:x.x
if(v==null)v=""
u.y.sbx(0,v)
if(!w&&J.dK(x.as))u.z.sbx(0,J.fe(x.as))
A.k1(u.gb8M(),y.H)},
Tt(){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Tt=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=s.gO()
x=7
return A.d(p.a_(0,$.rW().gaZ(),y.r).Ok(),$async$Tt)
case 7:r=e
if(s.c==null){x=1
break}p=p.a_(0,$.b8(),y.D).b
o=p==null?null:p.Q
q=o==null?C.a8:o
s.p(new B.cpe(s,r,q))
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
return A.m($async$Tt,w)},
n(){var x=this.y,w=$.ac()
x.a0$=w
x.X$=0
x=this.z
x.a0$=w
x.X$=0
this.a8()},
KT(d){return this.p(new B.cpd(this,d))},
bmF(d){this.p(new B.cps(this,J.d29(this.Q,new B.cpt(d))))},
gbfx(){if(this.as.length===0)return""
return J.d2a(this.Q,new B.cpq(this),new B.cpr()).b},
gDm(){var x,w=this.at
if(w!=null){x=w.f
return x.length!==0?x:w.a}return C.f.B(this.z.a.a)},
KY(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$KY=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(new A.mn().pL(C.fy),$async$KY)
case 3:s=e
if(s==null){x=1
break}x=4
return A.d(s.jN(),$async$KY)
case 4:t=e
if(u.c==null){x=1
break}u.p(new B.cpj(u,s,t))
case 1:return A.l(v,w)}})
return A.m($async$KY,w)},
rK(){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$rK=A.j(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:d=r.ay
if(d==null){x=1
break}r.p(new B.cpa(r))
u=4
i=r.gO()
h=$.b8()
q=i.a_(0,h.gaZ(),y.A)
x=q.x!=null?7:8
break
case 7:x=9
return A.d(q.pi(),$async$rK)
case 9:case 8:p=C.f.B(r.y.a.a)
o=i.a_(0,$.rW().gaZ(),y.r)
g=y.D
f=i.a_(0,h,g).b
f=f==null?null:f.b
x=C.f.B(f==null?"":f).length===0?10:11
break
case 10:x=12
return A.d(q.Ht(p),$async$rK)
case 12:case 11:f=J.ds(r.Q,new B.cpb(r))
f=A.W(f,f.$ti.i("z.E"))
x=13
return A.d(o.yM(f),$async$rK)
case 13:x=14
return A.d(o.yv(d),$async$rK)
case 14:n=r.ax==="Todo o pa\xeds"
m=A.a([],y.s)
if(r.gDm().length!==0)J.bd(m,r.gDm())
f=n?null:A.e2(C.e.gI(r.ax.split(" ")),null)
x=15
return A.d(o.bFF(p,f,m,n),$async$rK)
case 15:g=i.a_(0,h,g).b
l=g==null?null:g.a
k=r.at
x=l!=null&&k!=null?16:17
break
case 16:u=19
x=22
return A.d(F.aYe(l,k.aEc()),$async$rK)
case 22:i.ai($.aZ8())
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
return A.d(q.Xj(),$async$rK)
case 23:i.ai($.Di())
if(r.c!=null)r.KT(3)
s.push(6)
x=5
break
case 4:u=3
a1=t.pop()
m=A.a9(a1)
if(m instanceof A.we){j=m
m=r.c
if(m!=null)m.R(y.q).f.a3(A.c1(null,null,null,null,null,C.x,null,A.f(j.a,null,null,null,null,null,null,null),null,C.V,null,null,null,null,null,null,null,null,null,null))}else{m=r.c
if(m!=null)m.R(y.q).f.a3(D.c1j)}s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new B.cpc(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$rK,w)},
t(d){var x,w=this,v=w.w
v===$&&A.b()
switch(v){case 0:x=w.ba3()
break
case 1:x=w.bfb()
break
case 2:x=w.beO()
break
default:x=D.coS
break}return new A.wj(v,v,x,null)},
ba3(){var x,w,v,u=this,t=null,s=u.y,r=C.f.B(s.a.a).length!==0&&u.as.length!==0,q=A.aN(y.N)
for(x=J.ag(u.Q),w=u.as;x.q();){v=x.gD(x)
if(C.e.v(w,v.a))q.C(0,v.b)}s=A.xO(t,!1,s,t,"O nome que os clientes veem",t,!1,t,new B.cpg(u),t,t)
if(J.dJ(u.Q))q=D.c_x
else{x=A.a([],y.s)
for(w=J.ag(u.Q);w.q();)x.push(w.gD(w).b)
q=new B.Tz(x,q,3,u.gbmE(),t)}q=A.w(A.a([new B.py("Nome do neg\xf3cio",s,t),C.ia,new B.py("O que fazes (at\xe9 3)",q,t)],y.p),C.B,C.h,C.i)
return A.qQ(t,"\xc0 Nossa!",!1,q,new A.nO("Continuar",r?new B.cph(u):t,!1,t),3,0,t,t,t,t,C.u,"Como se chama o teu neg\xf3cio?",t)},
bfb(){var x,w=this,v=null,u=w.at,t=A.a14(!0,w.z,v,!1,"Cidade ou morada",v,new B.cpm(w),"Onde est\xe1s?"),s=A.a1(22),r=u==null
if((r?v:u.w)!=null){x=(r?v:u.x)!=null
r=x}else r=!1
t=A.w(A.a([new B.py("Onde est\xe1s",t,v),C.U,A.xs(s,r?new A.um(w.gDm(),v,u.w,u.x,170,v):A.x(C.F,D.aEL,C.o,C.ag,v,v,v,170,v,v,v,v,v)),C.ia,new B.py("Deslocas-te at\xe9",new B.Tz(D.bEt,A.eA([w.ax],y.N),2,new B.cpn(w),v),v)],y.p),C.B,C.h,C.i)
return A.qQ(v,"\xc0 Nossa!",!1,t,new A.nO("Continuar",w.gDm().length!==0?new B.cpo(w):v,!1,v),3,1,v,v,new B.cpp(w),v,C.u,"Onde trabalhas?",v)},
beO(){var x,w,v,u,t,s=this,r=null,q=C.f.B(s.y.a.a),p=s.ch,o=s.gbfx(),n=A.a([],y.s)
if(o.length!==0)n.push(o)
if(s.gDm().length!==0)n.push(B.dnT(s.gDm()))
x=C.e.Z(n," ")
n=A.aX(C.y,1.5)
w=p==null
v=w?r:A.dyo(C.bk,new A.B3(p,1),r)
u=w?D.aF9:r
t=y.p
n=A.ay(A.aA(A.bu(C.an,A.a([A.x(C.F,u,C.o,r,r,new A.R(C.u,v,n,r,r,r,C.ap),r,180,r,r,r,r,180),A.ca(4,A.x(C.F,H.w0,C.o,r,r,C.fs,r,44,r,r,r,r,44),r,r,r,4,r,r)],t),C.x,C.ay,r),180,180),s.gbeW(),"Escolher foto de perfil")
v=A.eg(A.a1(22),C.bb)
u=A.a([],t)
if(!w)u.push(A.a2m(A.auv(p,!1,C.bk,!1,44,44)))
else u.push(new A.cj(q.length===0?"?":q,44,r,!1,!0,r))
u.push(C.a6)
w=A.a([A.F(A.a([new A.cX(1,C.b1,A.f(q,1,C.N,r,r,C.a0,r,r),r),C.cO,A.b2(C.i_,$.aI,r,r,18)],t),C.t,C.h,C.i,0,r)],t)
if(x.length!==0)w.push(A.f(x,1,C.N,r,r,C.J,r,r))
u.push(A.U(A.w(w,C.H,C.h,C.I),1))
n=A.w(A.a([n,C.br,A.x(r,A.F(u,C.t,C.h,C.i,0,r),C.o,r,r,new A.cz(C.u,r,r,r,v),r,r,r,C.fu,r,r,r)],t),C.t,C.h,C.I)
w=s.x
return A.qQ(r,"\xc0 Nossa!",!0,n,new A.nO("Criar o meu perfil",s.ay==null?r:s.gbdW(),w,r),3,2,r,r,new B.cpi(s),r,C.u,"A tua foto de perfil",r)}}
B.aEQ.prototype={
ba(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=e.F($.Di(),y.i),k=l.gu(l)
if(k==null)x=D.bBn
else{l=A.a([],y.s)
for(w=B.dVY(k),v=0;v<6;++v){u=w[v]
if(!u.c)l.push(u.a)}x=l}t=x.length
l=t===0
if(l)w="O teu perfil est\xe1 criado e completo. J\xe1 podes pedir a verifica\xe7\xe3o."
else w="O teu perfil est\xe1 criado. Completa "+(t===1?"este passo":"estes "+t+" passos")+" e pede a verifica\xe7\xe3o."
s=y.p
r=A.a([],s)
if(t>0){q=A.eg(A.a1(18),C.bb)
p=A.a([],s)
for(o=x.length,v=0;v<x.length;x.length===o||(0,A.J)(x),++v){u=x[v]
n=new A.be(C.cQ,2,C.ai,-1)
p.push(new A.bH(m,40,A.F(A.a([A.x(m,m,C.o,m,m,new A.R(m,m,new A.dP(n,n,n,n),m,m,m,C.ap),m,20,m,m,m,m,20),C.af,A.f(u,m,m,m,m,C.bT,m,m)],s),C.t,C.h,C.i,0,m),m))}C.e.m(r,A.a([A.x(m,A.w(p,C.t,C.h,C.i),C.o,m,m,new A.cz(C.u,m,m,m,q),m,m,m,G.Oo,m,m,m),C.ia],s))}l=l?"Pedir a verifica\xe7\xe3o":"Completar o perfil"
r.push(new A.nO(l,new B.bLi(d),!1,m))
return A.qQ(w,"\xc0 Nossa!",!0,D.aC2,A.w(r,C.B,C.h,C.I),3,2,new A.to("Preferes fazer depois?","Ir para o In\xedcio",new B.bLj(d),m),m,m,m,C.u,"J\xe1 est\xe1 quase!",m)}}
B.asV.prototype={
t(d){var x=null
return A.f(this.c.toUpperCase(),x,x,x,x,C.aG,x,x)}}
B.py.prototype={
t(d){return A.w(A.a([new B.asV(this.c,null),C.M,this.d],y.p),C.B,C.h,C.I)}}
B.Tz.prototype={
t(d){return A.jP(new B.b9t(this))}}
var z=a.updateTypes(["E<~>()","~(c)"])
B.cUt.prototype={
$1(d){return d.length!==0},
$S:6}
B.cpe.prototype={
$0(){var x,w,v=this.a,u=this.b
v.Q=u
for(u=J.ag(u),w=this.c,v=v.as;u.q();){x=u.gD(u)
if(C.e.v(w,x.b)&&v.length<3)v.push(x.a)}},
$S:0}
B.cpd.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.cpt.prototype={
$1(d){return d.b===this.a},
$S:90}
B.cps.prototype={
$0(){var x=this.a,w=x.as,v=this.b.a
if(C.e.v(w,v))C.e.M(w,v)
else if(w.length<3)w.push(v)
else x.c.R(y.q).f.a3(D.c1b)},
$S:0}
B.cpq.prototype={
$1(d){return d.a===C.e.gI(this.a.as)},
$S:90}
B.cpr.prototype={
$0(){return D.bNN},
$S:1567}
B.cpj.prototype={
$0(){var x=this.a
x.ay=this.b
x.ch=this.c},
$S:0}
B.cpa.prototype={
$0(){return this.a.x=!0},
$S:0}
B.cpb.prototype={
$1(d){return C.e.v(this.a.as,d.a)},
$S:90}
B.cpc.prototype={
$0(){return this.a.x=!1},
$S:0}
B.cpg.prototype={
$1(d){return this.a.p(new B.cpf())},
$S:3}
B.cpf.prototype={
$0(){},
$S:0}
B.cph.prototype={
$0(){return this.a.KT(1)},
$S:0}
B.cpp.prototype={
$0(){return this.a.KT(0)},
$S:0}
B.cpm.prototype={
$1(d){var x=this.a
return x.p(new B.cpl(x,d))},
$S:137}
B.cpl.prototype={
$0(){return this.a.at=this.b},
$S:0}
B.cpn.prototype={
$1(d){var x=this.a
return x.p(new B.cpk(x,d))},
$S:3}
B.cpk.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.cpo.prototype={
$0(){return this.a.KT(2)},
$S:0}
B.cpi.prototype={
$0(){return this.a.KT(1)},
$S:0}
B.bLi.prototype={
$0(){return A.ad(this.a).bP(0,"/partner-home",null)},
$S:0}
B.bLj.prototype={
$0(){return A.ad(this.a).bP(0,"/partner-home",null)},
$S:0}
B.b9t.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null,p=this.a,o=p.e,n=(e.b-8*(o-1))/o
o=A.a([],y.p)
for(x=p.c,w=x.length,v=p.d,u=0;u<x.length;x.length===w||(0,A.J)(x),++u){t=x[u]
s=v.v(0,t)?C.y:C.u
r=v.v(0,t)?C.u:C.y
o.push(new A.bH(n,q,new A.fA(A.eX(C.F,A.f(t,1,C.N,q,q,new A.P(!0,r,q,q,q,q,14,C.D,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),C.a4,q),q,C.aL,new A.cz(s,q,q,q,C.pk),C.cg,q,44,q,C.kX,q),new B.b9s(p,t),t,q),q))}return A.ez(C.bq,o,C.o,C.bA,8,8)},
$S:273}
B.b9s.prototype={
$0(){return this.a.r.$1(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_0u,w=a._instance_1u
var v
x(v=B.ahs.prototype,"gb8M","Tt",0)
w(v,"gbmE","bmF",1)
x(v,"gbeW","KY",0)
x(v,"gbdW","rK",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bw,[B.cUt,B.cpt,B.cpq,B.cpb,B.cpg,B.cpm,B.cpn])
w(B.Bj,A.dE)
w(B.ahs,A.dy)
x(A.bP,[B.cpe,B.cpd,B.cps,B.cpr,B.cpj,B.cpa,B.cpc,B.cpf,B.cph,B.cpp,B.cpl,B.cpk,B.cpo,B.cpi,B.bLi,B.bLj,B.b9s])
w(B.aEQ,A.eE)
x(A.G,[B.asV,B.py,B.Tz])
w(B.b9t,A.cq)})()
A.bz(b.typeUniverse,JSON.parse('{"Bj":{"I":[],"e":[],"h":[]},"ahs":{"Y":["Bj"]},"aEQ":{"I":[],"e":[],"h":[]},"asV":{"G":[],"e":[],"h":[]},"py":{"G":[],"e":[],"h":[]},"Tz":{"G":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.A
return{i:x("au<yp?>"),A:x("pl"),D:x("cF"),M:x("e5<c>"),S:x("r<lp>"),s:x("r<c>"),p:x("r<e>"),r:x("pN"),N:x("c"),U:x("a6<c>"),q:x("di"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aC2=new A.At(C.fT,200,null)
D.aEL=new A.aY(C.fb,32,C.Z,null,null,null)
D.aF9=new A.aY(C.iA,40,C.Z,null,null,null)
D.bBn=x(["Fotos do teu trabalho","Pre\xe7os","Dados banc\xe1rios"],y.s)
D.bEt=x(["10 km","25 km","50 km","Todo o pa\xeds"],y.s)
D.bNN=new A.id("","","")
D.bK4={Maia:0,Amadora:1,"Figueira da Foz":2,"P\xf3voa de Varzim":3,"Covilh\xe3":4,Guarda:5,"Nazar\xe9":6,Ericeira:7,Madeira:8,Trofa:9,"Lourinh\xe3":10,Batalha:11,"Goleg\xe3":12}
D.bXL=new A.e5(D.bK4,13,y.M)
D.bKp={Porto:0,Funchal:1,Algarve:2,Cartaxo:3,Entroncamento:4,Montijo:5,Seixal:6,Barreiro:7}
D.bXM=new A.e5(D.bKp,8,y.M)
D.bKd={"A\xe7ores":0}
D.bYi=new A.e5(D.bKd,1,y.M)
D.c_x=new A.l2(null,148,20,C.hj,0,null)
D.ceN=new A.D("Escolhe at\xe9 3.",null,null,null,null,null,null,null,null,null)
D.c1b=new A.bJ(D.ceN,null,null,null,null,null,null,null,null,null,null,null,null,C.V,!1,null,null,null,C.x,null)
D.cbx=new A.D("N\xe3o foi poss\xedvel criar o perfil. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.c1j=new A.bJ(D.cbx,null,null,null,null,null,null,null,null,null,null,null,null,C.V,!1,null,null,null,C.x,null)
D.coS=new B.aEQ(null)})()};
(a=>{a["9VsLZ4PJOi2OgAZsBIB2rgH7pOA="]=a.current})($__dart_deferred_initializers__);