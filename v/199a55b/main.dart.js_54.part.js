((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dBz(d){return new B.F0(d,null)},
F0:function F0(d,e){this.d=d
this.a=e},
aKx:function aKx(){var _=this
_.w=$
_.x=null
_.y=!1
_.d=$
_.c=_.a=null},
cb7:function cb7(d){this.a=d},
cb_:function cb_(d){this.a=d},
cb0:function cb0(d){this.a=d},
cb1:function cb1(d,e){this.a=d
this.b=e},
cb5:function cb5(d){this.a=d},
cb6:function cb6(d){this.a=d},
cb2:function cb2(d){this.a=d},
cb3:function cb3(d,e){this.a=d
this.b=e},
cb4:function cb4(d,e){this.a=d
this.b=e},
cQ_(d){var x=0,w=A.n(y.s),v,u,t,s,r,q,p,o,n,m
var $async$cQ_=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=$.Q().b
n===$&&A.b()
u=y.b
m=y.i
x=3
return A.d(n.aG("get_partner_invite",A.S(["p_token",d],y.w,u),u),$async$cQ_)
case 3:t=m.a(f)
n=J.a7(t)
if(n.gZ(t)){v=null
x=1
break}s=y.y.a(n.gI(t))
n=J.a7(s)
r=A.y(n.h(s,"partner_name_1"))
if(r==null)r=""
q=A.y(n.h(s,"partner_name_2"))
u=A.y(n.h(s,"inviter_name"))
p=u==null?null:C.f.B(u)
u=q==null||q.length===0?r:r+" & "+q
o=p==null||p.length===0?null:p
n=A.dQ(n.h(s,"valid"))
v=new A.aPf(o,u,n===!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cQ_,w)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[8],B)
D=c[191]
E=c[193]
F=c[192]
B.F0.prototype={
R(){return new B.aKx()}}
B.aKx.prototype={
af(){this.ar()
$.aC.k4$.push(new B.cb7(this))},
Tm(){var x=0,w=A.n(y.r),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Tm=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.y){x=1
break}q=s.gP()
p=q.a_(0,$.b8(),y.e)
if(p.a!==C.iV){q.a_(0,$.Dl().gaZ(),y.v).sa2(0,s.a.d)
x=1
break}o=p.b
if((o==null?null:o.e)===C.dq){s.p(new B.cb_(s))
x=1
break}s.p(new B.cb0(s))
u=4
x=7
return A.d(A.aXd(s.a.d),$async$Tm)
case 7:q.ai($.cE())
q=s.c
if(q==null){x=1
break}A.ad(q).bQ(0,"/evento",null)
u=2
x=6
break
case 4:u=3
m=t.pop()
r=A.a9(m)
if(s.c==null){x=1
break}s.p(new B.cb1(s,r))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Tm,w)},
t(d){var x,w,v,u=this,t=null
if(u.gP().F($.b8(),y.e).a===C.iV){x=u.x
x=x==null?C.kK:A.u0(A.a([new A.hb("Voltar",new B.cb5(d),!1,t)],y.u),t,t,x,C.oU,"N\xe3o deu para entrar")}else{w=u.w
if(w===$){v=B.cQ_(u.a.d)
u.w!==$&&A.b0()
u.w=v
w=v}x=A.atm(new B.cb6(u),w,y.s)}return A.cC(t,C.bs,A.bL(!0,new A.N(C.iz,A.c2(x,t,t),t),t,C.a3,!0),!0,t)}}
var z=a.updateTypes([])
B.cb7.prototype={
$1(d){return this.a.Tm()},
$S:4}
B.cb_.prototype={
$0(){return this.a.x="Entra com a tua conta pessoal para organizar \u2014 a conta de parceiro \xe9 para o teu neg\xf3cio."},
$S:0}
B.cb0.prototype={
$0(){return this.a.y=!0},
$S:0}
B.cb1.prototype={
$0(){var x,w,v=this.a
v.y=!1
x=this.b
w=x instanceof A.cH
if(w&&x.b==="P0002")x="Este link de convite n\xe3o \xe9 v\xe1lido."
else if(w&&x.b==="P0007")x="Este convite j\xe1 foi usado."
else x=w&&x.b==="P0008"?"Este convite expirou \u2014 pede um novo link.":"N\xe3o foi poss\xedvel aceitar o convite. Tenta novamente."
v.x=x},
$S:0}
B.cb5.prototype={
$0(){return A.ad(this.a).bQ(0,"/home",null)},
$S:0}
B.cb6.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
if(e.a!==C.nP)return C.kK
x=e.b
if(x==null||!x.c)return A.u0(A.a([new A.hb("Ir para o in\xedcio",new B.cb2(d),!1,q)],y.u),q,q,"Pode j\xe1 ter sido usado ou quem te convidou criou um novo. Pede-lhe um link novo para organizarem juntos.",C.oU,"Este convite j\xe1 n\xe3o \xe9 v\xe1lido")
w=x.b
v=x.a
u=v==null
t=!u?v+" convidou-te para organizarem o evento juntos.":"Convidam-te para organizar o evento com eles."
s=A.a3(22)
r=y.u
s=A.x(q,A.w(A.a([D.cj9,C.M,A.f("Ficas com acesso ao evento para ajudarem a organizar, lado a lado. "+(u?"Quem te convidou":v)+" escolhe o que podes fazer.",q,q,q,q,D.c3J,q,q)],r),C.F,C.h,C.j),C.p,q,q,new A.R(C.u,q,q,s,C.cP,q,C.z),q,q,q,C.cY,q,q,q)
v=this.a
return A.u0(A.a([new A.hb("Criar conta",new B.cb3(v,d),!1,q),new A.ap(A.hA(F.Jb,new B.cb4(v,d),q),q)],r),s,"CONVITE PARA ORGANIZAR",t,C.a1S,w)},
$S:1537}
B.cb2.prototype={
$0(){return A.ad(this.a).bQ(0,"/welcome",null)},
$S:0}
B.cb3.prototype={
$0(){var x=this.a
x.gP().a_(0,$.Dl().gaZ(),y.v).sa2(0,x.a.d)
A.ad(this.b).ag("/register?role=couple",null,y.q)},
$S:0}
B.cb4.prototype={
$0(){var x=this.a
x.gP().a_(0,$.Dl().gaZ(),y.v).sa2(0,x.a.d)
A.ad(this.b).ag("/login",null,y.q)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.F0,A.dI)
x(B.aKx,A.dB)
x(B.cb7,A.bA)
w(A.bQ,[B.cb_,B.cb0,B.cb1,B.cb5,B.cb2,B.cb3,B.cb4])
x(B.cb6,A.cB)})()
A.bC(b.typeUniverse,JSON.parse('{"F0":{"I":[],"e":[],"h":[]},"aKx":{"Z":["F0"]}}'))
var y=(function rtii(){var x=A.D
return{e:x("cM"),u:x("r<e>"),i:x("t<@>"),y:x("a5<c,@>"),v:x("Bk"),w:x("c"),b:x("@"),q:x("P?"),s:x("+inviterName,names,valid(c?,c,B)?"),r:x("~")}})();(function constants(){D.c3J=new A.O(!0,C.y,null,null,null,null,17,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cj9=new A.C("O QUE ISTO SIGNIFICA",null,E.aaZ,null,null,null,null,null,null,null)})()};
(a=>{a["ncjD1/Kc2sUskQiiMDLxA1+E0ms="]=a.current})($__dart_deferred_initializers__);