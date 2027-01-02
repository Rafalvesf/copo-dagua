((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dwh(d){return new B.EA(d,null)},
EA:function EA(d,e){this.d=d
this.a=e},
aJe:function aJe(){var _=this
_.w=$
_.x=null
_.y=!1
_.d=$
_.c=_.a=null},
c93:function c93(d){this.a=d},
c8W:function c8W(d){this.a=d},
c8X:function c8X(d){this.a=d},
c8Y:function c8Y(d,e){this.a=d
this.b=e},
c91:function c91(d){this.a=d},
c92:function c92(d){this.a=d},
c8Z:function c8Z(d){this.a=d},
c9_:function c9_(d,e){this.a=d
this.b=e},
c90:function c90(d,e){this.a=d
this.b=e},
cLz(d){var x=0,w=A.n(y.s),v,u,t,s,r,q,p,o,n,m
var $async$cLz=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=$.Q().b
n===$&&A.b()
u=y.b
m=y.i
x=3
return A.d(n.aF("get_partner_invite",A.R(["p_token",d],y.w,u),u),$async$cLz)
case 3:t=m.a(f)
n=J.a6(t)
if(n.gY(t)){v=null
x=1
break}s=y.y.a(n.gI(t))
n=J.a6(s)
r=A.y(n.h(s,"partner_name_1"))
if(r==null)r=""
q=A.y(n.h(s,"partner_name_2"))
u=A.y(n.h(s,"inviter_name"))
p=u==null?null:C.f.B(u)
u=q==null||q.length===0?r:r+" & "+q
o=p==null||p.length===0?null:p
n=A.dT(n.h(s,"valid"))
v=new A.aNR(o,u,n===!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cLz,w)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[8],B)
D=c[185]
E=c[187]
F=c[186]
B.EA.prototype={
R(){return new B.aJe()}}
B.aJe.prototype={
ag(){this.av()
$.ay.k4$.push(new B.c93(this))},
T2(){var x=0,w=A.n(y.r),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$T2=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.y){x=1
break}q=s.gP()
p=q.a_(0,$.bd(),y.e)
if(p.a!==C.iL){q.a_(0,$.CY().gb0(),y.v).sa2(0,s.a.d)
x=1
break}o=p.b
if((o==null?null:o.e)===C.dy){s.p(new B.c8W(s))
x=1
break}s.p(new B.c8X(s))
u=4
x=7
return A.d(A.aVJ(s.a.d),$async$T2)
case 7:q.al($.cz())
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
break}s.p(new B.c8Y(s,r))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$T2,w)},
t(d){var x,w,v,u=this,t=null
if(u.gP().G($.bd(),y.e).a===C.iL){x=u.x
x=x==null?C.kE:A.tQ(A.a([new A.fZ("Voltar",new B.c91(d),!1,t)],y.u),t,t,x,C.oI,"N\xe3o deu para entrar")}else{w=u.w
if(w===$){v=B.cLz(u.a.d)
u.w!==$&&A.b0()
u.w=v
w=v}x=A.b8W(new B.c92(u),w,y.s)}return A.cS(t,C.bv,A.bG(!0,new A.O(C.il,A.bV(x,t,t),t),t,C.a0,!0),!0,t)}}
var z=a.updateTypes([])
B.c93.prototype={
$1(d){return this.a.T2()},
$S:4}
B.c8W.prototype={
$0(){return this.a.x="Entra com a tua conta pessoal para organizar \u2014 a conta de parceiro \xe9 para o teu neg\xf3cio."},
$S:0}
B.c8X.prototype={
$0(){return this.a.y=!0},
$S:0}
B.c8Y.prototype={
$0(){var x,w,v=this.a
v.y=!1
x=this.b
w=x instanceof A.cQ
if(w&&x.b==="P0002")x="Este link de convite n\xe3o \xe9 v\xe1lido."
else if(w&&x.b==="P0007")x="Este convite j\xe1 foi usado."
else x=w&&x.b==="P0008"?"Este convite expirou \u2014 pede um novo link.":"N\xe3o foi poss\xedvel aceitar o convite. Tenta novamente."
v.x=x},
$S:0}
B.c91.prototype={
$0(){return A.ad(this.a).bR(0,"/home",null)},
$S:0}
B.c92.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
if(e.a!==C.nE)return C.kE
x=e.b
if(x==null||!x.c)return A.tQ(A.a([new A.fZ("Ir para o in\xedcio",new B.c8Z(d),!1,q)],y.u),q,q,"Pode j\xe1 ter sido usado ou quem te convidou criou um novo. Pede-lhe um link novo para organizarem juntos.",C.oI,"Este convite j\xe1 n\xe3o \xe9 v\xe1lido")
w=x.b
v=x.a
u=v==null
t=!u?v+" convidou-te para organizarem o evento juntos.":"Convidam-te para organizar o evento com eles."
s=A.a5(22)
r=y.u
s=A.x(q,A.w(A.a([D.chg,C.M,A.h("Ficas com acesso ao evento para ajudarem a organizar, lado a lado. "+(u?"Quem te convidou":v)+" escolhe o que podes fazer.",q,q,q,q,D.c2k,q,q)],r),C.G,C.h,C.k),C.r,q,q,new A.S(C.t,q,q,s,C.cM,q,C.z),q,q,q,C.co,q,q,q)
v=this.a
return A.tQ(A.a([new A.fZ("Criar conta",new B.c9_(v,d),!1,q),new A.an(A.ha(F.IU,new B.c90(v,d),q),q)],r),s,"CONVITE PARA ORGANIZAR",t,C.a1w,w)},
$S:1502}
B.c8Z.prototype={
$0(){return A.ad(this.a).bR(0,"/welcome",null)},
$S:0}
B.c9_.prototype={
$0(){var x=this.a
x.gP().a_(0,$.CY().gb0(),y.v).sa2(0,x.a.d)
A.ad(this.b).ad("/register?role=couple",null,y.q)},
$S:0}
B.c90.prototype={
$0(){var x=this.a
x.gP().a_(0,$.CY().gb0(),y.v).sa2(0,x.a.d)
A.ad(this.b).ad("/login",null,y.q)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.EA,A.dJ)
x(B.aJe,A.dE)
x(B.c93,A.bD)
w(A.bY,[B.c8W,B.c8X,B.c8Y,B.c91,B.c8Z,B.c9_,B.c90])
x(B.c92,A.cM)})()
A.bI(b.typeUniverse,JSON.parse('{"EA":{"J":[],"e":[],"f":[]},"aJe":{"a2":["EA"]}}'))
var y=(function rtii(){var x=A.C
return{e:x("cJ"),u:x("r<e>"),i:x("t<@>"),y:x("a4<c,@>"),v:x("B_"),w:x("c"),b:x("@"),q:x("N?"),s:x("+inviterName,names,valid(c?,c,B)?"),r:x("~")}})();(function constants(){D.c2k=new A.P(!0,C.y,null,null,null,null,17,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.chg=new A.D("O QUE ISTO SIGNIFICA",null,E.aaz,null,null,null,null,null,null,null)})()};
(a=>{a["hbnDLiZa79GmGUMrC/FjLHOlXw0="]=a.current})($__dart_deferred_initializers__);