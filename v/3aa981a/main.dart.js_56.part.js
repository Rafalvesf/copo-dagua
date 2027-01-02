((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dvP(d){return new B.Ez(d,null)},
Ez:function Ez(d,e){this.d=d
this.a=e},
aJ6:function aJ6(){var _=this
_.w=$
_.x=null
_.y=!1
_.d=$
_.c=_.a=null},
c8L:function c8L(d){this.a=d},
c8D:function c8D(d){this.a=d},
c8E:function c8E(d){this.a=d},
c8F:function c8F(d,e){this.a=d
this.b=e},
c8J:function c8J(d){this.a=d},
c8K:function c8K(d){this.a=d},
c8G:function c8G(d){this.a=d},
c8H:function c8H(d,e){this.a=d
this.b=e},
c8I:function c8I(d,e){this.a=d
this.b=e},
cL8(d){var x=0,w=A.n(y.s),v,u,t,s,r,q,p,o,n,m
var $async$cL8=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=$.Q().b
n===$&&A.b()
u=y.b
m=y.i
x=3
return A.d(n.aF("get_partner_invite",A.R(["p_token",d],y.w,u),u),$async$cL8)
case 3:t=m.a(f)
n=J.a6(t)
if(n.gY(t)){v=null
x=1
break}s=y.y.a(n.gJ(t))
n=J.a6(s)
r=A.y(n.h(s,"partner_name_1"))
if(r==null)r=""
q=A.y(n.h(s,"partner_name_2"))
u=A.y(n.h(s,"inviter_name"))
p=u==null?null:C.f.B(u)
u=q==null||q.length===0?r:r+" & "+q
o=p==null||p.length===0?null:p
n=A.dT(n.h(s,"valid"))
v=new A.aNH(o,u,n===!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cL8,w)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[8],B)
D=c[184]
E=c[186]
F=c[185]
B.Ez.prototype={
P(){return new B.aJ6()}}
B.aJ6.prototype={
af(){this.av()
$.ay.k4$.push(new B.c8L(this))},
T2(){var x=0,w=A.n(y.r),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$T2=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.y){x=1
break}q=s.gR()
p=q.a_(0,$.bd(),y.e)
if(p.a!==C.iK){q.a_(0,$.CW().gb3(),y.v).sa1(0,s.a.d)
x=1
break}o=p.b
if((o==null?null:o.e)===C.dx){s.p(new B.c8D(s))
x=1
break}s.p(new B.c8E(s))
u=4
x=7
return A.d(A.aVz(s.a.d),$async$T2)
case 7:q.al($.cI())
q=s.c
if(q==null){x=1
break}A.ae(q).bR(0,"/evento",null)
u=2
x=6
break
case 4:u=3
m=t.pop()
r=A.a9(m)
if(s.c==null){x=1
break}s.p(new B.c8F(s,r))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$T2,w)},
t(d){var x,w,v,u=this,t=null
if(u.gR().G($.bd(),y.e).a===C.iK){x=u.x
x=x==null?C.kC:A.tO(A.a([new A.fZ("Voltar",new B.c8J(d),!1,t)],y.u),t,t,x,C.oH,"N\xe3o deu para entrar")}else{w=u.w
if(w===$){v=B.cL8(u.a.d)
u.w!==$&&A.b_()
u.w=v
w=v}x=A.b8N(new B.c8K(u),w,y.s)}return A.cS(t,C.bv,A.bG(!0,new A.P(C.ik,A.bU(x,t,t),t),t,C.a_,!0),!0,t)}}
var z=a.updateTypes([])
B.c8L.prototype={
$1(d){return this.a.T2()},
$S:4}
B.c8D.prototype={
$0(){return this.a.x="Entra com a tua conta pessoal para organizar \u2014 a conta de parceiro \xe9 para o teu neg\xf3cio."},
$S:0}
B.c8E.prototype={
$0(){return this.a.y=!0},
$S:0}
B.c8F.prototype={
$0(){var x,w,v=this.a
v.y=!1
x=this.b
w=x instanceof A.cQ
if(w&&x.b==="P0002")x="Este link de convite n\xe3o \xe9 v\xe1lido."
else if(w&&x.b==="P0007")x="Este convite j\xe1 foi usado."
else x=w&&x.b==="P0008"?"Este convite expirou \u2014 pede um novo link.":"N\xe3o foi poss\xedvel aceitar o convite. Tenta novamente."
v.x=x},
$S:0}
B.c8J.prototype={
$0(){return A.ae(this.a).bR(0,"/home",null)},
$S:0}
B.c8K.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
if(e.a!==C.nB)return C.kC
x=e.b
if(x==null||!x.c)return A.tO(A.a([new A.fZ("Ir para o in\xedcio",new B.c8G(d),!1,q)],y.u),q,q,"Pode j\xe1 ter sido usado ou quem te convidou criou um novo. Pede-lhe um link novo para organizarem juntos.",C.oH,"Este convite j\xe1 n\xe3o \xe9 v\xe1lido")
w=x.b
v=x.a
u=v==null
t=!u?v+" convidou-te para organizarem o evento juntos.":"Convidam-te para organizar o evento com eles."
s=A.a5(22)
r=y.u
s=A.x(q,A.w(A.a([D.ch2,C.M,A.h("Ficas com acesso ao evento para ajudarem a organizar, lado a lado. "+(u?"Quem te convidou":v)+" escolhe o que podes fazer.",q,q,q,q,D.c2a,q,q)],r),C.G,C.h,C.k),C.r,q,q,new A.S(C.t,q,q,s,C.cM,q,C.z),q,q,q,C.cn,q,q,q)
v=this.a
return A.tO(A.a([new A.fZ("Criar conta",new B.c8H(v,d),!1,q),new A.an(A.ha(F.IR,new B.c8I(v,d),q),q)],r),s,"CONVITE PARA ORGANIZAR",t,C.a1s,w)},
$S:1501}
B.c8G.prototype={
$0(){return A.ae(this.a).bR(0,"/welcome",null)},
$S:0}
B.c8H.prototype={
$0(){var x=this.a
x.gR().a_(0,$.CW().gb3(),y.v).sa1(0,x.a.d)
A.ae(this.b).ah("/register?role=couple",null,y.q)},
$S:0}
B.c8I.prototype={
$0(){var x=this.a
x.gR().a_(0,$.CW().gb3(),y.v).sa1(0,x.a.d)
A.ae(this.b).ah("/login",null,y.q)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Ez,A.dJ)
x(B.aJ6,A.dE)
x(B.c8L,A.bE)
w(A.bY,[B.c8D,B.c8E,B.c8F,B.c8J,B.c8G,B.c8H,B.c8I])
x(B.c8K,A.cM)})()
A.bI(b.typeUniverse,JSON.parse('{"Ez":{"J":[],"e":[],"f":[]},"aJ6":{"a2":["Ez"]}}'))
var y=(function rtii(){var x=A.C
return{e:x("cJ"),u:x("r<e>"),i:x("t<@>"),y:x("a4<c,@>"),v:x("AZ"),w:x("c"),b:x("@"),q:x("N?"),s:x("+inviterName,names,valid(c?,c,B)?"),r:x("~")}})();(function constants(){D.c2a=new A.O(!0,C.y,null,null,null,null,17,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ch2=new A.D("O QUE ISTO SIGNIFICA",null,E.aav,null,null,null,null,null,null,null)})()};
(a=>{a["x5yWLEz0CQ/Rg+IulY9EXxa3XbY="]=a.current})($__dart_deferred_initializers__);