((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dwM(d){return new B.EC(d,null)},
EC:function EC(d,e){this.d=d
this.a=e},
aJe:function aJe(){var _=this
_.w=$
_.x=null
_.y=!1
_.d=$
_.c=_.a=null},
c9d:function c9d(d){this.a=d},
c95:function c95(d){this.a=d},
c96:function c96(d){this.a=d},
c97:function c97(d,e){this.a=d
this.b=e},
c9b:function c9b(d){this.a=d},
c9c:function c9c(d){this.a=d},
c98:function c98(d){this.a=d},
c99:function c99(d,e){this.a=d
this.b=e},
c9a:function c9a(d,e){this.a=d
this.b=e},
cLX(d){var x=0,w=A.n(y.s),v,u,t,s,r,q,p,o,n,m
var $async$cLX=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=$.Q().b
n===$&&A.b()
u=y.b
m=y.i
x=3
return A.d(n.aF("get_partner_invite",A.R(["p_token",d],y.w,u),u),$async$cLX)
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
n=A.dQ(n.h(s,"valid"))
v=new A.aNR(o,u,n===!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cLX,w)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[8],B)
D=c[183]
E=c[185]
F=c[184]
B.EC.prototype={
R(){return new B.aJe()}}
B.aJe.prototype={
ag(){this.av()
$.az.k4$.push(new B.c9d(this))},
T5(){var x=0,w=A.n(y.r),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$T5=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.y){x=1
break}q=s.gP()
p=q.a_(0,$.be(),y.e)
if(p.a!==C.iM){q.a_(0,$.D_().gb0(),y.v).sa2(0,s.a.d)
x=1
break}o=p.b
if((o==null?null:o.e)===C.dy){s.p(new B.c95(s))
x=1
break}s.p(new B.c96(s))
u=4
x=7
return A.d(A.aVJ(s.a.d),$async$T5)
case 7:q.aj($.cy())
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
break}s.p(new B.c97(s,r))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$T5,w)},
t(d){var x,w,v,u=this,t=null
if(u.gP().F($.be(),y.e).a===C.iM){x=u.x
x=x==null?C.kF:A.tR(A.a([new A.fK("Voltar",new B.c9b(d),!1,t)],y.u),t,t,x,C.oI,"N\xe3o deu para entrar")}else{w=u.w
if(w===$){v=B.cLX(u.a.d)
u.w!==$&&A.aZ()
u.w=v
w=v}x=A.b8W(new B.c9c(u),w,y.s)}return A.cT(t,C.bv,A.bG(!0,new A.N(C.im,A.ca(x,t,t),t),t,C.Z,!0),!0,t)}}
var z=a.updateTypes([])
B.c9d.prototype={
$1(d){return this.a.T5()},
$S:4}
B.c95.prototype={
$0(){return this.a.x="Entra com a tua conta pessoal para organizar \u2014 a conta de parceiro \xe9 para o teu neg\xf3cio."},
$S:0}
B.c96.prototype={
$0(){return this.a.y=!0},
$S:0}
B.c97.prototype={
$0(){var x,w,v=this.a
v.y=!1
x=this.b
w=x instanceof A.cQ
if(w&&x.b==="P0002")x="Este link de convite n\xe3o \xe9 v\xe1lido."
else if(w&&x.b==="P0007")x="Este convite j\xe1 foi usado."
else x=w&&x.b==="P0008"?"Este convite expirou \u2014 pede um novo link.":"N\xe3o foi poss\xedvel aceitar o convite. Tenta novamente."
v.x=x},
$S:0}
B.c9b.prototype={
$0(){return A.ac(this.a).bQ(0,"/home",null)},
$S:0}
B.c9c.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
if(e.a!==C.nE)return C.kF
x=e.b
if(x==null||!x.c)return A.tR(A.a([new A.fK("Ir para o in\xedcio",new B.c98(d),!1,q)],y.u),q,q,"Pode j\xe1 ter sido usado ou quem te convidou criou um novo. Pede-lhe um link novo para organizarem juntos.",C.oI,"Este convite j\xe1 n\xe3o \xe9 v\xe1lido")
w=x.b
v=x.a
u=v==null
t=!u?v+" convidou-te para organizarem o evento juntos.":"Convidam-te para organizar o evento com eles."
s=A.a5(22)
r=y.u
s=A.x(q,A.w(A.a([D.chw,C.M,A.h("Ficas com acesso ao evento para ajudarem a organizar, lado a lado. "+(u?"Quem te convidou":v)+" escolhe o que podes fazer.",q,q,q,q,D.c2y,q,q)],r),C.G,C.h,C.k),C.q,q,q,new A.S(C.t,q,q,s,C.cM,q,C.z),q,q,q,C.co,q,q,q)
v=this.a
return A.tR(A.a([new A.fK("Criar conta",new B.c99(v,d),!1,q),new A.ao(A.hb(F.IV,new B.c9a(v,d),q),q)],r),s,"CONVITE PARA ORGANIZAR",t,C.a1w,w)},
$S:1512}
B.c98.prototype={
$0(){return A.ac(this.a).bQ(0,"/welcome",null)},
$S:0}
B.c99.prototype={
$0(){var x=this.a
x.gP().a_(0,$.D_().gb0(),y.v).sa2(0,x.a.d)
A.ac(this.b).ad("/register?role=couple",null,y.q)},
$S:0}
B.c9a.prototype={
$0(){var x=this.a
x.gP().a_(0,$.D_().gb0(),y.v).sa2(0,x.a.d)
A.ac(this.b).ad("/login",null,y.q)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.EC,A.dJ)
x(B.aJe,A.dE)
x(B.c9d,A.bE)
w(A.bY,[B.c95,B.c96,B.c97,B.c9b,B.c98,B.c99,B.c9a])
x(B.c9c,A.cS)})()
A.bI(b.typeUniverse,JSON.parse('{"EC":{"J":[],"e":[],"f":[]},"aJe":{"a2":["EC"]}}'))
var y=(function rtii(){var x=A.D
return{e:x("cJ"),u:x("r<e>"),i:x("t<@>"),y:x("a4<c,@>"),v:x("B1"),w:x("c"),b:x("@"),q:x("P?"),s:x("+inviterName,names,valid(c?,c,B)?"),r:x("~")}})();(function constants(){D.c2y=new A.O(!0,C.y,null,null,null,null,17,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.chw=new A.C("O QUE ISTO SIGNIFICA",null,E.aaz,null,null,null,null,null,null,null)})()};
(a=>{a["/cGJ6igt8gkYWrUJ+hC0PeW6uF0="]=a.current})($__dart_deferred_initializers__);