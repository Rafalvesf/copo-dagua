((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dBC(d){return new B.F0(d,null)},
F0:function F0(d,e){this.d=d
this.a=e},
aKE:function aKE(){var _=this
_.w=$
_.x=null
_.y=!1
_.d=$
_.c=_.a=null},
cbh:function cbh(d){this.a=d},
cb9:function cb9(d){this.a=d},
cba:function cba(d){this.a=d},
cbb:function cbb(d,e){this.a=d
this.b=e},
cbf:function cbf(d){this.a=d},
cbg:function cbg(d){this.a=d},
cbc:function cbc(d){this.a=d},
cbd:function cbd(d,e){this.a=d
this.b=e},
cbe:function cbe(d,e){this.a=d
this.b=e},
cQ0(d){var x=0,w=A.n(y.s),v,u,t,s,r,q,p,o,n,m
var $async$cQ0=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=$.Q().b
n===$&&A.b()
u=y.b
m=y.i
x=3
return A.d(n.aG("get_partner_invite",A.S(["p_token",d],y.w,u),u),$async$cQ0)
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
v=new A.aPj(o,u,n===!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cQ0,w)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[8],B)
D=c[191]
E=c[193]
F=c[192]
B.F0.prototype={
O(){return new B.aKE()}}
B.aKE.prototype={
af(){this.ar()
$.aA.k4$.push(new B.cbh(this))},
To(){var x=0,w=A.n(y.r),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$To=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.y){x=1
break}q=s.gR()
p=q.a0(0,$.ba(),y.e)
if(p.a!==C.iV){q.a0(0,$.Dk().gaZ(),y.v).sa2(0,s.a.d)
x=1
break}o=p.b
if((o==null?null:o.e)===C.dr){s.p(new B.cb9(s))
x=1
break}s.p(new B.cba(s))
u=4
x=7
return A.d(A.aXf(s.a.d),$async$To)
case 7:q.ah($.cD())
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
break}s.p(new B.cbb(s,r))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$To,w)},
t(d){var x,w,v,u=this,t=null
if(u.gR().F($.ba(),y.e).a===C.iV){x=u.x
x=x==null?C.kK:A.tZ(A.a([new A.ha("Voltar",new B.cbf(d),!1,t)],y.u),t,t,x,C.oU,"N\xe3o deu para entrar")}else{w=u.w
if(w===$){v=B.cQ0(u.a.d)
u.w!==$&&A.b0()
u.w=v
w=v}x=A.atw(new B.cbg(u),w,y.s)}return A.cq(t,C.bs,A.bK(!0,new A.N(C.iy,A.c2(x,t,t),t),t,C.a3,!0),!0,t)}}
var z=a.updateTypes([])
B.cbh.prototype={
$1(d){return this.a.To()},
$S:4}
B.cb9.prototype={
$0(){return this.a.x="Entra com a tua conta pessoal para organizar \u2014 a conta de parceiro \xe9 para o teu neg\xf3cio."},
$S:0}
B.cba.prototype={
$0(){return this.a.y=!0},
$S:0}
B.cbb.prototype={
$0(){var x,w,v=this.a
v.y=!1
x=this.b
w=x instanceof A.cH
if(w&&x.b==="P0002")x="Este link de convite n\xe3o \xe9 v\xe1lido."
else if(w&&x.b==="P0007")x="Este convite j\xe1 foi usado."
else x=w&&x.b==="P0008"?"Este convite expirou \u2014 pede um novo link.":"N\xe3o foi poss\xedvel aceitar o convite. Tenta novamente."
v.x=x},
$S:0}
B.cbf.prototype={
$0(){return A.af(this.a).bQ(0,"/home",null)},
$S:0}
B.cbg.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
if(e.a!==C.nR)return C.kK
x=e.b
if(x==null||!x.c)return A.tZ(A.a([new A.ha("Ir para o in\xedcio",new B.cbc(d),!1,q)],y.u),q,q,"Pode j\xe1 ter sido usado ou quem te convidou criou um novo. Pede-lhe um link novo para organizarem juntos.",C.oU,"Este convite j\xe1 n\xe3o \xe9 v\xe1lido")
w=x.b
v=x.a
u=v==null
t=!u?v+" convidou-te para organizarem o evento juntos.":"Convidam-te para organizar o evento com eles."
s=A.a2(22)
r=y.u
s=A.x(q,A.w(A.a([D.cjl,C.M,A.f("Ficas com acesso ao evento para ajudarem a organizar, lado a lado. "+(u?"Quem te convidou":v)+" escolhe o que podes fazer.",q,q,q,q,D.c3U,q,q)],r),C.H,C.h,C.j),C.p,q,q,new A.R(C.u,q,q,s,C.cM,q,C.z),q,q,q,C.cX,q,q,q)
v=this.a
return A.tZ(A.a([new A.ha("Criar conta",new B.cbd(v,d),!1,q),new A.ap(A.hB(F.Jd,new B.cbe(v,d),q),q)],r),s,"CONVITE PARA ORGANIZAR",t,C.a20,w)},
$S:1538}
B.cbc.prototype={
$0(){return A.af(this.a).bQ(0,"/welcome",null)},
$S:0}
B.cbd.prototype={
$0(){var x=this.a
x.gR().a0(0,$.Dk().gaZ(),y.v).sa2(0,x.a.d)
A.af(this.b).ai("/register?role=couple",null,y.q)},
$S:0}
B.cbe.prototype={
$0(){var x=this.a
x.gR().a0(0,$.Dk().gaZ(),y.v).sa2(0,x.a.d)
A.af(this.b).ai("/login",null,y.q)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.F0,A.dJ)
x(B.aKE,A.dA)
x(B.cbh,A.bz)
w(A.bQ,[B.cb9,B.cba,B.cbb,B.cbf,B.cbc,B.cbd,B.cbe])
x(B.cbg,A.cx)})()
A.bE(b.typeUniverse,JSON.parse('{"F0":{"I":[],"e":[],"h":[]},"aKE":{"Y":["F0"]}}'))
var y=(function rtii(){var x=A.D
return{e:x("cE"),u:x("r<e>"),i:x("t<@>"),y:x("a4<c,@>"),v:x("Bm"),w:x("c"),b:x("@"),q:x("P?"),s:x("+inviterName,names,valid(c?,c,B)?"),r:x("~")}})();(function constants(){D.c3U=new A.O(!0,C.y,null,null,null,null,17,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cjl=new A.C("O QUE ISTO SIGNIFICA",null,E.ab5,null,null,null,null,null,null,null)})()};
(a=>{a["xIjRuC3mhTIz7CX9C8fXT0PvOtc="]=a.current})($__dart_deferred_initializers__);