((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dmr(d){return new B.DO(d,null)},
DO:function DO(d,e){this.d=d
this.a=e},
aFP:function aFP(){var _=this
_.w=$
_.x=null
_.y=!1
_.d=$
_.c=_.a=null},
c1T:function c1T(d){this.a=d},
c1L:function c1L(d){this.a=d},
c1M:function c1M(d){this.a=d},
c1N:function c1N(d,e){this.a=d
this.b=e},
c1R:function c1R(d){this.a=d},
c1S:function c1S(d){this.a=d},
c1O:function c1O(d){this.a=d},
c1P:function c1P(d,e){this.a=d
this.b=e},
c1Q:function c1Q(d,e){this.a=d
this.b=e},
cE3(d){var x=0,w=A.m(y.s),v,u,t,s,r,q,p,o,n,m
var $async$cE3=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:n=$.P().b
n===$&&A.b()
u=y.b
m=y.i
x=3
return A.d(n.aB("get_partner_invite",A.T(["p_token",d],y.w,u),u),$async$cE3)
case 3:t=m.a(f)
n=J.a4(t)
if(n.gZ(t)){v=null
x=1
break}s=y.y.a(n.gN(t))
n=J.a4(s)
r=A.x(n.h(s,"partner_name_1"))
if(r==null)r=""
q=A.x(n.h(s,"partner_name_2"))
u=A.x(n.h(s,"inviter_name"))
p=u==null?null:C.f.B(u)
u=q==null||q.length===0?r:r+" & "+q
o=p==null||p.length===0?null:p
n=A.dK(n.h(s,"valid"))
v=new A.aKo(o,u,n===!0)
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$cE3,w)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[8],B)
D=c[184]
E=c[186]
F=c[185]
B.DO.prototype={
R(){return new B.aFP()}}
B.aFP.prototype={
ad(){this.aq()
$.ay.ry$.push(new B.c1T(this))},
S_(){var x=0,w=A.m(y.r),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$S_=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.y){x=1
break}q=s.gS()
p=q.a0(0,$.b8(),y.e)
if(p.a!==C.iD){q.a0(0,$.Cc().gaY(),y.v).sa1(0,s.a.d)
x=1
break}o=p.b
if((o==null?null:o.e)===C.dr){s.n(new B.c1L(s))
x=1
break}s.n(new B.c1M(s))
u=4
x=7
return A.d(A.aSb(s.a.d),$async$S_)
case 7:q.aj($.cE())
q=s.c
if(q==null){x=1
break}A.ab(q).bN(0,"/evento",null)
u=2
x=6
break
case 4:u=3
m=t.pop()
r=A.ad(m)
if(s.c==null){x=1
break}s.n(new B.c1N(s,r))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$S_,w)},
t(d){var x,w,v,u=this,t=null
if(u.gS().F($.b8(),y.e).a===C.iD){x=u.x
x=x==null?C.ks:A.tn(A.a([new A.fR("Voltar",new B.c1R(d),!1,t)],y.u),t,t,x,C.ou,"N\xe3o deu para entrar")}else{w=u.w
if(w===$){v=B.cE3(u.a.d)
u.w!==$&&A.aV()
u.w=v
w=v}x=A.b4G(new B.c1S(u),w,y.s)}return A.cN(t,C.bu,A.bE(!0,new A.N(C.ic,A.bS(x,t,t),t),t,C.a_,!0),!0,t)}}
var z=a.updateTypes([])
B.c1T.prototype={
$1(d){return this.a.S_()},
$S:4}
B.c1L.prototype={
$0(){return this.a.x="Entra com a tua conta pessoal para organizar \u2014 a conta de parceiro \xe9 para o teu neg\xf3cio."},
$S:0}
B.c1M.prototype={
$0(){return this.a.y=!0},
$S:0}
B.c1N.prototype={
$0(){var x,w,v=this.a
v.y=!1
x=this.b
w=x instanceof A.cL
if(w&&x.b==="P0002")x="Este link de convite n\xe3o \xe9 v\xe1lido."
else if(w&&x.b==="P0007")x="Este convite j\xe1 foi usado."
else x=w&&x.b==="P0008"?"Este convite expirou \u2014 pede um novo link.":"N\xe3o foi poss\xedvel aceitar o convite. Tenta novamente."
v.x=x},
$S:0}
B.c1R.prototype={
$0(){return A.ab(this.a).bN(0,"/home",null)},
$S:0}
B.c1S.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
if(e.a!==C.np)return C.ks
x=e.b
if(x==null||!x.c)return A.tn(A.a([new A.fR("Ir para o in\xedcio",new B.c1O(d),!1,q)],y.u),q,q,"Pode j\xe1 ter sido usado ou quem te convidou criou um novo. Pede-lhe um link novo para organizarem juntos.",C.ou,"Este convite j\xe1 n\xe3o \xe9 v\xe1lido")
w=x.b
v=x.a
u=v==null
t=!u?v+" convidou-te para organizarem o evento juntos.":"Convidam-te para organizar o evento com eles."
s=A.a3(22)
r=y.u
s=A.w(q,A.v(A.a([D.cfY,C.M,A.f("Ficas com acesso ao evento para ajudarem a organizar, lado a lado. "+(u?"Quem te convidou":v)+" escolhe o que podes fazer.",q,q,q,q,D.c15,q,q)],r),C.G,C.h,C.k),C.r,q,q,new A.Q(C.t,q,q,s,C.cH,q,C.z),q,q,q,C.ck,q,q,q)
v=this.a
return A.tn(A.a([new A.fR("Criar conta",new B.c1P(v,d),!1,q),new A.ak(A.h0(F.Ij,new B.c1Q(v,d),q),q)],r),s,"CONVITE PARA ORGANIZAR",t,C.a0O,w)},
$S:1426}
B.c1O.prototype={
$0(){return A.ab(this.a).bN(0,"/welcome",null)},
$S:0}
B.c1P.prototype={
$0(){var x=this.a
x.gS().a0(0,$.Cc().gaY(),y.v).sa1(0,x.a.d)
A.ab(this.b).af("/register?role=couple",null,y.q)},
$S:0}
B.c1Q.prototype={
$0(){var x=this.a
x.gS().a0(0,$.Cc().gaY(),y.v).sa1(0,x.a.d)
A.ab(this.b).af("/login",null,y.q)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.DO,A.dA)
x(B.aFP,A.dx)
x(B.c1T,A.bA)
w(A.bW,[B.c1L,B.c1M,B.c1N,B.c1R,B.c1O,B.c1P,B.c1Q])
x(B.c1S,A.cG)})()
A.bH(b.typeUniverse,JSON.parse('{"DO":{"G":[],"e":[]},"aFP":{"a0":["DO"]}}'))
var y=(function rtii(){var x=A.A
return{e:x("cF"),u:x("q<e>"),i:x("r<@>"),y:x("a5<c,@>"),v:x("Ah"),w:x("c"),b:x("@"),q:x("O?"),s:x("+inviterName,names,valid(c?,c,C)?"),r:x("~")}})();(function constants(){D.c15=new A.M(!0,C.y,null,null,null,null,17,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cfY=new A.B("O QUE ISTO SIGNIFICA",null,E.a9L,null,null,null,null,null,null,null)})()};
(a=>{a["zntil5GdgV8ojq7ZuJijOiEmpis="]=a.current})($__dart_deferred_initializers__);