((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dvW(d){return new B.EA(d,null)},
EA:function EA(d,e){this.d=d
this.a=e},
aJ6:function aJ6(){var _=this
_.w=$
_.x=null
_.y=!1
_.d=$
_.c=_.a=null},
c8M:function c8M(d){this.a=d},
c8E:function c8E(d){this.a=d},
c8F:function c8F(d){this.a=d},
c8G:function c8G(d,e){this.a=d
this.b=e},
c8K:function c8K(d){this.a=d},
c8L:function c8L(d){this.a=d},
c8H:function c8H(d){this.a=d},
c8I:function c8I(d,e){this.a=d
this.b=e},
c8J:function c8J(d,e){this.a=d
this.b=e},
cLf(d){var x=0,w=A.n(y.s),v,u,t,s,r,q,p,o,n,m
var $async$cLf=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=$.Q().b
n===$&&A.b()
u=y.b
m=y.i
x=3
return A.d(n.aF("get_partner_invite",A.R(["p_token",d],y.w,u),u),$async$cLf)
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
return A.m($async$cLf,w)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[8],B)
D=c[184]
E=c[186]
F=c[185]
B.EA.prototype={
P(){return new B.aJ6()}}
B.aJ6.prototype={
af(){this.av()
$.ay.k4$.push(new B.c8M(this))},
T2(){var x=0,w=A.n(y.r),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$T2=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.y){x=1
break}q=s.gR()
p=q.a0(0,$.bd(),y.e)
if(p.a!==C.iK){q.a0(0,$.CX().gb2(),y.v).sa_(0,s.a.d)
x=1
break}o=p.b
if((o==null?null:o.e)===C.dx){s.p(new B.c8E(s))
x=1
break}s.p(new B.c8F(s))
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
break}s.p(new B.c8G(s,r))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$T2,w)},
t(d){var x,w,v,u=this,t=null
if(u.gR().G($.bd(),y.e).a===C.iK){x=u.x
x=x==null?C.kC:A.tN(A.a([new A.fZ("Voltar",new B.c8K(d),!1,t)],y.u),t,t,x,C.oH,"N\xe3o deu para entrar")}else{w=u.w
if(w===$){v=B.cLf(u.a.d)
u.w!==$&&A.b_()
u.w=v
w=v}x=A.b8O(new B.c8L(u),w,y.s)}return A.cS(t,C.bv,A.bG(!0,new A.O(C.ik,A.bU(x,t,t),t),t,C.a_,!0),!0,t)}}
var z=a.updateTypes([])
B.c8M.prototype={
$1(d){return this.a.T2()},
$S:4}
B.c8E.prototype={
$0(){return this.a.x="Entra com a tua conta pessoal para organizar \u2014 a conta de parceiro \xe9 para o teu neg\xf3cio."},
$S:0}
B.c8F.prototype={
$0(){return this.a.y=!0},
$S:0}
B.c8G.prototype={
$0(){var x,w,v=this.a
v.y=!1
x=this.b
w=x instanceof A.cQ
if(w&&x.b==="P0002")x="Este link de convite n\xe3o \xe9 v\xe1lido."
else if(w&&x.b==="P0007")x="Este convite j\xe1 foi usado."
else x=w&&x.b==="P0008"?"Este convite expirou \u2014 pede um novo link.":"N\xe3o foi poss\xedvel aceitar o convite. Tenta novamente."
v.x=x},
$S:0}
B.c8K.prototype={
$0(){return A.ae(this.a).bR(0,"/home",null)},
$S:0}
B.c8L.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
if(e.a!==C.nB)return C.kC
x=e.b
if(x==null||!x.c)return A.tN(A.a([new A.fZ("Ir para o in\xedcio",new B.c8H(d),!1,q)],y.u),q,q,"Pode j\xe1 ter sido usado ou quem te convidou criou um novo. Pede-lhe um link novo para organizarem juntos.",C.oH,"Este convite j\xe1 n\xe3o \xe9 v\xe1lido")
w=x.b
v=x.a
u=v==null
t=!u?v+" convidou-te para organizarem o evento juntos.":"Convidam-te para organizar o evento com eles."
s=A.a5(22)
r=y.u
s=A.x(q,A.w(A.a([D.ch3,C.M,A.h("Ficas com acesso ao evento para ajudarem a organizar, lado a lado. "+(u?"Quem te convidou":v)+" escolhe o que podes fazer.",q,q,q,q,D.c2b,q,q)],r),C.G,C.h,C.k),C.r,q,q,new A.S(C.t,q,q,s,C.cM,q,C.z),q,q,q,C.cn,q,q,q)
v=this.a
return A.tN(A.a([new A.fZ("Criar conta",new B.c8I(v,d),!1,q),new A.an(A.ha(F.IR,new B.c8J(v,d),q),q)],r),s,"CONVITE PARA ORGANIZAR",t,C.a1s,w)},
$S:1501}
B.c8H.prototype={
$0(){return A.ae(this.a).bR(0,"/welcome",null)},
$S:0}
B.c8I.prototype={
$0(){var x=this.a
x.gR().a0(0,$.CX().gb2(),y.v).sa_(0,x.a.d)
A.ae(this.b).ah("/register?role=couple",null,y.q)},
$S:0}
B.c8J.prototype={
$0(){var x=this.a
x.gR().a0(0,$.CX().gb2(),y.v).sa_(0,x.a.d)
A.ae(this.b).ah("/login",null,y.q)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.EA,A.dJ)
x(B.aJ6,A.dE)
x(B.c8M,A.bE)
w(A.bY,[B.c8E,B.c8F,B.c8G,B.c8K,B.c8H,B.c8I,B.c8J])
x(B.c8L,A.cM)})()
A.bI(b.typeUniverse,JSON.parse('{"EA":{"J":[],"e":[],"f":[]},"aJ6":{"a2":["EA"]}}'))
var y=(function rtii(){var x=A.C
return{e:x("cJ"),u:x("r<e>"),i:x("t<@>"),y:x("a4<c,@>"),v:x("AZ"),w:x("c"),b:x("@"),q:x("N?"),s:x("+inviterName,names,valid(c?,c,B)?"),r:x("~")}})();(function constants(){D.c2b=new A.P(!0,C.y,null,null,null,null,17,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ch3=new A.D("O QUE ISTO SIGNIFICA",null,E.aav,null,null,null,null,null,null,null)})()};
(a=>{a["R4LDYjHKu8q4ahQS0lep/gx6EkY="]=a.current})($__dart_deferred_initializers__);