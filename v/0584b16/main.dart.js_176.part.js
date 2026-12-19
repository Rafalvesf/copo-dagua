((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
dx8(d){return new A.Fg(d,null)},
Fg:function Fg(d,e){this.d=d
this.a=e},
aLm:function aLm(){var _=this
_.x=_.w=null
_.y=!1
_.d=$
_.c=_.a=null},
chU:function chU(d){this.a=d},
chM:function chM(d){this.a=d},
chN:function chN(d,e){this.a=d
this.b=e},
chO:function chO(d,e){this.a=d
this.b=e},
chP:function chP(d){this.a=d},
chQ:function chQ(d){this.a=d},
chR:function chR(d){this.a=d},
chS:function chS(d,e){this.a=d
this.b=e},
chT:function chT(d,e){this.a=d
this.b=e}},D,E,F
B=c[0]
C=c[2]
A=a.updateHolder(c[17],A)
D=c[337]
E=c[186]
F=c[183]
A.Fg.prototype={
P(){return new A.aLm()}}
A.aLm.prototype={
af(){this.ar()
$.aA.k4$.push(new A.chU(this))},
J2(){var x=0,w=B.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n
var $async$J2=B.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:B.tk("partner_invite_open",s.a.d.toUpperCase())
x=s.gS().a_(0,$.bc(),y.e).a!==C.iG?3:4
break
case 3:x=5
return B.d(B.aWy(s.a.d),$async$J2)
case 5:x=1
break
case 4:s.p(new A.chM(s))
u=7
x=10
return B.d(B.alH(s.a.d),$async$J2)
case 10:r=e
if(s.c==null){x=1
break}s.p(new A.chN(s,r))
u=2
x=9
break
case 7:u=6
n=t.pop()
o=B.a9(n)
if(o instanceof B.a6s){q=o
if(s.c==null){x=1
break}s.p(new A.chO(s,q))}else throw n
x=9
break
case 6:x=2
break
case 9:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$J2,w)},
ganh(){var x=this.gS().a_(0,$.bc(),y.e).b
switch(x==null?null:x.e){case C.dn:x="/home"
break
case C.dp:x="/partner-home"
break
default:x="/eventos"
break}return x},
t(d){var x,w,v,u,t=this,s=null,r="Continuar",q=t.gS().F($.bc(),y.e),p=t.w
if(q.a!==C.iG){x=B.a([new B.fZ("Criar conta",new A.chP(d),!1,s),new B.an(B.cT(E.II,s,s,new A.chQ(d),s,s),s)],y.l)
x.push(new B.an(B.cT(D.aaR,s,s,new A.chR(d),s,s),s))
w=B.tT(x,s,s,"Organiza o teu evento na \xc0 Nossa!: or\xe7amento, convidados, contratos e pagamentos seguros num s\xf3 s\xedtio. Cria conta (ou entra) e o convite fica ligado a ti. Contas novas t\xeam 50 % de desconto na taxa de servi\xe7o da primeira transa\xe7\xe3o.",C.Gj,"Foste convidado para a \xc0 Nossa!")}else{if(!t.y)x=p==null&&t.x==null
else x=!0
if(x)w=C.kA
else{x=t.x
if(x!=null)w=B.tT(B.a([new B.fZ(r,new A.chS(t,d),!1,s)],y.l),s,s,x,C.ox,"N\xe3o deu para abrir o convite")
else{x=p.c
v=p.b
u=x?"Convite de "+v:"J\xe1 est\xe1s ligado a "+v
if(!p.d)x=x?v+" convidou-te para a \xc0 Nossa!. Tens 50 % de desconto na taxa de servi\xe7o da tua primeira transa\xe7\xe3o.":"Este convite j\xe1 n\xe3o conta para ti, mas podes usar a app normalmente."
else x=x?v+" convidou-te para a \xc0 Nossa!. Faz as reservas e os pagamentos com eles pela app: fica tudo com contrato, recibo e pagamento protegido.":"J\xe1 tinhas falado com "+v+" pela app \u2014 continua tudo como estava."
w=B.tT(B.a([new B.fZ(r,new A.chT(t,d),!1,s)],y.l),s,s,x,C.a1d,u)}}}return B.cN(s,C.bA,B.bF(!0,new B.Q(C.ic,B.bX(w,s,s),s),s,C.Z,!0),!0,s)}}
var z=a.updateTypes([])
A.chU.prototype={
$1(d){return this.a.J2()},
$S:5}
A.chM.prototype={
$0(){return this.a.y=!0},
$S:0}
A.chN.prototype={
$0(){var x=this.a
x.y=!1
x.w=this.b},
$S:0}
A.chO.prototype={
$0(){var x=this.a
x.y=!1
x.x=this.b.geT(0)},
$S:0}
A.chP.prototype={
$0(){return B.ae(this.a).ad("/comecar",null,y.a)},
$S:0}
A.chQ.prototype={
$0(){return B.ae(this.a).ad("/login",null,y.a)},
$S:0}
A.chR.prototype={
$0(){return F.a_V(this.a,null)},
$S:0}
A.chS.prototype={
$0(){var x=this.a.ganh()
return B.ae(this.b).bQ(0,x,null)},
$S:0}
A.chT.prototype={
$0(){var x=this.a.ganh()
return B.ae(this.b).bQ(0,x,null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.Fg,B.dH)
x(A.aLm,B.dC)
x(A.chU,B.bw)
w(B.bR,[A.chM,A.chN,A.chO,A.chP,A.chQ,A.chR,A.chS,A.chT])})()
B.bG(b.typeUniverse,JSON.parse('{"Fg":{"I":[],"e":[],"f":[]},"aLm":{"a_":["Fg"]}}'))
var y={e:B.C("cI"),l:B.C("r<e>"),a:B.C("M?"),f:B.C("~")}};
(a=>{a["4Cs9XN5A2MTRAQGiU2f+TNriHBo="]=a.current})($__dart_deferred_initializers__);