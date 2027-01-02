((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dJb(d){return new B.Fv(d,null)},
Fv:function Fv(d,e){this.d=d
this.a=e},
aLo:function aLo(){var _=this
_.w=$
_.x=null
_.y=!1
_.d=$
_.c=_.a=null},
cdr:function cdr(d){this.a=d},
cdj:function cdj(d){this.a=d},
cdk:function cdk(d){this.a=d},
cdl:function cdl(d,e){this.a=d
this.b=e},
cdp:function cdp(d){this.a=d},
cdq:function cdq(d){this.a=d},
cdm:function cdm(d){this.a=d},
cdn:function cdn(d,e){this.a=d
this.b=e},
cdo:function cdo(d,e){this.a=d
this.b=e},
cXc(d){var x=0,w=A.m(y.s),v,u,t,s,r,q,p,o,n,m
var $async$cXc=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:n=$.M().b
n===$&&A.b()
u=y.b
m=y.i
x=3
return A.d(n.az("get_partner_invite",A.U(["p_token",d],y.w,u),u),$async$cXc)
case 3:t=m.a(f)
n=J.a6(t)
if(n.ga1(t)){v=null
x=1
break}s=y.y.a(n.gI(t))
n=J.a6(s)
r=A.x(n.h(s,"partner_name_1"))
if(r==null)r=""
q=A.x(n.h(s,"partner_name_2"))
u=A.x(n.h(s,"inviter_name"))
p=u==null?null:C.f.C(u)
u=q==null||q.length===0?r:r+" & "+q
o=p==null||p.length===0?null:p
n=A.dG(n.h(s,"valid"))
v=new A.aQb(o,u,n===!0)
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$cXc,w)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[8],B)
D=c[221]
E=c[223]
F=c[222]
B.Fv.prototype={
R(){return new B.aLo()}}
B.aLo.prototype={
aa(){this.am()
$.aC.ry$.push(new B.cdr(this))},
Ub(){var x=0,w=A.m(y.r),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Ub=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.y){x=1
break}q=s.gO()
p=q.Y(0,$.b8(),y.e)
if(p.a!==C.j8){q.Y(0,$.DU().gaW(),y.v).sa3(0,s.a.d)
x=1
break}o=p.b
if((o==null?null:o.e)===C.dy){s.m(new B.cdj(s))
x=1
break}s.m(new B.cdk(s))
u=4
x=7
return A.d(A.aYf(s.a.d),$async$Ub)
case 7:q.a9($.cI())
q=s.c
if(q==null){x=1
break}A.aa(q).bK(0,"/evento",null)
u=2
x=6
break
case 4:u=3
m=t.pop()
r=A.af(m)
if(s.c==null){x=1
break}s.m(new B.cdl(s,r))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Ub,w)},
t(d){var x,w,v,u=this,t=null
if(u.gO().E($.b8(),y.e).a===C.j8){x=u.x
x=x==null?C.k1:A.uu(A.a([new A.fI("Voltar",new B.cdp(d),!1,t)],y.u),t,t,x,C.pq,"N\xe3o deu para entrar")}else{w=u.w
if(w===$){v=B.cXc(u.a.d)
u.w!==$&&A.aQ()
u.w=v
w=v}x=A.auw(new B.cdq(u),w,y.s)}return A.cu(t,C.bu,A.bL(!0,new A.H(C.jo,A.bX(x,t,t),t),t,C.a5,!0),!0,t)}}
var z=a.updateTypes([])
B.cdr.prototype={
$1(d){return this.a.Ub()},
$S:5}
B.cdj.prototype={
$0(){return this.a.x="Entra com a tua conta pessoal para organizar \u2014 a conta de parceiro \xe9 para o teu neg\xf3cio."},
$S:0}
B.cdk.prototype={
$0(){return this.a.y=!0},
$S:0}
B.cdl.prototype={
$0(){var x,w,v=this.a
v.y=!1
x=this.b
w=x instanceof A.cK
if(w&&x.b==="P0002")x="Este link de convite n\xe3o \xe9 v\xe1lido."
else if(w&&x.b==="P0007")x="Este convite j\xe1 foi usado."
else x=w&&x.b==="P0008"?"Este convite expirou \u2014 pede um novo link.":"N\xe3o foi poss\xedvel aceitar o convite. Tenta novamente."
v.x=x},
$S:0}
B.cdp.prototype={
$0(){return A.aa(this.a).bK(0,"/home",null)},
$S:0}
B.cdq.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
if(e.a!==C.og)return C.k1
x=e.b
if(x==null||!x.c)return A.uu(A.a([new A.fI("Ir para o in\xedcio",new B.cdm(d),!1,q)],y.u),q,q,"Pode j\xe1 ter sido usado ou quem te convidou criou um novo. Pede-lhe um link novo para organizarem juntos.",C.pq,"Este convite j\xe1 n\xe3o \xe9 v\xe1lido")
w=x.b
v=x.a
u=v==null
t=!u?v+" convidou-te para organizarem o evento juntos.":"Convidam-te para organizar o evento com eles."
s=A.V(22)
r=y.u
s=A.t(q,A.u(A.a([D.cnp,C.O,A.f("Ficas com acesso ao evento para ajudarem a organizar, lado a lado. "+(u?"Quem te convidou":v)+" escolhe o que podes fazer.",q,q,q,q,q,D.c6M,q,q)],r),C.A,q,C.h,C.i),C.m,q,q,new A.J(C.u,q,q,s,C.d6,q,C.y),q,q,q,C.de,q,q,q)
v=this.a
return A.uu(A.a([new A.fI("Criar conta",new B.cdn(v,d),!1,q),new A.ao(A.fp(F.Kb,new B.cdo(v,d),q),q)],r),s,"CONVITE PARA ORGANIZAR",t,C.a3a,w)},
$S:1515}
B.cdm.prototype={
$0(){return A.aa(this.a).bK(0,"/welcome",null)},
$S:0}
B.cdn.prototype={
$0(){var x=this.a
x.gO().Y(0,$.DU().gaW(),y.v).sa3(0,x.a.d)
A.aa(this.b).ae("/register?role=couple",null,y.q)},
$S:0}
B.cdo.prototype={
$0(){var x=this.a
x.gO().Y(0,$.DU().gaW(),y.v).sa3(0,x.a.d)
A.aa(this.b).ae("/login",null,y.q)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Fv,A.dC)
x(B.aLo,A.dx)
x(B.cdr,A.bo)
w(A.bN,[B.cdj,B.cdk,B.cdl,B.cdp,B.cdm,B.cdn,B.cdo])
x(B.cdq,A.cf)})()
A.bp(b.typeUniverse,JSON.parse('{"Fv":{"I":[],"e":[]},"aLo":{"a_":["Fv"]}}'))
var y=(function rtii(){var x=A.A
return{e:x("cG"),u:x("o<e>"),i:x("r<@>"),y:x("a4<c,@>"),v:x("BT"),w:x("c"),b:x("@"),q:x("R?"),s:x("+inviterName,names,valid(c?,c,B)?"),r:x("~")}})();(function constants(){D.c6M=new A.N(!0,C.z,null,null,null,null,17,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cnp=new A.z("O QUE ISTO SIGNIFICA",null,E.ac1,null,null,null,null,null,null,null)})()};
(a=>{a["4LUMLFaGil2gajpREXvnz7cak98="]=a.current})($__dart_deferred_initializers__);