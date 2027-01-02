((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dzD(d){if(D.c_o.v(0,d))return"no "+d
if(D.c_n.v(0,d))return"na "+d
if(D.c_W.v(0,d))return"nos "+d
return"em "+d},
e7H(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j="P\xf4r",i="Feito"
if(d.z)x="em todo o pa\xeds"
else{w=A.a([],y.s)
v=d.x
if(v.length!==0)w.push(B.dzD(v))
v=d.y
if(v!=null)w.push("at\xe9 "+A.o(v)+" km")
x=C.e.Z(w,", ")}w=d.Q
u=w.length===0?"":C.e.gI(w)
w=d.c
v=d.a
t=v?new A.a3(A.a([u,x],y.s),new B.d42(),y.U).Z(0," "):"O nome, o que fazes e onde"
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
return A.a([new A.lN("Nome, categoria e zona",t,v,j,C.zf),new A.lN("Foto de perfil",r,s,j,C.a4b),new A.lN("Fotos do teu trabalho",w,q,"Juntar",C.a4c),new A.lN("Descri\xe7\xe3o",o,p,j,C.zf),new A.lN("Pre\xe7os",m,n,j,C.I8),new A.lN("Dados banc\xe1rios",k,l,j,C.I9)],y.S)},
d42:function d42(){},
dr2(d){return new B.Ch(d,null)},
Ch:function Ch(d,e){this.d=d
this.a=e},
ajL:function ajL(d,e,f,g){var _=this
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
cxd:function cxd(d,e,f){this.a=d
this.b=e
this.c=f},
cxc:function cxc(d,e){this.a=d
this.b=e},
cxs:function cxs(d){this.a=d},
cxr:function cxr(d,e){this.a=d
this.b=e},
cxp:function cxp(d){this.a=d},
cxq:function cxq(){},
cxi:function cxi(d,e,f){this.a=d
this.b=e
this.c=f},
cx9:function cx9(d){this.a=d},
cxa:function cxa(d){this.a=d},
cxb:function cxb(d){this.a=d},
cxf:function cxf(d){this.a=d},
cxe:function cxe(){},
cxg:function cxg(d){this.a=d},
cxo:function cxo(d){this.a=d},
cxl:function cxl(d){this.a=d},
cxk:function cxk(d,e){this.a=d
this.b=e},
cxm:function cxm(d){this.a=d},
cxj:function cxj(d,e){this.a=d
this.b=e},
cxn:function cxn(d){this.a=d},
cxh:function cxh(d){this.a=d},
aHT:function aHT(d){this.a=d},
bRx:function bRx(d){this.a=d},
bRy:function bRy(d){this.a=d},
avy:function avy(d,e){this.c=d
this.a=e},
q7:function q7(d,e,f){this.c=d
this.d=e
this.a=f},
UZ:function UZ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.r=g
_.a=h},
bdP:function bdP(d){this.a=d},
bdO:function bdO(d,e){this.a=d
this.b=e}},D,E,F,G,H
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[482]
E=c[435]
F=c[165]
G=c[483]
H=c[283]
B.Ch.prototype={
P(){var x=$.ad()
return new B.ajL(new A.aP(C.aw,x),new A.aP(C.aw,x),E.Yi,A.a([],y.s))}}
B.ajL.prototype={
ae(){var x,w,v,u=this
u.ap()
x=u.gO().X(0,$.bb(),y.D).b
w=x==null
v=w?null:x.r
u.w=v===!0?3:C.l.aa(u.a.d,0,3)
v=w?null:x.x
if(v==null)v=""
u.y.sbu(0,v)
if(!w&&J.dS(x.as))u.z.sbu(0,J.fo(x.as))
A.jy(u.gbdH(),y.H)},
US(){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$US=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=s.gO()
x=7
return A.d(p.X(0,$.tI().gb0(),y.r).PA(),$async$US)
case 7:r=e
if(s.c==null){x=1
break}p=p.X(0,$.bb(),y.D).b
o=p==null?null:p.Q
q=o==null?C.ad:o
s.n(new B.cxd(s,r,q))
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
return A.m($async$US,w)},
p(){var x=this.y,w=$.ad()
x.a_$=w
x.W$=0
x=this.z
x.a_$=w
x.W$=0
this.a7()},
M2(d){return this.n(new B.cxc(this,d))},
bsR(d){this.n(new B.cxr(this,J.dd4(this.Q,new B.cxs(d))))},
gblo(){if(this.as.length===0)return""
return J.dd5(this.Q,new B.cxp(this),new B.cxq()).b},
gE_(){var x,w=this.at
if(w!=null){x=w.f
return x.length!==0?x:w.a}return C.f.B(this.z.a.a)},
M7(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$M7=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(new A.ml().q6(C.fp),$async$M7)
case 3:s=e
if(s==null){x=1
break}x=4
return A.d(s.jN(),$async$M7)
case 4:t=e
if(u.c==null){x=1
break}u.n(new B.cxi(u,s,t))
case 1:return A.l(v,w)}})
return A.m($async$M7,w)},
te(){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$te=A.j(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:d=r.ay
if(d==null){x=1
break}r.n(new B.cx9(r))
u=4
i=r.gO()
h=$.bb()
q=i.X(0,h.gb0(),y.A)
x=q.x!=null?7:8
break
case 7:x=9
return A.d(q.pE(),$async$te)
case 9:case 8:p=C.f.B(r.y.a.a)
o=i.X(0,$.tI().gb0(),y.r)
g=y.D
f=i.X(0,h,g).b
f=f==null?null:f.b
x=C.f.B(f==null?"":f).length===0?10:11
break
case 10:x=12
return A.d(q.Ir(p),$async$te)
case 12:case 11:f=J.dp(r.Q,new B.cxa(r))
f=A.W(f,f.$ti.i("D.E"))
x=13
return A.d(o.zo(f),$async$te)
case 13:x=14
return A.d(o.z7(d),$async$te)
case 14:n=r.ax==="Todo o pa\xeds"
m=A.a([],y.s)
if(r.gE_().length!==0)J.b6(m,r.gE_())
f=n?null:A.ej(C.e.gI(r.ax.split(" ")),null)
x=15
return A.d(o.bMo(p,f,m,n),$async$te)
case 15:g=i.X(0,h,g).b
l=g==null?null:g.a
k=r.at
x=l!=null&&k!=null?16:17
break
case 16:u=19
x=22
return A.d(F.b0T(l,k.aHx()),$async$te)
case 22:i.ac($.b1T())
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
return A.d(q.YS(),$async$te)
case 23:i.ac($.Ek())
if(r.c!=null)r.M2(3)
s.push(6)
x=5
break
case 4:u=3
a1=t.pop()
m=A.aa(a1)
if(m instanceof A.x2){j=m
m=r.c
if(m!=null)m.S(y.q).f.a2(A.c6(null,null,null,null,null,C.x,null,A.f(j.a,null,null,null,null,null,null,null),null,C.X,null,null,null,null,null,null,null,null,null,null))}else{m=r.c
if(m!=null)m.S(y.q).f.a2(D.c3Y)}s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.n(new B.cxb(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$te,w)},
t(d){var x,w=this,v=w.w
v===$&&A.b()
switch(v){case 0:x=w.bjF()
break
case 1:x=w.bl_()
break
case 2:x=w.bky()
break
default:x=D.csu
break}return new A.x7(v,v,x,null)},
bjF(){var x,w,v,u=this,t=null,s=u.y,r=C.f.B(s.a.a).length!==0&&u.as.length!==0,q=A.aL(y.N)
for(x=J.ab(u.Q),w=u.as;x.q();){v=x.gC(x)
if(C.e.v(w,v.a))q.D(0,v.b)}s=A.yI(t,!1,s,t,"O nome que os clientes veem",t,!1,t,new B.cxf(u),t,t)
if(J.dx(u.Q))q=D.c2b
else{x=A.a([],y.s)
for(w=J.ab(u.Q);w.q();)x.push(w.gC(w).b)
q=new B.UZ(x,q,3,u.gbsQ(),t)}q=A.x(A.a([new B.q7("Nome do neg\xf3cio",s,t),C.iu,new B.q7("O que fazes (at\xe9 3)",q,t)],y.p),C.C,C.h,C.i)
return A.ry(t,"\xc0 Nossa!",!1,q,new A.od("Continuar",r?new B.cxg(u):t,!1,t),3,0,t,t,t,t,C.u,"Como se chama o teu neg\xf3cio?",t)},
bl_(){var x,w=this,v=null,u=w.at,t=A.a2O(!0,w.z,v,!1,"Cidade ou morada",v,new B.cxl(w),"Onde est\xe1s?"),s=A.Y(22),r=u==null
if((r?v:u.w)!=null){x=(r?v:u.x)!=null
r=x}else r=!1
t=A.x(A.a([new B.q7("Onde est\xe1s",t,v),C.V,A.yj(s,r?new A.vb(w.gE_(),v,u.w,u.x,170,v):A.v(C.F,D.aGk,C.m,C.ab,v,v,v,170,v,v,v,v,v)),C.iu,new B.q7("Deslocas-te at\xe9",new B.UZ(D.bGp,A.eD([w.ax],y.N),2,new B.cxm(w),v),v)],y.p),C.C,C.h,C.i)
return A.ry(v,"\xc0 Nossa!",!1,t,new A.od("Continuar",w.gE_().length!==0?new B.cxn(w):v,!1,v),3,1,v,v,new B.cxo(w),v,C.u,"Onde trabalhas?",v)},
bky(){var x,w,v,u,t,s=this,r=null,q=C.f.B(s.y.a.a),p=s.ch,o=s.gblo(),n=A.a([],y.s)
if(o.length!==0)n.push(o)
if(s.gE_().length!==0)n.push(B.dzD(s.gE_()))
x=C.e.Z(n," ")
n=A.aX(C.z,C.K,1.5)
w=p==null
v=w?r:A.dKx(C.bf,new A.C1(p,1),r)
u=w?D.aGJ:r
t=y.p
n=A.aw(A.aB(A.bo(C.al,A.a([A.v(C.F,u,C.m,r,r,new A.N(C.u,v,n,r,r,r,C.ap),r,180,r,r,r,r,180),A.bZ(4,A.v(C.F,H.wH,C.m,r,r,C.fE,r,44,r,r,r,r,44),r,r,r,4,r,r)],t),C.x,C.at,r),180,180),s.gbkH(),"Escolher foto de perfil")
v=A.ea(A.Y(22),C.bd)
u=A.a([],t)
if(!w)u.push(A.a46(A.ax8(p,!1,C.bf,!1,44,44)))
else u.push(new A.co(q.length===0?"?":q,44,r,!1,!0,r))
u.push(C.a5)
w=A.a([A.B(A.a([new A.cQ(1,C.aU,A.f(q,1,C.O,r,r,C.S,r,r),r),C.cl,A.b2(C.ic,$.aJ,r,r,18)],t),C.t,C.h,C.i,0,r)],t)
if(x.length!==0)w.push(A.f(x,1,C.O,r,r,C.J,r,r))
u.push(A.U(A.x(w,C.A,C.h,C.I),1))
n=A.x(A.a([n,C.bu,A.v(r,A.B(u,C.t,C.h,C.i,0,r),C.m,r,r,new A.cx(C.u,r,r,r,v),r,r,r,C.el,r,r,r)],t),C.t,C.h,C.I)
w=s.x
return A.ry(r,"\xc0 Nossa!",!0,n,new A.od("Criar o meu perfil",s.ay==null?r:s.gbjE(),w,r),3,2,r,r,new B.cxh(s),r,C.u,"A tua foto de perfil",r)}}
B.aHT.prototype={
b8(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=e.E($.Ek(),y.i),k=l.gu(l)
if(k==null)x=D.bDh
else{l=A.a([],y.s)
for(w=B.e7H(k),v=0;v<6;++v){u=w[v]
if(!u.c)l.push(u.a)}x=l}t=x.length
l=t===0
if(l)w="O teu perfil est\xe1 criado e completo. J\xe1 podes pedir a verifica\xe7\xe3o."
else w="O teu perfil est\xe1 criado. Completa "+(t===1?"este passo":"estes "+t+" passos")+" e pede a verifica\xe7\xe3o."
s=y.p
r=A.a([],s)
if(t>0){q=A.ea(A.Y(18),C.bd)
p=A.a([],s)
for(o=x.length,v=0;v<x.length;x.length===o||(0,A.H)(x),++v){u=x[v]
n=new A.be(C.ci,2,C.K,-1)
p.push(new A.bG(m,40,A.B(A.a([A.v(m,m,C.m,m,m,new A.N(m,m,new A.dD(n,n,n,n),m,m,m,C.ap),m,20,m,m,m,m,20),C.ag,A.f(u,m,m,m,m,C.bX,m,m)],s),C.t,C.h,C.i,0,m),m))}C.e.m(r,A.a([A.v(m,A.x(p,C.t,C.h,C.i),C.m,m,m,new A.cx(C.u,m,m,m,q),m,m,m,G.Pu,m,m,m),C.iu],s))}l=l?"Pedir a verifica\xe7\xe3o":"Completar o perfil"
r.push(new A.od(l,new B.bRx(d),!1,m))
return A.ry(w,"\xc0 Nossa!",!0,D.aDw,A.x(r,C.C,C.h,C.I),3,2,new A.u9("Preferes fazer depois?","Ir para o In\xedcio",new B.bRy(d),m),m,m,m,C.u,"J\xe1 est\xe1 quase!",m)}}
B.avy.prototype={
t(d){var x=null
return A.f(this.c.toUpperCase(),x,x,x,x,C.aE,x,x)}}
B.q7.prototype={
t(d){return A.x(A.a([new B.avy(this.c,null),C.N,this.d],y.p),C.C,C.h,C.I)}}
B.UZ.prototype={
t(d){return A.jD(new B.bdP(this))}}
var z=a.updateTypes(["E<~>()","~(c)"])
B.d42.prototype={
$1(d){return d.length!==0},
$S:5}
B.cxd.prototype={
$0(){var x,w,v=this.a,u=this.b
v.Q=u
for(u=J.ab(u),w=this.c,v=v.as;u.q();){x=u.gC(u)
if(C.e.v(w,x.b)&&v.length<3)v.push(x.a)}},
$S:0}
B.cxc.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.cxs.prototype={
$1(d){return d.b===this.a},
$S:100}
B.cxr.prototype={
$0(){var x=this.a,w=x.as,v=this.b.a
if(C.e.v(w,v))C.e.K(w,v)
else if(w.length<3)w.push(v)
else x.c.S(y.q).f.a2(D.c3Q)},
$S:0}
B.cxp.prototype={
$1(d){return d.a===C.e.gI(this.a.as)},
$S:100}
B.cxq.prototype={
$0(){return D.bQ9},
$S:1611}
B.cxi.prototype={
$0(){var x=this.a
x.ay=this.b
x.ch=this.c},
$S:0}
B.cx9.prototype={
$0(){return this.a.x=!0},
$S:0}
B.cxa.prototype={
$1(d){return C.e.v(this.a.as,d.a)},
$S:100}
B.cxb.prototype={
$0(){return this.a.x=!1},
$S:0}
B.cxf.prototype={
$1(d){return this.a.n(new B.cxe())},
$S:3}
B.cxe.prototype={
$0(){},
$S:0}
B.cxg.prototype={
$0(){return this.a.M2(1)},
$S:0}
B.cxo.prototype={
$0(){return this.a.M2(0)},
$S:0}
B.cxl.prototype={
$1(d){var x=this.a
return x.n(new B.cxk(x,d))},
$S:143}
B.cxk.prototype={
$0(){return this.a.at=this.b},
$S:0}
B.cxm.prototype={
$1(d){var x=this.a
return x.n(new B.cxj(x,d))},
$S:3}
B.cxj.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.cxn.prototype={
$0(){return this.a.M2(2)},
$S:0}
B.cxh.prototype={
$0(){return this.a.M2(1)},
$S:0}
B.bRx.prototype={
$0(){return A.ac(this.a).bR(0,"/partner-home",null)},
$S:0}
B.bRy.prototype={
$0(){return A.ac(this.a).bR(0,"/partner-home",null)},
$S:0}
B.bdP.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null,p=this.a,o=p.e,n=(e.b-8*(o-1))/o
o=A.a([],y.p)
for(x=p.c,w=x.length,v=p.d,u=0;u<x.length;x.length===w||(0,A.H)(x),++u){t=x[u]
s=v.v(0,t)?C.z:C.u
r=v.v(0,t)?C.u:C.z
o.push(new A.bG(n,q,new A.eW(A.eP(C.F,A.f(t,1,C.O,q,q,new A.R(!0,r,q,q,q,q,14,C.D,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),C.a6,q),q,C.aL,new A.cx(s,q,q,q,C.pX),C.ce,q,44,q,C.le,q),new B.bdO(p,t),t,q),q))}return A.eC(C.bq,o,C.m,C.bD,8,8)},
$S:271}
B.bdO.prototype={
$0(){return this.a.r.$1(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_0u,w=a._instance_1u
var v
x(v=B.ajL.prototype,"gbdH","US",0)
w(v,"gbsQ","bsR",1)
x(v,"gbkH","M7",0)
x(v,"gbjE","te",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bt,[B.d42,B.cxs,B.cxp,B.cxa,B.cxf,B.cxl,B.cxm])
w(B.Ch,A.dH)
w(B.ajL,A.dE)
x(A.bN,[B.cxd,B.cxc,B.cxr,B.cxq,B.cxi,B.cx9,B.cxb,B.cxe,B.cxg,B.cxo,B.cxk,B.cxj,B.cxn,B.cxh,B.bRx,B.bRy,B.bdO])
w(B.aHT,A.eu)
x(A.F,[B.avy,B.q7,B.UZ])
w(B.bdP,A.cj)})()
A.bw(b.typeUniverse,JSON.parse('{"Ch":{"J":[],"e":[],"h":[]},"ajL":{"a_":["Ch"]},"aHT":{"J":[],"e":[],"h":[]},"avy":{"F":[],"e":[],"h":[]},"q7":{"F":[],"e":[],"h":[]},"UZ":{"F":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.A
return{i:x("ar<zn?>"),A:x("pW"),D:x("cJ"),M:x("e4<c>"),S:x("q<lN>"),s:x("q<c>"),p:x("q<e>"),r:x("qr"),N:x("c"),U:x("a3<c>"),q:x("dj"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aDw=new A.Br(C.h6,200,null)
D.aGk=new A.b_(C.fn,32,C.Z,null,null,null)
D.aGJ=new A.b_(C.ib,40,C.Z,null,null,null)
D.bDh=x(["Fotos do teu trabalho","Pre\xe7os","Dados banc\xe1rios"],y.s)
D.bGp=x(["10 km","25 km","50 km","Todo o pa\xeds"],y.s)
D.bQ9=new A.iq("","","")
D.bMh={Maia:0,Amadora:1,"Figueira da Foz":2,"P\xf3voa de Varzim":3,"Covilh\xe3":4,Guarda:5,"Nazar\xe9":6,Ericeira:7,Madeira:8,Trofa:9,"Lourinh\xe3":10,Batalha:11,"Goleg\xe3":12}
D.c_n=new A.e4(D.bMh,13,y.M)
D.bMD={Porto:0,Funchal:1,Algarve:2,Cartaxo:3,Entroncamento:4,Montijo:5,Seixal:6,Barreiro:7}
D.c_o=new A.e4(D.bMD,8,y.M)
D.bMq={"A\xe7ores":0}
D.c_W=new A.e4(D.bMq,1,y.M)
D.c2b=new A.ls(null,148,20,C.hz,0,null)
D.chZ=new A.C("Escolhe at\xe9 3.",null,null,null,null,null,null,null,null,null)
D.c3Q=new A.bL(D.chZ,null,null,null,null,null,null,null,null,null,null,null,null,C.X,!1,null,null,null,C.x,null)
D.cew=new A.C("N\xe3o foi poss\xedvel criar o perfil. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.c3Y=new A.bL(D.cew,null,null,null,null,null,null,null,null,null,null,null,null,C.X,!1,null,null,null,C.x,null)
D.csu=new B.aHT(null)})()};
(a=>{a["s4XCfp9Wg6waJUejjG+lgfLo6+k="]=a.current})($__dart_deferred_initializers__);