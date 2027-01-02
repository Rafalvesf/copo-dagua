((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dQN(d){return new B.Gb(d,null)},
Gb:function Gb(d,e){this.d=d
this.a=e},
aOi:function aOi(){var _=this
_.w=$
_.x=null
_.y=!1
_.d=$
_.c=_.a=null},
cjA:function cjA(d){this.a=d},
cjs:function cjs(d){this.a=d},
cjt:function cjt(d){this.a=d},
cju:function cju(d,e){this.a=d
this.b=e},
cjy:function cjy(d){this.a=d},
cjz:function cjz(d){this.a=d},
cjv:function cjv(d){this.a=d},
cjw:function cjw(d,e){this.a=d
this.b=e},
cjx:function cjx(d,e){this.a=d
this.b=e},
d1V(d){var x=0,w=A.n(y.s),v,u,t,s,r,q,p,o,n,m
var $async$d1V=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=$.P().b
n===$&&A.b()
u=y.b
m=y.i
x=3
return A.d(n.aF("get_partner_invite",A.U(["p_token",d],y.w,u),u),$async$d1V)
case 3:t=m.a(f)
n=J.a7(t)
if(n.ga1(t)){v=null
x=1
break}s=y.y.a(n.gI(t))
n=J.a7(s)
r=A.y(n.h(s,"partner_name_1"))
if(r==null)r=""
q=A.y(n.h(s,"partner_name_2"))
u=A.y(n.h(s,"inviter_name"))
p=u==null?null:C.f.C(u)
u=q==null||q.length===0?r:r+" & "+q
o=p==null||p.length===0?null:p
n=A.dR(n.h(s,"valid"))
v=new A.aT9(o,u,n===!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$d1V,w)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[8],B)
D=c[218]
E=c[220]
F=c[219]
B.Gb.prototype={
R(){return new B.aOi()}}
B.aOi.prototype={
ad(){this.ap()
$.aD.k4$.push(new B.cjA(this))},
V2(){var x=0,w=A.n(y.r),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$V2=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.y){x=1
break}q=s.gN()
p=q.V(0,$.bc(),y.e)
if(p.a!==C.jd){q.V(0,$.Es().gaZ(),y.v).sa3(0,s.a.d)
x=1
break}o=p.b
if((o==null?null:o.e)===C.dG){s.m(new B.cjs(s))
x=1
break}s.m(new B.cjt(s))
u=4
x=7
return A.d(A.b0i(s.a.d),$async$V2)
case 7:q.ab($.cI())
q=s.c
if(q==null){x=1
break}A.ac(q).bS(0,"/evento",null)
u=2
x=6
break
case 4:u=3
m=t.pop()
r=A.aa(m)
if(s.c==null){x=1
break}s.m(new B.cju(s,r))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$V2,w)},
t(d){var x,w,v,u=this,t=null
if(u.gN().E($.bc(),y.e).a===C.jd){x=u.x
x=x==null?C.k7:A.uR(A.a([new A.fN("Voltar",new B.cjy(d),!1,t)],y.u),t,t,x,C.pC,"N\xe3o deu para entrar")}else{w=u.w
if(w===$){v=B.d1V(u.a.d)
u.w!==$&&A.b_()
u.w=v
w=v}x=A.awA(new B.cjz(u),w,y.s)}return A.cw(t,C.bs,A.bM(!0,new A.I(C.jr,A.c0(x,t,t),t),t,C.a4,!0),!0,t)}}
var z=a.updateTypes([])
B.cjA.prototype={
$1(d){return this.a.V2()},
$S:6}
B.cjs.prototype={
$0(){return this.a.x="Entra com a tua conta pessoal para organizar \u2014 a conta de parceiro \xe9 para o teu neg\xf3cio."},
$S:0}
B.cjt.prototype={
$0(){return this.a.y=!0},
$S:0}
B.cju.prototype={
$0(){var x,w,v=this.a
v.y=!1
x=this.b
w=x instanceof A.cM
if(w&&x.b==="P0002")x="Este link de convite n\xe3o \xe9 v\xe1lido."
else if(w&&x.b==="P0007")x="Este convite j\xe1 foi usado."
else x=w&&x.b==="P0008"?"Este convite expirou \u2014 pede um novo link.":"N\xe3o foi poss\xedvel aceitar o convite. Tenta novamente."
v.x=x},
$S:0}
B.cjy.prototype={
$0(){return A.ac(this.a).bS(0,"/home",null)},
$S:0}
B.cjz.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
if(e.a!==C.op)return C.k7
x=e.b
if(x==null||!x.c)return A.uR(A.a([new A.fN("Ir para o in\xedcio",new B.cjv(d),!1,q)],y.u),q,q,"Pode j\xe1 ter sido usado ou quem te convidou criou um novo. Pede-lhe um link novo para organizarem juntos.",C.pC,"Este convite j\xe1 n\xe3o \xe9 v\xe1lido")
w=x.b
v=x.a
u=v==null
t=!u?v+" convidou-te para organizarem o evento juntos.":"Convidam-te para organizar o evento com eles."
s=A.X(22)
r=y.u
s=A.v(q,A.x(A.a([D.coa,C.N,A.f("Ficas com acesso ao evento para ajudarem a organizar, lado a lado. "+(u?"Quem te convidou":v)+" escolhe o que podes fazer.",q,q,q,q,D.c7G,q,q)],r),C.A,C.h,C.i),C.m,q,q,new A.L(C.u,q,q,s,C.d1,q,C.x),q,q,q,C.dh,q,q,q)
v=this.a
return A.uR(A.a([new A.fN("Criar conta",new B.cjw(v,d),!1,q),new A.aq(A.fF(F.KA,new B.cjx(v,d),q),q)],r),s,"CONVITE PARA ORGANIZAR",t,C.a3C,w)},
$S:1583}
B.cjv.prototype={
$0(){return A.ac(this.a).bS(0,"/welcome",null)},
$S:0}
B.cjw.prototype={
$0(){var x=this.a
x.gN().V(0,$.Es().gaZ(),y.v).sa3(0,x.a.d)
A.ac(this.b).ag("/register?role=couple",null,y.q)},
$S:0}
B.cjx.prototype={
$0(){var x=this.a
x.gN().V(0,$.Es().gaZ(),y.v).sa3(0,x.a.d)
A.ac(this.b).ag("/login",null,y.q)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Gb,A.dF)
x(B.aOi,A.dB)
x(B.cjA,A.bu)
w(A.bN,[B.cjs,B.cjt,B.cju,B.cjy,B.cjv,B.cjw,B.cjx])
x(B.cjz,A.cj)})()
A.bw(b.typeUniverse,JSON.parse('{"Gb":{"K":[],"e":[],"h":[]},"aOi":{"a0":["Gb"]}}'))
var y=(function rtii(){var x=A.B
return{e:x("cJ"),u:x("p<e>"),i:x("r<@>"),y:x("a2<c,@>"),v:x("Cr"),w:x("c"),b:x("@"),q:x("O?"),s:x("+inviterName,names,valid(c?,c,C)?"),r:x("~")}})();(function constants(){D.c7G=new A.Q(!0,C.z,null,null,null,null,17,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.coa=new A.A("O QUE ISTO SIGNIFICA",null,E.acz,null,null,null,null,null,null,null)})()};
(a=>{a["LfrHYJXew/B7lIPLN8AxNKUqlL0="]=a.current})($__dart_deferred_initializers__);