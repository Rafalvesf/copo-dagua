((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dzX(d){return new B.EN(d,null)},
EN:function EN(d,e){this.d=d
this.a=e},
aK0:function aK0(){var _=this
_.w=$
_.x=null
_.y=!1
_.d=$
_.c=_.a=null},
caF:function caF(d){this.a=d},
cax:function cax(d){this.a=d},
cay:function cay(d){this.a=d},
caz:function caz(d,e){this.a=d
this.b=e},
caD:function caD(d){this.a=d},
caE:function caE(d){this.a=d},
caA:function caA(d){this.a=d},
caB:function caB(d,e){this.a=d
this.b=e},
caC:function caC(d,e){this.a=d
this.b=e},
cOG(d){var x=0,w=A.n(y.s),v,u,t,s,r,q,p,o,n,m
var $async$cOG=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=$.Q().b
n===$&&A.b()
u=y.b
m=y.i
x=3
return A.d(n.aG("get_partner_invite",A.S(["p_token",d],y.w,u),u),$async$cOG)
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
return A.m($async$cOG,w)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[8],B)
D=c[193]
E=c[195]
F=c[194]
B.EN.prototype={
P(){return new B.aK0()}}
B.aK0.prototype={
af(){this.ar()
$.ay.k4$.push(new B.caF(this))},
Ta(){var x=0,w=A.n(y.r),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Ta=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.y){x=1
break}q=s.gR()
p=q.a_(0,$.bb(),y.e)
if(p.a!==C.iS){q.a_(0,$.Da().gb1(),y.v).sa2(0,s.a.d)
x=1
break}o=p.b
if((o==null?null:o.e)===C.dp){s.p(new B.cax(s))
x=1
break}s.p(new B.cay(s))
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
break}s.p(new B.caz(s,r))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Ta,w)},
t(d){var x,w,v,u=this,t=null
if(u.gR().F($.bb(),y.e).a===C.iS){x=u.x
x=x==null?C.kH:A.tV(A.a([new A.fJ("Voltar",new B.caD(d),!1,t)],y.u),t,t,x,C.oT,"N\xe3o deu para entrar")}else{w=u.w
if(w===$){v=B.cOG(u.a.d)
u.w!==$&&A.b_()
u.w=v
w=v}x=A.asP(new B.caE(u),w,y.s)}return A.cP(t,C.bt,A.bI(!0,new A.N(C.is,A.c7(x,t,t),t),t,C.a0,!0),!0,t)}}
var z=a.updateTypes([])
B.caF.prototype={
$1(d){return this.a.Ta()},
$S:4}
B.cax.prototype={
$0(){return this.a.x="Entra com a tua conta pessoal para organizar \u2014 a conta de parceiro \xe9 para o teu neg\xf3cio."},
$S:0}
B.cay.prototype={
$0(){return this.a.y=!0},
$S:0}
B.caz.prototype={
$0(){var x,w,v=this.a
v.y=!1
x=this.b
w=x instanceof A.cM
if(w&&x.b==="P0002")x="Este link de convite n\xe3o \xe9 v\xe1lido."
else if(w&&x.b==="P0007")x="Este convite j\xe1 foi usado."
else x=w&&x.b==="P0008"?"Este convite expirou \u2014 pede um novo link.":"N\xe3o foi poss\xedvel aceitar o convite. Tenta novamente."
v.x=x},
$S:0}
B.caD.prototype={
$0(){return A.af(this.a).bR(0,"/home",null)},
$S:0}
B.caE.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
if(e.a!==C.nN)return C.kH
x=e.b
if(x==null||!x.c)return A.tV(A.a([new A.fJ("Ir para o in\xedcio",new B.caA(d),!1,q)],y.u),q,q,"Pode j\xe1 ter sido usado ou quem te convidou criou um novo. Pede-lhe um link novo para organizarem juntos.",C.oT,"Este convite j\xe1 n\xe3o \xe9 v\xe1lido")
w=x.b
v=x.a
u=v==null
t=!u?v+" convidou-te para organizarem o evento juntos.":"Convidam-te para organizar o evento com eles."
s=A.a5(22)
r=y.u
s=A.x(q,A.w(A.a([D.ci6,C.M,A.h("Ficas com acesso ao evento para ajudarem a organizar, lado a lado. "+(u?"Quem te convidou":v)+" escolhe o que podes fazer.",q,q,q,q,D.c2Z,q,q)],r),C.G,C.h,C.j),C.q,q,q,new A.R(C.t,q,q,s,C.cI,q,C.z),q,q,q,C.cM,q,q,q)
v=this.a
return A.tV(A.a([new A.fJ("Criar conta",new B.caB(v,d),!1,q),new A.ap(A.hn(F.Jd,new B.caC(v,d),q),q)],r),s,"CONVITE PARA ORGANIZAR",t,C.a1H,w)},
$S:1524}
B.caA.prototype={
$0(){return A.af(this.a).bR(0,"/welcome",null)},
$S:0}
B.caB.prototype={
$0(){var x=this.a
x.gR().a_(0,$.Da().gb1(),y.v).sa2(0,x.a.d)
A.af(this.b).ah("/register?role=couple",null,y.q)},
$S:0}
B.caC.prototype={
$0(){var x=this.a
x.gR().a_(0,$.Da().gb1(),y.v).sa2(0,x.a.d)
A.af(this.b).ah("/login",null,y.q)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.EN,A.dG)
x(B.aK0,A.dz)
x(B.caF,A.by)
w(A.bR,[B.cax,B.cay,B.caz,B.caD,B.caA,B.caB,B.caC])
x(B.caE,A.cz)})()
A.bB(b.typeUniverse,JSON.parse('{"EN":{"I":[],"e":[],"f":[]},"aK0":{"Z":["EN"]}}'))
var y=(function rtii(){var x=A.B
return{e:x("cD"),u:x("r<e>"),i:x("t<@>"),y:x("a4<c,@>"),v:x("Bc"),w:x("c"),b:x("@"),q:x("O?"),s:x("+inviterName,names,valid(c?,c,C)?"),r:x("~")}})();(function constants(){D.c2Z=new A.P(!0,C.y,null,null,null,null,17,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ci6=new A.D("O QUE ISTO SIGNIFICA",null,E.aaN,null,null,null,null,null,null,null)})()};
(a=>{a["IAWbbPX7RG8bxyQWuFck2ajnFBQ="]=a.current})($__dart_deferred_initializers__);