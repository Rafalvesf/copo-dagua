((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dtY(d){return new B.Ey(d,null)},
Ey:function Ey(d,e){this.d=d
this.a=e},
aIX:function aIX(){var _=this
_.w=$
_.x=null
_.y=!1
_.d=$
_.c=_.a=null},
c8p:function c8p(d){this.a=d},
c8h:function c8h(d){this.a=d},
c8i:function c8i(d){this.a=d},
c8j:function c8j(d,e){this.a=d
this.b=e},
c8n:function c8n(d){this.a=d},
c8o:function c8o(d){this.a=d},
c8k:function c8k(d){this.a=d},
c8l:function c8l(d,e){this.a=d
this.b=e},
c8m:function c8m(d,e){this.a=d
this.b=e},
cJH(d){var x=0,w=A.n(y.s),v,u,t,s,r,q,p,o,n,m
var $async$cJH=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:n=$.P().b
n===$&&A.b()
u=y.b
m=y.i
x=3
return A.d(n.aE("get_partner_invite",A.R(["p_token",d],y.w,u),u),$async$cJH)
case 3:t=m.a(f)
n=J.a6(t)
if(n.gY(t)){v=null
x=1
break}s=y.y.a(n.gJ(t))
n=J.a6(s)
r=A.w(n.h(s,"partner_name_1"))
if(r==null)r=""
q=A.w(n.h(s,"partner_name_2"))
u=A.w(n.h(s,"inviter_name"))
p=u==null?null:C.f.B(u)
u=q==null||q.length===0?r:r+" & "+q
o=p==null||p.length===0?null:p
n=A.dU(n.h(s,"valid"))
v=new A.aNv(o,u,n===!0)
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$cJH,w)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[8],B)
D=c[186]
E=c[188]
F=c[187]
B.Ey.prototype={
P(){return new B.aIX()}}
B.aIX.prototype={
ae(){this.aq()
$.aA.k4$.push(new B.c8p(this))},
Sy(){var x=0,w=A.n(y.r),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Sy=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.y){x=1
break}q=s.gS()
p=q.a1(0,$.bc(),y.e)
if(p.a!==C.iy){q.a1(0,$.CN().gb2(),y.v).sZ(0,s.a.d)
x=1
break}o=p.b
if((o==null?null:o.e)===C.dq){s.p(new B.c8h(s))
x=1
break}s.p(new B.c8i(s))
u=4
x=7
return A.d(A.aVf(s.a.d),$async$Sy)
case 7:q.ak($.cq())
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
break}s.p(new B.c8j(s,r))
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Sy,w)},
t(d){var x,w,v,u=this,t=null
if(u.gS().G($.bc(),y.e).a===C.iy){x=u.x
x=x==null?C.kv:A.tP(A.a([new A.h_("Voltar",new B.c8n(d),!1,t)],y.u),t,t,x,C.oo,"N\xe3o deu para entrar")}else{w=u.w
if(w===$){v=B.cJH(u.a.d)
u.w!==$&&A.b1()
u.w=v
w=v}x=A.b8y(new B.c8o(u),w,y.s)}return A.cO(t,C.bz,A.bF(!0,new A.S(C.i7,A.bY(x,t,t),t),t,C.Y,!0),!0,t)}}
var z=a.updateTypes([])
B.c8p.prototype={
$1(d){return this.a.Sy()},
$S:5}
B.c8h.prototype={
$0(){return this.a.x="Entra com a tua conta pessoal para organizar \u2014 a conta de parceiro \xe9 para o teu neg\xf3cio."},
$S:0}
B.c8i.prototype={
$0(){return this.a.y=!0},
$S:0}
B.c8j.prototype={
$0(){var x,w,v=this.a
v.y=!1
x=this.b
w=x instanceof A.cP
if(w&&x.b==="P0002")x="Este link de convite n\xe3o \xe9 v\xe1lido."
else if(w&&x.b==="P0007")x="Este convite j\xe1 foi usado."
else x=w&&x.b==="P0008"?"Este convite expirou \u2014 pede um novo link.":"N\xe3o foi poss\xedvel aceitar o convite. Tenta novamente."
v.x=x},
$S:0}
B.c8n.prototype={
$0(){return A.ae(this.a).bQ(0,"/home",null)},
$S:0}
B.c8o.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
if(e.a!==C.ng)return C.kv
x=e.b
if(x==null||!x.c)return A.tP(A.a([new A.h_("Ir para o in\xedcio",new B.c8k(d),!1,q)],y.u),q,q,"Pode j\xe1 ter sido usado ou quem te convidou criou um novo. Pede-lhe um link novo para organizarem juntos.",C.oo,"Este convite j\xe1 n\xe3o \xe9 v\xe1lido")
w=x.b
v=x.a
u=v==null
t=!u?v+" convidou-te para organizarem o evento juntos.":"Convidam-te para organizar o evento com eles."
s=A.a2(22)
r=y.u
s=A.z(q,A.x(A.a([D.cfd,C.M,A.h("Ficas com acesso ao evento para ajudarem a organizar, lado a lado. "+(u?"Quem te convidou":v)+" escolhe o que podes fazer.",q,q,q,q,D.c0D,q,q)],r),C.G,C.h,C.l),C.r,q,q,new A.Q(C.t,q,q,s,C.cI,q,C.z),q,q,q,C.cn,q,q,q)
v=this.a
return A.tP(A.a([new A.h_("Criar conta",new B.c8l(v,d),!1,q),new A.am(A.ht(F.IA,new B.c8m(v,d),q),q)],r),s,"CONVITE PARA ORGANIZAR",t,C.a1a,w)},
$S:1487}
B.c8k.prototype={
$0(){return A.ae(this.a).bQ(0,"/welcome",null)},
$S:0}
B.c8l.prototype={
$0(){var x=this.a
x.gS().a1(0,$.CN().gb2(),y.v).sZ(0,x.a.d)
A.ae(this.b).ag("/register?role=couple",null,y.q)},
$S:0}
B.c8m.prototype={
$0(){var x=this.a
x.gS().a1(0,$.CN().gb2(),y.v).sZ(0,x.a.d)
A.ae(this.b).ag("/login",null,y.q)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Ey,A.dF)
x(B.aIX,A.dA)
x(B.c8p,A.bt)
w(A.bU,[B.c8h,B.c8i,B.c8j,B.c8n,B.c8k,B.c8l,B.c8m])
x(B.c8o,A.cJ)})()
A.bD(b.typeUniverse,JSON.parse('{"Ey":{"H":[],"e":[],"f":[]},"aIX":{"a0":["Ey"]}}'))
var y=(function rtii(){var x=A.B
return{e:x("cH"),u:x("r<e>"),i:x("t<@>"),y:x("a4<c,@>"),v:x("AS"),w:x("c"),b:x("@"),q:x("M?"),s:x("+inviterName,names,valid(c?,c,C)?"),r:x("~")}})();(function constants(){D.c0D=new A.O(!0,C.x,null,null,null,null,17,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cfd=new A.F("O QUE ISTO SIGNIFICA",null,E.aa8,null,null,null,null,null,null,null)})()};
(a=>{a["haGzYQCirN+RbMZ41Erj2ygatug="]=a.current})($__dart_deferred_initializers__);