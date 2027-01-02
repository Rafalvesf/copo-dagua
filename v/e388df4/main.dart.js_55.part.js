((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dxn(d){return new B.EB(d,null)},
EB:function EB(d,e){this.d=d
this.a=e},
aJr:function aJr(){var _=this
_.w=$
_.x=null
_.y=!1
_.d=$
_.c=_.a=null},
c9x:function c9x(d){this.a=d},
c9p:function c9p(d){this.a=d},
c9q:function c9q(d){this.a=d},
c9r:function c9r(d,e){this.a=d
this.b=e},
c9v:function c9v(d){this.a=d},
c9w:function c9w(d){this.a=d},
c9s:function c9s(d){this.a=d},
c9t:function c9t(d,e){this.a=d
this.b=e},
c9u:function c9u(d,e){this.a=d
this.b=e},
cMq(d){var x=0,w=A.n(y.s),v,u,t,s,r,q,p,o,n,m
var $async$cMq=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=$.Q().b
n===$&&A.b()
u=y.b
m=y.i
x=3
return A.d(n.aF("get_partner_invite",A.R(["p_token",d],y.w,u),u),$async$cMq)
case 3:t=m.a(f)
n=J.a7(t)
if(n.gY(t)){v=null
x=1
break}s=y.y.a(n.gI(t))
n=J.a7(s)
r=A.x(n.h(s,"partner_name_1"))
if(r==null)r=""
q=A.x(n.h(s,"partner_name_2"))
u=A.x(n.h(s,"inviter_name"))
p=u==null?null:C.f.B(u)
u=q==null||q.length===0?r:r+" & "+q
o=p==null||p.length===0?null:p
n=A.dO(n.h(s,"valid"))
v=new A.aO3(o,u,n===!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cMq,w)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[8],B)
D=c[184]
E=c[186]
F=c[185]
B.EB.prototype={
P(){return new B.aJr()}}
B.aJr.prototype={
ah(){this.av()
$.az.k4$.push(new B.c9x(this))},
T7(){var x=0,w=A.n(y.r),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$T7=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.y){x=1
break}q=s.gR()
p=q.a0(0,$.be(),y.e)
if(p.a!==C.iL){q.a0(0,$.D_().gb2(),y.v).sa2(0,s.a.d)
x=1
break}o=p.b
if((o==null?null:o.e)===C.di){s.p(new B.c9p(s))
x=1
break}s.p(new B.c9q(s))
u=4
x=7
return A.d(A.aVX(s.a.d),$async$T7)
case 7:q.aj($.cB())
q=s.c
if(q==null){x=1
break}A.ac(q).bQ(0,"/evento",null)
u=2
x=6
break
case 4:u=3
m=t.pop()
r=A.a9(m)
if(s.c==null){x=1
break}s.p(new B.c9r(s,r))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$T7,w)},
t(d){var x,w,v,u=this,t=null
if(u.gR().F($.be(),y.e).a===C.iL){x=u.x
x=x==null?C.kG:A.tS(A.a([new A.fK("Voltar",new B.c9v(d),!1,t)],y.u),t,t,x,C.oJ,"N\xe3o deu para entrar")}else{w=u.w
if(w===$){v=B.cMq(u.a.d)
u.w!==$&&A.b_()
u.w=v
w=v}x=A.asj(new B.c9w(u),w,y.s)}return A.cT(t,C.bw,A.bG(!0,new A.P(C.io,A.c9(x,t,t),t),t,C.a_,!0),!0,t)}}
var z=a.updateTypes([])
B.c9x.prototype={
$1(d){return this.a.T7()},
$S:4}
B.c9p.prototype={
$0(){return this.a.x="Entra com a tua conta pessoal para organizar \u2014 a conta de parceiro \xe9 para o teu neg\xf3cio."},
$S:0}
B.c9q.prototype={
$0(){return this.a.y=!0},
$S:0}
B.c9r.prototype={
$0(){var x,w,v=this.a
v.y=!1
x=this.b
w=x instanceof A.cP
if(w&&x.b==="P0002")x="Este link de convite n\xe3o \xe9 v\xe1lido."
else if(w&&x.b==="P0007")x="Este convite j\xe1 foi usado."
else x=w&&x.b==="P0008"?"Este convite expirou \u2014 pede um novo link.":"N\xe3o foi poss\xedvel aceitar o convite. Tenta novamente."
v.x=x},
$S:0}
B.c9v.prototype={
$0(){return A.ac(this.a).bQ(0,"/home",null)},
$S:0}
B.c9w.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
if(e.a!==C.nG)return C.kG
x=e.b
if(x==null||!x.c)return A.tS(A.a([new A.fK("Ir para o in\xedcio",new B.c9s(d),!1,q)],y.u),q,q,"Pode j\xe1 ter sido usado ou quem te convidou criou um novo. Pede-lhe um link novo para organizarem juntos.",C.oJ,"Este convite j\xe1 n\xe3o \xe9 v\xe1lido")
w=x.b
v=x.a
u=v==null
t=!u?v+" convidou-te para organizarem o evento juntos.":"Convidam-te para organizar o evento com eles."
s=A.a5(22)
r=y.u
s=A.y(q,A.w(A.a([D.chX,C.M,A.h("Ficas com acesso ao evento para ajudarem a organizar, lado a lado. "+(u?"Quem te convidou":v)+" escolhe o que podes fazer.",q,q,q,q,D.c2U,q,q)],r),C.G,C.h,C.k),C.q,q,q,new A.S(C.t,q,q,s,C.cM,q,C.z),q,q,q,C.cp,q,q,q)
v=this.a
return A.tS(A.a([new A.fK("Criar conta",new B.c9t(v,d),!1,q),new A.ao(A.hb(F.IZ,new B.c9u(v,d),q),q)],r),s,"CONVITE PARA ORGANIZAR",t,C.a1C,w)},
$S:1513}
B.c9s.prototype={
$0(){return A.ac(this.a).bQ(0,"/welcome",null)},
$S:0}
B.c9t.prototype={
$0(){var x=this.a
x.gR().a0(0,$.D_().gb2(),y.v).sa2(0,x.a.d)
A.ac(this.b).ad("/register?role=couple",null,y.q)},
$S:0}
B.c9u.prototype={
$0(){var x=this.a
x.gR().a0(0,$.D_().gb2(),y.v).sa2(0,x.a.d)
A.ac(this.b).ad("/login",null,y.q)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.EB,A.dJ)
x(B.aJr,A.dE)
x(B.c9x,A.bE)
w(A.bU,[B.c9p,B.c9q,B.c9r,B.c9v,B.c9s,B.c9t,B.c9u])
x(B.c9w,A.cN)})()
A.bI(b.typeUniverse,JSON.parse('{"EB":{"J":[],"e":[],"f":[]},"aJr":{"a1":["EB"]}}'))
var y=(function rtii(){var x=A.C
return{e:x("cH"),u:x("r<e>"),i:x("t<@>"),y:x("a4<c,@>"),v:x("B3"),w:x("c"),b:x("@"),q:x("O?"),s:x("+inviterName,names,valid(c?,c,B)?"),r:x("~")}})();(function constants(){D.c2U=new A.N(!0,C.y,null,null,null,null,17,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.chX=new A.D("O QUE ISTO SIGNIFICA",null,E.aaG,null,null,null,null,null,null,null)})()};
(a=>{a["bP9qGL3VH+0ptDRKbY2NIqGfERM="]=a.current})($__dart_deferred_initializers__);