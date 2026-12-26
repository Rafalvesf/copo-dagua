((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dAO(d){return new B.EU(d,null)},
EU:function EU(d,e){this.d=d
this.a=e},
aKl:function aKl(){var _=this
_.w=$
_.x=null
_.y=!1
_.d=$
_.c=_.a=null},
caU:function caU(d){this.a=d},
caM:function caM(d){this.a=d},
caN:function caN(d){this.a=d},
caO:function caO(d,e){this.a=d
this.b=e},
caS:function caS(d){this.a=d},
caT:function caT(d){this.a=d},
caP:function caP(d){this.a=d},
caQ:function caQ(d,e){this.a=d
this.b=e},
caR:function caR(d,e){this.a=d
this.b=e},
cPo(d){var x=0,w=A.n(y.s),v,u,t,s,r,q,p,o,n,m
var $async$cPo=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=$.Q().b
n===$&&A.b()
u=y.b
m=y.i
x=3
return A.d(n.aG("get_partner_invite",A.S(["p_token",d],y.w,u),u),$async$cPo)
case 3:t=m.a(f)
n=J.a7(t)
if(n.gY(t)){v=null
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
n=A.dP(n.h(s,"valid"))
v=new A.aP3(o,u,n===!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cPo,w)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[8],B)
D=c[191]
E=c[193]
F=c[192]
B.EU.prototype={
P(){return new B.aKl()}}
B.aKl.prototype={
af(){this.ar()
$.aC.k4$.push(new B.caU(this))},
Ti(){var x=0,w=A.n(y.r),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Ti=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.y){x=1
break}q=s.gR()
p=q.a_(0,$.b8(),y.e)
if(p.a!==C.iV){q.a_(0,$.Df().gb1(),y.v).sa2(0,s.a.d)
x=1
break}o=p.b
if((o==null?null:o.e)===C.dp){s.p(new B.caM(s))
x=1
break}s.p(new B.caN(s))
u=4
x=7
return A.d(A.aX1(s.a.d),$async$Ti)
case 7:q.ai($.cD())
q=s.c
if(q==null){x=1
break}A.ad(q).bR(0,"/evento",null)
u=2
x=6
break
case 4:u=3
m=t.pop()
r=A.a9(m)
if(s.c==null){x=1
break}s.p(new B.caO(s,r))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Ti,w)},
t(d){var x,w,v,u=this,t=null
if(u.gR().F($.b8(),y.e).a===C.iV){x=u.x
x=x==null?C.kK:A.tZ(A.a([new A.hb("Voltar",new B.caS(d),!1,t)],y.u),t,t,x,C.oT,"N\xe3o deu para entrar")}else{w=u.w
if(w===$){v=B.cPo(u.a.d)
u.w!==$&&A.b0()
u.w=v
w=v}x=A.atb(new B.caT(u),w,y.s)}return A.cE(t,C.br,A.bK(!0,new A.N(C.ix,A.c2(x,t,t),t),t,C.a2,!0),!0,t)}}
var z=a.updateTypes([])
B.caU.prototype={
$1(d){return this.a.Ti()},
$S:4}
B.caM.prototype={
$0(){return this.a.x="Entra com a tua conta pessoal para organizar \u2014 a conta de parceiro \xe9 para o teu neg\xf3cio."},
$S:0}
B.caN.prototype={
$0(){return this.a.y=!0},
$S:0}
B.caO.prototype={
$0(){var x,w,v=this.a
v.y=!1
x=this.b
w=x instanceof A.cH
if(w&&x.b==="P0002")x="Este link de convite n\xe3o \xe9 v\xe1lido."
else if(w&&x.b==="P0007")x="Este convite j\xe1 foi usado."
else x=w&&x.b==="P0008"?"Este convite expirou \u2014 pede um novo link.":"N\xe3o foi poss\xedvel aceitar o convite. Tenta novamente."
v.x=x},
$S:0}
B.caS.prototype={
$0(){return A.ad(this.a).bR(0,"/home",null)},
$S:0}
B.caT.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
if(e.a!==C.nM)return C.kK
x=e.b
if(x==null||!x.c)return A.tZ(A.a([new A.hb("Ir para o in\xedcio",new B.caP(d),!1,q)],y.u),q,q,"Pode j\xe1 ter sido usado ou quem te convidou criou um novo. Pede-lhe um link novo para organizarem juntos.",C.oT,"Este convite j\xe1 n\xe3o \xe9 v\xe1lido")
w=x.b
v=x.a
u=v==null
t=!u?v+" convidou-te para organizarem o evento juntos.":"Convidam-te para organizar o evento com eles."
s=A.a4(22)
r=y.u
s=A.x(q,A.w(A.a([D.ciS,C.M,A.f("Ficas com acesso ao evento para ajudarem a organizar, lado a lado. "+(u?"Quem te convidou":v)+" escolhe o que podes fazer.",q,q,q,q,D.c3y,q,q)],r),C.G,C.h,C.j),C.q,q,q,new A.R(C.u,q,q,s,C.cP,q,C.z),q,q,q,C.cX,q,q,q)
v=this.a
return A.tZ(A.a([new A.hb("Criar conta",new B.caQ(v,d),!1,q),new A.ap(A.hA(F.Ja,new B.caR(v,d),q),q)],r),s,"CONVITE PARA ORGANIZAR",t,C.a1Q,w)},
$S:1534}
B.caP.prototype={
$0(){return A.ad(this.a).bR(0,"/welcome",null)},
$S:0}
B.caQ.prototype={
$0(){var x=this.a
x.gR().a_(0,$.Df().gb1(),y.v).sa2(0,x.a.d)
A.ad(this.b).ag("/register?role=couple",null,y.q)},
$S:0}
B.caR.prototype={
$0(){var x=this.a
x.gR().a_(0,$.Df().gb1(),y.v).sa2(0,x.a.d)
A.ad(this.b).ag("/login",null,y.q)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.EU,A.dI)
x(B.aKl,A.dB)
x(B.caU,A.bA)
w(A.bQ,[B.caM,B.caN,B.caO,B.caS,B.caP,B.caQ,B.caR])
x(B.caT,A.cz)})()
A.bD(b.typeUniverse,JSON.parse('{"EU":{"I":[],"e":[],"h":[]},"aKl":{"Z":["EU"]}}'))
var y=(function rtii(){var x=A.C
return{e:x("cM"),u:x("r<e>"),i:x("t<@>"),y:x("a5<c,@>"),v:x("Bg"),w:x("c"),b:x("@"),q:x("P?"),s:x("+inviterName,names,valid(c?,c,B)?"),r:x("~")}})();(function constants(){D.c3y=new A.O(!0,C.y,null,null,null,null,17,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ciS=new A.D("O QUE ISTO SIGNIFICA",null,E.aaW,null,null,null,null,null,null,null)})()};
(a=>{a["/u0Tl/1YJjHXsk3G7FHYMCyb7yc="]=a.current})($__dart_deferred_initializers__);