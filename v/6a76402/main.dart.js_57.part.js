((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
du_(d){return new B.Ez(d,null)},
Ez:function Ez(d,e){this.d=d
this.a=e},
aIK:function aIK(){var _=this
_.w=$
_.x=null
_.y=!1
_.d=$
_.c=_.a=null},
c85:function c85(d){this.a=d},
c7Y:function c7Y(d){this.a=d},
c7Z:function c7Z(d){this.a=d},
c8_:function c8_(d,e){this.a=d
this.b=e},
c83:function c83(d){this.a=d},
c84:function c84(d){this.a=d},
c80:function c80(d){this.a=d},
c81:function c81(d,e){this.a=d
this.b=e},
c82:function c82(d,e){this.a=d
this.b=e},
cJA(d){var x=0,w=A.n(y.s),v,u,t,s,r,q,p,o,n,m
var $async$cJA=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=$.P().b
n===$&&A.b()
u=y.b
m=y.i
x=3
return A.d(n.aE("get_partner_invite",A.S(["p_token",d],y.w,u),u),$async$cJA)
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
v=new A.aNl(o,u,n===!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cJA,w)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[8],B)
D=c[185]
E=c[187]
F=c[186]
B.Ez.prototype={
P(){return new B.aIK()}}
B.aIK.prototype={
ag(){this.au()
$.aA.k4$.push(new B.c85(this))},
Sr(){var x=0,w=A.n(y.r),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Sr=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.y){x=1
break}q=s.gR()
p=q.a_(0,$.bc(),y.e)
if(p.a!==C.iG){q.a_(0,$.CR().gb2(),y.v).sZ(0,s.a.d)
x=1
break}o=p.b
if((o==null?null:o.e)===C.dl){s.p(new B.c7Y(s))
x=1
break}s.p(new B.c7Z(s))
u=4
x=7
return A.d(A.aV8(s.a.d),$async$Sr)
case 7:q.ak($.cq())
q=s.c
if(q==null){x=1
break}A.ad(q).bQ(0,"/evento",null)
u=2
x=6
break
case 4:u=3
m=t.pop()
r=A.a9(m)
if(s.c==null){x=1
break}s.p(new B.c8_(s,r))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Sr,w)},
t(d){var x,w,v,u=this,t=null
if(u.gR().G($.bc(),y.e).a===C.iG){x=u.x
x=x==null?C.kv:A.tK(A.a([new A.fX("Voltar",new B.c83(d),!1,t)],y.u),t,t,x,C.oq,"N\xe3o deu para entrar")}else{w=u.w
if(w===$){v=B.cJA(u.a.d)
u.w!==$&&A.b1()
u.w=v
w=v}x=A.b8n(new B.c84(u),w,y.s)}return A.cO(t,C.bv,A.bE(!0,new A.Q(C.ic,A.bY(x,t,t),t),t,C.Y,!0),!0,t)}}
var z=a.updateTypes([])
B.c85.prototype={
$1(d){return this.a.Sr()},
$S:5}
B.c7Y.prototype={
$0(){return this.a.x="Entra com a tua conta pessoal para organizar \u2014 a conta de parceiro \xe9 para o teu neg\xf3cio."},
$S:0}
B.c7Z.prototype={
$0(){return this.a.y=!0},
$S:0}
B.c8_.prototype={
$0(){var x,w,v=this.a
v.y=!1
x=this.b
w=x instanceof A.cQ
if(w&&x.b==="P0002")x="Este link de convite n\xe3o \xe9 v\xe1lido."
else if(w&&x.b==="P0007")x="Este convite j\xe1 foi usado."
else x=w&&x.b==="P0008"?"Este convite expirou \u2014 pede um novo link.":"N\xe3o foi poss\xedvel aceitar o convite. Tenta novamente."
v.x=x},
$S:0}
B.c83.prototype={
$0(){return A.ad(this.a).bQ(0,"/home",null)},
$S:0}
B.c84.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
if(e.a!==C.nn)return C.kv
x=e.b
if(x==null||!x.c)return A.tK(A.a([new A.fX("Ir para o in\xedcio",new B.c80(d),!1,q)],y.u),q,q,"Pode j\xe1 ter sido usado ou quem te convidou criou um novo. Pede-lhe um link novo para organizarem juntos.",C.oq,"Este convite j\xe1 n\xe3o \xe9 v\xe1lido")
w=x.b
v=x.a
u=v==null
t=!u?v+" convidou-te para organizarem o evento juntos.":"Convidam-te para organizar o evento com eles."
s=A.a5(22)
r=y.u
s=A.y(q,A.w(A.a([D.cfw,C.M,A.i("Ficas com acesso ao evento para ajudarem a organizar, lado a lado. "+(u?"Quem te convidou":v)+" escolhe o que podes fazer.",q,q,q,q,D.c0Z,q,q)],r),C.G,C.h,C.k),C.r,q,q,new A.R(C.t,q,q,s,C.cK,q,C.z),q,q,q,C.cl,q,q,q)
v=this.a
return A.tK(A.a([new A.fX("Criar conta",new B.c81(v,d),!1,q),new A.an(A.hv(F.Iq,new B.c82(v,d),q),q)],r),s,"CONVITE PARA ORGANIZAR",t,C.a10,w)},
$S:1482}
B.c80.prototype={
$0(){return A.ad(this.a).bQ(0,"/welcome",null)},
$S:0}
B.c81.prototype={
$0(){var x=this.a
x.gR().a_(0,$.CR().gb2(),y.v).sZ(0,x.a.d)
A.ad(this.b).ac("/register?role=couple",null,y.q)},
$S:0}
B.c82.prototype={
$0(){var x=this.a
x.gR().a_(0,$.CR().gb2(),y.v).sZ(0,x.a.d)
A.ad(this.b).ac("/login",null,y.q)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Ez,A.dF)
x(B.aIK,A.dB)
x(B.c85,A.bx)
w(A.bS,[B.c7Y,B.c7Z,B.c8_,B.c83,B.c80,B.c81,B.c82])
x(B.c84,A.cI)})()
A.bF(b.typeUniverse,JSON.parse('{"Ez":{"I":[],"e":[],"f":[]},"aIK":{"a2":["Ez"]}}'))
var y=(function rtii(){var x=A.B
return{e:x("cG"),u:x("r<e>"),i:x("t<@>"),y:x("a4<c,@>"),v:x("AS"),w:x("c"),b:x("@"),q:x("M?"),s:x("+inviterName,names,valid(c?,c,C)?"),r:x("~")}})();(function constants(){D.c0Z=new A.O(!0,C.y,null,null,null,null,17,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cfw=new A.F("O QUE ISTO SIGNIFICA",null,E.a9X,null,null,null,null,null,null,null)})()};
(a=>{a["L94q3oJ7x7J871xnsDFjTfvfkwY="]=a.current})($__dart_deferred_initializers__);