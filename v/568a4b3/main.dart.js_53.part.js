((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dSp(d){return new B.Gf(d,null)},
Gf:function Gf(d,e){this.d=d
this.a=e},
aOz:function aOz(){var _=this
_.w=$
_.x=null
_.y=!1
_.d=$
_.c=_.a=null},
cka:function cka(d){this.a=d},
ck2:function ck2(d){this.a=d},
ck3:function ck3(d){this.a=d},
ck4:function ck4(d,e){this.a=d
this.b=e},
ck8:function ck8(d){this.a=d},
ck9:function ck9(d){this.a=d},
ck5:function ck5(d){this.a=d},
ck6:function ck6(d,e){this.a=d
this.b=e},
ck7:function ck7(d,e){this.a=d
this.b=e},
d33(d){var x=0,w=A.n(y.s),v,u,t,s,r,q,p,o,n,m
var $async$d33=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=$.O().b
n===$&&A.b()
u=y.b
m=y.i
x=3
return A.d(n.aD("get_partner_invite",A.U(["p_token",d],y.w,u),u),$async$d33)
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
n=A.dN(n.h(s,"valid"))
v=new A.aTn(o,u,n===!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$d33,w)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[8],B)
D=c[221]
E=c[223]
F=c[222]
B.Gf.prototype={
P(){return new B.aOz()}}
B.aOz.prototype={
ac(){this.an()
$.aD.k4$.push(new B.cka(this))},
Va(){var x=0,w=A.n(y.r),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Va=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.y){x=1
break}q=s.gN()
p=q.X(0,$.bb(),y.e)
if(p.a!==C.je){q.X(0,$.EA().gaZ(),y.v).sa3(0,s.a.d)
x=1
break}o=p.b
if((o==null?null:o.e)===C.dE){s.m(new B.ck2(s))
x=1
break}s.m(new B.ck3(s))
u=4
x=7
return A.d(A.b0x(s.a.d),$async$Va)
case 7:q.aa($.cN())
q=s.c
if(q==null){x=1
break}A.ac(q).bO(0,"/evento",null)
u=2
x=6
break
case 4:u=3
m=t.pop()
r=A.aa(m)
if(s.c==null){x=1
break}s.m(new B.ck4(s,r))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Va,w)},
t(d){var x,w,v,u=this,t=null
if(u.gN().E($.bb(),y.e).a===C.je){x=u.x
x=x==null?C.ka:A.uW(A.a([new A.fQ("Voltar",new B.ck8(d),!1,t)],y.u),t,t,x,C.pB,"N\xe3o deu para entrar")}else{w=u.w
if(w===$){v=B.d33(u.a.d)
u.w!==$&&A.aZ()
u.w=v
w=v}x=A.awO(new B.ck9(u),w,y.s)}return A.cx(t,C.bu,A.bN(!0,new A.I(C.jv,A.bY(x,t,t),t),t,C.a5,!0),!0,t)}}
var z=a.updateTypes([])
B.cka.prototype={
$1(d){return this.a.Va()},
$S:5}
B.ck2.prototype={
$0(){return this.a.x="Entra com a tua conta pessoal para organizar \u2014 a conta de parceiro \xe9 para o teu neg\xf3cio."},
$S:0}
B.ck3.prototype={
$0(){return this.a.y=!0},
$S:0}
B.ck4.prototype={
$0(){var x,w,v=this.a
v.y=!1
x=this.b
w=x instanceof A.cP
if(w&&x.b==="P0002")x="Este link de convite n\xe3o \xe9 v\xe1lido."
else if(w&&x.b==="P0007")x="Este convite j\xe1 foi usado."
else x=w&&x.b==="P0008"?"Este convite expirou \u2014 pede um novo link.":"N\xe3o foi poss\xedvel aceitar o convite. Tenta novamente."
v.x=x},
$S:0}
B.ck8.prototype={
$0(){return A.ac(this.a).bO(0,"/home",null)},
$S:0}
B.ck9.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
if(e.a!==C.or)return C.ka
x=e.b
if(x==null||!x.c)return A.uW(A.a([new A.fQ("Ir para o in\xedcio",new B.ck5(d),!1,q)],y.u),q,q,"Pode j\xe1 ter sido usado ou quem te convidou criou um novo. Pede-lhe um link novo para organizarem juntos.",C.pB,"Este convite j\xe1 n\xe3o \xe9 v\xe1lido")
w=x.b
v=x.a
u=v==null
t=!u?v+" convidou-te para organizarem o evento juntos.":"Convidam-te para organizar o evento com eles."
s=A.W(22)
r=y.u
s=A.v(q,A.x(A.a([D.com,C.O,A.f("Ficas com acesso ao evento para ajudarem a organizar, lado a lado. "+(u?"Quem te convidou":v)+" escolhe o que podes fazer.",q,q,q,q,q,D.c7L,q,q)],r),C.A,q,C.h,C.i),C.m,q,q,new A.L(C.u,q,q,s,C.da,q,C.x),q,q,q,C.di,q,q,q)
v=this.a
return A.uW(A.a([new A.fQ("Criar conta",new B.ck6(v,d),!1,q),new A.aq(A.fv(F.KH,new B.ck7(v,d),q),q)],r),s,"CONVITE PARA ORGANIZAR",t,C.a3L,w)},
$S:1591}
B.ck5.prototype={
$0(){return A.ac(this.a).bO(0,"/welcome",null)},
$S:0}
B.ck6.prototype={
$0(){var x=this.a
x.gN().X(0,$.EA().gaZ(),y.v).sa3(0,x.a.d)
A.ac(this.b).ah("/register?role=couple",null,y.q)},
$S:0}
B.ck7.prototype={
$0(){var x=this.a
x.gN().X(0,$.EA().gaZ(),y.v).sa3(0,x.a.d)
A.ac(this.b).ah("/login",null,y.q)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Gf,A.dH)
x(B.aOz,A.dB)
x(B.cka,A.bs)
w(A.bO,[B.ck2,B.ck3,B.ck4,B.ck8,B.ck5,B.ck6,B.ck7])
x(B.ck9,A.ck)})()
A.bt(b.typeUniverse,JSON.parse('{"Gf":{"K":[],"e":[],"h":[]},"aOz":{"a0":["Gf"]}}'))
var y=(function rtii(){var x=A.B
return{e:x("cK"),u:x("p<e>"),i:x("q<@>"),y:x("a2<c,@>"),v:x("Cw"),w:x("c"),b:x("@"),q:x("P?"),s:x("+inviterName,names,valid(c?,c,C)?"),r:x("~")}})();(function constants(){D.c7L=new A.R(!0,C.z,null,null,null,null,17,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.com=new A.A("O QUE ISTO SIGNIFICA",null,E.acI,null,null,null,null,null,null,null)})()};
(a=>{a["NrZFKEewZJXdzmLhbI3A0ocmwnY="]=a.current})($__dart_deferred_initializers__);