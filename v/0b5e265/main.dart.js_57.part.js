((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dv7(d){return new B.EF(d,null)},
EF:function EF(d,e){this.d=d
this.a=e},
aJa:function aJa(){var _=this
_.w=$
_.x=null
_.y=!1
_.d=$
_.c=_.a=null},
c8P:function c8P(d){this.a=d},
c8H:function c8H(d){this.a=d},
c8I:function c8I(d){this.a=d},
c8J:function c8J(d,e){this.a=d
this.b=e},
c8N:function c8N(d){this.a=d},
c8O:function c8O(d){this.a=d},
c8K:function c8K(d){this.a=d},
c8L:function c8L(d,e){this.a=d
this.b=e},
c8M:function c8M(d,e){this.a=d
this.b=e},
cKz(d){var x=0,w=A.n(y.s),v,u,t,s,r,q,p,o,n,m
var $async$cKz=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=$.O().b
n===$&&A.b()
u=y.b
m=y.i
x=3
return A.d(n.aE("get_partner_invite",A.S(["p_token",d],y.w,u),u),$async$cKz)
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
v=new A.aNN(o,u,n===!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cKz,w)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[8],B)
D=c[184]
E=c[186]
F=c[185]
B.EF.prototype={
P(){return new B.aJa()}}
B.aJa.prototype={
ae(){this.ar()
$.aA.k4$.push(new B.c8P(this))},
SB(){var x=0,w=A.n(y.r),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$SB=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.y){x=1
break}q=s.gS()
p=q.a_(0,$.bc(),y.e)
if(p.a!==C.iF){q.a_(0,$.CV().gb2(),y.v).sZ(0,s.a.d)
x=1
break}o=p.b
if((o==null?null:o.e)===C.dm){s.p(new B.c8H(s))
x=1
break}s.p(new B.c8I(s))
u=4
x=7
return A.d(A.aVB(s.a.d),$async$SB)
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
break}s.p(new B.c8J(s,r))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$SB,w)},
t(d){var x,w,v,u=this,t=null
if(u.gS().F($.bc(),y.e).a===C.iF){x=u.x
x=x==null?C.ky:A.tR(A.a([new A.fZ("Voltar",new B.c8N(d),!1,t)],y.u),t,t,x,C.ow,"N\xe3o deu para entrar")}else{w=u.w
if(w===$){v=B.cKz(u.a.d)
u.w!==$&&A.b1()
u.w=v
w=v}x=A.b8V(new B.c8O(u),w,y.s)}return A.cN(t,C.bz,A.bG(!0,new A.Q(C.ic,A.bX(x,t,t),t),t,C.Z,!0),!0,t)}}
var z=a.updateTypes([])
B.c8P.prototype={
$1(d){return this.a.SB()},
$S:5}
B.c8H.prototype={
$0(){return this.a.x="Entra com a tua conta pessoal para organizar \u2014 a conta de parceiro \xe9 para o teu neg\xf3cio."},
$S:0}
B.c8I.prototype={
$0(){return this.a.y=!0},
$S:0}
B.c8J.prototype={
$0(){var x,w,v=this.a
v.y=!1
x=this.b
w=x instanceof A.cP
if(w&&x.b==="P0002")x="Este link de convite n\xe3o \xe9 v\xe1lido."
else if(w&&x.b==="P0007")x="Este convite j\xe1 foi usado."
else x=w&&x.b==="P0008"?"Este convite expirou \u2014 pede um novo link.":"N\xe3o foi poss\xedvel aceitar o convite. Tenta novamente."
v.x=x},
$S:0}
B.c8N.prototype={
$0(){return A.ae(this.a).bQ(0,"/home",null)},
$S:0}
B.c8O.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
if(e.a!==C.nr)return C.ky
x=e.b
if(x==null||!x.c)return A.tR(A.a([new A.fZ("Ir para o in\xedcio",new B.c8K(d),!1,q)],y.u),q,q,"Pode j\xe1 ter sido usado ou quem te convidou criou um novo. Pede-lhe um link novo para organizarem juntos.",C.ow,"Este convite j\xe1 n\xe3o \xe9 v\xe1lido")
w=x.b
v=x.a
u=v==null
t=!u?v+" convidou-te para organizarem o evento juntos.":"Convidam-te para organizar o evento com eles."
s=A.a5(22)
r=y.u
s=A.y(q,A.x(A.a([D.cgs,C.M,A.h("Ficas com acesso ao evento para ajudarem a organizar, lado a lado. "+(u?"Quem te convidou":v)+" escolhe o que podes fazer.",q,q,q,q,D.c1Q,q,q)],r),C.G,C.h,C.k),C.r,q,q,new A.R(C.t,q,q,s,C.cH,q,C.z),q,q,q,C.cm,q,q,q)
v=this.a
return A.tR(A.a([new A.fZ("Criar conta",new B.c8L(v,d),!1,q),new A.an(A.hu(F.II,new B.c8M(v,d),q),q)],r),s,"CONVITE PARA ORGANIZAR",t,C.a1d,w)},
$S:1495}
B.c8K.prototype={
$0(){return A.ae(this.a).bQ(0,"/welcome",null)},
$S:0}
B.c8L.prototype={
$0(){var x=this.a
x.gS().a_(0,$.CV().gb2(),y.v).sZ(0,x.a.d)
A.ae(this.b).af("/register?role=couple",null,y.q)},
$S:0}
B.c8M.prototype={
$0(){var x=this.a
x.gS().a_(0,$.CV().gb2(),y.v).sZ(0,x.a.d)
A.ae(this.b).af("/login",null,y.q)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.EF,A.dH)
x(B.aJa,A.dB)
x(B.c8P,A.by)
w(A.bR,[B.c8H,B.c8I,B.c8J,B.c8N,B.c8K,B.c8L,B.c8M])
x(B.c8O,A.cJ)})()
A.bE(b.typeUniverse,JSON.parse('{"EF":{"H":[],"e":[],"f":[]},"aJa":{"a_":["EF"]}}'))
var y=(function rtii(){var x=A.C
return{e:x("cH"),u:x("r<e>"),i:x("t<@>"),y:x("a4<c,@>"),v:x("AY"),w:x("c"),b:x("@"),q:x("N?"),s:x("+inviterName,names,valid(c?,c,B)?"),r:x("~")}})();(function constants(){D.c1Q=new A.P(!0,C.y,null,null,null,null,17,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cgs=new A.E("O QUE ISTO SIGNIFICA",null,E.aad,null,null,null,null,null,null,null)})()};
(a=>{a["AOtzSmDykRCL1nSdQ+lJ+XAG8SI="]=a.current})($__dart_deferred_initializers__);