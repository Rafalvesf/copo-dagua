((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dC1(d){return new B.F1(d,null)},
F1:function F1(d,e){this.d=d
this.a=e},
aKC:function aKC(){var _=this
_.w=$
_.x=null
_.y=!1
_.d=$
_.c=_.a=null},
cbF:function cbF(d){this.a=d},
cbx:function cbx(d){this.a=d},
cby:function cby(d){this.a=d},
cbz:function cbz(d,e){this.a=d
this.b=e},
cbD:function cbD(d){this.a=d},
cbE:function cbE(d){this.a=d},
cbA:function cbA(d){this.a=d},
cbB:function cbB(d,e){this.a=d
this.b=e},
cbC:function cbC(d,e){this.a=d
this.b=e},
cQn(d){var x=0,w=A.n(y.s),v,u,t,s,r,q,p,o,n,m
var $async$cQn=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=$.Q().b
n===$&&A.b()
u=y.b
m=y.i
x=3
return A.d(n.aF("get_partner_invite",A.S(["p_token",d],y.w,u),u),$async$cQn)
case 3:t=m.a(f)
n=J.a7(t)
if(n.gY(t)){v=null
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
n=A.dS(n.h(s,"valid"))
v=new A.aPh(o,u,n===!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cQn,w)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[8],B)
D=c[196]
E=c[198]
F=c[197]
B.F1.prototype={
P(){return new B.aKC()}}
B.aKC.prototype={
af(){this.au()
$.aC.k4$.push(new B.cbF(this))},
Tp(){var x=0,w=A.n(y.r),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Tp=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.y){x=1
break}q=s.gO()
p=q.a_(0,$.b8(),y.e)
if(p.a!==C.iU){q.a_(0,$.Dl().gaZ(),y.v).sa2(0,s.a.d)
x=1
break}o=p.b
if((o==null?null:o.e)===C.dt){s.p(new B.cbx(s))
x=1
break}s.p(new B.cby(s))
u=4
x=7
return A.d(A.aXe(s.a.d),$async$Tp)
case 7:q.ai($.cE())
q=s.c
if(q==null){x=1
break}A.ad(q).bP(0,"/evento",null)
u=2
x=6
break
case 4:u=3
m=t.pop()
r=A.a9(m)
if(s.c==null){x=1
break}s.p(new B.cbz(s,r))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Tp,w)},
t(d){var x,w,v,u=this,t=null
if(u.gO().F($.b8(),y.e).a===C.iU){x=u.x
x=x==null?C.kM:A.u0(A.a([new A.hb("Voltar",new B.cbD(d),!1,t)],y.u),t,t,x,C.oY,"N\xe3o deu para entrar")}else{w=u.w
if(w===$){v=B.cQn(u.a.d)
u.w!==$&&A.b_()
u.w=v
w=v}x=A.atv(new B.cbE(u),w,y.s)}return A.cr(t,C.bs,A.bK(!0,new A.M(C.j7,A.c2(x,t,t),t),t,C.a3,!0),!0,t)}}
var z=a.updateTypes([])
B.cbF.prototype={
$1(d){return this.a.Tp()},
$S:4}
B.cbx.prototype={
$0(){return this.a.x="Entra com a tua conta pessoal para organizar \u2014 a conta de parceiro \xe9 para o teu neg\xf3cio."},
$S:0}
B.cby.prototype={
$0(){return this.a.y=!0},
$S:0}
B.cbz.prototype={
$0(){var x,w,v=this.a
v.y=!1
x=this.b
w=x instanceof A.cI
if(w&&x.b==="P0002")x="Este link de convite n\xe3o \xe9 v\xe1lido."
else if(w&&x.b==="P0007")x="Este convite j\xe1 foi usado."
else x=w&&x.b==="P0008"?"Este convite expirou \u2014 pede um novo link.":"N\xe3o foi poss\xedvel aceitar o convite. Tenta novamente."
v.x=x},
$S:0}
B.cbD.prototype={
$0(){return A.ad(this.a).bP(0,"/home",null)},
$S:0}
B.cbE.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
if(e.a!==C.nW)return C.kM
x=e.b
if(x==null||!x.c)return A.u0(A.a([new A.hb("Ir para o in\xedcio",new B.cbA(d),!1,q)],y.u),q,q,"Pode j\xe1 ter sido usado ou quem te convidou criou um novo. Pede-lhe um link novo para organizarem juntos.",C.oY,"Este convite j\xe1 n\xe3o \xe9 v\xe1lido")
w=x.b
v=x.a
u=v==null
t=!u?v+" convidou-te para organizarem o evento juntos.":"Convidam-te para organizar o evento com eles."
s=A.a1(22)
r=y.u
s=A.x(q,A.w(A.a([D.cjy,C.M,A.f("Ficas com acesso ao evento para ajudarem a organizar, lado a lado. "+(u?"Quem te convidou":v)+" escolhe o que podes fazer.",q,q,q,q,D.c45,q,q)],r),C.H,C.h,C.i),C.o,q,q,new A.R(C.u,q,q,s,C.cN,q,C.z),q,q,q,C.cZ,q,q,q)
v=this.a
return A.u0(A.a([new A.hb("Criar conta",new B.cbB(v,d),!1,q),new A.ap(A.ho(F.Jk,new B.cbC(v,d),q),q)],r),s,"CONVITE PARA ORGANIZAR",t,C.a2a,w)},
$S:1535}
B.cbA.prototype={
$0(){return A.ad(this.a).bP(0,"/welcome",null)},
$S:0}
B.cbB.prototype={
$0(){var x=this.a
x.gO().a_(0,$.Dl().gaZ(),y.v).sa2(0,x.a.d)
A.ad(this.b).ag("/register?role=couple",null,y.q)},
$S:0}
B.cbC.prototype={
$0(){var x=this.a
x.gO().a_(0,$.Dl().gaZ(),y.v).sa2(0,x.a.d)
A.ad(this.b).ag("/login",null,y.q)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.F1,A.dE)
x(B.aKC,A.dy)
x(B.cbF,A.bw)
w(A.bP,[B.cbx,B.cby,B.cbz,B.cbD,B.cbA,B.cbB,B.cbC])
x(B.cbE,A.cq)})()
A.bz(b.typeUniverse,JSON.parse('{"F1":{"I":[],"e":[],"h":[]},"aKC":{"Y":["F1"]}}'))
var y=(function rtii(){var x=A.A
return{e:x("cF"),u:x("r<e>"),i:x("t<@>"),y:x("a4<c,@>"),v:x("Bn"),w:x("c"),b:x("@"),q:x("O?"),s:x("+inviterName,names,valid(c?,c,B)?"),r:x("~")}})();(function constants(){D.c45=new A.P(!0,C.y,null,null,null,null,17,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cjy=new A.D("O QUE ISTO SIGNIFICA",null,E.abg,null,null,null,null,null,null,null)})()};
(a=>{a["sOkVDlzsPc9LNm5mqB3a0PxSeZc="]=a.current})($__dart_deferred_initializers__);