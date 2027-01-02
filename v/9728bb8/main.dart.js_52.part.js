((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dHJ(d){return new B.FH(d,null)},
FH:function FH(d,e){this.d=d
this.a=e},
aMx:function aMx(){var _=this
_.w=$
_.x=null
_.y=!1
_.d=$
_.c=_.a=null},
cfH:function cfH(d){this.a=d},
cfz:function cfz(d){this.a=d},
cfA:function cfA(d){this.a=d},
cfB:function cfB(d,e){this.a=d
this.b=e},
cfF:function cfF(d){this.a=d},
cfG:function cfG(d){this.a=d},
cfC:function cfC(d){this.a=d},
cfD:function cfD(d,e){this.a=d
this.b=e},
cfE:function cfE(d,e){this.a=d
this.b=e},
cVg(d){var x=0,w=A.n(y.s),v,u,t,s,r,q,p,o,n,m
var $async$cVg=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=$.R().b
n===$&&A.b()
u=y.b
m=y.i
x=3
return A.d(n.aI("get_partner_invite",A.S(["p_token",d],y.w,u),u),$async$cVg)
case 3:t=m.a(f)
n=J.a7(t)
if(n.gZ(t)){v=null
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
v=new A.aRh(o,u,n===!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cVg,w)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[8],B)
D=c[201]
E=c[203]
F=c[202]
B.FH.prototype={
O(){return new B.aMx()}}
B.aMx.prototype={
af(){this.aq()
$.aC.k4$.push(new B.cfH(this))},
U4(){var x=0,w=A.n(y.r),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$U4=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.y){x=1
break}q=s.gP()
p=q.a1(0,$.b8(),y.e)
if(p.a!==C.iY){q.a1(0,$.DX().gb0(),y.v).sa2(0,s.a.d)
x=1
break}o=p.b
if((o==null?null:o.e)===C.du){s.p(new B.cfz(s))
x=1
break}s.p(new B.cfA(s))
u=4
x=7
return A.d(A.aZi(s.a.d),$async$U4)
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
break}s.p(new B.cfB(s,r))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$U4,w)},
t(d){var x,w,v,u=this,t=null
if(u.gP().F($.b8(),y.e).a===C.iY){x=u.x
x=x==null?C.kR:A.uo(A.a([new A.hi("Voltar",new B.cfF(d),!1,t)],y.u),t,t,x,C.p9,"N\xe3o deu para entrar")}else{w=u.w
if(w===$){v=B.cVg(u.a.d)
u.w!==$&&A.b0()
u.w=v
w=v}x=A.av4(new B.cfG(u),w,y.s)}return A.cv(t,C.bt,A.bK(!0,new A.M(C.jd,A.c7(x,t,t),t),t,C.a4,!0),!0,t)}}
var z=a.updateTypes([])
B.cfH.prototype={
$1(d){return this.a.U4()},
$S:4}
B.cfz.prototype={
$0(){return this.a.x="Entra com a tua conta pessoal para organizar \u2014 a conta de parceiro \xe9 para o teu neg\xf3cio."},
$S:0}
B.cfA.prototype={
$0(){return this.a.y=!0},
$S:0}
B.cfB.prototype={
$0(){var x,w,v=this.a
v.y=!1
x=this.b
w=x instanceof A.cL
if(w&&x.b==="P0002")x="Este link de convite n\xe3o \xe9 v\xe1lido."
else if(w&&x.b==="P0007")x="Este convite j\xe1 foi usado."
else x=w&&x.b==="P0008"?"Este convite expirou \u2014 pede um novo link.":"N\xe3o foi poss\xedvel aceitar o convite. Tenta novamente."
v.x=x},
$S:0}
B.cfF.prototype={
$0(){return A.ad(this.a).bR(0,"/home",null)},
$S:0}
B.cfG.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
if(e.a!==C.o3)return C.kR
x=e.b
if(x==null||!x.c)return A.uo(A.a([new A.hi("Ir para o in\xedcio",new B.cfC(d),!1,q)],y.u),q,q,"Pode j\xe1 ter sido usado ou quem te convidou criou um novo. Pede-lhe um link novo para organizarem juntos.",C.p9,"Este convite j\xe1 n\xe3o \xe9 v\xe1lido")
w=x.b
v=x.a
u=v==null
t=!u?v+" convidou-te para organizarem o evento juntos.":"Convidam-te para organizar o evento com eles."
s=A.a0(22)
r=y.u
s=A.x(q,A.w(A.a([D.ckA,C.N,A.f("Ficas com acesso ao evento para ajudarem a organizar, lado a lado. "+(u?"Quem te convidou":v)+" escolhe o que podes fazer.",q,q,q,q,D.c56,q,q)],r),C.F,C.h,C.i),C.n,q,q,new A.Q(C.u,q,q,s,C.cR,q,C.z),q,q,q,C.d0,q,q,q)
v=this.a
return A.uo(A.a([new A.hi("Criar conta",new B.cfD(v,d),!1,q),new A.ap(A.hu(F.K_,new B.cfE(v,d),q),q)],r),s,"CONVITE PARA ORGANIZAR",t,C.a2S,w)},
$S:1552}
B.cfC.prototype={
$0(){return A.ad(this.a).bR(0,"/welcome",null)},
$S:0}
B.cfD.prototype={
$0(){var x=this.a
x.gP().a1(0,$.DX().gb0(),y.v).sa2(0,x.a.d)
A.ad(this.b).ah("/register?role=couple",null,y.q)},
$S:0}
B.cfE.prototype={
$0(){var x=this.a
x.gP().a1(0,$.DX().gb0(),y.v).sa2(0,x.a.d)
A.ad(this.b).ah("/login",null,y.q)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.FH,A.dD)
x(B.aMx,A.dx)
x(B.cfH,A.bA)
w(A.bQ,[B.cfz,B.cfA,B.cfB,B.cfF,B.cfC,B.cfD,B.cfE])
x(B.cfG,A.cs)})()
A.bz(b.typeUniverse,JSON.parse('{"FH":{"I":[],"e":[],"h":[]},"aMx":{"Y":["FH"]}}'))
var y=(function rtii(){var x=A.B
return{e:x("cH"),u:x("r<e>"),i:x("t<@>"),y:x("a3<c,@>"),v:x("C_"),w:x("c"),b:x("@"),q:x("O?"),s:x("+inviterName,names,valid(c?,c,A)?"),r:x("~")}})();(function constants(){D.c56=new A.P(!0,C.y,null,null,null,null,17,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ckA=new A.D("O QUE ISTO SIGNIFICA",null,E.abO,null,null,null,null,null,null,null)})()};
(a=>{a["g3PB4vziCrSFmp2vYPBxEYJg20c="]=a.current})($__dart_deferred_initializers__);