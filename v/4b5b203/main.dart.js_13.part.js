((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dDT(d){if(D.c0g.v(0,d))return"no "+d
if(D.c0f.v(0,d))return"na "+d
if(D.c0N.v(0,d))return"nos "+d
return"em "+d},
ec4(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j="P\xf4r",i="Feito"
if(d.z)x="em todo o pa\xeds"
else{w=A.a([],y.s)
v=d.x
if(v.length!==0)w.push(B.dDT(v))
v=d.y
if(v!=null)w.push("at\xe9 "+A.o(v)+" km")
x=C.e.Z(w,", ")}w=d.Q
u=w.length===0?"":C.e.gI(w)
w=d.c
v=d.a
t=v?new A.a3(A.a([u,x],y.s),new B.d7H(),y.U).Z(0," "):"O nome, o que fazes e onde"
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
return A.a([new A.lQ("Nome, categoria e zona",t,v,j,C.zu),new A.lQ("Foto de perfil",r,s,j,C.a4D),new A.lQ("Fotos do teu trabalho",w,q,"Juntar",C.a4E),new A.lQ("Descri\xe7\xe3o",o,p,j,C.zu),new A.lQ("Pre\xe7os",m,n,j,C.Io),new A.lQ("Dados banc\xe1rios",k,l,j,C.Ip)],y.S)},
d7H:function d7H(){},
dvc(d){return new B.Cs(d,null)},
Cs:function Cs(d,e){this.d=d
this.a=e},
akb:function akb(d,e,f,g){var _=this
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
czj:function czj(d,e,f){this.a=d
this.b=e
this.c=f},
czi:function czi(d,e){this.a=d
this.b=e},
czy:function czy(d){this.a=d},
czx:function czx(d,e){this.a=d
this.b=e},
czv:function czv(d){this.a=d},
czw:function czw(){},
czo:function czo(d,e,f){this.a=d
this.b=e
this.c=f},
czf:function czf(d){this.a=d},
czg:function czg(d){this.a=d},
czh:function czh(d){this.a=d},
czl:function czl(d){this.a=d},
czk:function czk(){},
czm:function czm(d){this.a=d},
czu:function czu(d){this.a=d},
czr:function czr(d){this.a=d},
czq:function czq(d,e){this.a=d
this.b=e},
czs:function czs(d){this.a=d},
czp:function czp(d,e){this.a=d
this.b=e},
czt:function czt(d){this.a=d},
czn:function czn(d){this.a=d},
aII:function aII(d){this.a=d},
bSx:function bSx(d){this.a=d},
bSy:function bSy(d){this.a=d},
awh:function awh(d,e){this.c=d
this.a=e},
qf:function qf(d,e,f){this.c=d
this.d=e
this.a=f},
Vg:function Vg(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.r=g
_.a=h},
beL:function beL(d){this.a=d},
beK:function beK(d,e){this.a=d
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
B.Cs.prototype={
P(){var x=$.ae()
return new B.akb(new A.aO(C.ax,x),new A.aO(C.ax,x),E.YJ,A.a([],y.s))}}
B.akb.prototype={
ac(){var x,w,v,u=this
u.an()
x=u.gN().X(0,$.bb(),y.D).b
w=x==null
v=w?null:x.r
u.w=v===!0?3:C.k.a6(u.a.d,0,3)
v=w?null:x.x
if(v==null)v=""
u.y.sbu(0,v)
if(!w&&J.dP(x.as))u.z.sbu(0,J.fs(x.as))
A.jI(u.gbf3(),y.H)},
Vg(){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Vg=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=s.gN()
x=7
return A.d(p.X(0,$.tU().gaZ(),y.r).PS(),$async$Vg)
case 7:r=e
if(s.c==null){x=1
break}p=p.X(0,$.bb(),y.D).b
o=p==null?null:p.Q
q=o==null?C.ae:o
s.m(new B.czj(s,r,q))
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
return A.m($async$Vg,w)},
q(){var x=this.y,w=$.ae()
x.a0$=w
x.W$=0
x=this.z
x.a0$=w
x.W$=0
this.a8()},
Mh(d){return this.m(new B.czi(this,d))},
buE(d){this.m(new B.czx(this,J.dh_(this.Q,new B.czy(d))))},
gbn6(){if(this.as.length===0)return""
return J.dh0(this.Q,new B.czv(this),new B.czw()).b},
gEe(){var x,w=this.at
if(w!=null){x=w.f
return x.length!==0?x:w.a}return C.f.C(this.z.a.a)},
Mn(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Mn=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(new A.mp().q9(C.fC),$async$Mn)
case 3:s=e
if(s==null){x=1
break}x=4
return A.d(s.jO(),$async$Mn)
case 4:t=e
if(u.c==null){x=1
break}u.m(new B.czo(u,s,t))
case 1:return A.l(v,w)}})
return A.m($async$Mn,w)},
te(){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$te=A.j(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:d=r.ay
if(d==null){x=1
break}r.m(new B.czf(r))
u=4
i=r.gN()
h=$.bb()
q=i.X(0,h.gaZ(),y.A)
x=q.x!=null?7:8
break
case 7:x=9
return A.d(q.pG(),$async$te)
case 9:case 8:p=C.f.C(r.y.a.a)
o=i.X(0,$.tU().gaZ(),y.r)
g=y.D
f=i.X(0,h,g).b
f=f==null?null:f.b
x=C.f.C(f==null?"":f).length===0?10:11
break
case 10:x=12
return A.d(q.IE(p),$async$te)
case 12:case 11:f=J.dr(r.Q,new B.czg(r))
f=A.X(f,f.$ti.i("D.E"))
x=13
return A.d(o.zv(f),$async$te)
case 13:x=14
return A.d(o.ze(d),$async$te)
case 14:n=r.ax==="Todo o pa\xeds"
m=A.a([],y.s)
if(r.gEe().length!==0)J.b4(m,r.gEe())
f=n?null:A.e3(C.e.gI(r.ax.split(" ")),null)
x=15
return A.d(o.bOj(p,f,m,n),$async$te)
case 15:g=i.X(0,h,g).b
l=g==null?null:g.a
k=r.at
x=l!=null&&k!=null?16:17
break
case 16:u=19
x=22
return A.d(F.b1M(l,k.aIv()),$async$te)
case 22:i.aa($.b2L())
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
return A.d(q.Zk(),$async$te)
case 23:i.aa($.Ex())
if(r.c!=null)r.Mh(3)
s.push(6)
x=5
break
case 4:u=3
a1=t.pop()
m=A.aa(a1)
if(m instanceof A.xa){j=m
m=r.c
if(m!=null)m.S(y.q).f.a2(A.c4(null,null,null,null,null,C.x,null,A.f(j.a,null,null,null,null,null,null,null,null),null,C.W,null,null,null,null,null,null,null,null,null,null))}else{m=r.c
if(m!=null)m.S(y.q).f.a2(D.c4R)}s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.m(new B.czh(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$te,w)},
t(d){var x,w=this,v=w.w
v===$&&A.b()
switch(v){case 0:x=w.blm()
break
case 1:x=w.bmI()
break
case 2:x=w.bmg()
break
default:x=D.cu0
break}return new A.qN(v,v,x,null)},
blm(){var x,w,v,u=this,t=null,s=u.y,r=C.f.C(s.a.a).length!==0&&u.as.length!==0,q=A.aM(y.N)
for(x=J.ab(u.Q),w=u.as;x.p();){v=x.gB(x)
if(C.e.v(w,v.a))q.D(0,v.b)}s=A.yN(t,!1,s,t,"O nome que os clientes veem",t,!1,t,new B.czl(u),t,t)
if(J.dj(u.Q))q=D.c34
else{x=A.a([],y.s)
for(w=J.ab(u.Q);w.p();)x.push(w.gB(w).b)
q=new B.Vg(x,q,3,u.gbuD(),t)}q=A.w(A.a([new B.qf("Nome do neg\xf3cio",s,t),C.ht,new B.qf("O que fazes (at\xe9 3)",q,t)],y.p),C.B,t,C.h,C.i)
return A.rI(t,"\xc0 Nossa!",!1,q,new A.og("Continuar",r?new B.czm(u):t,!1,t),3,0,t,t,t,t,C.u,"Como se chama o teu neg\xf3cio?",t)},
bmI(){var x,w=this,v=null,u=w.at,t=A.a35(!0,w.z,v,!1,"Cidade ou morada",v,new B.czr(w),"Onde est\xe1s?"),s=A.W(22),r=u==null
if((r?v:u.w)!=null){x=(r?v:u.x)!=null
r=x}else r=!1
t=A.w(A.a([new B.qf("Onde est\xe1s",t,v),C.R,A.B7(s,r?new A.vk(w.gEe(),v,u.w,u.x,170,v):A.v(C.E,D.aGS,C.m,C.ab,v,v,v,170,v,v,v,v,v)),C.ht,new B.qf("Deslocas-te at\xe9",new B.Vg(D.bH6,A.eI([w.ax],y.N),2,new B.czs(w),v),v)],y.p),C.B,v,C.h,C.i)
return A.rI(v,"\xc0 Nossa!",!1,t,new A.og("Continuar",w.gEe().length!==0?new B.czt(w):v,!1,v),3,1,v,v,new B.czu(w),v,C.u,"Onde trabalhas?",v)},
bmg(){var x,w,v,u,t,s=this,r=null,q=C.f.C(s.y.a.a),p=s.ch,o=s.gbn6(),n=A.a([],y.s)
if(o.length!==0)n.push(o)
if(s.gEe().length!==0)n.push(B.dDT(s.gEe()))
x=C.e.Z(n," ")
n=A.aX(C.z,C.K,1.5)
w=p==null
v=w?r:A.dOP(C.b6,new A.Cc(p,1),r)
u=w?D.aHf:r
t=y.p
n=A.ar(A.az(A.bf(C.aj,A.a([A.v(C.E,u,C.m,r,r,new A.L(C.u,v,n,r,r,r,C.as),r,180,r,r,r,r,180),A.bx(4,A.v(C.E,H.FR,C.m,r,r,C.iK,r,44,r,r,r,r,44),r,r,r,4,r,r)],t),C.x,C.ao,r),180,180),s.gbmp(),"Escolher foto de perfil")
v=A.ee(A.W(22),C.b5)
u=A.a([],t)
if(!w)u.push(A.a4o(A.axS(p,!1,C.b6,!1,44,44)))
else u.push(new A.co(q.length===0?"?":q,44,r,!1,!0,r))
u.push(C.a0)
w=A.a([A.z(A.a([new A.cH(1,C.aQ,A.f(q,r,1,C.M,r,r,C.Q,r,r),r),C.cc,A.b3(C.il,$.aL,r,r,18)],t),C.r,r,C.h,C.i,0,r)],t)
if(x.length!==0)w.push(A.f(x,r,1,C.M,r,r,C.G,r,r))
u.push(A.T(A.w(w,C.A,r,C.h,C.I),1))
n=A.w(A.a([n,C.br,A.v(r,A.z(u,C.r,r,C.h,C.i,0,r),C.m,r,r,new A.cF(C.u,r,r,r,v),r,r,r,C.dK,r,r,r)],t),C.r,r,C.h,C.I)
w=s.x
return A.rI(r,"\xc0 Nossa!",!0,n,new A.og("Criar o meu perfil",s.ay==null?r:s.gbll(),w,r),3,2,r,r,new B.czn(s),r,C.u,"A tua foto de perfil",r)}}
B.aII.prototype={
b8(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=e.E($.Ex(),y.i),k=l.gu(l)
if(k==null)x=D.bDZ
else{l=A.a([],y.s)
for(w=B.ec4(k),v=0;v<6;++v){u=w[v]
if(!u.c)l.push(u.a)}x=l}t=x.length
l=t===0
if(l)w="O teu perfil est\xe1 criado e completo. J\xe1 podes pedir a verifica\xe7\xe3o."
else w="O teu perfil est\xe1 criado. Completa "+(t===1?"este passo":"estes "+t+" passos")+" e pede a verifica\xe7\xe3o."
s=y.p
r=A.a([],s)
if(t>0){q=A.ee(A.W(18),C.b5)
p=A.a([],s)
for(o=x.length,v=0;v<x.length;x.length===o||(0,A.G)(x),++v){u=x[v]
n=new A.bg(C.cp,2,C.K,-1)
p.push(new A.bD(m,40,A.z(A.a([A.v(m,m,C.m,m,m,new A.L(m,m,new A.dA(n,n,n,n),m,m,m,C.as),m,20,m,m,m,m,20),C.af,A.f(u,m,m,m,m,m,C.bY,m,m)],s),C.r,m,C.h,C.i,0,m),m))}C.e.n(r,A.a([A.v(m,A.w(p,C.r,m,C.h,C.i),C.m,m,m,new A.cF(C.u,m,m,m,q),m,m,m,G.PP,m,m,m),C.ht],s))}l=l?"Pedir a verifica\xe7\xe3o":"Completar o perfil"
r.push(new A.og(l,new B.bSx(d),!1,m))
return A.rI(w,"\xc0 Nossa!",!0,D.aE8,A.w(r,C.B,m,C.h,C.I),3,2,new A.um("Preferes fazer depois?","Ir para o In\xedcio",new B.bSy(d),m),m,m,m,C.u,"J\xe1 est\xe1 quase!",m)}}
B.awh.prototype={
t(d){var x=null
return A.f(this.c.toUpperCase(),x,x,x,x,x,C.aA,x,x)}}
B.qf.prototype={
t(d){return A.w(A.a([new B.awh(this.c,null),C.O,this.d],y.p),C.B,null,C.h,C.I)}}
B.Vg.prototype={
t(d){return A.jo(new B.beL(this))}}
var z=a.updateTypes(["E<~>()","~(c)"])
B.d7H.prototype={
$1(d){return d.length!==0},
$S:6}
B.czj.prototype={
$0(){var x,w,v=this.a,u=this.b
v.Q=u
for(u=J.ab(u),w=this.c,v=v.as;u.p();){x=u.gB(u)
if(C.e.v(w,x.b)&&v.length<3)v.push(x.a)}},
$S:0}
B.czi.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.czy.prototype={
$1(d){return d.b===this.a},
$S:103}
B.czx.prototype={
$0(){var x=this.a,w=x.as,v=this.b.a
if(C.e.v(w,v))C.e.K(w,v)
else if(w.length<3)w.push(v)
else x.c.S(y.q).f.a2(D.c4J)},
$S:0}
B.czv.prototype={
$1(d){return d.a===C.e.gI(this.a.as)},
$S:103}
B.czw.prototype={
$0(){return D.bR_},
$S:1621}
B.czo.prototype={
$0(){var x=this.a
x.ay=this.b
x.ch=this.c},
$S:0}
B.czf.prototype={
$0(){return this.a.x=!0},
$S:0}
B.czg.prototype={
$1(d){return C.e.v(this.a.as,d.a)},
$S:103}
B.czh.prototype={
$0(){return this.a.x=!1},
$S:0}
B.czl.prototype={
$1(d){return this.a.m(new B.czk())},
$S:3}
B.czk.prototype={
$0(){},
$S:0}
B.czm.prototype={
$0(){return this.a.Mh(1)},
$S:0}
B.czu.prototype={
$0(){return this.a.Mh(0)},
$S:0}
B.czr.prototype={
$1(d){var x=this.a
return x.m(new B.czq(x,d))},
$S:140}
B.czq.prototype={
$0(){return this.a.at=this.b},
$S:0}
B.czs.prototype={
$1(d){var x=this.a
return x.m(new B.czp(x,d))},
$S:3}
B.czp.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.czt.prototype={
$0(){return this.a.Mh(2)},
$S:0}
B.czn.prototype={
$0(){return this.a.Mh(1)},
$S:0}
B.bSx.prototype={
$0(){return A.ac(this.a).bO(0,"/partner-home",null)},
$S:0}
B.bSy.prototype={
$0(){return A.ac(this.a).bO(0,"/partner-home",null)},
$S:0}
B.beL.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null,p=this.a,o=p.e,n=(e.b-8*(o-1))/o
o=A.a([],y.p)
for(x=p.c,w=x.length,v=p.d,u=0;u<x.length;x.length===w||(0,A.G)(x),++u){t=x[u]
s=v.v(0,t)?C.z:C.u
r=v.v(0,t)?C.u:C.z
o.push(new A.bD(n,q,new A.eE(A.eq(C.E,A.f(t,q,1,C.M,q,q,new A.Q(!0,r,q,q,q,q,14,C.C,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),C.a4,q),q,C.aH,new A.cF(s,q,q,q,C.q4),C.c9,q,44,q,C.lk,q),new B.beK(p,t),t,q),q))}return A.eH(C.bs,o,C.m,C.bF,8,8)},
$S:308}
B.beK.prototype={
$0(){return this.a.r.$1(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_0u,w=a._instance_1u
var v
x(v=B.akb.prototype,"gbf3","Vg",0)
w(v,"gbuD","buE",1)
x(v,"gbmp","Mn",0)
x(v,"gbll","te",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bt,[B.d7H,B.czy,B.czv,B.czg,B.czl,B.czr,B.czs])
w(B.Cs,A.dH)
w(B.akb,A.dB)
x(A.bO,[B.czj,B.czi,B.czx,B.czw,B.czo,B.czf,B.czh,B.czk,B.czm,B.czu,B.czq,B.czp,B.czt,B.czn,B.bSx,B.bSy,B.beK])
w(B.aII,A.ey)
x(A.F,[B.awh,B.qf,B.Vg])
w(B.beL,A.ck)})()
A.bu(b.typeUniverse,JSON.parse('{"Cs":{"K":[],"e":[],"h":[]},"akb":{"a0":["Cs"]},"aII":{"K":[],"e":[],"h":[]},"awh":{"F":[],"e":[],"h":[]},"qf":{"F":[],"e":[],"h":[]},"Vg":{"F":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.B
return{i:x("as<zs?>"),A:x("oS"),D:x("cK"),M:x("eb<c>"),S:x("p<lQ>"),s:x("p<c>"),p:x("p<e>"),r:x("qA"),N:x("c"),U:x("a3<c>"),q:x("di"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aE8=new A.BC(C.fV,200,null)
D.aGS=new A.b0(C.fA,32,C.a_,null,null,null)
D.aHf=new A.b0(C.ik,40,C.a_,null,null,null)
D.bDZ=x(["Fotos do teu trabalho","Pre\xe7os","Dados banc\xe1rios"],y.s)
D.bH6=x(["10 km","25 km","50 km","Todo o pa\xeds"],y.s)
D.bR_=new A.is("","","")
D.bMZ={Maia:0,Amadora:1,"Figueira da Foz":2,"P\xf3voa de Varzim":3,"Covilh\xe3":4,Guarda:5,"Nazar\xe9":6,Ericeira:7,Madeira:8,Trofa:9,"Lourinh\xe3":10,Batalha:11,"Goleg\xe3":12}
D.c0f=new A.eb(D.bMZ,13,y.M)
D.bNk={Porto:0,Funchal:1,Algarve:2,Cartaxo:3,Entroncamento:4,Montijo:5,Seixal:6,Barreiro:7}
D.c0g=new A.eb(D.bNk,8,y.M)
D.bN7={"A\xe7ores":0}
D.c0N=new A.eb(D.bN7,1,y.M)
D.c34=new A.lt(null,148,20,C.hH,0,null)
D.cj2=new A.A("Escolhe at\xe9 3.",null,null,null,null,null,null,null,null,null)
D.c4J=new A.bM(D.cj2,null,null,null,null,null,null,null,null,null,null,null,null,C.W,!1,null,null,null,C.x,null)
D.cfw=new A.A("N\xe3o foi poss\xedvel criar o perfil. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.c4R=new A.bM(D.cfw,null,null,null,null,null,null,null,null,null,null,null,null,C.W,!1,null,null,null,C.x,null)
D.cu0=new B.aII(null)})()};
(a=>{a["NZxHLkg1isFcMwWiG6/RwSgzfiM="]=a.current})($__dart_deferred_initializers__);