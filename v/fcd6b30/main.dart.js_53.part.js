((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dBp(d){return new B.F_(d,null)},
F_:function F_(d,e){this.d=d
this.a=e},
aKB:function aKB(){var _=this
_.w=$
_.x=null
_.y=!1
_.d=$
_.c=_.a=null},
cbb:function cbb(d){this.a=d},
cb3:function cb3(d){this.a=d},
cb4:function cb4(d){this.a=d},
cb5:function cb5(d,e){this.a=d
this.b=e},
cb9:function cb9(d){this.a=d},
cba:function cba(d){this.a=d},
cb6:function cb6(d){this.a=d},
cb7:function cb7(d,e){this.a=d
this.b=e},
cb8:function cb8(d,e){this.a=d
this.b=e},
cPS(d){var x=0,w=A.n(y.s),v,u,t,s,r,q,p,o,n,m
var $async$cPS=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=$.Q().b
n===$&&A.b()
u=y.b
m=y.i
x=3
return A.d(n.aG("get_partner_invite",A.S(["p_token",d],y.w,u),u),$async$cPS)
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
n=A.dQ(n.h(s,"valid"))
v=new A.aPg(o,u,n===!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cPS,w)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[8],B)
D=c[191]
E=c[193]
F=c[192]
B.F_.prototype={
O(){return new B.aKB()}}
B.aKB.prototype={
af(){this.ar()
$.aB.k4$.push(new B.cbb(this))},
To(){var x=0,w=A.n(y.r),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$To=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.y){x=1
break}q=s.gR()
p=q.a_(0,$.ba(),y.e)
if(p.a!==C.iV){q.a_(0,$.Dk().gaZ(),y.v).sa2(0,s.a.d)
x=1
break}o=p.b
if((o==null?null:o.e)===C.dq){s.p(new B.cb3(s))
x=1
break}s.p(new B.cb4(s))
u=4
x=7
return A.d(A.aXd(s.a.d),$async$To)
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
break}s.p(new B.cb5(s,r))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$To,w)},
t(d){var x,w,v,u=this,t=null
if(u.gR().F($.ba(),y.e).a===C.iV){x=u.x
x=x==null?C.kL:A.u_(A.a([new A.ha("Voltar",new B.cb9(d),!1,t)],y.u),t,t,x,C.oU,"N\xe3o deu para entrar")}else{w=u.w
if(w===$){v=B.cPS(u.a.d)
u.w!==$&&A.b0()
u.w=v
w=v}x=A.atr(new B.cba(u),w,y.s)}return A.cq(t,C.bs,A.bJ(!0,new A.N(C.iy,A.c2(x,t,t),t),t,C.a3,!0),!0,t)}}
var z=a.updateTypes([])
B.cbb.prototype={
$1(d){return this.a.To()},
$S:5}
B.cb3.prototype={
$0(){return this.a.x="Entra com a tua conta pessoal para organizar \u2014 a conta de parceiro \xe9 para o teu neg\xf3cio."},
$S:0}
B.cb4.prototype={
$0(){return this.a.y=!0},
$S:0}
B.cb5.prototype={
$0(){var x,w,v=this.a
v.y=!1
x=this.b
w=x instanceof A.cH
if(w&&x.b==="P0002")x="Este link de convite n\xe3o \xe9 v\xe1lido."
else if(w&&x.b==="P0007")x="Este convite j\xe1 foi usado."
else x=w&&x.b==="P0008"?"Este convite expirou \u2014 pede um novo link.":"N\xe3o foi poss\xedvel aceitar o convite. Tenta novamente."
v.x=x},
$S:0}
B.cb9.prototype={
$0(){return A.af(this.a).bQ(0,"/home",null)},
$S:0}
B.cba.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
if(e.a!==C.nQ)return C.kL
x=e.b
if(x==null||!x.c)return A.u_(A.a([new A.ha("Ir para o in\xedcio",new B.cb6(d),!1,q)],y.u),q,q,"Pode j\xe1 ter sido usado ou quem te convidou criou um novo. Pede-lhe um link novo para organizarem juntos.",C.oU,"Este convite j\xe1 n\xe3o \xe9 v\xe1lido")
w=x.b
v=x.a
u=v==null
t=!u?v+" convidou-te para organizarem o evento juntos.":"Convidam-te para organizar o evento com eles."
s=A.a3(22)
r=y.u
s=A.x(q,A.w(A.a([D.cj1,C.M,A.f("Ficas com acesso ao evento para ajudarem a organizar, lado a lado. "+(u?"Quem te convidou":v)+" escolhe o que podes fazer.",q,q,q,q,D.c3C,q,q)],r),C.G,C.h,C.j),C.p,q,q,new A.R(C.u,q,q,s,C.cQ,q,C.z),q,q,q,C.cX,q,q,q)
v=this.a
return A.u_(A.a([new A.ha("Criar conta",new B.cb7(v,d),!1,q),new A.ap(A.hA(F.Jb,new B.cb8(v,d),q),q)],r),s,"CONVITE PARA ORGANIZAR",t,C.a1V,w)},
$S:1534}
B.cb6.prototype={
$0(){return A.af(this.a).bQ(0,"/welcome",null)},
$S:0}
B.cb7.prototype={
$0(){var x=this.a
x.gR().a_(0,$.Dk().gaZ(),y.v).sa2(0,x.a.d)
A.af(this.b).ai("/register?role=couple",null,y.q)},
$S:0}
B.cb8.prototype={
$0(){var x=this.a
x.gR().a_(0,$.Dk().gaZ(),y.v).sa2(0,x.a.d)
A.af(this.b).ai("/login",null,y.q)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.F_,A.dI)
x(B.aKB,A.dA)
x(B.cbb,A.bz)
w(A.bQ,[B.cb3,B.cb4,B.cb5,B.cb9,B.cb6,B.cb7,B.cb8])
x(B.cba,A.cy)})()
A.bD(b.typeUniverse,JSON.parse('{"F_":{"I":[],"e":[],"h":[]},"aKB":{"Y":["F_"]}}'))
var y=(function rtii(){var x=A.D
return{e:x("cE"),u:x("r<e>"),i:x("t<@>"),y:x("a4<c,@>"),v:x("Bm"),w:x("c"),b:x("@"),q:x("O?"),s:x("+inviterName,names,valid(c?,c,B)?"),r:x("~")}})();(function constants(){D.c3C=new A.P(!0,C.y,null,null,null,null,17,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cj1=new A.C("O QUE ISTO SIGNIFICA",null,E.ab_,null,null,null,null,null,null,null)})()};
(a=>{a["OZ0zficWS7mdTK8gMAW11mgSWfo="]=a.current})($__dart_deferred_initializers__);