((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dSx(d){return new B.Gg(d,null)},
Gg:function Gg(d,e){this.d=d
this.a=e},
aOE:function aOE(){var _=this
_.w=$
_.x=null
_.y=!1
_.d=$
_.c=_.a=null},
ckg:function ckg(d){this.a=d},
ck8:function ck8(d){this.a=d},
ck9:function ck9(d){this.a=d},
cka:function cka(d,e){this.a=d
this.b=e},
cke:function cke(d){this.a=d},
ckf:function ckf(d){this.a=d},
ckb:function ckb(d){this.a=d},
ckc:function ckc(d,e){this.a=d
this.b=e},
ckd:function ckd(d,e){this.a=d
this.b=e},
d3b(d){var x=0,w=A.n(y.s),v,u,t,s,r,q,p,o,n,m
var $async$d3b=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=$.O().b
n===$&&A.b()
u=y.b
m=y.i
x=3
return A.d(n.aD("get_partner_invite",A.U(["p_token",d],y.w,u),u),$async$d3b)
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
v=new A.aTs(o,u,n===!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$d3b,w)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[8],B)
D=c[221]
E=c[223]
F=c[222]
B.Gg.prototype={
P(){return new B.aOE()}}
B.aOE.prototype={
ac(){this.an()
$.aD.k4$.push(new B.ckg(this))},
Vb(){var x=0,w=A.n(y.r),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Vb=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.y){x=1
break}q=s.gN()
p=q.X(0,$.bb(),y.e)
if(p.a!==C.jf){q.X(0,$.EA().gaZ(),y.v).sa3(0,s.a.d)
x=1
break}o=p.b
if((o==null?null:o.e)===C.dE){s.m(new B.ck8(s))
x=1
break}s.m(new B.ck9(s))
u=4
x=7
return A.d(A.b0B(s.a.d),$async$Vb)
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
break}s.m(new B.cka(s,r))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Vb,w)},
t(d){var x,w,v,u=this,t=null
if(u.gN().E($.bb(),y.e).a===C.jf){x=u.x
x=x==null?C.ka:A.uW(A.a([new A.fQ("Voltar",new B.cke(d),!1,t)],y.u),t,t,x,C.pD,"N\xe3o deu para entrar")}else{w=u.w
if(w===$){v=B.d3b(u.a.d)
u.w!==$&&A.aZ()
u.w=v
w=v}x=A.awS(new B.ckf(u),w,y.s)}return A.cx(t,C.bv,A.bN(!0,new A.I(C.jv,A.bY(x,t,t),t),t,C.a5,!0),!0,t)}}
var z=a.updateTypes([])
B.ckg.prototype={
$1(d){return this.a.Vb()},
$S:5}
B.ck8.prototype={
$0(){return this.a.x="Entra com a tua conta pessoal para organizar \u2014 a conta de parceiro \xe9 para o teu neg\xf3cio."},
$S:0}
B.ck9.prototype={
$0(){return this.a.y=!0},
$S:0}
B.cka.prototype={
$0(){var x,w,v=this.a
v.y=!1
x=this.b
w=x instanceof A.cP
if(w&&x.b==="P0002")x="Este link de convite n\xe3o \xe9 v\xe1lido."
else if(w&&x.b==="P0007")x="Este convite j\xe1 foi usado."
else x=w&&x.b==="P0008"?"Este convite expirou \u2014 pede um novo link.":"N\xe3o foi poss\xedvel aceitar o convite. Tenta novamente."
v.x=x},
$S:0}
B.cke.prototype={
$0(){return A.ac(this.a).bO(0,"/home",null)},
$S:0}
B.ckf.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
if(e.a!==C.os)return C.ka
x=e.b
if(x==null||!x.c)return A.uW(A.a([new A.fQ("Ir para o in\xedcio",new B.ckb(d),!1,q)],y.u),q,q,"Pode j\xe1 ter sido usado ou quem te convidou criou um novo. Pede-lhe um link novo para organizarem juntos.",C.pD,"Este convite j\xe1 n\xe3o \xe9 v\xe1lido")
w=x.b
v=x.a
u=v==null
t=!u?v+" convidou-te para organizarem o evento juntos.":"Convidam-te para organizar o evento com eles."
s=A.W(22)
r=y.u
s=A.v(q,A.w(A.a([D.cou,C.O,A.f("Ficas com acesso ao evento para ajudarem a organizar, lado a lado. "+(u?"Quem te convidou":v)+" escolhe o que podes fazer.",q,q,q,q,q,D.c7S,q,q)],r),C.A,q,C.h,C.i),C.m,q,q,new A.L(C.u,q,q,s,C.da,q,C.y),q,q,q,C.di,q,q,q)
v=this.a
return A.uW(A.a([new A.fQ("Criar conta",new B.ckc(v,d),!1,q),new A.aq(A.fv(F.KJ,new B.ckd(v,d),q),q)],r),s,"CONVITE PARA ORGANIZAR",t,C.a3P,w)},
$S:1590}
B.ckb.prototype={
$0(){return A.ac(this.a).bO(0,"/welcome",null)},
$S:0}
B.ckc.prototype={
$0(){var x=this.a
x.gN().X(0,$.EA().gaZ(),y.v).sa3(0,x.a.d)
A.ac(this.b).ah("/register?role=couple",null,y.q)},
$S:0}
B.ckd.prototype={
$0(){var x=this.a
x.gN().X(0,$.EA().gaZ(),y.v).sa3(0,x.a.d)
A.ac(this.b).ah("/login",null,y.q)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Gg,A.dH)
x(B.aOE,A.dB)
x(B.ckg,A.bt)
w(A.bO,[B.ck8,B.ck9,B.cka,B.cke,B.ckb,B.ckc,B.ckd])
x(B.ckf,A.ck)})()
A.bu(b.typeUniverse,JSON.parse('{"Gg":{"K":[],"e":[],"h":[]},"aOE":{"a0":["Gg"]}}'))
var y=(function rtii(){var x=A.B
return{e:x("cK"),u:x("p<e>"),i:x("q<@>"),y:x("a2<c,@>"),v:x("Cw"),w:x("c"),b:x("@"),q:x("P?"),s:x("+inviterName,names,valid(c?,c,C)?"),r:x("~")}})();(function constants(){D.c7S=new A.Q(!0,C.z,null,null,null,null,17,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cou=new A.A("O QUE ISTO SIGNIFICA",null,E.acM,null,null,null,null,null,null,null)})()};
(a=>{a["Yc/mBXMcEtr/s1hDFCxlM+wQxrc="]=a.current})($__dart_deferred_initializers__);