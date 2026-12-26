((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
duN(d){return new B.ED(d,null)},
ED:function ED(d,e){this.d=d
this.a=e},
aIR:function aIR(){var _=this
_.w=$
_.x=null
_.y=!1
_.d=$
_.c=_.a=null},
c8u:function c8u(d){this.a=d},
c8m:function c8m(d){this.a=d},
c8n:function c8n(d){this.a=d},
c8o:function c8o(d,e){this.a=d
this.b=e},
c8s:function c8s(d){this.a=d},
c8t:function c8t(d){this.a=d},
c8p:function c8p(d){this.a=d},
c8q:function c8q(d,e){this.a=d
this.b=e},
c8r:function c8r(d,e){this.a=d
this.b=e},
cKg(d){var x=0,w=A.n(y.s),v,u,t,s,r,q,p,o,n,m
var $async$cKg=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=$.Q().b
n===$&&A.b()
u=y.b
m=y.i
x=3
return A.d(n.aE("get_partner_invite",A.R(["p_token",d],y.w,u),u),$async$cKg)
case 3:t=m.a(f)
n=J.a6(t)
if(n.gY(t)){v=null
x=1
break}s=y.y.a(n.gJ(t))
n=J.a6(s)
r=A.x(n.h(s,"partner_name_1"))
if(r==null)r=""
q=A.x(n.h(s,"partner_name_2"))
u=A.x(n.h(s,"inviter_name"))
p=u==null?null:C.f.B(u)
u=q==null||q.length===0?r:r+" & "+q
o=p==null||p.length===0?null:p
n=A.dT(n.h(s,"valid"))
v=new A.aNs(o,u,n===!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cKg,w)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[8],B)
D=c[185]
E=c[187]
F=c[186]
B.ED.prototype={
R(){return new B.aIR()}}
B.aIR.prototype={
ag(){this.aq()
$.az.k4$.push(new B.c8u(this))},
Sv(){var x=0,w=A.n(y.r),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Sv=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.y){x=1
break}q=s.gP()
p=q.a_(0,$.bc(),y.e)
if(p.a!==C.iG){q.a_(0,$.CU().gb0(),y.v).sZ(0,s.a.d)
x=1
break}o=p.b
if((o==null?null:o.e)===C.dm){s.p(new B.c8m(s))
x=1
break}s.p(new B.c8n(s))
u=4
x=7
return A.d(A.aVg(s.a.d),$async$Sv)
case 7:q.ak($.co())
q=s.c
if(q==null){x=1
break}A.ae(q).bQ(0,"/evento",null)
u=2
x=6
break
case 4:u=3
m=t.pop()
r=A.a9(m)
if(s.c==null){x=1
break}s.p(new B.c8o(s,r))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Sv,w)},
t(d){var x,w,v,u=this,t=null
if(u.gP().F($.bc(),y.e).a===C.iG){x=u.x
x=x==null?C.kx:A.tO(A.a([new A.fX("Voltar",new B.c8s(d),!1,t)],y.u),t,t,x,C.ou,"N\xe3o deu para entrar")}else{w=u.w
if(w===$){v=B.cKg(u.a.d)
u.w!==$&&A.b2()
u.w=v
w=v}x=A.b8v(new B.c8t(u),w,y.s)}return A.cO(t,C.bv,A.bF(!0,new A.P(C.ic,A.bV(x,t,t),t),t,C.Y,!0),!0,t)}}
var z=a.updateTypes([])
B.c8u.prototype={
$1(d){return this.a.Sv()},
$S:4}
B.c8m.prototype={
$0(){return this.a.x="Entra com a tua conta pessoal para organizar \u2014 a conta de parceiro \xe9 para o teu neg\xf3cio."},
$S:0}
B.c8n.prototype={
$0(){return this.a.y=!0},
$S:0}
B.c8o.prototype={
$0(){var x,w,v=this.a
v.y=!1
x=this.b
w=x instanceof A.cQ
if(w&&x.b==="P0002")x="Este link de convite n\xe3o \xe9 v\xe1lido."
else if(w&&x.b==="P0007")x="Este convite j\xe1 foi usado."
else x=w&&x.b==="P0008"?"Este convite expirou \u2014 pede um novo link.":"N\xe3o foi poss\xedvel aceitar o convite. Tenta novamente."
v.x=x},
$S:0}
B.c8s.prototype={
$0(){return A.ae(this.a).bQ(0,"/home",null)},
$S:0}
B.c8t.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
if(e.a!==C.np)return C.kx
x=e.b
if(x==null||!x.c)return A.tO(A.a([new A.fX("Ir para o in\xedcio",new B.c8p(d),!1,q)],y.u),q,q,"Pode j\xe1 ter sido usado ou quem te convidou criou um novo. Pede-lhe um link novo para organizarem juntos.",C.ou,"Este convite j\xe1 n\xe3o \xe9 v\xe1lido")
w=x.b
v=x.a
u=v==null
t=!u?v+" convidou-te para organizarem o evento juntos.":"Convidam-te para organizar o evento com eles."
s=A.a5(22)
r=y.u
s=A.y(q,A.w(A.a([D.cfZ,C.M,A.h("Ficas com acesso ao evento para ajudarem a organizar, lado a lado. "+(u?"Quem te convidou":v)+" escolhe o que podes fazer.",q,q,q,q,D.c1l,q,q)],r),C.G,C.h,C.k),C.r,q,q,new A.S(C.t,q,q,s,C.cL,q,C.z),q,q,q,C.cn,q,q,q)
v=this.a
return A.tO(A.a([new A.fX("Criar conta",new B.c8q(v,d),!1,q),new A.an(A.hw(F.Ix,new B.c8r(v,d),q),q)],r),s,"CONVITE PARA ORGANIZAR",t,C.a18,w)},
$S:1487}
B.c8p.prototype={
$0(){return A.ae(this.a).bQ(0,"/welcome",null)},
$S:0}
B.c8q.prototype={
$0(){var x=this.a
x.gP().a_(0,$.CU().gb0(),y.v).sZ(0,x.a.d)
A.ae(this.b).ad("/register?role=couple",null,y.q)},
$S:0}
B.c8r.prototype={
$0(){var x=this.a
x.gP().a_(0,$.CU().gb0(),y.v).sZ(0,x.a.d)
A.ae(this.b).ad("/login",null,y.q)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.ED,A.dF)
x(B.aIR,A.dC)
x(B.c8u,A.bx)
w(A.bS,[B.c8m,B.c8n,B.c8o,B.c8s,B.c8p,B.c8q,B.c8r])
x(B.c8t,A.cI)})()
A.bG(b.typeUniverse,JSON.parse('{"ED":{"I":[],"e":[],"f":[]},"aIR":{"a2":["ED"]}}'))
var y=(function rtii(){var x=A.C
return{e:x("cH"),u:x("r<e>"),i:x("t<@>"),y:x("a4<c,@>"),v:x("AV"),w:x("c"),b:x("@"),q:x("N?"),s:x("+inviterName,names,valid(c?,c,B)?"),r:x("~")}})();(function constants(){D.c1l=new A.O(!0,C.y,null,null,null,null,17,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cfZ=new A.E("O QUE ISTO SIGNIFICA",null,E.aa4,null,null,null,null,null,null,null)})()};
(a=>{a["f0rXveO58Mqvlpirl/mwdN52I30="]=a.current})($__dart_deferred_initializers__);