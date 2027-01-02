((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dI4(d){return new B.FI(d,null)},
FI:function FI(d,e){this.d=d
this.a=e},
aME:function aME(){var _=this
_.w=$
_.x=null
_.y=!1
_.d=$
_.c=_.a=null},
cfN:function cfN(d){this.a=d},
cfF:function cfF(d){this.a=d},
cfG:function cfG(d){this.a=d},
cfH:function cfH(d,e){this.a=d
this.b=e},
cfL:function cfL(d){this.a=d},
cfM:function cfM(d){this.a=d},
cfI:function cfI(d){this.a=d},
cfJ:function cfJ(d,e){this.a=d
this.b=e},
cfK:function cfK(d,e){this.a=d
this.b=e},
cVz(d){var x=0,w=A.n(y.s),v,u,t,s,r,q,p,o,n,m
var $async$cVz=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=$.R().b
n===$&&A.b()
u=y.b
m=y.i
x=3
return A.d(n.aI("get_partner_invite",A.S(["p_token",d],y.w,u),u),$async$cVz)
case 3:t=m.a(f)
n=J.a7(t)
if(n.ga_(t)){v=null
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
n=A.dU(n.h(s,"valid"))
v=new A.aRp(o,u,n===!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cVz,w)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[8],B)
D=c[199]
E=c[201]
F=c[200]
B.FI.prototype={
O(){return new B.aME()}}
B.aME.prototype={
ad(){this.aq()
$.aC.k4$.push(new B.cfN(this))},
U6(){var x=0,w=A.n(y.r),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$U6=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.y){x=1
break}q=s.gP()
p=q.a1(0,$.b8(),y.e)
if(p.a!==C.iY){q.a1(0,$.DY().gb0(),y.v).sa2(0,s.a.d)
x=1
break}o=p.b
if((o==null?null:o.e)===C.dv){s.p(new B.cfF(s))
x=1
break}s.p(new B.cfG(s))
u=4
x=7
return A.d(A.aZq(s.a.d),$async$U6)
case 7:q.aj($.cG())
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
break}s.p(new B.cfH(s,r))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$U6,w)},
t(d){var x,w,v,u=this,t=null
if(u.gP().F($.b8(),y.e).a===C.iY){x=u.x
x=x==null?C.kR:A.uo(A.a([new A.hi("Voltar",new B.cfL(d),!1,t)],y.u),t,t,x,C.pb,"N\xe3o deu para entrar")}else{w=u.w
if(w===$){v=B.cVz(u.a.d)
u.w!==$&&A.b_()
u.w=v
w=v}x=A.av9(new B.cfM(u),w,y.s)}return A.cv(t,C.bt,A.bK(!0,new A.M(C.jf,A.c7(x,t,t),t),t,C.a4,!0),!0,t)}}
var z=a.updateTypes([])
B.cfN.prototype={
$1(d){return this.a.U6()},
$S:4}
B.cfF.prototype={
$0(){return this.a.x="Entra com a tua conta pessoal para organizar \u2014 a conta de parceiro \xe9 para o teu neg\xf3cio."},
$S:0}
B.cfG.prototype={
$0(){return this.a.y=!0},
$S:0}
B.cfH.prototype={
$0(){var x,w,v=this.a
v.y=!1
x=this.b
w=x instanceof A.cL
if(w&&x.b==="P0002")x="Este link de convite n\xe3o \xe9 v\xe1lido."
else if(w&&x.b==="P0007")x="Este convite j\xe1 foi usado."
else x=w&&x.b==="P0008"?"Este convite expirou \u2014 pede um novo link.":"N\xe3o foi poss\xedvel aceitar o convite. Tenta novamente."
v.x=x},
$S:0}
B.cfL.prototype={
$0(){return A.ad(this.a).bR(0,"/home",null)},
$S:0}
B.cfM.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
if(e.a!==C.o4)return C.kR
x=e.b
if(x==null||!x.c)return A.uo(A.a([new A.hi("Ir para o in\xedcio",new B.cfI(d),!1,q)],y.u),q,q,"Pode j\xe1 ter sido usado ou quem te convidou criou um novo. Pede-lhe um link novo para organizarem juntos.",C.pb,"Este convite j\xe1 n\xe3o \xe9 v\xe1lido")
w=x.b
v=x.a
u=v==null
t=!u?v+" convidou-te para organizarem o evento juntos.":"Convidam-te para organizar o evento com eles."
s=A.Z(22)
r=y.u
s=A.x(q,A.w(A.a([D.ckA,C.N,A.f("Ficas com acesso ao evento para ajudarem a organizar, lado a lado. "+(u?"Quem te convidou":v)+" escolhe o que podes fazer.",q,q,q,q,D.c55,q,q)],r),C.F,C.h,C.i),C.n,q,q,new A.Q(C.u,q,q,s,C.cR,q,C.z),q,q,q,C.d1,q,q,q)
v=this.a
return A.uo(A.a([new A.hi("Criar conta",new B.cfJ(v,d),!1,q),new A.ap(A.hu(F.K_,new B.cfK(v,d),q),q)],r),s,"CONVITE PARA ORGANIZAR",t,C.a2S,w)},
$S:1552}
B.cfI.prototype={
$0(){return A.ad(this.a).bR(0,"/welcome",null)},
$S:0}
B.cfJ.prototype={
$0(){var x=this.a
x.gP().a1(0,$.DY().gb0(),y.v).sa2(0,x.a.d)
A.ad(this.b).ah("/register?role=couple",null,y.q)},
$S:0}
B.cfK.prototype={
$0(){var x=this.a
x.gP().a1(0,$.DY().gb0(),y.v).sa2(0,x.a.d)
A.ad(this.b).ah("/login",null,y.q)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.FI,A.dD)
x(B.aME,A.dx)
x(B.cfN,A.bz)
w(A.bQ,[B.cfF,B.cfG,B.cfH,B.cfL,B.cfI,B.cfJ,B.cfK])
x(B.cfM,A.cs)})()
A.bB(b.typeUniverse,JSON.parse('{"FI":{"I":[],"e":[],"h":[]},"aME":{"Y":["FI"]}}'))
var y=(function rtii(){var x=A.B
return{e:x("cH"),u:x("r<e>"),i:x("t<@>"),y:x("a3<c,@>"),v:x("C0"),w:x("c"),b:x("@"),q:x("O?"),s:x("+inviterName,names,valid(c?,c,A)?"),r:x("~")}})();(function constants(){D.c55=new A.P(!0,C.y,null,null,null,null,17,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ckA=new A.D("O QUE ISTO SIGNIFICA",null,E.abN,null,null,null,null,null,null,null)})()};
(a=>{a["sGc32g/ASfy0BT61TQkcfqA5axk="]=a.current})($__dart_deferred_initializers__);