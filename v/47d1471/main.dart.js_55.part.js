((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dy6(d){return new B.EG(d,null)},
EG:function EG(d,e){this.d=d
this.a=e},
aJF:function aJF(){var _=this
_.w=$
_.x=null
_.y=!1
_.d=$
_.c=_.a=null},
c9X:function c9X(d){this.a=d},
c9P:function c9P(d){this.a=d},
c9Q:function c9Q(d){this.a=d},
c9R:function c9R(d,e){this.a=d
this.b=e},
c9V:function c9V(d){this.a=d},
c9W:function c9W(d){this.a=d},
c9S:function c9S(d){this.a=d},
c9T:function c9T(d,e){this.a=d
this.b=e},
c9U:function c9U(d,e){this.a=d
this.b=e},
cMX(d){var x=0,w=A.n(y.s),v,u,t,s,r,q,p,o,n,m
var $async$cMX=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=$.Q().b
n===$&&A.b()
u=y.b
m=y.i
x=3
return A.d(n.aG("get_partner_invite",A.R(["p_token",d],y.w,u),u),$async$cMX)
case 3:t=m.a(f)
n=J.a7(t)
if(n.gY(t)){v=null
x=1
break}s=y.y.a(n.gI(t))
n=J.a7(s)
r=A.x(n.h(s,"partner_name_1"))
if(r==null)r=""
q=A.x(n.h(s,"partner_name_2"))
u=A.x(n.h(s,"inviter_name"))
p=u==null?null:C.f.B(u)
u=q==null||q.length===0?r:r+" & "+q
o=p==null||p.length===0?null:p
n=A.dP(n.h(s,"valid"))
v=new A.aOh(o,u,n===!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cMX,w)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[8],B)
D=c[184]
E=c[186]
F=c[185]
B.EG.prototype={
P(){return new B.aJF()}}
B.aJF.prototype={
af(){this.ar()
$.ay.k4$.push(new B.c9X(this))},
T6(){var x=0,w=A.n(y.r),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$T6=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.y){x=1
break}q=s.gR()
p=q.a_(0,$.bf(),y.e)
if(p.a!==C.iL){q.a_(0,$.D2().gb1(),y.v).sa2(0,s.a.d)
x=1
break}o=p.b
if((o==null?null:o.e)===C.dj){s.p(new B.c9P(s))
x=1
break}s.p(new B.c9Q(s))
u=4
x=7
return A.d(A.aWa(s.a.d),$async$T6)
case 7:q.aj($.cB())
q=s.c
if(q==null){x=1
break}A.ac(q).bQ(0,"/evento",null)
u=2
x=6
break
case 4:u=3
m=t.pop()
r=A.a9(m)
if(s.c==null){x=1
break}s.p(new B.c9R(s,r))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$T6,w)},
t(d){var x,w,v,u=this,t=null
if(u.gR().F($.bf(),y.e).a===C.iL){x=u.x
x=x==null?C.kH:A.tT(A.a([new A.fK("Voltar",new B.c9V(d),!1,t)],y.u),t,t,x,C.oL,"N\xe3o deu para entrar")}else{w=u.w
if(w===$){v=B.cMX(u.a.d)
u.w!==$&&A.b0()
u.w=v
w=v}x=A.asv(new B.c9W(u),w,y.s)}return A.cS(t,C.bu,A.bG(!0,new A.N(C.io,A.c9(x,t,t),t),t,C.a0,!0),!0,t)}}
var z=a.updateTypes([])
B.c9X.prototype={
$1(d){return this.a.T6()},
$S:4}
B.c9P.prototype={
$0(){return this.a.x="Entra com a tua conta pessoal para organizar \u2014 a conta de parceiro \xe9 para o teu neg\xf3cio."},
$S:0}
B.c9Q.prototype={
$0(){return this.a.y=!0},
$S:0}
B.c9R.prototype={
$0(){var x,w,v=this.a
v.y=!1
x=this.b
w=x instanceof A.cP
if(w&&x.b==="P0002")x="Este link de convite n\xe3o \xe9 v\xe1lido."
else if(w&&x.b==="P0007")x="Este convite j\xe1 foi usado."
else x=w&&x.b==="P0008"?"Este convite expirou \u2014 pede um novo link.":"N\xe3o foi poss\xedvel aceitar o convite. Tenta novamente."
v.x=x},
$S:0}
B.c9V.prototype={
$0(){return A.ac(this.a).bQ(0,"/home",null)},
$S:0}
B.c9W.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
if(e.a!==C.nI)return C.kH
x=e.b
if(x==null||!x.c)return A.tT(A.a([new A.fK("Ir para o in\xedcio",new B.c9S(d),!1,q)],y.u),q,q,"Pode j\xe1 ter sido usado ou quem te convidou criou um novo. Pede-lhe um link novo para organizarem juntos.",C.oL,"Este convite j\xe1 n\xe3o \xe9 v\xe1lido")
w=x.b
v=x.a
u=v==null
t=!u?v+" convidou-te para organizarem o evento juntos.":"Convidam-te para organizar o evento com eles."
s=A.a5(22)
r=y.u
s=A.y(q,A.w(A.a([D.ci4,C.M,A.h("Ficas com acesso ao evento para ajudarem a organizar, lado a lado. "+(u?"Quem te convidou":v)+" escolhe o que podes fazer.",q,q,q,q,D.c31,q,q)],r),C.G,C.h,C.k),C.q,q,q,new A.S(C.t,q,q,s,C.cM,q,C.z),q,q,q,C.cp,q,q,q)
v=this.a
return A.tT(A.a([new A.fK("Criar conta",new B.c9T(v,d),!1,q),new A.ao(A.hc(F.J1,new B.c9U(v,d),q),q)],r),s,"CONVITE PARA ORGANIZAR",t,C.a1D,w)},
$S:1517}
B.c9S.prototype={
$0(){return A.ac(this.a).bQ(0,"/welcome",null)},
$S:0}
B.c9T.prototype={
$0(){var x=this.a
x.gR().a_(0,$.D2().gb1(),y.v).sa2(0,x.a.d)
A.ac(this.b).ad("/register?role=couple",null,y.q)},
$S:0}
B.c9U.prototype={
$0(){var x=this.a
x.gR().a_(0,$.D2().gb1(),y.v).sa2(0,x.a.d)
A.ac(this.b).ad("/login",null,y.q)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.EG,A.dK)
x(B.aJF,A.dF)
x(B.c9X,A.bE)
w(A.bU,[B.c9P,B.c9Q,B.c9R,B.c9V,B.c9S,B.c9T,B.c9U])
x(B.c9W,A.cN)})()
A.bI(b.typeUniverse,JSON.parse('{"EG":{"J":[],"e":[],"f":[]},"aJF":{"a1":["EG"]}}'))
var y=(function rtii(){var x=A.C
return{e:x("cH"),u:x("r<e>"),i:x("t<@>"),y:x("a4<c,@>"),v:x("B7"),w:x("c"),b:x("@"),q:x("P?"),s:x("+inviterName,names,valid(c?,c,B)?"),r:x("~")}})();(function constants(){D.c31=new A.O(!0,C.y,null,null,null,null,17,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ci4=new A.D("O QUE ISTO SIGNIFICA",null,E.aaI,null,null,null,null,null,null,null)})()};
(a=>{a["9UaHHDWxhGVTPQ+L2ijRiL1YzzQ="]=a.current})($__dart_deferred_initializers__);