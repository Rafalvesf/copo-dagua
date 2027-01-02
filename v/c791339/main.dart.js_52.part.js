((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dIl(d){return new B.FJ(d,null)},
FJ:function FJ(d,e){this.d=d
this.a=e},
aMG:function aMG(){var _=this
_.w=$
_.x=null
_.y=!1
_.d=$
_.c=_.a=null},
cfM:function cfM(d){this.a=d},
cfE:function cfE(d){this.a=d},
cfF:function cfF(d){this.a=d},
cfG:function cfG(d,e){this.a=d
this.b=e},
cfK:function cfK(d){this.a=d},
cfL:function cfL(d){this.a=d},
cfH:function cfH(d){this.a=d},
cfI:function cfI(d,e){this.a=d
this.b=e},
cfJ:function cfJ(d,e){this.a=d
this.b=e},
cVP(d){var x=0,w=A.n(y.s),v,u,t,s,r,q,p,o,n,m
var $async$cVP=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=$.R().b
n===$&&A.b()
u=y.b
m=y.i
x=3
return A.d(n.aH("get_partner_invite",A.S(["p_token",d],y.w,u),u),$async$cVP)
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
v=new A.aRs(o,u,n===!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cVP,w)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[8],B)
D=c[202]
E=c[204]
F=c[203]
B.FJ.prototype={
O(){return new B.aMG()}}
B.aMG.prototype={
ad(){this.aq()
$.aC.k4$.push(new B.cfM(this))},
U7(){var x=0,w=A.n(y.r),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$U7=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.y){x=1
break}q=s.gP()
p=q.a1(0,$.b9(),y.e)
if(p.a!==C.j_){q.a1(0,$.DZ().gb0(),y.v).sa3(0,s.a.d)
x=1
break}o=p.b
if((o==null?null:o.e)===C.dw){s.p(new B.cfE(s))
x=1
break}s.p(new B.cfF(s))
u=4
x=7
return A.d(A.aZt(s.a.d),$async$U7)
case 7:q.ah($.cG())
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
break}s.p(new B.cfG(s,r))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$U7,w)},
t(d){var x,w,v,u=this,t=null
if(u.gP().F($.b9(),y.e).a===C.j_){x=u.x
x=x==null?C.jU:A.ur(A.a([new A.hk("Voltar",new B.cfK(d),!1,t)],y.u),t,t,x,C.pe,"N\xe3o deu para entrar")}else{w=u.w
if(w===$){v=B.cVP(u.a.d)
u.w!==$&&A.b0()
u.w=v
w=v}x=A.ava(new B.cfL(u),w,y.s)}return A.cw(t,C.bt,A.bL(!0,new A.M(C.jg,A.c7(x,t,t),t),t,C.a4,!0),!0,t)}}
var z=a.updateTypes([])
B.cfM.prototype={
$1(d){return this.a.U7()},
$S:4}
B.cfE.prototype={
$0(){return this.a.x="Entra com a tua conta pessoal para organizar \u2014 a conta de parceiro \xe9 para o teu neg\xf3cio."},
$S:0}
B.cfF.prototype={
$0(){return this.a.y=!0},
$S:0}
B.cfG.prototype={
$0(){var x,w,v=this.a
v.y=!1
x=this.b
w=x instanceof A.cL
if(w&&x.b==="P0002")x="Este link de convite n\xe3o \xe9 v\xe1lido."
else if(w&&x.b==="P0007")x="Este convite j\xe1 foi usado."
else x=w&&x.b==="P0008"?"Este convite expirou \u2014 pede um novo link.":"N\xe3o foi poss\xedvel aceitar o convite. Tenta novamente."
v.x=x},
$S:0}
B.cfK.prototype={
$0(){return A.ad(this.a).bR(0,"/home",null)},
$S:0}
B.cfL.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
if(e.a!==C.o7)return C.jU
x=e.b
if(x==null||!x.c)return A.ur(A.a([new A.hk("Ir para o in\xedcio",new B.cfH(d),!1,q)],y.u),q,q,"Pode j\xe1 ter sido usado ou quem te convidou criou um novo. Pede-lhe um link novo para organizarem juntos.",C.pe,"Este convite j\xe1 n\xe3o \xe9 v\xe1lido")
w=x.b
v=x.a
u=v==null
t=!u?v+" convidou-te para organizarem o evento juntos.":"Convidam-te para organizar o evento com eles."
s=A.Z(22)
r=y.u
s=A.w(q,A.x(A.a([D.ckP,C.N,A.f("Ficas com acesso ao evento para ajudarem a organizar, lado a lado. "+(u?"Quem te convidou":v)+" escolhe o que podes fazer.",q,q,q,q,D.c5e,q,q)],r),C.F,C.h,C.i),C.n,q,q,new A.P(C.u,q,q,s,C.cS,q,C.y),q,q,q,C.d2,q,q,q)
v=this.a
return A.ur(A.a([new A.hk("Criar conta",new B.cfI(v,d),!1,q),new A.ap(A.hj(F.K6,new B.cfJ(v,d),q),q)],r),s,"CONVITE PARA ORGANIZAR",t,C.a3_,w)},
$S:1553}
B.cfH.prototype={
$0(){return A.ad(this.a).bR(0,"/welcome",null)},
$S:0}
B.cfI.prototype={
$0(){var x=this.a
x.gP().a1(0,$.DZ().gb0(),y.v).sa3(0,x.a.d)
A.ad(this.b).ai("/register?role=couple",null,y.q)},
$S:0}
B.cfJ.prototype={
$0(){var x=this.a
x.gP().a1(0,$.DZ().gb0(),y.v).sa3(0,x.a.d)
A.ad(this.b).ai("/login",null,y.q)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.FJ,A.dD)
x(B.aMG,A.dy)
x(B.cfM,A.bz)
w(A.bP,[B.cfE,B.cfF,B.cfG,B.cfK,B.cfH,B.cfI,B.cfJ])
x(B.cfL,A.cr)})()
A.bx(b.typeUniverse,JSON.parse('{"FJ":{"I":[],"e":[],"h":[]},"aMG":{"Y":["FJ"]}}'))
var y=(function rtii(){var x=A.A
return{e:x("cH"),u:x("r<e>"),i:x("t<@>"),y:x("a3<c,@>"),v:x("C0"),w:x("c"),b:x("@"),q:x("O?"),s:x("+inviterName,names,valid(c?,c,B)?"),r:x("~")}})();(function constants(){D.c5e=new A.Q(!0,C.z,null,null,null,null,17,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ckP=new A.C("O QUE ISTO SIGNIFICA",null,E.abT,null,null,null,null,null,null,null)})()};
(a=>{a["3nl4X0QSiRlw/pZiqE5bVZ/SJgg="]=a.current})($__dart_deferred_initializers__);