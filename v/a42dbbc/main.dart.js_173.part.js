((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
dyy(d){return new A.Fd(d,null)},
Fd:function Fd(d,e){this.d=d
this.a=e},
aLk:function aLk(){var _=this
_.x=_.w=null
_.y=!1
_.d=$
_.c=_.a=null},
cix:function cix(d){this.a=d},
cip:function cip(d){this.a=d},
ciq:function ciq(d,e){this.a=d
this.b=e},
cir:function cir(d,e){this.a=d
this.b=e},
cis:function cis(d){this.a=d},
cit:function cit(d){this.a=d},
ciu:function ciu(d){this.a=d},
civ:function civ(d,e){this.a=d
this.b=e},
ciw:function ciw(d,e){this.a=d
this.b=e}},D,E,F
B=c[0]
C=c[2]
A=a.updateHolder(c[17],A)
D=c[321]
E=c[184]
F=c[180]
A.Fd.prototype={
R(){return new A.aLk()}}
A.aLk.prototype={
ag(){this.av()
$.az.k4$.push(new A.cix(this))},
JB(){var x=0,w=B.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n
var $async$JB=B.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:B.tg("partner_invite_open",s.a.d.toUpperCase())
x=s.gP().a_(0,$.be(),y.e).a!==C.iM?3:4
break
case 3:x=5
return B.d(B.aWG(s.a.d),$async$JB)
case 5:x=1
break
case 4:s.p(new A.cip(s))
u=7
x=10
return B.d(B.alJ(s.a.d),$async$JB)
case 10:r=e
if(s.c==null){x=1
break}s.p(new A.ciq(s,r))
u=2
x=9
break
case 7:u=6
n=t.pop()
o=B.a9(n)
if(o instanceof B.a6q){q=o
if(s.c==null){x=1
break}s.p(new A.cir(s,q))}else throw n
x=9
break
case 6:x=2
break
case 9:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$JB,w)},
ganW(){var x=this.gP().a_(0,$.be(),y.e).b
switch(x==null?null:x.e){case C.dx:x="/home"
break
case C.dy:x="/partner-home"
break
default:x="/eventos"
break}return x},
t(d){var x,w,v,u,t=this,s=null,r="Continuar",q=t.gP().F($.be(),y.e),p=t.w
if(q.a!==C.iM){x=B.a([new B.fK("Criar conta",new A.cis(d),!1,s),new B.ao(B.cU(E.IV,s,s,new A.cit(d),s,s),s)],y.l)
x.push(new B.ao(B.cU(D.ab9,s,s,new A.ciu(d),s,s),s))
w=B.tR(x,s,s,"Organiza o teu evento na \xc0 Nossa!: or\xe7amento, convidados, contratos e pagamentos seguros num s\xf3 s\xedtio. Cria conta (ou entra) e o convite fica ligado a ti. Contas novas t\xeam 50 % de desconto na taxa de servi\xe7o da primeira transa\xe7\xe3o.",C.Go,"Foste convidado para a \xc0 Nossa!")}else{if(!t.y)x=p==null&&t.x==null
else x=!0
if(x)w=C.kF
else{x=t.x
if(x!=null)w=B.tR(B.a([new B.fK(r,new A.civ(t,d),!1,s)],y.l),s,s,x,C.oI,"N\xe3o deu para abrir o convite")
else{x=p.c
v=p.b
u=x?"Convite de "+v:"J\xe1 est\xe1s ligado a "+v
if(!p.d)x=x?v+" convidou-te para a \xc0 Nossa!. Tens 50 % de desconto na taxa de servi\xe7o da tua primeira transa\xe7\xe3o.":"Este convite j\xe1 n\xe3o conta para ti, mas podes usar a app normalmente."
else x=x?v+" convidou-te para a \xc0 Nossa!. Faz as reservas e os pagamentos com eles pela app: fica tudo com contrato, recibo e pagamento protegido.":"J\xe1 tinhas falado com "+v+" pela app \u2014 continua tudo como estava."
w=B.tR(B.a([new B.fK(r,new A.ciw(t,d),!1,s)],y.l),s,s,x,C.a1w,u)}}}return B.cT(s,C.bv,B.bG(!0,new B.N(C.im,B.ca(w,s,s),s),s,C.Z,!0),!0,s)}}
var z=a.updateTypes([])
A.cix.prototype={
$1(d){return this.a.JB()},
$S:4}
A.cip.prototype={
$0(){return this.a.y=!0},
$S:0}
A.ciq.prototype={
$0(){var x=this.a
x.y=!1
x.w=this.b},
$S:0}
A.cir.prototype={
$0(){var x=this.a
x.y=!1
x.x=this.b.geX(0)},
$S:0}
A.cis.prototype={
$0(){return B.ac(this.a).ad("/comecar",null,y.a)},
$S:0}
A.cit.prototype={
$0(){return B.ac(this.a).ad("/login",null,y.a)},
$S:0}
A.ciu.prototype={
$0(){return F.a_X(this.a,null)},
$S:0}
A.civ.prototype={
$0(){var x=this.a.ganW()
return B.ac(this.b).bQ(0,x,null)},
$S:0}
A.ciw.prototype={
$0(){var x=this.a.ganW()
return B.ac(this.b).bQ(0,x,null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.Fd,B.dJ)
x(A.aLk,B.dE)
x(A.cix,B.bE)
w(B.bY,[A.cip,A.ciq,A.cir,A.cis,A.cit,A.ciu,A.civ,A.ciw])})()
B.bI(b.typeUniverse,JSON.parse('{"Fd":{"J":[],"e":[],"f":[]},"aLk":{"a2":["Fd"]}}'))
var y={e:B.D("cJ"),l:B.D("r<e>"),a:B.D("P?"),f:B.D("~")}};
(a=>{a["4ThHsZvyt+KMKfl0InOu+Rl+Akk="]=a.current})($__dart_deferred_initializers__);