((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dwK(d){return new B.EG(d,null)},
EG:function EG(d,e){this.d=d
this.a=e},
aJk:function aJk(){var _=this
_.w=$
_.x=null
_.y=!1
_.d=$
_.c=_.a=null},
c9N:function c9N(d){this.a=d},
c9F:function c9F(d){this.a=d},
c9G:function c9G(d){this.a=d},
c9H:function c9H(d,e){this.a=d
this.b=e},
c9L:function c9L(d){this.a=d},
c9M:function c9M(d){this.a=d},
c9I:function c9I(d){this.a=d},
c9J:function c9J(d,e){this.a=d
this.b=e},
c9K:function c9K(d,e){this.a=d
this.b=e},
cMa(d){var x=0,w=A.n(y.s),v,u,t,s,r,q,p,o,n,m
var $async$cMa=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=$.Q().b
n===$&&A.b()
u=y.b
m=y.i
x=3
return A.d(n.aG("get_partner_invite",A.R(["p_token",d],y.w,u),u),$async$cMa)
case 3:t=m.a(f)
n=J.a6(t)
if(n.gY(t)){v=null
x=1
break}s=y.y.a(n.gJ(t))
n=J.a6(s)
r=A.x(n.h(s,"partner_name_1"))
if(r==null)r=""
q=A.x(n.h(s,"partner_name_2"))
u=A.x(n.h(s,"inviter_name"))
p=u==null?null:C.f.B(u)
u=q==null||q.length===0?r:r+" & "+q
o=p==null||p.length===0?null:p
n=A.dU(n.h(s,"valid"))
v=new A.aNW(o,u,n===!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cMa,w)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[8],B)
D=c[187]
E=c[189]
F=c[188]
B.EG.prototype={
R(){return new B.aJk()}}
B.aJk.prototype={
ag(){this.av()
$.az.k4$.push(new B.c9N(this))},
T5(){var x=0,w=A.n(y.r),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$T5=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.y){x=1
break}q=s.gP()
p=q.Z(0,$.be(),y.e)
if(p.a!==C.iK){q.Z(0,$.CY().gb_(),y.v).sa0(0,s.a.d)
x=1
break}o=p.b
if((o==null?null:o.e)===C.dw){s.p(new B.c9F(s))
x=1
break}s.p(new B.c9G(s))
u=4
x=7
return A.d(A.aVO(s.a.d),$async$T5)
case 7:q.ak($.co())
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
break}s.p(new B.c9H(s,r))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$T5,w)},
t(d){var x,w,v,u=this,t=null
if(u.gP().F($.be(),y.e).a===C.iK){x=u.x
x=x==null?C.kB:A.tT(A.a([new A.fZ("Voltar",new B.c9L(d),!1,t)],y.u),t,t,x,C.oF,"N\xe3o deu para entrar")}else{w=u.w
if(w===$){v=B.cMa(u.a.d)
u.w!==$&&A.b0()
u.w=v
w=v}x=A.b96(new B.c9M(u),w,y.s)}return A.cQ(t,C.bv,A.bG(!0,new A.O(C.ii,A.bW(x,t,t),t),t,C.Z,!0),!0,t)}}
var z=a.updateTypes([])
B.c9N.prototype={
$1(d){return this.a.T5()},
$S:4}
B.c9F.prototype={
$0(){return this.a.x="Entra com a tua conta pessoal para organizar \u2014 a conta de parceiro \xe9 para o teu neg\xf3cio."},
$S:0}
B.c9G.prototype={
$0(){return this.a.y=!0},
$S:0}
B.c9H.prototype={
$0(){var x,w,v=this.a
v.y=!1
x=this.b
w=x instanceof A.cR
if(w&&x.b==="P0002")x="Este link de convite n\xe3o \xe9 v\xe1lido."
else if(w&&x.b==="P0007")x="Este convite j\xe1 foi usado."
else x=w&&x.b==="P0008"?"Este convite expirou \u2014 pede um novo link.":"N\xe3o foi poss\xedvel aceitar o convite. Tenta novamente."
v.x=x},
$S:0}
B.c9L.prototype={
$0(){return A.ad(this.a).bR(0,"/home",null)},
$S:0}
B.c9M.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
if(e.a!==C.nz)return C.kB
x=e.b
if(x==null||!x.c)return A.tT(A.a([new A.fZ("Ir para o in\xedcio",new B.c9I(d),!1,q)],y.u),q,q,"Pode j\xe1 ter sido usado ou quem te convidou criou um novo. Pede-lhe um link novo para organizarem juntos.",C.oF,"Este convite j\xe1 n\xe3o \xe9 v\xe1lido")
w=x.b
v=x.a
u=v==null
t=!u?v+" convidou-te para organizarem o evento juntos.":"Convidam-te para organizar o evento com eles."
s=A.a5(22)
r=y.u
s=A.y(q,A.w(A.a([D.che,C.M,A.h("Ficas com acesso ao evento para ajudarem a organizar, lado a lado. "+(u?"Quem te convidou":v)+" escolhe o que podes fazer.",q,q,q,q,D.c2p,q,q)],r),C.G,C.h,C.k),C.r,q,q,new A.S(C.t,q,q,s,C.cM,q,C.z),q,q,q,C.co,q,q,q)
v=this.a
return A.tT(A.a([new A.fZ("Criar conta",new B.c9J(v,d),!1,q),new A.an(A.hm(F.IQ,new B.c9K(v,d),q),q)],r),s,"CONVITE PARA ORGANIZAR",t,C.a1v,w)},
$S:1498}
B.c9I.prototype={
$0(){return A.ad(this.a).bR(0,"/welcome",null)},
$S:0}
B.c9J.prototype={
$0(){var x=this.a
x.gP().Z(0,$.CY().gb_(),y.v).sa0(0,x.a.d)
A.ad(this.b).ae("/register?role=couple",null,y.q)},
$S:0}
B.c9K.prototype={
$0(){var x=this.a
x.gP().Z(0,$.CY().gb_(),y.v).sa0(0,x.a.d)
A.ad(this.b).ae("/login",null,y.q)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.EG,A.dF)
x(B.aJk,A.dx)
x(B.c9N,A.by)
w(A.bS,[B.c9F,B.c9G,B.c9H,B.c9L,B.c9I,B.c9J,B.c9K])
x(B.c9M,A.cD)})()
A.bF(b.typeUniverse,JSON.parse('{"EG":{"J":[],"e":[],"f":[]},"aJk":{"a2":["EG"]}}'))
var y=(function rtii(){var x=A.C
return{e:x("cL"),u:x("r<e>"),i:x("t<@>"),y:x("a4<c,@>"),v:x("AZ"),w:x("c"),b:x("@"),q:x("N?"),s:x("+inviterName,names,valid(c?,c,B)?"),r:x("~")}})();(function constants(){D.c2p=new A.P(!0,C.y,null,null,null,null,17,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.che=new A.E("O QUE ISTO SIGNIFICA",null,E.aaw,null,null,null,null,null,null,null)})()};
(a=>{a["g+a8ucbC2lBi2C+IIiyIvFXM05E="]=a.current})($__dart_deferred_initializers__);