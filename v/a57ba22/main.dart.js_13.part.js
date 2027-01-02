((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dnr(d){if(D.bXA.v(0,d))return"no "+d
if(D.bXz.v(0,d))return"na "+d
if(D.bY6.v(0,d))return"nos "+d
return"em "+d},
dVz(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j="P\xf4r",i="Feito"
if(d.z)x="em todo o pa\xeds"
else{w=A.a([],y.s)
v=d.x
if(v.length!==0)w.push(B.dnr(v))
v=d.y
if(v!=null)w.push("at\xe9 "+A.p(v)+" km")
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
return A.a([new A.lq("Nome, categoria e zona",t,v,j,C.yu),new A.lq("Foto de perfil",r,s,j,C.a2M),new A.lq("Fotos do teu trabalho",w,q,"Juntar",C.a2N),new A.lq("Descri\xe7\xe3o",o,p,j,C.yu),new A.lq("Pre\xe7os",m,n,j,C.H1),new A.lq("Dados banc\xe1rios",k,l,j,C.H2)],y.S)},
cU6:function cU6(){},
df2(d){return new B.Bi(d,null)},
Bi:function Bi(d,e){this.d=d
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
coQ:function coQ(d,e,f){this.a=d
this.b=e
this.c=f},
coP:function coP(d,e){this.a=d
this.b=e},
cp4:function cp4(d){this.a=d},
cp3:function cp3(d,e){this.a=d
this.b=e},
cp1:function cp1(d){this.a=d},
cp2:function cp2(){},
coV:function coV(d,e,f){this.a=d
this.b=e
this.c=f},
coM:function coM(d){this.a=d},
coN:function coN(d){this.a=d},
coO:function coO(d){this.a=d},
coS:function coS(d){this.a=d},
coR:function coR(){},
coT:function coT(d){this.a=d},
cp0:function cp0(d){this.a=d},
coY:function coY(d){this.a=d},
coX:function coX(d,e){this.a=d
this.b=e},
coZ:function coZ(d){this.a=d},
coW:function coW(d,e){this.a=d
this.b=e},
cp_:function cp_(d){this.a=d},
coU:function coU(d){this.a=d},
aES:function aES(d){this.a=d},
bLg:function bLg(d){this.a=d},
bLh:function bLh(d){this.a=d},
asV:function asV(d,e){this.c=d
this.a=e},
px:function px(d,e,f){this.c=d
this.d=e
this.a=f},
Tw:function Tw(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.r=g
_.a=h},
b9u:function b9u(d){this.a=d},
b9t:function b9t(d,e){this.a=d
this.b=e}},D,E,F,G,H
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[437]
E=c[395]
F=c[149]
G=c[438]
H=c[254]
B.Bi.prototype={
O(){var x=$.ab()
return new B.ahs(new A.aJ(C.at,x),new A.aJ(C.at,x),E.WZ,A.a([],y.s))}}
B.ahs.prototype={
af(){var x,w,v,u=this
u.ar()
x=u.gR().a0(0,$.ba(),y.D).b
w=x==null
v=w?null:x.r
u.w=v===!0?3:C.k.ad(u.a.d,0,3)
v=w?null:x.x
if(v==null)v=""
u.y.sbx(0,v)
if(!w&&J.dG(x.as))u.z.sbx(0,J.fe(x.as))
A.k1(u.gb8Q(),y.H)},
Ts(){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Ts=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=s.gR()
x=7
return A.d(p.a0(0,$.rV().gaZ(),y.r).Ok(),$async$Ts)
case 7:r=e
if(s.c==null){x=1
break}p=p.a0(0,$.ba(),y.D).b
o=p==null?null:p.Q
q=o==null?C.a7:o
s.p(new B.coQ(s,r,q))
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
return A.m($async$Ts,w)},
m(){var x=this.y,w=$.ab()
x.a_$=w
x.X$=0
x=this.z
x.a_$=w
x.X$=0
this.a9()},
KV(d){return this.p(new B.coP(this,d))},
bmN(d){this.p(new B.cp3(this,J.d1L(this.Q,new B.cp4(d))))},
gbfC(){if(this.as.length===0)return""
return J.d1M(this.Q,new B.cp1(this),new B.cp2()).b},
gDn(){var x,w=this.at
if(w!=null){x=w.f
return x.length!==0?x:w.a}return C.f.B(this.z.a.a)},
L_(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$L_=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(new A.mm().pN(C.fy),$async$L_)
case 3:s=e
if(s==null){x=1
break}x=4
return A.d(s.jN(),$async$L_)
case 4:t=e
if(u.c==null){x=1
break}u.p(new B.coV(u,s,t))
case 1:return A.l(v,w)}})
return A.m($async$L_,w)},
rM(){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$rM=A.j(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:d=r.ay
if(d==null){x=1
break}r.p(new B.coM(r))
u=4
i=r.gR()
h=$.ba()
q=i.a0(0,h.gaZ(),y.A)
x=q.x!=null?7:8
break
case 7:x=9
return A.d(q.pk(),$async$rM)
case 9:case 8:p=C.f.B(r.y.a.a)
o=i.a0(0,$.rV().gaZ(),y.r)
g=y.D
f=i.a0(0,h,g).b
f=f==null?null:f.b
x=C.f.B(f==null?"":f).length===0?10:11
break
case 10:x=12
return A.d(q.Hv(p),$async$rM)
case 12:case 11:f=J.dH(r.Q,new B.coN(r))
f=A.W(f,f.$ti.i("z.E"))
x=13
return A.d(o.yN(f),$async$rM)
case 13:x=14
return A.d(o.yw(d),$async$rM)
case 14:n=r.ax==="Todo o pa\xeds"
m=A.a([],y.s)
if(r.gDn().length!==0)J.bd(m,r.gDn())
f=n?null:A.e3(C.e.gI(r.ax.split(" ")),null)
x=15
return A.d(o.bFM(p,f,m,n),$async$rM)
case 15:g=i.a0(0,h,g).b
l=g==null?null:g.a
k=r.at
x=l!=null&&k!=null?16:17
break
case 16:u=19
x=22
return A.d(F.aYf(l,k.aEa()),$async$rM)
case 22:i.ah($.aZ9())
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
return A.d(q.Xi(),$async$rM)
case 23:i.ah($.Di())
if(r.c!=null)r.KV(3)
s.push(6)
x=5
break
case 4:u=3
a1=t.pop()
m=A.a9(a1)
if(m instanceof A.wc){j=m
m=r.c
if(m!=null)m.P(y.q).f.a3(A.c0(null,null,null,null,null,C.x,null,A.f(j.a,null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))}else{m=r.c
if(m!=null)m.P(y.q).f.a3(D.c17)}s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new B.coO(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$rM,w)},
t(d){var x,w=this,v=w.w
v===$&&A.b()
switch(v){case 0:x=w.ba8()
break
case 1:x=w.bfg()
break
case 2:x=w.beT()
break
default:x=D.coG
break}return new A.wh(v,v,x,null)},
ba8(){var x,w,v,u=this,t=null,s=u.y,r=C.f.B(s.a.a).length!==0&&u.as.length!==0,q=A.aN(y.N)
for(x=J.ag(u.Q),w=u.as;x.q();){v=x.gD(x)
if(C.e.v(w,v.a))q.C(0,v.b)}s=A.xL(t,!1,s,t,"O nome que os clientes veem",t,!1,t,new B.coS(u),t,t)
if(J.dF(u.Q))q=D.c_m
else{x=A.a([],y.s)
for(w=J.ag(u.Q);w.q();)x.push(w.gD(w).b)
q=new B.Tw(x,q,3,u.gbmM(),t)}q=A.w(A.a([new B.px("Nome do neg\xf3cio",s,t),C.ia,new B.px("O que fazes (at\xe9 3)",q,t)],y.p),C.B,C.h,C.j)
return A.qR(t,"\xc0 Nossa!",!1,q,new A.nO("Continuar",r?new B.coT(u):t,!1,t),3,0,t,t,t,t,C.u,"Como se chama o teu neg\xf3cio?",t)},
bfg(){var x,w=this,v=null,u=w.at,t=A.a15(!0,w.z,v,!1,"Cidade ou morada",v,new B.coY(w),"Onde est\xe1s?"),s=A.a2(22),r=u==null
if((r?v:u.w)!=null){x=(r?v:u.x)!=null
r=x}else r=!1
t=A.w(A.a([new B.px("Onde est\xe1s",t,v),C.V,A.xq(s,r?new A.uk(w.gDn(),v,u.w,u.x,170,v):A.x(C.G,D.aEx,C.p,C.ag,v,v,v,170,v,v,v,v,v)),C.ia,new B.px("Deslocas-te at\xe9",new B.Tw(D.bEi,A.ez([w.ax],y.N),2,new B.coZ(w),v),v)],y.p),C.B,C.h,C.j)
return A.qR(v,"\xc0 Nossa!",!1,t,new A.nO("Continuar",w.gDn().length!==0?new B.cp_(w):v,!1,v),3,1,v,v,new B.cp0(w),v,C.u,"Onde trabalhas?",v)},
beT(){var x,w,v,u,t,s=this,r=null,q=C.f.B(s.y.a.a),p=s.ch,o=s.gbfC(),n=A.a([],y.s)
if(o.length!==0)n.push(o)
if(s.gDn().length!==0)n.push(B.dnr(s.gDn()))
x=C.e.Y(n," ")
n=A.aX(C.y,1.5)
w=p==null
v=w?r:A.dxZ(C.bk,new A.B2(p,1),r)
u=w?D.aEW:r
t=y.p
n=A.ay(A.aC(A.bu(C.an,A.a([A.x(C.G,u,C.p,r,r,new A.R(C.u,v,n,r,r,r,C.ar),r,180,r,r,r,r,180),A.c9(4,A.x(C.G,H.w0,C.p,r,r,C.fr,r,44,r,r,r,r,44),r,r,r,4,r,r)],t),C.x,C.ay,r),180,180),s.gbf0(),"Escolher foto de perfil")
v=A.ef(A.a2(22),C.ba)
u=A.a([],t)
if(!w)u.push(A.a2n(A.auw(p,!1,C.bk,!1,44,44)))
else u.push(new A.ch(q.length===0?"?":q,44,r,!1,!0,r))
u.push(C.a6)
w=A.a([A.F(A.a([new A.cY(1,C.b1,A.f(q,1,C.N,r,r,C.a0,r,r),r),C.d_,A.b2(C.i_,$.aI,r,r,18)],t),C.t,C.h,C.j,0,r)],t)
if(x.length!==0)w.push(A.f(x,1,C.N,r,r,C.J,r,r))
u.push(A.V(A.w(w,C.H,C.h,C.I),1))
n=A.w(A.a([n,C.br,A.x(r,A.F(u,C.t,C.h,C.j,0,r),C.p,r,r,new A.cA(C.u,r,r,r,v),r,r,r,C.ft,r,r,r)],t),C.t,C.h,C.I)
w=s.x
return A.qR(r,"\xc0 Nossa!",!0,n,new A.nO("Criar o meu perfil",s.ay==null?r:s.gbe0(),w,r),3,2,r,r,new B.coU(s),r,C.u,"A tua foto de perfil",r)}}
B.aES.prototype={
ba(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=e.F($.Di(),y.i),k=l.gu(l)
if(k==null)x=D.bBc
else{l=A.a([],y.s)
for(w=B.dVz(k),v=0;v<6;++v){u=w[v]
if(!u.c)l.push(u.a)}x=l}t=x.length
l=t===0
if(l)w="O teu perfil est\xe1 criado e completo. J\xe1 podes pedir a verifica\xe7\xe3o."
else w="O teu perfil est\xe1 criado. Completa "+(t===1?"este passo":"estes "+t+" passos")+" e pede a verifica\xe7\xe3o."
s=y.p
r=A.a([],s)
if(t>0){q=A.ef(A.a2(18),C.ba)
p=A.a([],s)
for(o=x.length,v=0;v<x.length;x.length===o||(0,A.J)(x),++v){u=x[v]
n=new A.be(C.cU,2,C.ai,-1)
p.push(new A.bG(m,40,A.F(A.a([A.x(m,m,C.p,m,m,new A.R(m,m,new A.dN(n,n,n,n),m,m,m,C.ar),m,20,m,m,m,m,20),C.af,A.f(u,m,m,m,m,C.bT,m,m)],s),C.t,C.h,C.j,0,m),m))}C.e.n(r,A.a([A.x(m,A.w(p,C.t,C.h,C.j),C.p,m,m,new A.cA(C.u,m,m,m,q),m,m,m,G.Oi,m,m,m),C.ia],s))}l=l?"Pedir a verifica\xe7\xe3o":"Completar o perfil"
r.push(new A.nO(l,new B.bLg(d),!1,m))
return A.qR(w,"\xc0 Nossa!",!0,D.aBO,A.w(r,C.B,C.h,C.I),3,2,new A.tn("Preferes fazer depois?","Ir para o In\xedcio",new B.bLh(d),m),m,m,m,C.u,"J\xe1 est\xe1 quase!",m)}}
B.asV.prototype={
t(d){var x=null
return A.f(this.c.toUpperCase(),x,x,x,x,C.aI,x,x)}}
B.px.prototype={
t(d){return A.w(A.a([new B.asV(this.c,null),C.M,this.d],y.p),C.B,C.h,C.I)}}
B.Tw.prototype={
t(d){return A.js(new B.b9u(this))}}
var z=a.updateTypes(["E<~>()","~(c)"])
B.cU6.prototype={
$1(d){return d.length!==0},
$S:6}
B.coQ.prototype={
$0(){var x,w,v=this.a,u=this.b
v.Q=u
for(u=J.ag(u),w=this.c,v=v.as;u.q();){x=u.gD(u)
if(C.e.v(w,x.b)&&v.length<3)v.push(x.a)}},
$S:0}
B.coP.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.cp4.prototype={
$1(d){return d.b===this.a},
$S:93}
B.cp3.prototype={
$0(){var x=this.a,w=x.as,v=this.b.a
if(C.e.v(w,v))C.e.M(w,v)
else if(w.length<3)w.push(v)
else x.c.P(y.q).f.a3(D.c1_)},
$S:0}
B.cp1.prototype={
$1(d){return d.a===C.e.gI(this.a.as)},
$S:93}
B.cp2.prototype={
$0(){return D.bNA},
$S:1568}
B.coV.prototype={
$0(){var x=this.a
x.ay=this.b
x.ch=this.c},
$S:0}
B.coM.prototype={
$0(){return this.a.x=!0},
$S:0}
B.coN.prototype={
$1(d){return C.e.v(this.a.as,d.a)},
$S:93}
B.coO.prototype={
$0(){return this.a.x=!1},
$S:0}
B.coS.prototype={
$1(d){return this.a.p(new B.coR())},
$S:3}
B.coR.prototype={
$0(){},
$S:0}
B.coT.prototype={
$0(){return this.a.KV(1)},
$S:0}
B.cp0.prototype={
$0(){return this.a.KV(0)},
$S:0}
B.coY.prototype={
$1(d){var x=this.a
return x.p(new B.coX(x,d))},
$S:150}
B.coX.prototype={
$0(){return this.a.at=this.b},
$S:0}
B.coZ.prototype={
$1(d){var x=this.a
return x.p(new B.coW(x,d))},
$S:3}
B.coW.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.cp_.prototype={
$0(){return this.a.KV(2)},
$S:0}
B.coU.prototype={
$0(){return this.a.KV(1)},
$S:0}
B.bLg.prototype={
$0(){return A.af(this.a).bQ(0,"/partner-home",null)},
$S:0}
B.bLh.prototype={
$0(){return A.af(this.a).bQ(0,"/partner-home",null)},
$S:0}
B.b9u.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null,p=this.a,o=p.e,n=(e.b-8*(o-1))/o
o=A.a([],y.p)
for(x=p.c,w=x.length,v=p.d,u=0;u<x.length;x.length===w||(0,A.J)(x),++u){t=x[u]
s=v.v(0,t)?C.y:C.u
r=v.v(0,t)?C.u:C.y
o.push(new A.bG(n,q,new A.fA(A.eW(C.G,A.f(t,1,C.N,q,q,new A.O(!0,r,q,q,q,q,14,C.D,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),C.a4,q),q,C.aL,new A.cA(s,q,q,q,C.ph),C.cf,q,44,q,C.kV,q),new B.b9t(p,t),t,q),q))}return A.ey(C.bq,o,C.p,C.bA,8,8)},
$S:209}
B.b9t.prototype={
$0(){return this.a.r.$1(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_0u,w=a._instance_1u
var v
x(v=B.ahs.prototype,"gb8Q","Ts",0)
w(v,"gbmM","bmN",1)
x(v,"gbf0","L_",0)
x(v,"gbe0","rM",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bz,[B.cU6,B.cp4,B.cp1,B.coN,B.coS,B.coY,B.coZ])
w(B.Bi,A.dJ)
w(B.ahs,A.dA)
x(A.bQ,[B.coQ,B.coP,B.cp3,B.cp2,B.coV,B.coM,B.coO,B.coR,B.coT,B.cp0,B.coX,B.coW,B.cp_,B.coU,B.bLg,B.bLh,B.b9t])
w(B.aES,A.eT)
x(A.G,[B.asV,B.px,B.Tw])
w(B.b9u,A.cx)})()
A.bE(b.typeUniverse,JSON.parse('{"Bi":{"I":[],"e":[],"h":[]},"ahs":{"Y":["Bi"]},"aES":{"I":[],"e":[],"h":[]},"asV":{"G":[],"e":[],"h":[]},"px":{"G":[],"e":[],"h":[]},"Tw":{"G":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.D
return{i:x("av<yn?>"),A:x("pk"),D:x("cE"),M:x("e5<c>"),S:x("r<lq>"),s:x("r<c>"),p:x("r<e>"),r:x("pN"),N:x("c"),U:x("a6<c>"),q:x("di"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aBO=new A.At(C.fR,200,null)
D.aEx=new A.aY(C.fa,32,C.Z,null,null,null)
D.aEW=new A.aY(C.iB,40,C.Z,null,null,null)
D.bBc=x(["Fotos do teu trabalho","Pre\xe7os","Dados banc\xe1rios"],y.s)
D.bEi=x(["10 km","25 km","50 km","Todo o pa\xeds"],y.s)
D.bNA=new A.id("","","")
D.bJT={Maia:0,Amadora:1,"Figueira da Foz":2,"P\xf3voa de Varzim":3,"Covilh\xe3":4,Guarda:5,"Nazar\xe9":6,Ericeira:7,Madeira:8,Trofa:9,"Lourinh\xe3":10,Batalha:11,"Goleg\xe3":12}
D.bXz=new A.e5(D.bJT,13,y.M)
D.bKd={Porto:0,Funchal:1,Algarve:2,Cartaxo:3,Entroncamento:4,Montijo:5,Seixal:6,Barreiro:7}
D.bXA=new A.e5(D.bKd,8,y.M)
D.bK1={"A\xe7ores":0}
D.bY6=new A.e5(D.bK1,1,y.M)
D.c_m=new A.l2(null,148,20,C.hi,0,null)
D.ceB=new A.C("Escolhe at\xe9 3.",null,null,null,null,null,null,null,null,null)
D.c1_=new A.bJ(D.ceB,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.x,null)
D.cbl=new A.C("N\xe3o foi poss\xedvel criar o perfil. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.c17=new A.bJ(D.cbl,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.x,null)
D.coG=new B.aES(null)})()};
(a=>{a["1MnGR2CilTg+JqlJetfu5bfpmJ4="]=a.current})($__dart_deferred_initializers__);