((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dnn(d){if(D.bXp.v(0,d))return"no "+d
if(D.bXo.v(0,d))return"na "+d
if(D.bXW.v(0,d))return"nos "+d
return"em "+d},
dVu(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j="P\xf4r",i="Feito"
if(d.z)x="em todo o pa\xeds"
else{w=A.a([],y.s)
v=d.x
if(v.length!==0)w.push(B.dnn(v))
v=d.y
if(v!=null)w.push("at\xe9 "+A.p(v)+" km")
x=C.e.Y(w,", ")}w=d.Q
u=w.length===0?"":C.e.gI(w)
w=d.c
v=d.a
t=v?new A.a6(A.a([u,x],y.s),new B.cU3(),y.U).Y(0," "):"O nome, o que fazes e onde"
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
return A.a([new A.lr("Nome, categoria e zona",t,v,j,C.yt),new A.lr("Foto de perfil",r,s,j,C.a2I),new A.lr("Fotos do teu trabalho",w,q,"Juntar",C.a2J),new A.lr("Descri\xe7\xe3o",o,p,j,C.yt),new A.lr("Pre\xe7os",m,n,j,C.H0),new A.lr("Dados banc\xe1rios",k,l,j,C.H1)],y.S)},
cU3:function cU3(){},
deZ(d){return new B.Bi(d,null)},
Bi:function Bi(d,e){this.d=d
this.a=e},
ahq:function ahq(d,e,f,g){var _=this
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
coN:function coN(d,e,f){this.a=d
this.b=e
this.c=f},
coM:function coM(d,e){this.a=d
this.b=e},
cp1:function cp1(d){this.a=d},
cp0:function cp0(d,e){this.a=d
this.b=e},
coZ:function coZ(d){this.a=d},
cp_:function cp_(){},
coS:function coS(d,e,f){this.a=d
this.b=e
this.c=f},
coJ:function coJ(d){this.a=d},
coK:function coK(d){this.a=d},
coL:function coL(d){this.a=d},
coP:function coP(d){this.a=d},
coO:function coO(){},
coQ:function coQ(d){this.a=d},
coY:function coY(d){this.a=d},
coV:function coV(d){this.a=d},
coU:function coU(d,e){this.a=d
this.b=e},
coW:function coW(d){this.a=d},
coT:function coT(d,e){this.a=d
this.b=e},
coX:function coX(d){this.a=d},
coR:function coR(d){this.a=d},
aEP:function aEP(d){this.a=d},
bLe:function bLe(d){this.a=d},
bLf:function bLf(d){this.a=d},
asS:function asS(d,e){this.c=d
this.a=e},
py:function py(d,e,f){this.c=d
this.d=e
this.a=f},
Tw:function Tw(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.r=g
_.a=h},
b9s:function b9s(d){this.a=d},
b9r:function b9r(d,e){this.a=d
this.b=e}},D,E,F,G,H
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[436]
E=c[394]
F=c[149]
G=c[437]
H=c[254]
B.Bi.prototype={
O(){var x=$.ab()
return new B.ahq(new A.aJ(C.at,x),new A.aJ(C.at,x),E.WU,A.a([],y.s))}}
B.ahq.prototype={
af(){var x,w,v,u=this
u.ar()
x=u.gR().a0(0,$.ba(),y.D).b
w=x==null
v=w?null:x.r
u.w=v===!0?3:C.k.ad(u.a.d,0,3)
v=w?null:x.x
if(v==null)v=""
u.y.sbx(0,v)
if(!w&&J.dG(x.as))u.z.sbx(0,J.fd(x.as))
A.k0(u.gb8P(),y.H)},
Ts(){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Ts=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=s.gR()
x=7
return A.d(p.a0(0,$.rW().gaZ(),y.r).Ok(),$async$Ts)
case 7:r=e
if(s.c==null){x=1
break}p=p.a0(0,$.ba(),y.D).b
o=p==null?null:p.Q
q=o==null?C.a7:o
s.p(new B.coN(s,r,q))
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
KV(d){return this.p(new B.coM(this,d))},
bmM(d){this.p(new B.cp0(this,J.d1H(this.Q,new B.cp1(d))))},
gbfB(){if(this.as.length===0)return""
return J.d1I(this.Q,new B.coZ(this),new B.cp_()).b},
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
break}u.p(new B.coS(u,s,t))
case 1:return A.l(v,w)}})
return A.m($async$L_,w)},
rM(){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$rM=A.j(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:d=r.ay
if(d==null){x=1
break}r.p(new B.coJ(r))
u=4
i=r.gR()
h=$.ba()
q=i.a0(0,h.gaZ(),y.A)
x=q.x!=null?7:8
break
case 7:x=9
return A.d(q.pk(),$async$rM)
case 9:case 8:p=C.f.B(r.y.a.a)
o=i.a0(0,$.rW().gaZ(),y.r)
g=y.D
f=i.a0(0,h,g).b
f=f==null?null:f.b
x=C.f.B(f==null?"":f).length===0?10:11
break
case 10:x=12
return A.d(q.Hv(p),$async$rM)
case 12:case 11:f=J.dH(r.Q,new B.coK(r))
f=A.W(f,f.$ti.i("z.E"))
x=13
return A.d(o.yN(f),$async$rM)
case 13:x=14
return A.d(o.yw(d),$async$rM)
case 14:n=r.ax==="Todo o pa\xeds"
m=A.a([],y.s)
if(r.gDn().length!==0)J.bd(m,r.gDn())
f=n?null:A.e2(C.e.gI(r.ax.split(" ")),null)
x=15
return A.d(o.bFM(p,f,m,n),$async$rM)
case 15:g=i.a0(0,h,g).b
l=g==null?null:g.a
k=r.at
x=l!=null&&k!=null?16:17
break
case 16:u=19
x=22
return A.d(F.aYd(l,k.aE9()),$async$rM)
case 22:i.ah($.aZ7())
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
if(m!=null)m.P(y.q).f.a3(D.c0X)}s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new B.coL(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$rM,w)},
t(d){var x,w=this,v=w.w
v===$&&A.b()
switch(v){case 0:x=w.ba7()
break
case 1:x=w.bff()
break
case 2:x=w.beS()
break
default:x=D.cov
break}return new A.wh(v,v,x,null)},
ba7(){var x,w,v,u=this,t=null,s=u.y,r=C.f.B(s.a.a).length!==0&&u.as.length!==0,q=A.aN(y.N)
for(x=J.ag(u.Q),w=u.as;x.q();){v=x.gD(x)
if(C.e.v(w,v.a))q.C(0,v.b)}s=A.xL(t,!1,s,t,"O nome que os clientes veem",t,!1,t,new B.coP(u),t,t)
if(J.dF(u.Q))q=D.c_b
else{x=A.a([],y.s)
for(w=J.ag(u.Q);w.q();)x.push(w.gD(w).b)
q=new B.Tw(x,q,3,u.gbmL(),t)}q=A.w(A.a([new B.py("Nome do neg\xf3cio",s,t),C.i9,new B.py("O que fazes (at\xe9 3)",q,t)],y.p),C.C,C.h,C.j)
return A.qS(t,"\xc0 Nossa!",!1,q,new A.nO("Continuar",r?new B.coQ(u):t,!1,t),3,0,t,t,t,t,C.u,"Como se chama o teu neg\xf3cio?",t)},
bff(){var x,w=this,v=null,u=w.at,t=A.a15(!0,w.z,v,!1,"Cidade ou morada",v,new B.coV(w),"Onde est\xe1s?"),s=A.a2(22),r=u==null
if((r?v:u.w)!=null){x=(r?v:u.x)!=null
r=x}else r=!1
t=A.w(A.a([new B.py("Onde est\xe1s",t,v),C.V,A.xq(s,r?new A.ul(w.gDn(),v,u.w,u.x,170,v):A.x(C.H,D.aEo,C.p,C.ah,v,v,v,170,v,v,v,v,v)),C.i9,new B.py("Deslocas-te at\xe9",new B.Tw(D.bE8,A.ez([w.ax],y.N),2,new B.coW(w),v),v)],y.p),C.C,C.h,C.j)
return A.qS(v,"\xc0 Nossa!",!1,t,new A.nO("Continuar",w.gDn().length!==0?new B.coX(w):v,!1,v),3,1,v,v,new B.coY(w),v,C.u,"Onde trabalhas?",v)},
beS(){var x,w,v,u,t,s=this,r=null,q=C.f.B(s.y.a.a),p=s.ch,o=s.gbfB(),n=A.a([],y.s)
if(o.length!==0)n.push(o)
if(s.gDn().length!==0)n.push(B.dnn(s.gDn()))
x=C.e.Y(n," ")
n=A.aX(C.y,1.5)
w=p==null
v=w?r:A.dxU(C.bk,new A.B2(p,1),r)
u=w?D.aEN:r
t=y.p
n=A.ay(A.aC(A.bu(C.an,A.a([A.x(C.H,u,C.p,r,r,new A.R(C.u,v,n,r,r,r,C.ar),r,180,r,r,r,r,180),A.c9(4,A.x(C.H,H.w_,C.p,r,r,C.fr,r,44,r,r,r,r,44),r,r,r,4,r,r)],t),C.x,C.ay,r),180,180),s.gbf_(),"Escolher foto de perfil")
v=A.ee(A.a2(22),C.ba)
u=A.a([],t)
if(!w)u.push(A.a2n(A.aut(p,!1,C.bk,!1,44,44)))
else u.push(new A.ch(q.length===0?"?":q,44,r,!1,!0,r))
u.push(C.a6)
w=A.a([A.F(A.a([new A.cY(1,C.b1,A.f(q,1,C.N,r,r,C.a0,r,r),r),C.d_,A.b2(C.hZ,$.aI,r,r,18)],t),C.t,C.h,C.j,0,r)],t)
if(x.length!==0)w.push(A.f(x,1,C.N,r,r,C.J,r,r))
u.push(A.V(A.w(w,C.G,C.h,C.I),1))
n=A.w(A.a([n,C.br,A.x(r,A.F(u,C.t,C.h,C.j,0,r),C.p,r,r,new A.cv(C.u,r,r,r,v),r,r,r,C.ft,r,r,r)],t),C.t,C.h,C.I)
w=s.x
return A.qS(r,"\xc0 Nossa!",!0,n,new A.nO("Criar o meu perfil",s.ay==null?r:s.gbe_(),w,r),3,2,r,r,new B.coR(s),r,C.u,"A tua foto de perfil",r)}}
B.aEP.prototype={
ba(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=e.F($.Di(),y.i),k=l.gu(l)
if(k==null)x=D.bB1
else{l=A.a([],y.s)
for(w=B.dVu(k),v=0;v<6;++v){u=w[v]
if(!u.c)l.push(u.a)}x=l}t=x.length
l=t===0
if(l)w="O teu perfil est\xe1 criado e completo. J\xe1 podes pedir a verifica\xe7\xe3o."
else w="O teu perfil est\xe1 criado. Completa "+(t===1?"este passo":"estes "+t+" passos")+" e pede a verifica\xe7\xe3o."
s=y.p
r=A.a([],s)
if(t>0){q=A.ee(A.a2(18),C.ba)
p=A.a([],s)
for(o=x.length,v=0;v<x.length;x.length===o||(0,A.J)(x),++v){u=x[v]
n=new A.be(C.cO,2,C.ai,-1)
p.push(new A.bI(m,40,A.F(A.a([A.x(m,m,C.p,m,m,new A.R(m,m,new A.dN(n,n,n,n),m,m,m,C.ar),m,20,m,m,m,m,20),C.af,A.f(u,m,m,m,m,C.bT,m,m)],s),C.t,C.h,C.j,0,m),m))}C.e.n(r,A.a([A.x(m,A.w(p,C.t,C.h,C.j),C.p,m,m,new A.cv(C.u,m,m,m,q),m,m,m,G.Oe,m,m,m),C.i9],s))}l=l?"Pedir a verifica\xe7\xe3o":"Completar o perfil"
r.push(new A.nO(l,new B.bLe(d),!1,m))
return A.qS(w,"\xc0 Nossa!",!0,D.aBG,A.w(r,C.C,C.h,C.I),3,2,new A.to("Preferes fazer depois?","Ir para o In\xedcio",new B.bLf(d),m),m,m,m,C.u,"J\xe1 est\xe1 quase!",m)}}
B.asS.prototype={
t(d){var x=null
return A.f(this.c.toUpperCase(),x,x,x,x,C.aI,x,x)}}
B.py.prototype={
t(d){return A.w(A.a([new B.asS(this.c,null),C.M,this.d],y.p),C.C,C.h,C.I)}}
B.Tw.prototype={
t(d){return A.js(new B.b9s(this))}}
var z=a.updateTypes(["E<~>()","~(c)"])
B.cU3.prototype={
$1(d){return d.length!==0},
$S:6}
B.coN.prototype={
$0(){var x,w,v=this.a,u=this.b
v.Q=u
for(u=J.ag(u),w=this.c,v=v.as;u.q();){x=u.gD(u)
if(C.e.v(w,x.b)&&v.length<3)v.push(x.a)}},
$S:0}
B.coM.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.cp1.prototype={
$1(d){return d.b===this.a},
$S:87}
B.cp0.prototype={
$0(){var x=this.a,w=x.as,v=this.b.a
if(C.e.v(w,v))C.e.M(w,v)
else if(w.length<3)w.push(v)
else x.c.P(y.q).f.a3(D.c0P)},
$S:0}
B.coZ.prototype={
$1(d){return d.a===C.e.gI(this.a.as)},
$S:87}
B.cp_.prototype={
$0(){return D.bNo},
$S:1567}
B.coS.prototype={
$0(){var x=this.a
x.ay=this.b
x.ch=this.c},
$S:0}
B.coJ.prototype={
$0(){return this.a.x=!0},
$S:0}
B.coK.prototype={
$1(d){return C.e.v(this.a.as,d.a)},
$S:87}
B.coL.prototype={
$0(){return this.a.x=!1},
$S:0}
B.coP.prototype={
$1(d){return this.a.p(new B.coO())},
$S:3}
B.coO.prototype={
$0(){},
$S:0}
B.coQ.prototype={
$0(){return this.a.KV(1)},
$S:0}
B.coY.prototype={
$0(){return this.a.KV(0)},
$S:0}
B.coV.prototype={
$1(d){var x=this.a
return x.p(new B.coU(x,d))},
$S:138}
B.coU.prototype={
$0(){return this.a.at=this.b},
$S:0}
B.coW.prototype={
$1(d){var x=this.a
return x.p(new B.coT(x,d))},
$S:3}
B.coT.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.coX.prototype={
$0(){return this.a.KV(2)},
$S:0}
B.coR.prototype={
$0(){return this.a.KV(1)},
$S:0}
B.bLe.prototype={
$0(){return A.af(this.a).bQ(0,"/partner-home",null)},
$S:0}
B.bLf.prototype={
$0(){return A.af(this.a).bQ(0,"/partner-home",null)},
$S:0}
B.b9s.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null,p=this.a,o=p.e,n=(e.b-8*(o-1))/o
o=A.a([],y.p)
for(x=p.c,w=x.length,v=p.d,u=0;u<x.length;x.length===w||(0,A.J)(x),++u){t=x[u]
s=v.v(0,t)?C.y:C.u
r=v.v(0,t)?C.u:C.y
o.push(new A.bI(n,q,new A.fA(A.eW(C.H,A.f(t,1,C.N,q,q,new A.O(!0,r,q,q,q,q,14,C.D,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),C.a4,q),q,C.aL,new A.cv(s,q,q,q,C.pg),C.cf,q,44,q,C.kV,q),new B.b9r(p,t),t,q),q))}return A.ey(C.bq,o,C.p,C.bz,8,8)},
$S:267}
B.b9r.prototype={
$0(){return this.a.r.$1(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_0u,w=a._instance_1u
var v
x(v=B.ahq.prototype,"gb8P","Ts",0)
w(v,"gbmL","bmM",1)
x(v,"gbf_","L_",0)
x(v,"gbe_","rM",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bz,[B.cU3,B.cp1,B.coZ,B.coK,B.coP,B.coV,B.coW])
w(B.Bi,A.dJ)
w(B.ahq,A.dA)
x(A.bQ,[B.coN,B.coM,B.cp0,B.cp_,B.coS,B.coJ,B.coL,B.coO,B.coQ,B.coY,B.coU,B.coT,B.coX,B.coR,B.bLe,B.bLf,B.b9r])
w(B.aEP,A.eT)
x(A.G,[B.asS,B.py,B.Tw])
w(B.b9s,A.cy)})()
A.bD(b.typeUniverse,JSON.parse('{"Bi":{"I":[],"e":[],"h":[]},"ahq":{"Y":["Bi"]},"aEP":{"I":[],"e":[],"h":[]},"asS":{"G":[],"e":[],"h":[]},"py":{"G":[],"e":[],"h":[]},"Tw":{"G":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.D
return{i:x("av<yn?>"),A:x("pl"),D:x("cE"),M:x("e5<c>"),S:x("r<lr>"),s:x("r<c>"),p:x("r<e>"),r:x("pO"),N:x("c"),U:x("a6<c>"),q:x("di"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aBG=new A.At(C.fR,200,null)
D.aEo=new A.aY(C.fa,32,C.Z,null,null,null)
D.aEN=new A.aY(C.iB,40,C.Z,null,null,null)
D.bB1=x(["Fotos do teu trabalho","Pre\xe7os","Dados banc\xe1rios"],y.s)
D.bE8=x(["10 km","25 km","50 km","Todo o pa\xeds"],y.s)
D.bNo=new A.id("","","")
D.bJI={Maia:0,Amadora:1,"Figueira da Foz":2,"P\xf3voa de Varzim":3,"Covilh\xe3":4,Guarda:5,"Nazar\xe9":6,Ericeira:7,Madeira:8,Trofa:9,"Lourinh\xe3":10,Batalha:11,"Goleg\xe3":12}
D.bXo=new A.e5(D.bJI,13,y.M)
D.bK2={Porto:0,Funchal:1,Algarve:2,Cartaxo:3,Entroncamento:4,Montijo:5,Seixal:6,Barreiro:7}
D.bXp=new A.e5(D.bK2,8,y.M)
D.bJR={"A\xe7ores":0}
D.bXW=new A.e5(D.bJR,1,y.M)
D.c_b=new A.l2(null,148,20,C.hi,0,null)
D.ceq=new A.C("Escolhe at\xe9 3.",null,null,null,null,null,null,null,null,null)
D.c0P=new A.bJ(D.ceq,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.x,null)
D.cba=new A.C("N\xe3o foi poss\xedvel criar o perfil. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.c0X=new A.bJ(D.cba,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.x,null)
D.cov=new B.aEP(null)})()};
(a=>{a["29YrhCOAfBXXu/+e0B9WDyLnoos="]=a.current})($__dart_deferred_initializers__);