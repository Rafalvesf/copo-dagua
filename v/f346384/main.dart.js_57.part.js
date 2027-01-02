((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dzX(d){return new B.EN(d,null)},
EN:function EN(d,e){this.d=d
this.a=e},
aK_:function aK_(){var _=this
_.w=$
_.x=null
_.y=!1
_.d=$
_.c=_.a=null},
caw:function caw(d){this.a=d},
cao:function cao(d){this.a=d},
cap:function cap(d){this.a=d},
caq:function caq(d,e){this.a=d
this.b=e},
cau:function cau(d){this.a=d},
cav:function cav(d){this.a=d},
car:function car(d){this.a=d},
cas:function cas(d,e){this.a=d
this.b=e},
cat:function cat(d,e){this.a=d
this.b=e},
cOF(d){var x=0,w=A.n(y.s),v,u,t,s,r,q,p,o,n,m
var $async$cOF=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=$.Q().b
n===$&&A.b()
u=y.b
m=y.i
x=3
return A.d(n.aG("get_partner_invite",A.S(["p_token",d],y.w,u),u),$async$cOF)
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
n=A.dP(n.h(s,"valid"))
v=new A.aOI(o,u,n===!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cOF,w)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[8],B)
D=c[194]
E=c[196]
F=c[195]
B.EN.prototype={
P(){return new B.aK_()}}
B.aK_.prototype={
af(){this.ar()
$.ay.k4$.push(new B.caw(this))},
Ta(){var x=0,w=A.n(y.r),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Ta=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.y){x=1
break}q=s.gR()
p=q.a_(0,$.bc(),y.e)
if(p.a!==C.iR){q.a_(0,$.Da().gb1(),y.v).sa2(0,s.a.d)
x=1
break}o=p.b
if((o==null?null:o.e)===C.dr){s.p(new B.cao(s))
x=1
break}s.p(new B.cap(s))
u=4
x=7
return A.d(A.aWH(s.a.d),$async$Ta)
case 7:q.ai($.cC())
q=s.c
if(q==null){x=1
break}A.af(q).bR(0,"/evento",null)
u=2
x=6
break
case 4:u=3
m=t.pop()
r=A.a9(m)
if(s.c==null){x=1
break}s.p(new B.caq(s,r))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Ta,w)},
t(d){var x,w,v,u=this,t=null
if(u.gR().F($.bc(),y.e).a===C.iR){x=u.x
x=x==null?C.kK:A.tV(A.a([new A.fJ("Voltar",new B.cau(d),!1,t)],y.u),t,t,x,C.oS,"N\xe3o deu para entrar")}else{w=u.w
if(w===$){v=B.cOF(u.a.d)
u.w!==$&&A.b0()
u.w=v
w=v}x=A.asP(new B.cav(u),w,y.s)}return A.cS(t,C.bt,A.bI(!0,new A.N(C.iu,A.c7(x,t,t),t),t,C.a0,!0),!0,t)}}
var z=a.updateTypes([])
B.caw.prototype={
$1(d){return this.a.Ta()},
$S:4}
B.cao.prototype={
$0(){return this.a.x="Entra com a tua conta pessoal para organizar \u2014 a conta de parceiro \xe9 para o teu neg\xf3cio."},
$S:0}
B.cap.prototype={
$0(){return this.a.y=!0},
$S:0}
B.caq.prototype={
$0(){var x,w,v=this.a
v.y=!1
x=this.b
w=x instanceof A.cM
if(w&&x.b==="P0002")x="Este link de convite n\xe3o \xe9 v\xe1lido."
else if(w&&x.b==="P0007")x="Este convite j\xe1 foi usado."
else x=w&&x.b==="P0008"?"Este convite expirou \u2014 pede um novo link.":"N\xe3o foi poss\xedvel aceitar o convite. Tenta novamente."
v.x=x},
$S:0}
B.cau.prototype={
$0(){return A.af(this.a).bR(0,"/home",null)},
$S:0}
B.cav.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
if(e.a!==C.nQ)return C.kK
x=e.b
if(x==null||!x.c)return A.tV(A.a([new A.fJ("Ir para o in\xedcio",new B.car(d),!1,q)],y.u),q,q,"Pode j\xe1 ter sido usado ou quem te convidou criou um novo. Pede-lhe um link novo para organizarem juntos.",C.oS,"Este convite j\xe1 n\xe3o \xe9 v\xe1lido")
w=x.b
v=x.a
u=v==null
t=!u?v+" convidou-te para organizarem o evento juntos.":"Convidam-te para organizar o evento com eles."
s=A.a5(22)
r=y.u
s=A.x(q,A.w(A.a([D.ciH,C.M,A.h("Ficas com acesso ao evento para ajudarem a organizar, lado a lado. "+(u?"Quem te convidou":v)+" escolhe o que podes fazer.",q,q,q,q,D.c3A,q,q)],r),C.G,C.h,C.j),C.q,q,q,new A.R(C.t,q,q,s,C.cJ,q,C.z),q,q,q,C.cM,q,q,q)
v=this.a
return A.tV(A.a([new A.fJ("Criar conta",new B.cas(v,d),!1,q),new A.ap(A.hn(F.J8,new B.cat(v,d),q),q)],r),s,"CONVITE PARA ORGANIZAR",t,C.a1G,w)},
$S:1524}
B.car.prototype={
$0(){return A.af(this.a).bR(0,"/welcome",null)},
$S:0}
B.cas.prototype={
$0(){var x=this.a
x.gR().a_(0,$.Da().gb1(),y.v).sa2(0,x.a.d)
A.af(this.b).ah("/register?role=couple",null,y.q)},
$S:0}
B.cat.prototype={
$0(){var x=this.a
x.gR().a_(0,$.Da().gb1(),y.v).sa2(0,x.a.d)
A.af(this.b).ah("/login",null,y.q)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.EN,A.dG)
x(B.aK_,A.dz)
x(B.caw,A.bx)
w(A.bR,[B.cao,B.cap,B.caq,B.cau,B.car,B.cas,B.cat])
x(B.cav,A.cz)})()
A.bC(b.typeUniverse,JSON.parse('{"EN":{"I":[],"e":[],"f":[]},"aK_":{"Z":["EN"]}}'))
var y=(function rtii(){var x=A.A
return{e:x("cD"),u:x("r<e>"),i:x("t<@>"),y:x("a4<c,@>"),v:x("Bc"),w:x("c"),b:x("@"),q:x("O?"),s:x("+inviterName,names,valid(c?,c,C)?"),r:x("~")}})();(function constants(){D.c3A=new A.P(!0,C.y,null,null,null,null,17,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ciH=new A.D("O QUE ISTO SIGNIFICA",null,E.aaP,null,null,null,null,null,null,null)})()};
(a=>{a["xWBMsaNR2Pvlx5ekdgz1gvhsoVI="]=a.current})($__dart_deferred_initializers__);