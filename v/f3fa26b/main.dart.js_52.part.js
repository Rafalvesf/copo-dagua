((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dC3(d){return new B.F_(d,null)},
F_:function F_(d,e){this.d=d
this.a=e},
aKH:function aKH(){var _=this
_.w=$
_.x=null
_.y=!1
_.d=$
_.c=_.a=null},
cbK:function cbK(d){this.a=d},
cbC:function cbC(d){this.a=d},
cbD:function cbD(d){this.a=d},
cbE:function cbE(d,e){this.a=d
this.b=e},
cbI:function cbI(d){this.a=d},
cbJ:function cbJ(d){this.a=d},
cbF:function cbF(d){this.a=d},
cbG:function cbG(d,e){this.a=d
this.b=e},
cbH:function cbH(d,e){this.a=d
this.b=e},
cQr(d){var x=0,w=A.n(y.s),v,u,t,s,r,q,p,o,n,m
var $async$cQr=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=$.Q().b
n===$&&A.b()
u=y.b
m=y.i
x=3
return A.d(n.aG("get_partner_invite",A.S(["p_token",d],y.w,u),u),$async$cQr)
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
n=A.dR(n.h(s,"valid"))
v=new A.aPm(o,u,n===!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cQr,w)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[8],B)
D=c[192]
E=c[194]
F=c[193]
B.F_.prototype={
O(){return new B.aKH()}}
B.aKH.prototype={
af(){this.ar()
$.aA.k4$.push(new B.cbK(this))},
Tq(){var x=0,w=A.n(y.r),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Tq=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.y){x=1
break}q=s.gR()
p=q.a0(0,$.b9(),y.e)
if(p.a!==C.iV){q.a0(0,$.Dk().gaZ(),y.v).sa2(0,s.a.d)
x=1
break}o=p.b
if((o==null?null:o.e)===C.ds){s.p(new B.cbC(s))
x=1
break}s.p(new B.cbD(s))
u=4
x=7
return A.d(A.aXi(s.a.d),$async$Tq)
case 7:q.ah($.cE())
q=s.c
if(q==null){x=1
break}A.af(q).bQ(0,"/evento",null)
u=2
x=6
break
case 4:u=3
m=t.pop()
r=A.a9(m)
if(s.c==null){x=1
break}s.p(new B.cbE(s,r))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Tq,w)},
t(d){var x,w,v,u=this,t=null
if(u.gR().F($.b9(),y.e).a===C.iV){x=u.x
x=x==null?C.kK:A.u0(A.a([new A.hb("Voltar",new B.cbI(d),!1,t)],y.u),t,t,x,C.oW,"N\xe3o deu para entrar")}else{w=u.w
if(w===$){v=B.cQr(u.a.d)
u.w!==$&&A.b0()
u.w=v
w=v}x=A.atA(new B.cbJ(u),w,y.s)}return A.cq(t,C.bs,A.bJ(!0,new A.M(C.iy,A.c1(x,t,t),t),t,C.a3,!0),!0,t)}}
var z=a.updateTypes([])
B.cbK.prototype={
$1(d){return this.a.Tq()},
$S:4}
B.cbC.prototype={
$0(){return this.a.x="Entra com a tua conta pessoal para organizar \u2014 a conta de parceiro \xe9 para o teu neg\xf3cio."},
$S:0}
B.cbD.prototype={
$0(){return this.a.y=!0},
$S:0}
B.cbE.prototype={
$0(){var x,w,v=this.a
v.y=!1
x=this.b
w=x instanceof A.cI
if(w&&x.b==="P0002")x="Este link de convite n\xe3o \xe9 v\xe1lido."
else if(w&&x.b==="P0007")x="Este convite j\xe1 foi usado."
else x=w&&x.b==="P0008"?"Este convite expirou \u2014 pede um novo link.":"N\xe3o foi poss\xedvel aceitar o convite. Tenta novamente."
v.x=x},
$S:0}
B.cbI.prototype={
$0(){return A.af(this.a).bQ(0,"/home",null)},
$S:0}
B.cbJ.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
if(e.a!==C.nV)return C.kK
x=e.b
if(x==null||!x.c)return A.u0(A.a([new A.hb("Ir para o in\xedcio",new B.cbF(d),!1,q)],y.u),q,q,"Pode j\xe1 ter sido usado ou quem te convidou criou um novo. Pede-lhe um link novo para organizarem juntos.",C.oW,"Este convite j\xe1 n\xe3o \xe9 v\xe1lido")
w=x.b
v=x.a
u=v==null
t=!u?v+" convidou-te para organizarem o evento juntos.":"Convidam-te para organizar o evento com eles."
s=A.a1(22)
r=y.u
s=A.x(q,A.w(A.a([D.cjA,C.M,A.f("Ficas com acesso ao evento para ajudarem a organizar, lado a lado. "+(u?"Quem te convidou":v)+" escolhe o que podes fazer.",q,q,q,q,D.c47,q,q)],r),C.H,C.h,C.j),C.o,q,q,new A.R(C.u,q,q,s,C.cN,q,C.z),q,q,q,C.cZ,q,q,q)
v=this.a
return A.u0(A.a([new A.hb("Criar conta",new B.cbG(v,d),!1,q),new A.ap(A.hp(F.Jh,new B.cbH(v,d),q),q)],r),s,"CONVITE PARA ORGANIZAR",t,C.a28,w)},
$S:1537}
B.cbF.prototype={
$0(){return A.af(this.a).bQ(0,"/welcome",null)},
$S:0}
B.cbG.prototype={
$0(){var x=this.a
x.gR().a0(0,$.Dk().gaZ(),y.v).sa2(0,x.a.d)
A.af(this.b).ai("/register?role=couple",null,y.q)},
$S:0}
B.cbH.prototype={
$0(){var x=this.a
x.gR().a0(0,$.Dk().gaZ(),y.v).sa2(0,x.a.d)
A.af(this.b).ai("/login",null,y.q)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.F_,A.dK)
x(B.aKH,A.dB)
x(B.cbK,A.bz)
w(A.bQ,[B.cbC,B.cbD,B.cbE,B.cbI,B.cbF,B.cbG,B.cbH])
x(B.cbJ,A.cx)})()
A.bC(b.typeUniverse,JSON.parse('{"F_":{"I":[],"e":[],"h":[]},"aKH":{"Y":["F_"]}}'))
var y=(function rtii(){var x=A.D
return{e:x("cF"),u:x("r<e>"),i:x("t<@>"),y:x("a4<c,@>"),v:x("Bm"),w:x("c"),b:x("@"),q:x("P?"),s:x("+inviterName,names,valid(c?,c,B)?"),r:x("~")}})();(function constants(){D.c47=new A.O(!0,C.y,null,null,null,null,17,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cjA=new A.C("O QUE ISTO SIGNIFICA",null,E.abg,null,null,null,null,null,null,null)})()};
(a=>{a["8oHyNeD+SOEob1UJJTbNZmvg0/A="]=a.current})($__dart_deferred_initializers__);