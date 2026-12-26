((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dvn(d){return new B.EH(d,null)},
EH:function EH(d,e){this.d=d
this.a=e},
aJe:function aJe(){var _=this
_.w=$
_.x=null
_.y=!1
_.d=$
_.c=_.a=null},
c94:function c94(d){this.a=d},
c8X:function c8X(d){this.a=d},
c8Y:function c8Y(d){this.a=d},
c8Z:function c8Z(d,e){this.a=d
this.b=e},
c92:function c92(d){this.a=d},
c93:function c93(d){this.a=d},
c9_:function c9_(d){this.a=d},
c90:function c90(d,e){this.a=d
this.b=e},
c91:function c91(d,e){this.a=d
this.b=e},
cKP(d){var x=0,w=A.n(y.s),v,u,t,s,r,q,p,o,n,m
var $async$cKP=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=$.O().b
n===$&&A.b()
u=y.b
m=y.i
x=3
return A.d(n.aE("get_partner_invite",A.S(["p_token",d],y.w,u),u),$async$cKP)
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
n=A.dV(n.h(s,"valid"))
v=new A.aNR(o,u,n===!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cKP,w)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[8],B)
D=c[185]
E=c[187]
F=c[186]
B.EH.prototype={
P(){return new B.aJe()}}
B.aJe.prototype={
af(){this.ar()
$.aA.k4$.push(new B.c94(this))},
SB(){var x=0,w=A.n(y.r),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$SB=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.y){x=1
break}q=s.gS()
p=q.a_(0,$.bc(),y.e)
if(p.a!==C.iG){q.a_(0,$.CW().gb2(),y.v).sZ(0,s.a.d)
x=1
break}o=p.b
if((o==null?null:o.e)===C.dp){s.p(new B.c8X(s))
x=1
break}s.p(new B.c8Y(s))
u=4
x=7
return A.d(A.aVF(s.a.d),$async$SB)
case 7:q.ak($.cs())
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
break}s.p(new B.c8Z(s,r))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$SB,w)},
t(d){var x,w,v,u=this,t=null
if(u.gS().F($.bc(),y.e).a===C.iG){x=u.x
x=x==null?C.kA:A.tT(A.a([new A.fZ("Voltar",new B.c92(d),!1,t)],y.u),t,t,x,C.ox,"N\xe3o deu para entrar")}else{w=u.w
if(w===$){v=B.cKP(u.a.d)
u.w!==$&&A.b2()
u.w=v
w=v}x=A.b9_(new B.c93(u),w,y.s)}return A.cN(t,C.bA,A.bF(!0,new A.Q(C.ic,A.bX(x,t,t),t),t,C.Z,!0),!0,t)}}
var z=a.updateTypes([])
B.c94.prototype={
$1(d){return this.a.SB()},
$S:5}
B.c8X.prototype={
$0(){return this.a.x="Entra com a tua conta pessoal para organizar \u2014 a conta de parceiro \xe9 para o teu neg\xf3cio."},
$S:0}
B.c8Y.prototype={
$0(){return this.a.y=!0},
$S:0}
B.c8Z.prototype={
$0(){var x,w,v=this.a
v.y=!1
x=this.b
w=x instanceof A.cP
if(w&&x.b==="P0002")x="Este link de convite n\xe3o \xe9 v\xe1lido."
else if(w&&x.b==="P0007")x="Este convite j\xe1 foi usado."
else x=w&&x.b==="P0008"?"Este convite expirou \u2014 pede um novo link.":"N\xe3o foi poss\xedvel aceitar o convite. Tenta novamente."
v.x=x},
$S:0}
B.c92.prototype={
$0(){return A.ae(this.a).bQ(0,"/home",null)},
$S:0}
B.c93.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
if(e.a!==C.nr)return C.kA
x=e.b
if(x==null||!x.c)return A.tT(A.a([new A.fZ("Ir para o in\xedcio",new B.c9_(d),!1,q)],y.u),q,q,"Pode j\xe1 ter sido usado ou quem te convidou criou um novo. Pede-lhe um link novo para organizarem juntos.",C.ox,"Este convite j\xe1 n\xe3o \xe9 v\xe1lido")
w=x.b
v=x.a
u=v==null
t=!u?v+" convidou-te para organizarem o evento juntos.":"Convidam-te para organizar o evento com eles."
s=A.a5(22)
r=y.u
s=A.y(q,A.x(A.a([D.cgv,C.M,A.h("Ficas com acesso ao evento para ajudarem a organizar, lado a lado. "+(u?"Quem te convidou":v)+" escolhe o que podes fazer.",q,q,q,q,D.c1S,q,q)],r),C.G,C.h,C.k),C.r,q,q,new A.R(C.t,q,q,s,C.cH,q,C.z),q,q,q,C.cm,q,q,q)
v=this.a
return A.tT(A.a([new A.fZ("Criar conta",new B.c90(v,d),!1,q),new A.an(A.hv(F.II,new B.c91(v,d),q),q)],r),s,"CONVITE PARA ORGANIZAR",t,C.a1d,w)},
$S:1500}
B.c9_.prototype={
$0(){return A.ae(this.a).bQ(0,"/welcome",null)},
$S:0}
B.c90.prototype={
$0(){var x=this.a
x.gS().a_(0,$.CW().gb2(),y.v).sZ(0,x.a.d)
A.ae(this.b).ad("/register?role=couple",null,y.q)},
$S:0}
B.c91.prototype={
$0(){var x=this.a
x.gS().a_(0,$.CW().gb2(),y.v).sZ(0,x.a.d)
A.ae(this.b).ad("/login",null,y.q)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.EH,A.dH)
x(B.aJe,A.dC)
x(B.c94,A.bw)
w(A.bR,[B.c8X,B.c8Y,B.c8Z,B.c92,B.c9_,B.c90,B.c91])
x(B.c93,A.cG)})()
A.bG(b.typeUniverse,JSON.parse('{"EH":{"I":[],"e":[],"f":[]},"aJe":{"a_":["EH"]}}'))
var y=(function rtii(){var x=A.C
return{e:x("cI"),u:x("r<e>"),i:x("t<@>"),y:x("a4<c,@>"),v:x("AZ"),w:x("c"),b:x("@"),q:x("M?"),s:x("+inviterName,names,valid(c?,c,B)?"),r:x("~")}})();(function constants(){D.c1S=new A.P(!0,C.y,null,null,null,null,17,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cgv=new A.E("O QUE ISTO SIGNIFICA",null,E.aad,null,null,null,null,null,null,null)})()};
(a=>{a["0yd5a4FXUlspyjOSg6hDgij1ac0="]=a.current})($__dart_deferred_initializers__);