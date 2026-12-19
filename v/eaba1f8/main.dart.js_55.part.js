((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dwY(d){return new B.EC(d,null)},
EC:function EC(d,e){this.d=d
this.a=e},
aJh:function aJh(){var _=this
_.w=$
_.x=null
_.y=!1
_.d=$
_.c=_.a=null},
c9p:function c9p(d){this.a=d},
c9h:function c9h(d){this.a=d},
c9i:function c9i(d){this.a=d},
c9j:function c9j(d,e){this.a=d
this.b=e},
c9n:function c9n(d){this.a=d},
c9o:function c9o(d){this.a=d},
c9k:function c9k(d){this.a=d},
c9l:function c9l(d,e){this.a=d
this.b=e},
c9m:function c9m(d,e){this.a=d
this.b=e},
cM9(d){var x=0,w=A.n(y.s),v,u,t,s,r,q,p,o,n,m
var $async$cM9=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=$.Q().b
n===$&&A.b()
u=y.b
m=y.i
x=3
return A.d(n.aF("get_partner_invite",A.R(["p_token",d],y.w,u),u),$async$cM9)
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
v=new A.aNV(o,u,n===!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cM9,w)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[8],B)
D=c[183]
E=c[185]
F=c[184]
B.EC.prototype={
R(){return new B.aJh()}}
B.aJh.prototype={
ag(){this.av()
$.az.k4$.push(new B.c9p(this))},
T7(){var x=0,w=A.n(y.r),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$T7=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.y){x=1
break}q=s.gP()
p=q.a_(0,$.be(),y.e)
if(p.a!==C.iL){q.a_(0,$.D_().gb0(),y.v).sa2(0,s.a.d)
x=1
break}o=p.b
if((o==null?null:o.e)===C.dy){s.p(new B.c9h(s))
x=1
break}s.p(new B.c9i(s))
u=4
x=7
return A.d(A.aVO(s.a.d),$async$T7)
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
break}s.p(new B.c9j(s,r))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$T7,w)},
t(d){var x,w,v,u=this,t=null
if(u.gP().F($.be(),y.e).a===C.iL){x=u.x
x=x==null?C.kG:A.tQ(A.a([new A.fK("Voltar",new B.c9n(d),!1,t)],y.u),t,t,x,C.oI,"N\xe3o deu para entrar")}else{w=u.w
if(w===$){v=B.cM9(u.a.d)
u.w!==$&&A.b_()
u.w=v
w=v}x=A.b90(new B.c9o(u),w,y.s)}return A.cT(t,C.bv,A.bG(!0,new A.N(C.im,A.ca(x,t,t),t),t,C.a_,!0),!0,t)}}
var z=a.updateTypes([])
B.c9p.prototype={
$1(d){return this.a.T7()},
$S:4}
B.c9h.prototype={
$0(){return this.a.x="Entra com a tua conta pessoal para organizar \u2014 a conta de parceiro \xe9 para o teu neg\xf3cio."},
$S:0}
B.c9i.prototype={
$0(){return this.a.y=!0},
$S:0}
B.c9j.prototype={
$0(){var x,w,v=this.a
v.y=!1
x=this.b
w=x instanceof A.cN
if(w&&x.b==="P0002")x="Este link de convite n\xe3o \xe9 v\xe1lido."
else if(w&&x.b==="P0007")x="Este convite j\xe1 foi usado."
else x=w&&x.b==="P0008"?"Este convite expirou \u2014 pede um novo link.":"N\xe3o foi poss\xedvel aceitar o convite. Tenta novamente."
v.x=x},
$S:0}
B.c9n.prototype={
$0(){return A.ac(this.a).bQ(0,"/home",null)},
$S:0}
B.c9o.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
if(e.a!==C.nE)return C.kG
x=e.b
if(x==null||!x.c)return A.tQ(A.a([new A.fK("Ir para o in\xedcio",new B.c9k(d),!1,q)],y.u),q,q,"Pode j\xe1 ter sido usado ou quem te convidou criou um novo. Pede-lhe um link novo para organizarem juntos.",C.oI,"Este convite j\xe1 n\xe3o \xe9 v\xe1lido")
w=x.b
v=x.a
u=v==null
t=!u?v+" convidou-te para organizarem o evento juntos.":"Convidam-te para organizar o evento com eles."
s=A.a5(22)
r=y.u
s=A.x(q,A.w(A.a([D.chD,C.M,A.h("Ficas com acesso ao evento para ajudarem a organizar, lado a lado. "+(u?"Quem te convidou":v)+" escolhe o que podes fazer.",q,q,q,q,D.c2D,q,q)],r),C.G,C.h,C.k),C.q,q,q,new A.S(C.t,q,q,s,C.cM,q,C.z),q,q,q,C.co,q,q,q)
v=this.a
return A.tQ(A.a([new A.fK("Criar conta",new B.c9l(v,d),!1,q),new A.ao(A.hb(F.IT,new B.c9m(v,d),q),q)],r),s,"CONVITE PARA ORGANIZAR",t,C.a1w,w)},
$S:1513}
B.c9k.prototype={
$0(){return A.ac(this.a).bQ(0,"/welcome",null)},
$S:0}
B.c9l.prototype={
$0(){var x=this.a
x.gP().a_(0,$.D_().gb0(),y.v).sa2(0,x.a.d)
A.ac(this.b).ad("/register?role=couple",null,y.q)},
$S:0}
B.c9m.prototype={
$0(){var x=this.a
x.gP().a_(0,$.D_().gb0(),y.v).sa2(0,x.a.d)
A.ac(this.b).ad("/login",null,y.q)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.EC,A.dJ)
x(B.aJh,A.dE)
x(B.c9p,A.bE)
w(A.bY,[B.c9h,B.c9i,B.c9j,B.c9n,B.c9k,B.c9l,B.c9m])
x(B.c9o,A.cS)})()
A.bI(b.typeUniverse,JSON.parse('{"EC":{"J":[],"e":[],"f":[]},"aJh":{"a2":["EC"]}}'))
var y=(function rtii(){var x=A.D
return{e:x("cJ"),u:x("r<e>"),i:x("t<@>"),y:x("a4<c,@>"),v:x("B1"),w:x("c"),b:x("@"),q:x("P?"),s:x("+inviterName,names,valid(c?,c,B)?"),r:x("~")}})();(function constants(){D.c2D=new A.O(!0,C.y,null,null,null,null,17,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.chD=new A.C("O QUE ISTO SIGNIFICA",null,E.aaA,null,null,null,null,null,null,null)})()};
(a=>{a["XMl49hfz+DoHnf5UqC5YvaYh6g0="]=a.current})($__dart_deferred_initializers__);