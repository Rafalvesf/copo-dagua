((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dvs(d){if(D.c_b.v(0,d))return"no "+d
if(D.c_a.v(0,d))return"na "+d
if(D.c_H.v(0,d))return"nos "+d
return"em "+d},
e1W(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j="P\xf4r",i="Feito"
if(d.z)x="em todo o pa\xeds"
else{w=A.a([],y.s)
v=d.x
if(v.length!==0)w.push(B.dvs(v))
v=d.y
if(v!=null)w.push("at\xe9 "+A.n(v)+" km")
x=C.e.a_(w,", ")}w=d.Q
u=w.length===0?"":C.e.gI(w)
w=d.c
v=d.a
t=v?new A.a2(A.a([u,x],y.s),new B.d0D(),y.U).a_(0," "):"O nome, o que fazes e onde"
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
return A.a([new A.lD("Nome, categoria e zona",t,v,j,C.z7),new A.lD("Foto de perfil",r,s,j,C.a3X),new A.lD("Fotos do teu trabalho",w,q,"Juntar",C.a3Y),new A.lD("Descri\xe7\xe3o",o,p,j,C.z7),new A.lD("Pre\xe7os",m,n,j,C.HU),new A.lD("Dados banc\xe1rios",k,l,j,C.HV)],y.S)},
d0D:function d0D(){},
dnn(d){return new B.BP(d,null)},
BP:function BP(d,e){this.d=d
this.a=e},
aig:function aig(d,e,f,g){var _=this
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
csr:function csr(d,e,f){this.a=d
this.b=e
this.c=f},
csq:function csq(d,e){this.a=d
this.b=e},
csG:function csG(d){this.a=d},
csF:function csF(d,e){this.a=d
this.b=e},
csD:function csD(d){this.a=d},
csE:function csE(){},
csw:function csw(d,e,f){this.a=d
this.b=e
this.c=f},
csn:function csn(d){this.a=d},
cso:function cso(d){this.a=d},
csp:function csp(d){this.a=d},
cst:function cst(d){this.a=d},
css:function css(){},
csu:function csu(d){this.a=d},
csC:function csC(d){this.a=d},
csz:function csz(d){this.a=d},
csy:function csy(d,e){this.a=d
this.b=e},
csA:function csA(d){this.a=d},
csx:function csx(d,e){this.a=d
this.b=e},
csB:function csB(d){this.a=d},
csv:function csv(d){this.a=d},
aFq:function aFq(d){this.a=d},
bLS:function bLS(d){this.a=d},
bLT:function bLT(d){this.a=d},
au3:function au3(d,e){this.c=d
this.a=e},
pQ:function pQ(d,e,f){this.c=d
this.d=e
this.a=f},
U0:function U0(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.r=g
_.a=h},
baS:function baS(d){this.a=d},
baR:function baR(d,e){this.a=d
this.b=e}},D,E,F,G,H
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[495]
E=c[444]
F=c[170]
G=c[496]
H=c[491]
B.BP.prototype={
R(){var x=$.ac()
return new B.aig(new A.aK(C.ax,x),new A.aK(C.ax,x),E.Y5,A.a([],y.s))}}
B.aig.prototype={
aa(){var x,w,v,u=this
u.am()
x=u.gO().Y(0,$.b8(),y.D).b
w=x==null
v=w?null:x.r
u.w=v===!0?3:C.l.a5(u.a.d,0,3)
v=w?null:x.x
if(v==null)v=""
u.y.sbp(0,v)
if(!w&&J.eb(x.as))u.z.sbp(0,J.fm(x.as))
A.ju(u.gbbP(),y.H)},
Ug(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Ug=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=s.gO()
x=7
return A.d(p.Y(0,$.ts().gaW(),y.r).OR(),$async$Ug)
case 7:r=e
if(s.c==null){x=1
break}p=p.Y(0,$.b8(),y.D).b
o=p==null?null:p.Q
q=o==null?C.ae:o
s.m(new B.csr(s,r,q))
u=2
x=6
break
case 4:u=3
m=t.pop()
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Ug,w)},
p(){var x=this.y,w=$.ac()
x.U$=w
x.X$=0
x=this.z
x.U$=w
x.X$=0
this.a8()},
Li(d){return this.m(new B.csq(this,d))},
bqV(d){this.m(new B.csF(this,J.d9N(this.Q,new B.csG(d))))},
gbjD(){if(this.as.length===0)return""
return J.d9O(this.Q,new B.csD(this),new B.csE()).b},
gDw(){var x,w=this.at
if(w!=null){x=w.f
return x.length!==0?x:w.a}return C.f.C(this.z.a.a)},
Lo(){var x=0,w=A.m(y.H),v,u=this,t,s
var $async$Lo=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:x=3
return A.d(new A.m5().pE(C.fw),$async$Lo)
case 3:s=e
if(s==null){x=1
break}x=4
return A.d(s.jw(),$async$Lo)
case 4:t=e
if(u.c==null){x=1
break}u.m(new B.csw(u,s,t))
case 1:return A.k(v,w)}})
return A.l($async$Lo,w)},
rF(){var x=0,w=A.m(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$rF=A.i(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:d=r.ay
if(d==null){x=1
break}r.m(new B.csn(r))
u=4
i=r.gO()
h=$.b8()
q=i.Y(0,h.gaW(),y.A)
x=q.x!=null?7:8
break
case 7:x=9
return A.d(q.pb(),$async$rF)
case 9:case 8:p=C.f.C(r.y.a.a)
o=i.Y(0,$.ts().gaW(),y.r)
g=y.D
f=i.Y(0,h,g).b
f=f==null?null:f.b
x=C.f.C(f==null?"":f).length===0?10:11
break
case 10:x=12
return A.d(q.HK(p),$async$rF)
case 12:case 11:f=J.dl(r.Q,new B.cso(r))
f=A.Z(f,f.$ti.i("D.E"))
x=13
return A.d(o.yU(f),$async$rF)
case 13:x=14
return A.d(o.yE(d),$async$rF)
case 14:n=r.ax==="Todo o pa\xeds"
m=A.a([],y.s)
if(r.gDw().length!==0)J.b4(m,r.gDw())
f=n?null:A.e3(C.e.gI(r.ax.split(" ")),null)
x=15
return A.d(o.bJT(p,f,m,n),$async$rF)
case 15:g=i.Y(0,h,g).b
l=g==null?null:g.a
k=r.at
x=l!=null&&k!=null?16:17
break
case 16:u=19
x=22
return A.d(F.aZo(l,k.aGd()),$async$rF)
case 22:i.a9($.b_m())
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
return A.d(q.Ya(),$async$rF)
case 23:i.a9($.DR())
if(r.c!=null)r.Li(3)
s.push(6)
x=5
break
case 4:u=3
a1=t.pop()
m=A.af(a1)
if(m instanceof A.wF){j=m
m=r.c
if(m!=null)m.T(y.q).f.a2(A.c2(null,null,null,null,null,C.x,null,A.f(j.a,null,null,null,null,null,null,null,null),null,C.W,null,null,null,null,null,null,null,null,null,null))}else{m=r.c
if(m!=null)m.T(y.q).f.a2(D.c3L)}s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.m(new B.csp(r))
x=s.pop()
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$rF,w)},
t(d){var x,w=this,v=w.w
v===$&&A.b()
switch(v){case 0:x=w.bhT()
break
case 1:x=w.bjf()
break
case 2:x=w.biO()
break
default:x=D.csQ
break}return new A.qn(v,v,x,null)},
bhT(){var x,w,v,u=this,t=null,s=u.y,r=C.f.C(s.a.a).length!==0&&u.as.length!==0,q=A.aM(y.N)
for(x=J.a9(u.Q),w=u.as;x.q();){v=x.gB(x)
if(C.e.v(w,v.a))q.D(0,v.b)}s=A.ye(t,!1,s,t,"O nome que os clientes veem",t,!1,t,new B.cst(u),t,t)
if(J.df(u.Q))q=D.c1Z
else{x=A.a([],y.s)
for(w=J.a9(u.Q);w.q();)x.push(w.gB(w).b)
q=new B.U0(x,q,3,u.gbqU(),t)}q=A.u(A.a([new B.pQ("Nome do neg\xf3cio",s,t),C.hn,new B.pQ("O que fazes (at\xe9 3)",q,t)],y.p),C.B,t,C.h,C.i)
return A.rg(t,"\xc0 Nossa!",!1,q,new A.nO("Continuar",r?new B.csu(u):t,!1,t),3,0,t,t,t,t,C.u,"Como se chama o teu neg\xf3cio?",t)},
bjf(){var x,w=this,v=null,u=w.at,t=A.a1v(!0,w.z,v,!1,"Cidade ou morada",v,new B.csz(w),"Onde est\xe1s?"),s=A.V(22),r=u==null
if((r?v:u.w)!=null){x=(r?v:u.x)!=null
r=x}else r=!1
t=A.u(A.a([new B.pQ("Onde est\xe1s",t,v),C.R,A.Ax(s,r?new A.uS(w.gDw(),v,u.w,u.x,170,v):A.t(C.E,D.aFU,C.m,C.ab,v,v,v,170,v,v,v,v,v)),C.hn,new B.pQ("Deslocas-te at\xe9",new B.U0(D.bG8,A.eI([w.ax],y.N),2,new B.csA(w),v),v)],y.p),C.B,v,C.h,C.i)
return A.rg(v,"\xc0 Nossa!",!1,t,new A.nO("Continuar",w.gDw().length!==0?new B.csB(w):v,!1,v),3,1,v,v,new B.csC(w),v,C.u,"Onde trabalhas?",v)},
biO(){var x,w,v,u,t,s=this,r=null,q=C.f.C(s.y.a.a),p=s.ch,o=s.gbjD(),n=A.a([],y.s)
if(o.length!==0)n.push(o)
if(s.gDw().length!==0)n.push(B.dvs(s.gDw()))
x=C.e.a_(n," ")
n=A.aO(C.z,C.K,1.5)
w=p==null
v=w?r:A.dFK(C.b5,new A.BA(p,1),r)
u=w?D.aGh:r
t=y.p
n=A.ap(A.ay(A.bb(C.aj,A.a([A.t(C.E,u,C.m,r,r,new A.J(C.u,v,n,r,r,r,C.as),r,180,r,r,r,r,180),A.bu(4,A.t(C.E,H.Fo,C.m,r,r,C.iC,r,44,r,r,r,r,44),r,r,r,4,r,r)],t),C.x,C.ao,r),180,180),s.gbiX(),"Escolher foto de perfil")
v=A.e4(A.V(22),C.b4)
u=A.a([],t)
if(!w)u.push(A.a2O(A.avt(p,!1,C.b5,!1,44,44)))
else u.push(new A.cm(q.length===0?"?":q,44,r,!1,!0,r))
u.push(C.a0)
w=A.a([A.y(A.a([new A.cD(1,C.aQ,A.f(q,r,1,C.M,r,r,C.Q,r,r),r),C.cb,A.b_(C.ic,$.aJ,r,r,18)],t),C.r,r,C.h,C.i,0,r)],t)
if(x.length!==0)w.push(A.f(x,r,1,C.M,r,r,C.G,r,r))
u.push(A.S(A.u(w,C.A,r,C.h,C.I),1))
n=A.u(A.a([n,C.bp,A.t(r,A.y(u,C.r,r,C.h,C.i,0,r),C.m,r,r,new A.cB(C.u,r,r,r,v),r,r,r,C.dE,r,r,r)],t),C.r,r,C.h,C.I)
w=s.x
return A.rg(r,"\xc0 Nossa!",!0,n,new A.nO("Criar o meu perfil",s.ay==null?r:s.gbhS(),w,r),3,2,r,r,new B.csv(s),r,C.u,"A tua foto de perfil",r)}}
B.aFq.prototype={
b3(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=e.E($.DR(),y.i),k=l.gu(l)
if(k==null)x=D.bD0
else{l=A.a([],y.s)
for(w=B.e1W(k),v=0;v<6;++v){u=w[v]
if(!u.c)l.push(u.a)}x=l}t=x.length
l=t===0
if(l)w="O teu perfil est\xe1 criado e completo. J\xe1 podes pedir a verifica\xe7\xe3o."
else w="O teu perfil est\xe1 criado. Completa "+(t===1?"este passo":"estes "+t+" passos")+" e pede a verifica\xe7\xe3o."
s=y.p
r=A.a([],s)
if(t>0){q=A.e4(A.V(18),C.b4)
p=A.a([],s)
for(o=x.length,v=0;v<x.length;x.length===o||(0,A.G)(x),++v){u=x[v]
n=new A.bc(C.cn,2,C.K,-1)
p.push(new A.bz(m,40,A.y(A.a([A.t(m,m,C.m,m,m,new A.J(m,m,new A.dw(n,n,n,n),m,m,m,C.as),m,20,m,m,m,m,20),C.af,A.f(u,m,m,m,m,m,C.bW,m,m)],s),C.r,m,C.h,C.i,0,m),m))}C.e.n(r,A.a([A.t(m,A.u(p,C.r,m,C.h,C.i),C.m,m,m,new A.cB(C.u,m,m,m,q),m,m,m,G.Pe,m,m,m),C.hn],s))}l=l?"Pedir a verifica\xe7\xe3o":"Completar o perfil"
r.push(new A.nO(l,new B.bLS(d),!1,m))
return A.rg(w,"\xc0 Nossa!",!0,D.aDb,A.u(r,C.B,m,C.h,C.I),3,2,new A.tV("Preferes fazer depois?","Ir para o In\xedcio",new B.bLT(d),m),m,m,m,C.u,"J\xe1 est\xe1 quase!",m)}}
B.au3.prototype={
t(d){var x=null
return A.f(this.c.toUpperCase(),x,x,x,x,x,C.aA,x,x)}}
B.pQ.prototype={
t(d){return A.u(A.a([new B.au3(this.c,null),C.O,this.d],y.p),C.B,null,C.h,C.I)}}
B.U0.prototype={
t(d){return A.ja(new B.baS(this))}}
var z=a.updateTypes(["F<~>()","~(c)"])
B.d0D.prototype={
$1(d){return d.length!==0},
$S:7}
B.csr.prototype={
$0(){var x,w,v=this.a,u=this.b
v.Q=u
for(u=J.a9(u),w=this.c,v=v.as;u.q();){x=u.gB(u)
if(C.e.v(w,x.b)&&v.length<3)v.push(x.a)}},
$S:0}
B.csq.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.csG.prototype={
$1(d){return d.b===this.a},
$S:103}
B.csF.prototype={
$0(){var x=this.a,w=x.as,v=this.b.a
if(C.e.v(w,v))C.e.L(w,v)
else if(w.length<3)w.push(v)
else x.c.T(y.q).f.a2(D.c3D)},
$S:0}
B.csD.prototype={
$1(d){return d.a===C.e.gI(this.a.as)},
$S:103}
B.csE.prototype={
$0(){return D.bPV},
$S:1546}
B.csw.prototype={
$0(){var x=this.a
x.ay=this.b
x.ch=this.c},
$S:0}
B.csn.prototype={
$0(){return this.a.x=!0},
$S:0}
B.cso.prototype={
$1(d){return C.e.v(this.a.as,d.a)},
$S:103}
B.csp.prototype={
$0(){return this.a.x=!1},
$S:0}
B.cst.prototype={
$1(d){return this.a.m(new B.css())},
$S:3}
B.css.prototype={
$0(){},
$S:0}
B.csu.prototype={
$0(){return this.a.Li(1)},
$S:0}
B.csC.prototype={
$0(){return this.a.Li(0)},
$S:0}
B.csz.prototype={
$1(d){var x=this.a
return x.m(new B.csy(x,d))},
$S:148}
B.csy.prototype={
$0(){return this.a.at=this.b},
$S:0}
B.csA.prototype={
$1(d){var x=this.a
return x.m(new B.csx(x,d))},
$S:3}
B.csx.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.csB.prototype={
$0(){return this.a.Li(2)},
$S:0}
B.csv.prototype={
$0(){return this.a.Li(1)},
$S:0}
B.bLS.prototype={
$0(){return A.aa(this.a).bK(0,"/partner-home",null)},
$S:0}
B.bLT.prototype={
$0(){return A.aa(this.a).bK(0,"/partner-home",null)},
$S:0}
B.baS.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null,p=this.a,o=p.e,n=(e.b-8*(o-1))/o
o=A.a([],y.p)
for(x=p.c,w=x.length,v=p.d,u=0;u<x.length;x.length===w||(0,A.G)(x),++u){t=x[u]
s=v.v(0,t)?C.z:C.u
r=v.v(0,t)?C.u:C.z
o.push(new A.bz(n,q,new A.ew(A.ei(C.E,A.f(t,q,1,C.M,q,q,new A.N(!0,r,q,q,q,q,14,C.C,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),C.a4,q),q,C.aH,new A.cB(s,q,q,q,C.pS),C.c8,q,44,q,C.l9,q),new B.baR(p,t),t,q),q))}return A.ez(C.br,o,C.m,C.bE,8,8)},
$S:277}
B.baR.prototype={
$0(){return this.a.r.$1(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_0u,w=a._instance_1u
var v
x(v=B.aig.prototype,"gbbP","Ug",0)
w(v,"gbqU","bqV",1)
x(v,"gbiX","Lo",0)
x(v,"gbhS","rF",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bo,[B.d0D,B.csG,B.csD,B.cso,B.cst,B.csz,B.csA])
w(B.BP,A.dC)
w(B.aig,A.dx)
x(A.bN,[B.csr,B.csq,B.csF,B.csE,B.csw,B.csn,B.csp,B.css,B.csu,B.csC,B.csy,B.csx,B.csB,B.csv,B.bLS,B.bLT,B.baR])
w(B.aFq,A.eq)
x(A.C,[B.au3,B.pQ,B.U0])
w(B.baS,A.cf)})()
A.bp(b.typeUniverse,JSON.parse('{"BP":{"I":[],"e":[]},"aig":{"a_":["BP"]},"aFq":{"I":[],"e":[]},"au3":{"C":[],"e":[]},"pQ":{"C":[],"e":[]},"U0":{"C":[],"e":[]}}'))
var y=(function rtii(){var x=A.A
return{i:x("aq<yS?>"),A:x("om"),D:x("cG"),M:x("e1<c>"),S:x("o<lD>"),s:x("o<c>"),p:x("o<e>"),r:x("qa"),N:x("c"),U:x("a2<c>"),q:x("de"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aDb=new A.B1(C.fQ,200,null)
D.aFU=new A.aU(C.fu,32,C.a_,null,null,null)
D.aGh=new A.aU(C.ib,40,C.a_,null,null,null)
D.bD0=x(["Fotos do teu trabalho","Pre\xe7os","Dados banc\xe1rios"],y.s)
D.bG8=x(["10 km","25 km","50 km","Todo o pa\xeds"],y.s)
D.bPV=new A.ic("","","")
D.bLX={Maia:0,Amadora:1,"Figueira da Foz":2,"P\xf3voa de Varzim":3,"Covilh\xe3":4,Guarda:5,"Nazar\xe9":6,Ericeira:7,Madeira:8,Trofa:9,"Lourinh\xe3":10,Batalha:11,"Goleg\xe3":12}
D.c_a=new A.e1(D.bLX,13,y.M)
D.bMi={Porto:0,Funchal:1,Algarve:2,Cartaxo:3,Entroncamento:4,Montijo:5,Seixal:6,Barreiro:7}
D.c_b=new A.e1(D.bMi,8,y.M)
D.bM5={"A\xe7ores":0}
D.c_H=new A.e1(D.bM5,1,y.M)
D.c1Z=new A.lg(null,148,20,C.hB,0,null)
D.chY=new A.z("Escolhe at\xe9 3.",null,null,null,null,null,null,null,null,null)
D.c3D=new A.bK(D.chY,null,null,null,null,null,null,null,null,null,null,null,null,C.W,!1,null,null,null,C.x,null)
D.ceq=new A.z("N\xe3o foi poss\xedvel criar o perfil. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.c3L=new A.bK(D.ceq,null,null,null,null,null,null,null,null,null,null,null,null,C.W,!1,null,null,null,C.x,null)
D.csQ=new B.aFq(null)})()};
(a=>{a["IbMb7SNYiRUEMbnrvyPfDbJ3eZk="]=a.current})($__dart_deferred_initializers__);