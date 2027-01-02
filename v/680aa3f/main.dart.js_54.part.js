((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dS0(d){return new B.Gd(d,null)},
Gd:function Gd(d,e){this.d=d
this.a=e},
aOx:function aOx(){var _=this
_.w=$
_.x=null
_.y=!1
_.d=$
_.c=_.a=null},
ck7:function ck7(d){this.a=d},
ck_:function ck_(d){this.a=d},
ck0:function ck0(d){this.a=d},
ck1:function ck1(d,e){this.a=d
this.b=e},
ck5:function ck5(d){this.a=d},
ck6:function ck6(d){this.a=d},
ck2:function ck2(d){this.a=d},
ck3:function ck3(d,e){this.a=d
this.b=e},
ck4:function ck4(d,e){this.a=d
this.b=e},
d2P(d){var x=0,w=A.n(y.s),v,u,t,s,r,q,p,o,n,m
var $async$d2P=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=$.O().b
n===$&&A.b()
u=y.b
m=y.i
x=3
return A.d(n.aD("get_partner_invite",A.U(["p_token",d],y.w,u),u),$async$d2P)
case 3:t=m.a(f)
n=J.a7(t)
if(n.ga1(t)){v=null
x=1
break}s=y.y.a(n.gI(t))
n=J.a7(s)
r=A.y(n.h(s,"partner_name_1"))
if(r==null)r=""
q=A.y(n.h(s,"partner_name_2"))
u=A.y(n.h(s,"inviter_name"))
p=u==null?null:C.f.C(u)
u=q==null||q.length===0?r:r+" & "+q
o=p==null||p.length===0?null:p
n=A.dR(n.h(s,"valid"))
v=new A.aTo(o,u,n===!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$d2P,w)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[8],B)
D=c[221]
E=c[223]
F=c[222]
B.Gd.prototype={
P(){return new B.aOx()}}
B.aOx.prototype={
ac(){this.an()
$.aD.k4$.push(new B.ck7(this))},
Vb(){var x=0,w=A.n(y.r),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Vb=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.y){x=1
break}q=s.gN()
p=q.V(0,$.bc(),y.e)
if(p.a!==C.jf){q.V(0,$.Ev().gaZ(),y.v).sa3(0,s.a.d)
x=1
break}o=p.b
if((o==null?null:o.e)===C.dH){s.m(new B.ck_(s))
x=1
break}s.m(new B.ck0(s))
u=4
x=7
return A.d(A.b0z(s.a.d),$async$Vb)
case 7:q.ab($.cG())
q=s.c
if(q==null){x=1
break}A.ac(q).bN(0,"/evento",null)
u=2
x=6
break
case 4:u=3
m=t.pop()
r=A.aa(m)
if(s.c==null){x=1
break}s.m(new B.ck1(s,r))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Vb,w)},
t(d){var x,w,v,u=this,t=null
if(u.gN().E($.bc(),y.e).a===C.jf){x=u.x
x=x==null?C.kb:A.uT(A.a([new A.fO("Voltar",new B.ck5(d),!1,t)],y.u),t,t,x,C.pE,"N\xe3o deu para entrar")}else{w=u.w
if(w===$){v=B.d2P(u.a.d)
u.w!==$&&A.b_()
u.w=v
w=v}x=A.awP(new B.ck6(u),w,y.s)}return A.cx(t,C.bt,A.bM(!0,new A.I(C.jv,A.bY(x,t,t),t),t,C.a4,!0),!0,t)}}
var z=a.updateTypes([])
B.ck7.prototype={
$1(d){return this.a.Vb()},
$S:6}
B.ck_.prototype={
$0(){return this.a.x="Entra com a tua conta pessoal para organizar \u2014 a conta de parceiro \xe9 para o teu neg\xf3cio."},
$S:0}
B.ck0.prototype={
$0(){return this.a.y=!0},
$S:0}
B.ck1.prototype={
$0(){var x,w,v=this.a
v.y=!1
x=this.b
w=x instanceof A.cP
if(w&&x.b==="P0002")x="Este link de convite n\xe3o \xe9 v\xe1lido."
else if(w&&x.b==="P0007")x="Este convite j\xe1 foi usado."
else x=w&&x.b==="P0008"?"Este convite expirou \u2014 pede um novo link.":"N\xe3o foi poss\xedvel aceitar o convite. Tenta novamente."
v.x=x},
$S:0}
B.ck5.prototype={
$0(){return A.ac(this.a).bN(0,"/home",null)},
$S:0}
B.ck6.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
if(e.a!==C.ot)return C.kb
x=e.b
if(x==null||!x.c)return A.uT(A.a([new A.fO("Ir para o in\xedcio",new B.ck2(d),!1,q)],y.u),q,q,"Pode j\xe1 ter sido usado ou quem te convidou criou um novo. Pede-lhe um link novo para organizarem juntos.",C.pE,"Este convite j\xe1 n\xe3o \xe9 v\xe1lido")
w=x.b
v=x.a
u=v==null
t=!u?v+" convidou-te para organizarem o evento juntos.":"Convidam-te para organizar o evento com eles."
s=A.W(22)
r=y.u
s=A.v(q,A.x(A.a([D.cot,C.N,A.f("Ficas com acesso ao evento para ajudarem a organizar, lado a lado. "+(u?"Quem te convidou":v)+" escolhe o que podes fazer.",q,q,q,q,D.c7P,q,q)],r),C.A,C.h,C.i),C.m,q,q,new A.L(C.u,q,q,s,C.d1,q,C.x),q,q,q,C.d7,q,q,q)
v=this.a
return A.uT(A.a([new A.fO("Criar conta",new B.ck3(v,d),!1,q),new A.aq(A.fG(F.KD,new B.ck4(v,d),q),q)],r),s,"CONVITE PARA ORGANIZAR",t,C.a3I,w)},
$S:1584}
B.ck2.prototype={
$0(){return A.ac(this.a).bN(0,"/welcome",null)},
$S:0}
B.ck3.prototype={
$0(){var x=this.a
x.gN().V(0,$.Ev().gaZ(),y.v).sa3(0,x.a.d)
A.ac(this.b).ag("/register?role=couple",null,y.q)},
$S:0}
B.ck4.prototype={
$0(){var x=this.a
x.gN().V(0,$.Ev().gaZ(),y.v).sa3(0,x.a.d)
A.ac(this.b).ag("/login",null,y.q)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Gd,A.dF)
x(B.aOx,A.dB)
x(B.ck7,A.bs)
w(A.bN,[B.ck_,B.ck0,B.ck1,B.ck5,B.ck2,B.ck3,B.ck4])
x(B.ck6,A.ci)})()
A.bt(b.typeUniverse,JSON.parse('{"Gd":{"K":[],"e":[],"h":[]},"aOx":{"a0":["Gd"]}}'))
var y=(function rtii(){var x=A.B
return{e:x("cJ"),u:x("p<e>"),i:x("r<@>"),y:x("a2<c,@>"),v:x("Cu"),w:x("c"),b:x("@"),q:x("P?"),s:x("+inviterName,names,valid(c?,c,C)?"),r:x("~")}})();(function constants(){D.c7P=new A.Q(!0,C.z,null,null,null,null,17,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cot=new A.A("O QUE ISTO SIGNIFICA",null,E.acG,null,null,null,null,null,null,null)})()};
(a=>{a["99W8GLh5l6Ql6TcFsyAz0yW6eQ0="]=a.current})($__dart_deferred_initializers__);