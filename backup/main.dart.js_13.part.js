((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dDM(d){if(D.c0b.v(0,d))return"no "+d
if(D.c0a.v(0,d))return"na "+d
if(D.c0I.v(0,d))return"nos "+d
return"em "+d},
ebW(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j="P\xf4r",i="Feito"
if(d.z)x="em todo o pa\xeds"
else{w=A.a([],y.s)
v=d.x
if(v.length!==0)w.push(B.dDM(v))
v=d.y
if(v!=null)w.push("at\xe9 "+A.o(v)+" km")
x=C.e.Z(w,", ")}w=d.Q
u=w.length===0?"":C.e.gI(w)
w=d.c
v=d.a
t=v?new A.a3(A.a([u,x],y.s),new B.d7z(),y.U).Z(0," "):"O nome, o que fazes e onde"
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
return A.a([new A.lP("Nome, categoria e zona",t,v,j,C.zt),new A.lP("Foto de perfil",r,s,j,C.a4z),new A.lP("Fotos do teu trabalho",w,q,"Juntar",C.a4A),new A.lP("Descri\xe7\xe3o",o,p,j,C.zt),new A.lP("Pre\xe7os",m,n,j,C.Im),new A.lP("Dados banc\xe1rios",k,l,j,C.In)],y.S)},
d7z:function d7z(){},
dv4(d){return new B.Cs(d,null)},
Cs:function Cs(d,e){this.d=d
this.a=e},
ak9:function ak9(d,e,f,g){var _=this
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
czd:function czd(d,e,f){this.a=d
this.b=e
this.c=f},
czc:function czc(d,e){this.a=d
this.b=e},
czs:function czs(d){this.a=d},
czr:function czr(d,e){this.a=d
this.b=e},
czp:function czp(d){this.a=d},
czq:function czq(){},
czi:function czi(d,e,f){this.a=d
this.b=e
this.c=f},
cz9:function cz9(d){this.a=d},
cza:function cza(d){this.a=d},
czb:function czb(d){this.a=d},
czf:function czf(d){this.a=d},
cze:function cze(){},
czg:function czg(d){this.a=d},
czo:function czo(d){this.a=d},
czl:function czl(d){this.a=d},
czk:function czk(d,e){this.a=d
this.b=e},
czm:function czm(d){this.a=d},
czj:function czj(d,e){this.a=d
this.b=e},
czn:function czn(d){this.a=d},
czh:function czh(d){this.a=d},
aIE:function aIE(d){this.a=d},
bSt:function bSt(d){this.a=d},
bSu:function bSu(d){this.a=d},
awd:function awd(d,e){this.c=d
this.a=e},
qe:function qe(d,e,f){this.c=d
this.d=e
this.a=f},
Ve:function Ve(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.r=g
_.a=h},
beH:function beH(d){this.a=d},
beG:function beG(d,e){this.a=d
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
return new B.ak9(new A.aO(C.ax,x),new A.aO(C.ax,x),E.YF,A.a([],y.s))}}
B.ak9.prototype={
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
A.jH(u.gbf6(),y.H)},
Vf(){var x=0,w=A.n(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Vf=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
p=s.gN()
x=7
return A.d(p.X(0,$.tT().gaZ(),y.r).PT(),$async$Vf)
case 7:r=e
if(s.c==null){x=1
break}p=p.X(0,$.bb(),y.D).b
o=p==null?null:p.Q
q=o==null?C.ae:o
s.m(new B.czd(s,r,q))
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
return A.m($async$Vf,w)},
q(){var x=this.y,w=$.ae()
x.a0$=w
x.W$=0
x=this.z
x.a0$=w
x.W$=0
this.a8()},
Mh(d){return this.m(new B.czc(this,d))},
buF(d){this.m(new B.czr(this,J.dgS(this.Q,new B.czs(d))))},
gbn7(){if(this.as.length===0)return""
return J.dgT(this.Q,new B.czp(this),new B.czq()).b},
gEe(){var x,w=this.at
if(w!=null){x=w.f
return x.length!==0?x:w.a}return C.f.C(this.z.a.a)},
Mn(){var x=0,w=A.n(y.H),v,u=this,t,s
var $async$Mn=A.j(function(d,e){if(d===1)return A.k(e,w)
for(;;)switch(x){case 0:x=3
return A.d(new A.mm().qb(C.fB),$async$Mn)
case 3:s=e
if(s==null){x=1
break}x=4
return A.d(s.jO(),$async$Mn)
case 4:t=e
if(u.c==null){x=1
break}u.m(new B.czi(u,s,t))
case 1:return A.l(v,w)}})
return A.m($async$Mn,w)},
tg(){var x=0,w=A.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$tg=A.j(function(a2,a3){if(a2===1){t.push(a3)
x=u}for(;;)switch(x){case 0:d=r.ay
if(d==null){x=1
break}r.m(new B.cz9(r))
u=4
i=r.gN()
h=$.bb()
q=i.X(0,h.gaZ(),y.A)
x=q.x!=null?7:8
break
case 7:x=9
return A.d(q.pI(),$async$tg)
case 9:case 8:p=C.f.C(r.y.a.a)
o=i.X(0,$.tT().gaZ(),y.r)
g=y.D
f=i.X(0,h,g).b
f=f==null?null:f.b
x=C.f.C(f==null?"":f).length===0?10:11
break
case 10:x=12
return A.d(q.IE(p),$async$tg)
case 12:case 11:f=J.dq(r.Q,new B.cza(r))
f=A.X(f,f.$ti.i("D.E"))
x=13
return A.d(o.zx(f),$async$tg)
case 13:x=14
return A.d(o.zg(d),$async$tg)
case 14:n=r.ax==="Todo o pa\xeds"
m=A.a([],y.s)
if(r.gEe().length!==0)J.b4(m,r.gEe())
f=n?null:A.e3(C.e.gI(r.ax.split(" ")),null)
x=15
return A.d(o.bOj(p,f,m,n),$async$tg)
case 15:g=i.X(0,h,g).b
l=g==null?null:g.a
k=r.at
x=l!=null&&k!=null?16:17
break
case 16:u=19
x=22
return A.d(F.b1I(l,k.aIw()),$async$tg)
case 22:i.aa($.b2H())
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
return A.d(q.Zj(),$async$tg)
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
if(m!=null)m.S(y.q).f.a2(A.c4(null,null,null,null,null,C.y,null,A.f(j.a,null,null,null,null,null,null,null,null),null,C.W,null,null,null,null,null,null,null,null,null,null))}else{m=r.c
if(m!=null)m.S(y.q).f.a2(D.c4L)}s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.m(new B.czb(r))
x=s.pop()
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$tg,w)},
t(d){var x,w=this,v=w.w
v===$&&A.b()
switch(v){case 0:x=w.bln()
break
case 1:x=w.bmJ()
break
case 2:x=w.bmh()
break
default:x=D.ctT
break}return new A.tn(v,v,x,null)},
bln(){var x,w,v,u=this,t=null,s=u.y,r=C.f.C(s.a.a).length!==0&&u.as.length!==0,q=A.aM(y.N)
for(x=J.ab(u.Q),w=u.as;x.p();){v=x.gB(x)
if(C.e.v(w,v.a))q.D(0,v.b)}s=A.yN(t,!1,s,t,"O nome que os clientes veem",t,!1,t,new B.czf(u),t,t)
if(J.di(u.Q))q=D.c2Z
else{x=A.a([],y.s)
for(w=J.ab(u.Q);w.p();)x.push(w.gB(w).b)
q=new B.Ve(x,q,3,u.gbuE(),t)}q=A.x(A.a([new B.qe("Nome do neg\xf3cio",s,t),C.ht,new B.qe("O que fazes (at\xe9 3)",q,t)],y.p),C.B,t,C.h,C.i)
return A.rG(t,"\xc0 Nossa!",!1,q,new A.og("Continuar",r?new B.czg(u):t,!1,t),3,0,t,t,t,t,C.u,"Como se chama o teu neg\xf3cio?",t)},
bmJ(){var x,w=this,v=null,u=w.at,t=A.a34(!0,w.z,v,!1,"Cidade ou morada",v,new B.czl(w),"Onde est\xe1s?"),s=A.W(22),r=u==null
if((r?v:u.w)!=null){x=(r?v:u.x)!=null
r=x}else r=!1
t=A.x(A.a([new B.qe("Onde est\xe1s",t,v),C.R,A.B8(s,r?new A.vk(w.gEe(),v,u.w,u.x,170,v):A.v(C.E,D.aGN,C.m,C.ab,v,v,v,170,v,v,v,v,v)),C.ht,new B.qe("Deslocas-te at\xe9",new B.Ve(D.bH1,A.eI([w.ax],y.N),2,new B.czm(w),v),v)],y.p),C.B,v,C.h,C.i)
return A.rG(v,"\xc0 Nossa!",!1,t,new A.og("Continuar",w.gEe().length!==0?new B.czn(w):v,!1,v),3,1,v,v,new B.czo(w),v,C.u,"Onde trabalhas?",v)},
bmh(){var x,w,v,u,t,s=this,r=null,q=C.f.C(s.y.a.a),p=s.ch,o=s.gbn7(),n=A.a([],y.s)
if(o.length!==0)n.push(o)
if(s.gEe().length!==0)n.push(B.dDM(s.gEe()))
x=C.e.Z(n," ")
n=A.aX(C.z,C.K,1.5)
w=p==null
v=w?r:A.dOH(C.b6,new A.Cc(p,1),r)
u=w?D.aHa:r
t=y.p
n=A.ar(A.aA(A.bi(C.aj,A.a([A.v(C.E,u,C.m,r,r,new A.L(C.u,v,n,r,r,r,C.as),r,180,r,r,r,r,180),A.bB(4,A.v(C.E,H.FP,C.m,r,r,C.iJ,r,44,r,r,r,r,44),r,r,r,4,r,r)],t),C.y,C.ao,r),180,180),s.gbmq(),"Escolher foto de perfil")
v=A.ee(A.W(22),C.b5)
u=A.a([],t)
if(!w)u.push(A.a4m(A.axO(p,!1,C.b6,!1,44,44)))
else u.push(new A.co(q.length===0?"?":q,44,r,!1,!0,r))
u.push(C.a3)
w=A.a([A.z(A.a([new A.cC(1,C.aQ,A.f(q,r,1,C.M,r,r,C.Q,r,r),r),C.cc,A.b3(C.ik,$.aL,r,r,18)],t),C.r,r,C.h,C.i,0,r)],t)
if(x.length!==0)w.push(A.f(x,r,1,C.M,r,r,C.G,r,r))
u.push(A.T(A.x(w,C.A,r,C.h,C.I),1))
n=A.x(A.a([n,C.br,A.v(r,A.z(u,C.r,r,C.h,C.i,0,r),C.m,r,r,new A.cG(C.u,r,r,r,v),r,r,r,C.dK,r,r,r)],t),C.r,r,C.h,C.I)
w=s.x
return A.rG(r,"\xc0 Nossa!",!0,n,new A.og("Criar o meu perfil",s.ay==null?r:s.gblm(),w,r),3,2,r,r,new B.czh(s),r,C.u,"A tua foto de perfil",r)}}
B.aIE.prototype={
b8(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=e.E($.Ex(),y.i),k=l.gu(l)
if(k==null)x=D.bDU
else{l=A.a([],y.s)
for(w=B.ebW(k),v=0;v<6;++v){u=w[v]
if(!u.c)l.push(u.a)}x=l}t=x.length
l=t===0
if(l)w="O teu perfil est\xe1 criado e completo. J\xe1 podes pedir a verifica\xe7\xe3o."
else w="O teu perfil est\xe1 criado. Completa "+(t===1?"este passo":"estes "+t+" passos")+" e pede a verifica\xe7\xe3o."
s=y.p
r=A.a([],s)
if(t>0){q=A.ee(A.W(18),C.b5)
p=A.a([],s)
for(o=x.length,v=0;v<x.length;x.length===o||(0,A.G)(x),++v){u=x[v]
n=new A.be(C.cp,2,C.K,-1)
p.push(new A.bE(m,40,A.z(A.a([A.v(m,m,C.m,m,m,new A.L(m,m,new A.dA(n,n,n,n),m,m,m,C.as),m,20,m,m,m,m,20),C.af,A.f(u,m,m,m,m,m,C.bY,m,m)],s),C.r,m,C.h,C.i,0,m),m))}C.e.n(r,A.a([A.v(m,A.x(p,C.r,m,C.h,C.i),C.m,m,m,new A.cG(C.u,m,m,m,q),m,m,m,G.PN,m,m,m),C.ht],s))}l=l?"Pedir a verifica\xe7\xe3o":"Completar o perfil"
r.push(new A.og(l,new B.bSt(d),!1,m))
return A.rG(w,"\xc0 Nossa!",!0,D.aE3,A.x(r,C.B,m,C.h,C.I),3,2,new A.um("Preferes fazer depois?","Ir para o In\xedcio",new B.bSu(d),m),m,m,m,C.u,"J\xe1 est\xe1 quase!",m)}}
B.awd.prototype={
t(d){var x=null
return A.f(this.c.toUpperCase(),x,x,x,x,x,C.aA,x,x)}}
B.qe.prototype={
t(d){return A.x(A.a([new B.awd(this.c,null),C.O,this.d],y.p),C.B,null,C.h,C.I)}}
B.Ve.prototype={
t(d){return A.jm(new B.beH(this))}}
var z=a.updateTypes(["E<~>()","~(c)"])
B.d7z.prototype={
$1(d){return d.length!==0},
$S:6}
B.czd.prototype={
$0(){var x,w,v=this.a,u=this.b
v.Q=u
for(u=J.ab(u),w=this.c,v=v.as;u.p();){x=u.gB(u)
if(C.e.v(w,x.b)&&v.length<3)v.push(x.a)}},
$S:0}
B.czc.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.czs.prototype={
$1(d){return d.b===this.a},
$S:97}
B.czr.prototype={
$0(){var x=this.a,w=x.as,v=this.b.a
if(C.e.v(w,v))C.e.K(w,v)
else if(w.length<3)w.push(v)
else x.c.S(y.q).f.a2(D.c4D)},
$S:0}
B.czp.prototype={
$1(d){return d.a===C.e.gI(this.a.as)},
$S:97}
B.czq.prototype={
$0(){return D.bQV},
$S:1622}
B.czi.prototype={
$0(){var x=this.a
x.ay=this.b
x.ch=this.c},
$S:0}
B.cz9.prototype={
$0(){return this.a.x=!0},
$S:0}
B.cza.prototype={
$1(d){return C.e.v(this.a.as,d.a)},
$S:97}
B.czb.prototype={
$0(){return this.a.x=!1},
$S:0}
B.czf.prototype={
$1(d){return this.a.m(new B.cze())},
$S:3}
B.cze.prototype={
$0(){},
$S:0}
B.czg.prototype={
$0(){return this.a.Mh(1)},
$S:0}
B.czo.prototype={
$0(){return this.a.Mh(0)},
$S:0}
B.czl.prototype={
$1(d){var x=this.a
return x.m(new B.czk(x,d))},
$S:158}
B.czk.prototype={
$0(){return this.a.at=this.b},
$S:0}
B.czm.prototype={
$1(d){var x=this.a
return x.m(new B.czj(x,d))},
$S:3}
B.czj.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.czn.prototype={
$0(){return this.a.Mh(2)},
$S:0}
B.czh.prototype={
$0(){return this.a.Mh(1)},
$S:0}
B.bSt.prototype={
$0(){return A.ac(this.a).bO(0,"/partner-home",null)},
$S:0}
B.bSu.prototype={
$0(){return A.ac(this.a).bO(0,"/partner-home",null)},
$S:0}
B.beH.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null,p=this.a,o=p.e,n=(e.b-8*(o-1))/o
o=A.a([],y.p)
for(x=p.c,w=x.length,v=p.d,u=0;u<x.length;x.length===w||(0,A.G)(x),++u){t=x[u]
s=v.v(0,t)?C.z:C.u
r=v.v(0,t)?C.u:C.z
o.push(new A.bE(n,q,new A.eD(A.eq(C.E,A.f(t,q,1,C.M,q,q,new A.R(!0,r,q,q,q,q,14,C.C,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),C.a4,q),q,C.aI,new A.cG(s,q,q,q,C.q2),C.c9,q,44,q,C.lk,q),new B.beG(p,t),t,q),q))}return A.eG(C.bs,o,C.m,C.bF,8,8)},
$S:218}
B.beG.prototype={
$0(){return this.a.r.$1(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_0u,w=a._instance_1u
var v
x(v=B.ak9.prototype,"gbf6","Vf",0)
w(v,"gbuE","buF",1)
x(v,"gbmq","Mn",0)
x(v,"gblm","tg",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bs,[B.d7z,B.czs,B.czp,B.cza,B.czf,B.czl,B.czm])
w(B.Cs,A.dH)
w(B.ak9,A.dB)
x(A.bO,[B.czd,B.czc,B.czr,B.czq,B.czi,B.cz9,B.czb,B.cze,B.czg,B.czo,B.czk,B.czj,B.czn,B.czh,B.bSt,B.bSu,B.beG])
w(B.aIE,A.ex)
x(A.F,[B.awd,B.qe,B.Ve])
w(B.beH,A.ck)})()
A.bt(b.typeUniverse,JSON.parse('{"Cs":{"K":[],"e":[],"h":[]},"ak9":{"a0":["Cs"]},"aIE":{"K":[],"e":[],"h":[]},"awd":{"F":[],"e":[],"h":[]},"qe":{"F":[],"e":[],"h":[]},"Ve":{"F":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.B
return{i:x("as<zs?>"),A:x("oS"),D:x("cK"),M:x("eb<c>"),S:x("p<lP>"),s:x("p<c>"),p:x("p<e>"),r:x("qz"),N:x("c"),U:x("a3<c>"),q:x("dh"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aE3=new A.BC(C.fU,200,null)
D.aGN=new A.b0(C.fz,32,C.a_,null,null,null)
D.aHa=new A.b0(C.ij,40,C.a_,null,null,null)
D.bDU=x(["Fotos do teu trabalho","Pre\xe7os","Dados banc\xe1rios"],y.s)
D.bH1=x(["10 km","25 km","50 km","Todo o pa\xeds"],y.s)
D.bQV=new A.is("","","")
D.bMU={Maia:0,Amadora:1,"Figueira da Foz":2,"P\xf3voa de Varzim":3,"Covilh\xe3":4,Guarda:5,"Nazar\xe9":6,Ericeira:7,Madeira:8,Trofa:9,"Lourinh\xe3":10,Batalha:11,"Goleg\xe3":12}
D.c0a=new A.eb(D.bMU,13,y.M)
D.bNf={Porto:0,Funchal:1,Algarve:2,Cartaxo:3,Entroncamento:4,Montijo:5,Seixal:6,Barreiro:7}
D.c0b=new A.eb(D.bNf,8,y.M)
D.bN2={"A\xe7ores":0}
D.c0I=new A.eb(D.bN2,1,y.M)
D.c2Z=new A.lt(null,148,20,C.hH,0,null)
D.ciV=new A.A("Escolhe at\xe9 3.",null,null,null,null,null,null,null,null,null)
D.c4D=new A.bM(D.ciV,null,null,null,null,null,null,null,null,null,null,null,null,C.W,!1,null,null,null,C.y,null)
D.cfo=new A.A("N\xe3o foi poss\xedvel criar o perfil. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.c4L=new A.bM(D.cfo,null,null,null,null,null,null,null,null,null,null,null,null,C.W,!1,null,null,null,C.y,null)
D.ctT=new B.aIE(null)})()};
(a=>{a["gbikta2nBudnZci/lwlEqYakulo="]=a.current})($__dart_deferred_initializers__);