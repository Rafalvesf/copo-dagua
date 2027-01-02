((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dtQ(d){return new B.Ex(d,null)},
Ex:function Ex(d,e){this.d=d
this.a=e},
aIF:function aIF(){var _=this
_.w=$
_.x=null
_.y=!1
_.d=$
_.c=_.a=null},
c8_:function c8_(d){this.a=d},
c7S:function c7S(d){this.a=d},
c7T:function c7T(d){this.a=d},
c7U:function c7U(d,e){this.a=d
this.b=e},
c7Y:function c7Y(d){this.a=d},
c7Z:function c7Z(d){this.a=d},
c7V:function c7V(d){this.a=d},
c7W:function c7W(d,e){this.a=d
this.b=e},
c7X:function c7X(d,e){this.a=d
this.b=e},
cJq(d){var x=0,w=A.n(y.s),v,u,t,s,r,q,p,o,n,m
var $async$cJq=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=$.P().b
n===$&&A.b()
u=y.b
m=y.i
x=3
return A.d(n.aE("get_partner_invite",A.S(["p_token",d],y.w,u),u),$async$cJq)
case 3:t=m.a(f)
n=J.a6(t)
if(n.gY(t)){v=null
x=1
break}s=y.y.a(n.gJ(t))
n=J.a6(s)
r=A.w(n.h(s,"partner_name_1"))
if(r==null)r=""
q=A.w(n.h(s,"partner_name_2"))
u=A.w(n.h(s,"inviter_name"))
p=u==null?null:C.f.B(u)
u=q==null||q.length===0?r:r+" & "+q
o=p==null||p.length===0?null:p
n=A.dT(n.h(s,"valid"))
v=new A.aNf(o,u,n===!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cJq,w)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[8],B)
D=c[183]
E=c[185]
F=c[184]
B.Ex.prototype={
R(){return new B.aIF()}}
B.aIF.prototype={
ag(){this.av()
$.aA.k4$.push(new B.c8_(this))},
Ss(){var x=0,w=A.n(y.r),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Ss=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.y){x=1
break}q=s.gP()
p=q.a_(0,$.bc(),y.e)
if(p.a!==C.iD){q.a_(0,$.CS().gb2(),y.v).sZ(0,s.a.d)
x=1
break}o=p.b
if((o==null?null:o.e)===C.dm){s.p(new B.c7S(s))
x=1
break}s.p(new B.c7T(s))
u=4
x=7
return A.d(A.aV2(s.a.d),$async$Ss)
case 7:q.ak($.cq())
q=s.c
if(q==null){x=1
break}A.ae(q).bQ(0,"/evento",null)
u=2
x=6
break
case 4:u=3
m=t.pop()
r=A.a9(m)
if(s.c==null){x=1
break}s.p(new B.c7U(s,r))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Ss,w)},
t(d){var x,w,v,u=this,t=null
if(u.gP().G($.bc(),y.e).a===C.iD){x=u.x
x=x==null?C.kw:A.tK(A.a([new A.fW("Voltar",new B.c7Y(d),!1,t)],y.u),t,t,x,C.or,"N\xe3o deu para entrar")}else{w=u.w
if(w===$){v=B.cJq(u.a.d)
u.w!==$&&A.b1()
u.w=v
w=v}x=A.b8g(new B.c7Z(u),w,y.s)}return A.cO(t,C.bv,A.bE(!0,new A.Q(C.ia,A.bY(x,t,t),t),t,C.Z,!0),!0,t)}}
var z=a.updateTypes([])
B.c8_.prototype={
$1(d){return this.a.Ss()},
$S:5}
B.c7S.prototype={
$0(){return this.a.x="Entra com a tua conta pessoal para organizar \u2014 a conta de parceiro \xe9 para o teu neg\xf3cio."},
$S:0}
B.c7T.prototype={
$0(){return this.a.y=!0},
$S:0}
B.c7U.prototype={
$0(){var x,w,v=this.a
v.y=!1
x=this.b
w=x instanceof A.cQ
if(w&&x.b==="P0002")x="Este link de convite n\xe3o \xe9 v\xe1lido."
else if(w&&x.b==="P0007")x="Este convite j\xe1 foi usado."
else x=w&&x.b==="P0008"?"Este convite expirou \u2014 pede um novo link.":"N\xe3o foi poss\xedvel aceitar o convite. Tenta novamente."
v.x=x},
$S:0}
B.c7Y.prototype={
$0(){return A.ae(this.a).bQ(0,"/home",null)},
$S:0}
B.c7Z.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
if(e.a!==C.nn)return C.kw
x=e.b
if(x==null||!x.c)return A.tK(A.a([new A.fW("Ir para o in\xedcio",new B.c7V(d),!1,q)],y.u),q,q,"Pode j\xe1 ter sido usado ou quem te convidou criou um novo. Pede-lhe um link novo para organizarem juntos.",C.or,"Este convite j\xe1 n\xe3o \xe9 v\xe1lido")
w=x.b
v=x.a
u=v==null
t=!u?v+" convidou-te para organizarem o evento juntos.":"Convidam-te para organizar o evento com eles."
s=A.a5(22)
r=y.u
s=A.y(q,A.x(A.a([D.cfj,C.M,A.i("Ficas com acesso ao evento para ajudarem a organizar, lado a lado. "+(u?"Quem te convidou":v)+" escolhe o que podes fazer.",q,q,q,q,D.c0O,q,q)],r),C.G,C.h,C.l),C.r,q,q,new A.R(C.t,q,q,s,C.cM,q,C.z),q,q,q,C.ck,q,q,q)
v=this.a
return A.tK(A.a([new A.fW("Criar conta",new B.c7W(v,d),!1,q),new A.an(A.ht(F.Iq,new B.c7X(v,d),q),q)],r),s,"CONVITE PARA ORGANIZAR",t,C.a0V,w)},
$S:1481}
B.c7V.prototype={
$0(){return A.ae(this.a).bQ(0,"/welcome",null)},
$S:0}
B.c7W.prototype={
$0(){var x=this.a
x.gP().a_(0,$.CS().gb2(),y.v).sZ(0,x.a.d)
A.ae(this.b).ac("/register?role=couple",null,y.q)},
$S:0}
B.c7X.prototype={
$0(){var x=this.a
x.gP().a_(0,$.CS().gb2(),y.v).sZ(0,x.a.d)
A.ae(this.b).ac("/login",null,y.q)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Ex,A.dF)
x(B.aIF,A.dB)
x(B.c8_,A.bx)
w(A.bS,[B.c7S,B.c7T,B.c7U,B.c7Y,B.c7V,B.c7W,B.c7X])
x(B.c7Z,A.cJ)})()
A.bF(b.typeUniverse,JSON.parse('{"Ex":{"I":[],"e":[],"f":[]},"aIF":{"a2":["Ex"]}}'))
var y=(function rtii(){var x=A.C
return{e:x("cH"),u:x("r<e>"),i:x("t<@>"),y:x("a4<c,@>"),v:x("AS"),w:x("c"),b:x("@"),q:x("M?"),s:x("+inviterName,names,valid(c?,c,B)?"),r:x("~")}})();(function constants(){D.c0O=new A.O(!0,C.y,null,null,null,null,17,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cfj=new A.F("O QUE ISTO SIGNIFICA",null,E.a9P,null,null,null,null,null,null,null)})()};
(a=>{a["sG8VsmATpOyI6PVSUrJ3c9v062I="]=a.current})($__dart_deferred_initializers__);