((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dkQ(d){return new B.DN(d,null)},
DN:function DN(d,e){this.d=d
this.a=e},
aFI:function aFI(){var _=this
_.w=$
_.x=null
_.y=!1
_.d=$
_.c=_.a=null},
c1B:function c1B(d){this.a=d},
c1t:function c1t(d){this.a=d},
c1u:function c1u(d){this.a=d},
c1v:function c1v(d,e){this.a=d
this.b=e},
c1z:function c1z(d){this.a=d},
c1A:function c1A(d){this.a=d},
c1w:function c1w(d){this.a=d},
c1x:function c1x(d,e){this.a=d
this.b=e},
c1y:function c1y(d,e){this.a=d
this.b=e},
cCN(d){var x=0,w=A.m(y.s),v,u,t,s,r,q,p,o,n,m
var $async$cCN=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:n=$.O().b
n===$&&A.b()
u=y.b
m=y.i
x=3
return A.d(n.aB("get_partner_invite",A.T(["p_token",d],y.w,u),u),$async$cCN)
case 3:t=m.a(f)
n=J.a4(t)
if(n.gZ(t)){v=null
x=1
break}s=y.y.a(n.gM(t))
n=J.a4(s)
r=A.w(n.h(s,"partner_name_1"))
if(r==null)r=""
q=A.w(n.h(s,"partner_name_2"))
u=A.w(n.h(s,"inviter_name"))
p=u==null?null:C.f.B(u)
u=q==null||q.length===0?r:r+" & "+q
o=p==null||p.length===0?null:p
n=A.dK(n.h(s,"valid"))
v=new A.aKf(o,u,n===!0)
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$cCN,w)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[8],B)
D=c[187]
E=c[189]
F=c[188]
B.DN.prototype={
R(){return new B.aFI()}}
B.aFI.prototype={
ab(){this.ap()
$.aA.ry$.push(new B.c1B(this))},
Rw(){var x=0,w=A.m(y.r),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Rw=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.y){x=1
break}q=s.gT()
p=q.a0(0,$.b6(),y.e)
if(p.a!==C.is){q.a0(0,$.C3().gaY(),y.v).sa_(0,s.a.d)
x=1
break}o=p.b
if((o==null?null:o.e)===C.dh){s.n(new B.c1t(s))
x=1
break}s.n(new B.c1u(s))
u=4
x=7
return A.d(A.aS_(s.a.d),$async$Rw)
case 7:q.ai($.cm())
q=s.c
if(q==null){x=1
break}A.ab(q).bM(0,"/evento",null)
u=2
x=6
break
case 4:u=3
m=t.pop()
r=A.ad(m)
if(s.c==null){x=1
break}s.n(new B.c1v(s,r))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Rw,w)},
q(d){var x,w,v,u=this,t=null
if(u.gT().F($.b6(),y.e).a===C.is){x=u.x
x=x==null?C.km:A.tn(A.a([new A.fS("Voltar",new B.c1z(d),!1,t)],y.u),t,t,x,C.oc,"N\xe3o deu para entrar")}else{w=u.w
if(w===$){v=B.cCN(u.a.d)
u.w!==$&&A.aV()
u.w=v
w=v}x=A.b4y(new B.c1A(u),w,y.s)}return A.cG(t,C.bw,A.bE(!0,new A.P(C.i4,A.bW(x,t,t),t),t,C.Z,!0),!0,t)}}
var z=a.updateTypes([])
B.c1B.prototype={
$1(d){return this.a.Rw()},
$S:5}
B.c1t.prototype={
$0(){return this.a.x="Entra com a tua conta pessoal para organizar \u2014 a conta de parceiro \xe9 para o teu neg\xf3cio."},
$S:0}
B.c1u.prototype={
$0(){return this.a.y=!0},
$S:0}
B.c1v.prototype={
$0(){var x,w,v=this.a
v.y=!1
x=this.b
w=x instanceof A.cK
if(w&&x.b==="P0002")x="Este link de convite n\xe3o \xe9 v\xe1lido."
else if(w&&x.b==="P0007")x="Este convite j\xe1 foi usado."
else x=w&&x.b==="P0008"?"Este convite expirou \u2014 pede um novo link.":"N\xe3o foi poss\xedvel aceitar o convite. Tenta novamente."
v.x=x},
$S:0}
B.c1z.prototype={
$0(){return A.ab(this.a).bM(0,"/home",null)},
$S:0}
B.c1A.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
if(e.a!==C.n8)return C.km
x=e.b
if(x==null||!x.c)return A.tn(A.a([new A.fS("Ir para o in\xedcio",new B.c1w(d),!1,q)],y.u),q,q,"Pode j\xe1 ter sido usado ou quem te convidou criou um novo. Pede-lhe um link novo para organizarem juntos.",C.oc,"Este convite j\xe1 n\xe3o \xe9 v\xe1lido")
w=x.b
v=x.a
u=v==null
t=!u?v+" convidou-te para organizarem o evento juntos.":"Convidam-te para organizar o evento com eles."
s=A.a2(22)
r=y.u
s=A.x(q,A.v(A.a([D.cex,C.M,A.f("Ficas com acesso ao evento para ajudarem a organizar, lado a lado. "+(u?"Quem te convidou":v)+" escolhe o que podes fazer.",q,q,q,q,D.c_Y,q,q)],r),C.G,C.h,C.k),C.r,q,q,new A.Q(C.t,q,q,s,C.cC,q,C.z),q,q,q,C.ck,q,q,q)
v=this.a
return A.tn(A.a([new A.fS("Criar conta",new B.c1x(v,d),!1,q),new A.aj(A.hi(F.I5,new B.c1y(v,d),q),q)],r),s,"CONVITE PARA ORGANIZAR",t,C.a0p,w)},
$S:1414}
B.c1w.prototype={
$0(){return A.ab(this.a).bM(0,"/welcome",null)},
$S:0}
B.c1x.prototype={
$0(){var x=this.a
x.gT().a0(0,$.C3().gaY(),y.v).sa_(0,x.a.d)
A.ab(this.b).ac("/register?role=couple",null,y.q)},
$S:0}
B.c1y.prototype={
$0(){var x=this.a
x.gT().a0(0,$.C3().gaY(),y.v).sa_(0,x.a.d)
A.ab(this.b).ac("/login",null,y.q)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.DN,A.dE)
x(B.aFI,A.du)
x(B.c1B,A.br)
w(A.bR,[B.c1t,B.c1u,B.c1v,B.c1z,B.c1w,B.c1x,B.c1y])
x(B.c1A,A.cF)})()
A.bz(b.typeUniverse,JSON.parse('{"DN":{"E":[],"e":[]},"aFI":{"X":["DN"]}}'))
var y=(function rtii(){var x=A.z
return{e:x("cD"),u:x("q<e>"),i:x("r<@>"),y:x("a5<c,@>"),v:x("A9"),w:x("c"),b:x("@"),q:x("L?"),s:x("+inviterName,names,valid(c?,c,B)?"),r:x("~")}})();(function constants(){D.c_Y=new A.N(!0,C.x,null,null,null,null,17,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cex=new A.C("O QUE ISTO SIGNIFICA",null,E.a9i,null,null,null,null,null,null,null)})()};
(a=>{a["kGMzZvylB4mblw6EDhn7dP+T2F4="]=a.current})($__dart_deferred_initializers__);