((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dtl(d){if(D.bYL.v(0,d))return"no "+d
if(D.bYK.v(0,d))return"na "+d
if(D.bZh.v(0,d))return"nos "+d
return"em "+d},
e13(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j="P\xf4r",i="Feito"
if(d.z)x="em todo o pa\xeds"
else{w=A.a([],y.s)
v=d.x
if(v.length!==0)w.push(B.dtl(v))
v=d.y
if(v!=null)w.push("at\xe9 "+A.p(v)+" km")
x=C.e.a_(w,", ")}w=d.Q
u=w.length===0?"":C.e.gI(w)
w=d.c
v=d.a
t=v?new A.a5(A.a([u,x],y.s),new B.cZm(),y.U).a_(0," "):"O nome, o que fazes e onde"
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
return A.a([new A.lD("Nome, categoria e zona",t,v,j,C.yU),new A.lD("Foto de perfil",r,s,j,C.a3F),new A.lD("Fotos do teu trabalho",w,q,"Juntar",C.a3G),new A.lD("Descri\xe7\xe3o",o,p,j,C.yU),new A.lD("Pre\xe7os",m,n,j,C.HI),new A.lD("Dados banc\xe1rios",k,l,j,C.HJ)],y.S)},
cZm:function cZm(){},
dkR(d){return new B.BW(d,null)},
BW:function BW(d,e){this.d=d
this.a=e},
aiQ:function aiQ(d,e,f,g){var _=this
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
ctm:function ctm(d,e,f){this.a=d
this.b=e
this.c=f},
ctl:function ctl(d,e){this.a=d
this.b=e},
ctB:function ctB(d){this.a=d},
ctA:function ctA(d,e){this.a=d
this.b=e},
cty:function cty(d){this.a=d},
ctz:function ctz(){},
ctr:function ctr(d,e,f){this.a=d
this.b=e
this.c=f},
cti:function cti(d){this.a=d},
ctj:function ctj(d){this.a=d},
ctk:function ctk(d){this.a=d},
cto:function cto(d){this.a=d},
ctn:function ctn(){},
ctp:function ctp(d){this.a=d},
ctx:function ctx(d){this.a=d},
ctu:function ctu(d){this.a=d},
ctt:function ctt(d,e){this.a=d
this.b=e},
ctv:function ctv(d){this.a=d},
cts:function cts(d,e){this.a=d
this.b=e},
ctw:function ctw(d){this.a=d},
ctq:function ctq(d){this.a=d},
aGK:function aGK(d){this.a=d},
bPf:function bPf(d){this.a=d},
bPg:function bPg(d){this.a=d},
auu:function auu(d,e){this.c=d
this.a=e},
pS:function pS(d,e,f){this.c=d
this.d=e
this.a=f},
Ui:function Ui(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.r=g
_.a=h},
bbJ:function bbJ(d){this.a=d},
bbI:function bbI(d,e){this.a=d
this.b=e}},D,E,F,G,H
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[452]
E=c[411]
F=c[157]
G=c[453]
H=c[264]
B.BW.prototype={
O(){var x=$.ab()
return new B.aiQ(new A.aL(C.at,x),new A.aL(C.at,x),E.XL,A.a([],y.s))}}
B.aiQ.prototype={
af(){var x,w,v,u=this
u.aq()
x=u.gP().a1(0,$.b8(),y.D).b
w=x==null
v=w?null:x.r
u.w=v===!0?3:C.l.aa(u.a.d,0,3)
v=w?null:x.x
if(v==null)v=""
u.y.sbz(0,v)
if(!w&&J.dN(x.as))u.z.sbz(0,J.fj(x.as))
A.ke(u.gbbD(),y.H)},
U8(){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$U8=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=s.gP()
x=7
return A.d(p.a1(0,$.to().gb0(),y.r).OZ(),$async$U8)
case 7:r=e
if(s.c==null){x=1
break}p=p.a1(0,$.b8(),y.D).b
o=p==null?null:p.Q
q=o==null?C.a9:o
s.p(new B.ctm(s,r,q))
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
return A.m($async$U8,w)},
m(){var x=this.y,w=$.ab()
x.a0$=w
x.X$=0
x=this.z
x.a0$=w
x.X$=0
this.a8()},
Lu(d){return this.p(new B.ctl(this,d))},
bqw(d){this.p(new B.ctA(this,J.d77(this.Q,new B.ctB(d))))},
gbj8(){if(this.as.length===0)return""
return J.d78(this.Q,new B.cty(this),new B.ctz()).b},
gDK(){var x,w=this.at
if(w!=null){x=w.f
return x.length!==0?x:w.a}return C.f.B(this.z.a.a)},
Lz(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Lz=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(new A.mE().q1(C.fB),$async$Lz)
case 3:s=e
if(s==null){x=1
break}x=4
return A.d(s.k_(),$async$Lz)
case 4:t=e
if(u.c==null){x=1
break}u.p(new B.ctr(u,s,t))
case 1:return A.l(v,w)}})
return A.m($async$Lz,w)},
t9(){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$t9=A.j(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:d=r.ay
if(d==null){x=1
break}r.p(new B.cti(r))
u=4
i=r.gP()
h=$.b8()
q=i.a1(0,h.gb0(),y.A)
x=q.x!=null?7:8
break
case 7:x=9
return A.d(q.pz(),$async$t9)
case 9:case 8:p=C.f.B(r.y.a.a)
o=i.a1(0,$.to().gb0(),y.r)
g=y.D
f=i.a1(0,h,g).b
f=f==null?null:f.b
x=C.f.B(f==null?"":f).length===0?10:11
break
case 10:x=12
return A.d(q.I_(p),$async$t9)
case 12:case 11:f=J.dw(r.Q,new B.ctj(r))
f=A.W(f,f.$ti.i("z.E"))
x=13
return A.d(o.z7(f),$async$t9)
case 13:x=14
return A.d(o.yQ(d),$async$t9)
case 14:n=r.ax==="Todo o pa\xeds"
m=A.a([],y.s)
if(r.gDK().length!==0)J.be(m,r.gDK())
f=n?null:A.e6(C.e.gI(r.ax.split(" ")),null)
x=15
return A.d(o.bJS(p,f,m,n),$async$t9)
case 15:g=i.a1(0,h,g).b
l=g==null?null:g.a
k=r.at
x=l!=null&&k!=null?16:17
break
case 16:u=19
x=22
return A.d(F.b_k(l,k.aGb()),$async$t9)
case 22:i.aj($.b0d())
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
return A.d(q.XY(),$async$t9)
case 23:i.aj($.DV())
if(r.c!=null)r.Lu(3)
s.push(6)
x=5
break
case 4:u=3
a1=t.pop()
m=A.a9(a1)
if(m instanceof A.wH){j=m
m=r.c
if(m!=null)m.R(y.q).f.a3(A.c5(null,null,null,null,null,C.x,null,A.f(j.a,null,null,null,null,null,null,null),null,C.W,null,null,null,null,null,null,null,null,null,null))}else{m=r.c
if(m!=null)m.R(y.q).f.a3(D.c2h)}s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new B.ctk(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$t9,w)},
t(d){var x,w=this,v=w.w
v===$&&A.b()
switch(v){case 0:x=w.bd_()
break
case 1:x=w.biK()
break
case 2:x=w.bil()
break
default:x=D.cpV
break}return new A.wM(v,v,x,null)},
bd_(){var x,w,v,u=this,t=null,s=u.y,r=C.f.B(s.a.a).length!==0&&u.as.length!==0,q=A.aO(y.N)
for(x=J.ah(u.Q),w=u.as;x.q();){v=x.gD(x)
if(C.e.v(w,v.a))q.C(0,v.b)}s=A.yl(t,!1,s,t,"O nome que os clientes veem",t,!1,t,new B.cto(u),t,t)
if(J.dM(u.Q))q=D.c0v
else{x=A.a([],y.s)
for(w=J.ah(u.Q);w.q();)x.push(w.gD(w).b)
q=new B.Ui(x,q,3,u.gbqv(),t)}q=A.w(A.a([new B.pS("Nome do neg\xf3cio",s,t),C.ic,new B.pS("O que fazes (at\xe9 3)",q,t)],y.p),C.B,C.h,C.i)
return A.ri(t,"\xc0 Nossa!",!1,q,new A.o2("Continuar",r?new B.ctp(u):t,!1,t),3,0,t,t,t,t,C.u,"Como se chama o teu neg\xf3cio?",t)},
biK(){var x,w=this,v=null,u=w.at,t=A.a21(!0,w.z,v,!1,"Cidade ou morada",v,new B.ctu(w),"Onde est\xe1s?"),s=A.a0(22),r=u==null
if((r?v:u.w)!=null){x=(r?v:u.x)!=null
r=x}else r=!1
t=A.w(A.a([new B.pS("Onde est\xe1s",t,v),C.V,A.xZ(s,r?new A.uO(w.gDK(),v,u.w,u.x,170,v):A.x(C.E,D.aFq,C.n,C.ah,v,v,v,170,v,v,v,v,v)),C.ic,new B.pS("Deslocas-te at\xe9",new B.Ui(D.bFf,A.eA([w.ax],y.N),2,new B.ctv(w),v),v)],y.p),C.B,C.h,C.i)
return A.ri(v,"\xc0 Nossa!",!1,t,new A.o2("Continuar",w.gDK().length!==0?new B.ctw(w):v,!1,v),3,1,v,v,new B.ctx(w),v,C.u,"Onde trabalhas?",v)},
bil(){var x,w,v,u,t,s=this,r=null,q=C.f.B(s.y.a.a),p=s.ch,o=s.gbj8(),n=A.a([],y.s)
if(o.length!==0)n.push(o)
if(s.gDK().length!==0)n.push(B.dtl(s.gDK()))
x=C.e.a_(n," ")
n=A.aY(C.y,C.J,1.5)
w=p==null
v=w?r:A.dE4(C.bk,new A.BE(p,1),r)
u=w?D.aFP:r
t=y.p
n=A.ax(A.az(A.bu(C.al,A.a([A.x(C.E,u,C.n,r,r,new A.Q(C.u,v,n,r,r,r,C.ap),r,180,r,r,r,r,180),A.c4(4,A.x(C.E,H.wk,C.n,r,r,C.fw,r,44,r,r,r,r,44),r,r,r,4,r,r)],t),C.x,C.av,r),180,180),s.gbit(),"Escolher foto de perfil")
v=A.ec(A.a0(22),C.bb)
u=A.a([],t)
if(!w)u.push(A.a3k(A.aw3(p,!1,C.bk,!1,44,44)))
else u.push(new A.cn(q.length===0?"?":q,44,r,!1,!0,r))
u.push(C.a7)
w=A.a([A.G(A.a([new A.cY(1,C.aZ,A.f(q,1,C.O,r,r,C.a1,r,r),r),C.cJ,A.b2(C.i0,$.aJ,r,r,18)],t),C.t,C.h,C.i,0,r)],t)
if(x.length!==0)w.push(A.f(x,1,C.O,r,r,C.K,r,r))
u.push(A.V(A.w(w,C.F,C.h,C.I),1))
n=A.w(A.a([n,C.br,A.x(r,A.G(u,C.t,C.h,C.i,0,r),C.n,r,r,new A.cw(C.u,r,r,r,v),r,r,r,C.fe,r,r,r)],t),C.t,C.h,C.I)
w=s.x
return A.ri(r,"\xc0 Nossa!",!0,n,new A.o2("Criar o meu perfil",s.ay==null?r:s.gbhs(),w,r),3,2,r,r,new B.ctq(s),r,C.u,"A tua foto de perfil",r)}}
B.aGK.prototype={
bb(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=e.F($.DV(),y.i),k=l.gu(l)
if(k==null)x=D.bC8
else{l=A.a([],y.s)
for(w=B.e13(k),v=0;v<6;++v){u=w[v]
if(!u.c)l.push(u.a)}x=l}t=x.length
l=t===0
if(l)w="O teu perfil est\xe1 criado e completo. J\xe1 podes pedir a verifica\xe7\xe3o."
else w="O teu perfil est\xe1 criado. Completa "+(t===1?"este passo":"estes "+t+" passos")+" e pede a verifica\xe7\xe3o."
s=y.p
r=A.a([],s)
if(t>0){q=A.ec(A.a0(18),C.bb)
p=A.a([],s)
for(o=x.length,v=0;v<x.length;x.length===o||(0,A.K)(x),++v){u=x[v]
n=new A.bf(C.cF,2,C.J,-1)
p.push(new A.bJ(m,40,A.G(A.a([A.x(m,m,C.n,m,m,new A.Q(m,m,new A.dR(n,n,n,n),m,m,m,C.ap),m,20,m,m,m,m,20),C.ag,A.f(u,m,m,m,m,C.bU,m,m)],s),C.t,C.h,C.i,0,m),m))}C.e.n(r,A.a([A.x(m,A.w(p,C.t,C.h,C.i),C.n,m,m,new A.cw(C.u,m,m,m,q),m,m,m,G.P2,m,m,m),C.ic],s))}l=l?"Pedir a verifica\xe7\xe3o":"Completar o perfil"
r.push(new A.o2(l,new B.bPf(d),!1,m))
return A.ri(w,"\xc0 Nossa!",!0,D.aCG,A.w(r,C.B,C.h,C.I),3,2,new A.tN("Preferes fazer depois?","Ir para o In\xedcio",new B.bPg(d),m),m,m,m,C.u,"J\xe1 est\xe1 quase!",m)}}
B.auu.prototype={
t(d){var x=null
return A.f(this.c.toUpperCase(),x,x,x,x,C.aG,x,x)}}
B.pS.prototype={
t(d){return A.w(A.a([new B.auu(this.c,null),C.N,this.d],y.p),C.B,C.h,C.I)}}
B.Ui.prototype={
t(d){return A.jA(new B.bbJ(this))}}
var z=a.updateTypes(["F<~>()","~(c)"])
B.cZm.prototype={
$1(d){return d.length!==0},
$S:6}
B.ctm.prototype={
$0(){var x,w,v=this.a,u=this.b
v.Q=u
for(u=J.ah(u),w=this.c,v=v.as;u.q();){x=u.gD(u)
if(C.e.v(w,x.b)&&v.length<3)v.push(x.a)}},
$S:0}
B.ctl.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.ctB.prototype={
$1(d){return d.b===this.a},
$S:96}
B.ctA.prototype={
$0(){var x=this.a,w=x.as,v=this.b.a
if(C.e.v(w,v))C.e.M(w,v)
else if(w.length<3)w.push(v)
else x.c.R(y.q).f.a3(D.c29)},
$S:0}
B.cty.prototype={
$1(d){return d.a===C.e.gI(this.a.as)},
$S:96}
B.ctz.prototype={
$0(){return D.bOF},
$S:1584}
B.ctr.prototype={
$0(){var x=this.a
x.ay=this.b
x.ch=this.c},
$S:0}
B.cti.prototype={
$0(){return this.a.x=!0},
$S:0}
B.ctj.prototype={
$1(d){return C.e.v(this.a.as,d.a)},
$S:96}
B.ctk.prototype={
$0(){return this.a.x=!1},
$S:0}
B.cto.prototype={
$1(d){return this.a.p(new B.ctn())},
$S:3}
B.ctn.prototype={
$0(){},
$S:0}
B.ctp.prototype={
$0(){return this.a.Lu(1)},
$S:0}
B.ctx.prototype={
$0(){return this.a.Lu(0)},
$S:0}
B.ctu.prototype={
$1(d){var x=this.a
return x.p(new B.ctt(x,d))},
$S:163}
B.ctt.prototype={
$0(){return this.a.at=this.b},
$S:0}
B.ctv.prototype={
$1(d){var x=this.a
return x.p(new B.cts(x,d))},
$S:3}
B.cts.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.ctw.prototype={
$0(){return this.a.Lu(2)},
$S:0}
B.ctq.prototype={
$0(){return this.a.Lu(1)},
$S:0}
B.bPf.prototype={
$0(){return A.ad(this.a).bR(0,"/partner-home",null)},
$S:0}
B.bPg.prototype={
$0(){return A.ad(this.a).bR(0,"/partner-home",null)},
$S:0}
B.bbJ.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null,p=this.a,o=p.e,n=(e.b-8*(o-1))/o
o=A.a([],y.p)
for(x=p.c,w=x.length,v=p.d,u=0;u<x.length;x.length===w||(0,A.K)(x),++u){t=x[u]
s=v.v(0,t)?C.y:C.u
r=v.v(0,t)?C.u:C.y
o.push(new A.bJ(n,q,new A.fE(A.f1(C.E,A.f(t,1,C.O,q,q,new A.P(!0,r,q,q,q,q,14,C.D,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),C.a5,q),q,C.aM,new A.cw(s,q,q,q,C.pA),C.ch,q,44,q,C.l1,q),new B.bbI(p,t),t,q),q))}return A.eE(C.bq,o,C.n,C.bB,8,8)},
$S:299}
B.bbI.prototype={
$0(){return this.a.r.$1(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_0u,w=a._instance_1u
var v
x(v=B.aiQ.prototype,"gbbD","U8",0)
w(v,"gbqv","bqw",1)
x(v,"gbit","Lz",0)
x(v,"gbhs","t9",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bA,[B.cZm,B.ctB,B.cty,B.ctj,B.cto,B.ctu,B.ctv])
w(B.BW,A.dD)
w(B.aiQ,A.dx)
x(A.bQ,[B.ctm,B.ctl,B.ctA,B.ctz,B.ctr,B.cti,B.ctk,B.ctn,B.ctp,B.ctx,B.ctt,B.cts,B.ctw,B.ctq,B.bPf,B.bPg,B.bbI])
w(B.aGK,A.eF)
x(A.E,[B.auu,B.pS,B.Ui])
w(B.bbJ,A.cs)})()
A.bz(b.typeUniverse,JSON.parse('{"BW":{"I":[],"e":[],"h":[]},"aiQ":{"Y":["BW"]},"aGK":{"I":[],"e":[],"h":[]},"auu":{"E":[],"e":[],"h":[]},"pS":{"E":[],"e":[],"h":[]},"Ui":{"E":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.B
return{i:x("av<z_?>"),A:x("pF"),D:x("cH"),M:x("e8<c>"),S:x("r<lD>"),s:x("r<c>"),p:x("r<e>"),r:x("qa"),N:x("c"),U:x("a5<c>"),q:x("dm"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aCG=new A.B4(C.fX,200,null)
D.aFq=new A.b_(C.fh,32,C.a_,null,null,null)
D.aFP=new A.b_(C.iC,40,C.a_,null,null,null)
D.bC8=x(["Fotos do teu trabalho","Pre\xe7os","Dados banc\xe1rios"],y.s)
D.bFf=x(["10 km","25 km","50 km","Todo o pa\xeds"],y.s)
D.bOF=new A.im("","","")
D.bKW={Maia:0,Amadora:1,"Figueira da Foz":2,"P\xf3voa de Varzim":3,"Covilh\xe3":4,Guarda:5,"Nazar\xe9":6,Ericeira:7,Madeira:8,Trofa:9,"Lourinh\xe3":10,Batalha:11,"Goleg\xe3":12}
D.bYK=new A.e8(D.bKW,13,y.M)
D.bLg={Porto:0,Funchal:1,Algarve:2,Cartaxo:3,Entroncamento:4,Montijo:5,Seixal:6,Barreiro:7}
D.bYL=new A.e8(D.bLg,8,y.M)
D.bL4={"A\xe7ores":0}
D.bZh=new A.e8(D.bL4,1,y.M)
D.c0v=new A.lh(null,148,20,C.hl,0,null)
D.cfP=new A.D("Escolhe at\xe9 3.",null,null,null,null,null,null,null,null,null)
D.c29=new A.bL(D.cfP,null,null,null,null,null,null,null,null,null,null,null,null,C.W,!1,null,null,null,C.x,null)
D.ccz=new A.D("N\xe3o foi poss\xedvel criar o perfil. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.c2h=new A.bL(D.ccz,null,null,null,null,null,null,null,null,null,null,null,null,C.W,!1,null,null,null,C.x,null)
D.cpV=new B.aGK(null)})()};
(a=>{a["kEBcF8doV04tZPMFWWQnKjQnLcA="]=a.current})($__dart_deferred_initializers__);