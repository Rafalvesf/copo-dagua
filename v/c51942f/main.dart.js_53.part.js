((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dOf(d){return new B.G8(d,null)},
G8:function G8(d,e){this.d=d
this.a=e},
aNM:function aNM(){var _=this
_.w=$
_.x=null
_.y=!1
_.d=$
_.c=_.a=null},
ciY:function ciY(d){this.a=d},
ciQ:function ciQ(d){this.a=d},
ciR:function ciR(d){this.a=d},
ciS:function ciS(d,e){this.a=d
this.b=e},
ciW:function ciW(d){this.a=d},
ciX:function ciX(d){this.a=d},
ciT:function ciT(d){this.a=d},
ciU:function ciU(d,e){this.a=d
this.b=e},
ciV:function ciV(d,e){this.a=d
this.b=e},
d_z(d){var x=0,w=A.n(y.s),v,u,t,s,r,q,p,o,n,m
var $async$d_z=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=$.Q().b
n===$&&A.b()
u=y.b
m=y.i
x=3
return A.d(n.aF("get_partner_invite",A.T(["p_token",d],y.w,u),u),$async$d_z)
case 3:t=m.a(f)
n=J.a7(t)
if(n.ga0(t)){v=null
x=1
break}s=y.y.a(n.gI(t))
n=J.a7(s)
r=A.y(n.h(s,"partner_name_1"))
if(r==null)r=""
q=A.y(n.h(s,"partner_name_2"))
u=A.y(n.h(s,"inviter_name"))
p=u==null?null:C.f.B(u)
u=q==null||q.length===0?r:r+" & "+q
o=p==null||p.length===0?null:p
n=A.dP(n.h(s,"valid"))
v=new A.aSB(o,u,n===!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$d_z,w)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[8],B)
D=c[215]
E=c[217]
F=c[216]
B.G8.prototype={
P(){return new B.aNM()}}
B.aNM.prototype={
ae(){this.ap()
$.aD.k4$.push(new B.ciY(this))},
UO(){var x=0,w=A.n(y.r),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$UO=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.y){x=1
break}q=s.gO()
p=q.X(0,$.bb(),y.e)
if(p.a!==C.j7){q.X(0,$.En().gb0(),y.v).sa3(0,s.a.d)
x=1
break}o=p.b
if((o==null?null:o.e)===C.dC){s.n(new B.ciQ(s))
x=1
break}s.n(new B.ciR(s))
u=4
x=7
return A.d(A.b_I(s.a.d),$async$UO)
case 7:q.ac($.cI())
q=s.c
if(q==null){x=1
break}A.ac(q).bR(0,"/evento",null)
u=2
x=6
break
case 4:u=3
m=t.pop()
r=A.aa(m)
if(s.c==null){x=1
break}s.n(new B.ciS(s,r))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$UO,w)},
t(d){var x,w,v,u=this,t=null
if(u.gO().E($.bb(),y.e).a===C.j7){x=u.x
x=x==null?C.k3:A.uL(A.a([new A.hn("Voltar",new B.ciW(d),!1,t)],y.u),t,t,x,C.pv,"N\xe3o deu para entrar")}else{w=u.w
if(w===$){v=B.d_z(u.a.d)
u.w!==$&&A.aZ()
u.w=v
w=v}x=A.aw9(new B.ciX(u),w,y.s)}return A.cu(t,C.br,A.bM(!0,new A.M(C.jm,A.c3(x,t,t),t),t,C.a3,!0),!0,t)}}
var z=a.updateTypes([])
B.ciY.prototype={
$1(d){return this.a.UO()},
$S:6}
B.ciQ.prototype={
$0(){return this.a.x="Entra com a tua conta pessoal para organizar \u2014 a conta de parceiro \xe9 para o teu neg\xf3cio."},
$S:0}
B.ciR.prototype={
$0(){return this.a.y=!0},
$S:0}
B.ciS.prototype={
$0(){var x,w,v=this.a
v.y=!1
x=this.b
w=x instanceof A.cM
if(w&&x.b==="P0002")x="Este link de convite n\xe3o \xe9 v\xe1lido."
else if(w&&x.b==="P0007")x="Este convite j\xe1 foi usado."
else x=w&&x.b==="P0008"?"Este convite expirou \u2014 pede um novo link.":"N\xe3o foi poss\xedvel aceitar o convite. Tenta novamente."
v.x=x},
$S:0}
B.ciW.prototype={
$0(){return A.ac(this.a).bR(0,"/home",null)},
$S:0}
B.ciX.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
if(e.a!==C.oh)return C.k3
x=e.b
if(x==null||!x.c)return A.uL(A.a([new A.hn("Ir para o in\xedcio",new B.ciT(d),!1,q)],y.u),q,q,"Pode j\xe1 ter sido usado ou quem te convidou criou um novo. Pede-lhe um link novo para organizarem juntos.",C.pv,"Este convite j\xe1 n\xe3o \xe9 v\xe1lido")
w=x.b
v=x.a
u=v==null
t=!u?v+" convidou-te para organizarem o evento juntos.":"Convidam-te para organizar o evento com eles."
s=A.Y(22)
r=y.u
s=A.v(q,A.x(A.a([D.cn3,C.N,A.f("Ficas com acesso ao evento para ajudarem a organizar, lado a lado. "+(u?"Quem te convidou":v)+" escolhe o que podes fazer.",q,q,q,q,D.c6U,q,q)],r),C.A,C.h,C.i),C.m,q,q,new A.N(C.u,q,q,s,C.cX,q,C.y),q,q,q,C.dc,q,q,q)
v=this.a
return A.uL(A.a([new A.hn("Criar conta",new B.ciU(v,d),!1,q),new A.aq(A.fL(F.Kt,new B.ciV(v,d),q),q)],r),s,"CONVITE PARA ORGANIZAR",t,C.a3o,w)},
$S:1579}
B.ciT.prototype={
$0(){return A.ac(this.a).bR(0,"/welcome",null)},
$S:0}
B.ciU.prototype={
$0(){var x=this.a
x.gO().X(0,$.En().gb0(),y.v).sa3(0,x.a.d)
A.ac(this.b).ah("/register?role=couple",null,y.q)},
$S:0}
B.ciV.prototype={
$0(){var x=this.a
x.gO().X(0,$.En().gb0(),y.v).sa3(0,x.a.d)
A.ac(this.b).ah("/login",null,y.q)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.G8,A.dH)
x(B.aNM,A.dE)
x(B.ciY,A.bt)
w(A.bN,[B.ciQ,B.ciR,B.ciS,B.ciW,B.ciT,B.ciU,B.ciV])
x(B.ciX,A.cj)})()
A.bw(b.typeUniverse,JSON.parse('{"G8":{"J":[],"e":[],"h":[]},"aNM":{"a_":["G8"]}}'))
var y=(function rtii(){var x=A.A
return{e:x("cJ"),u:x("q<e>"),i:x("r<@>"),y:x("a2<c,@>"),v:x("Cl"),w:x("c"),b:x("@"),q:x("O?"),s:x("+inviterName,names,valid(c?,c,z)?"),r:x("~")}})();(function constants(){D.c6U=new A.R(!0,C.z,null,null,null,null,17,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cn3=new A.C("O QUE ISTO SIGNIFICA",null,E.acm,null,null,null,null,null,null,null)})()};
(a=>{a["oS+GJJKuNlit7ILlBXmpvIl0eDM="]=a.current})($__dart_deferred_initializers__);