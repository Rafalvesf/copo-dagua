((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
dyK(d){return new A.Fd(d,null)},
Fd:function Fd(d,e){this.d=d
this.a=e},
aLn:function aLn(){var _=this
_.x=_.w=null
_.y=!1
_.d=$
_.c=_.a=null},
ciF:function ciF(d){this.a=d},
cix:function cix(d){this.a=d},
ciy:function ciy(d,e){this.a=d
this.b=e},
ciz:function ciz(d,e){this.a=d
this.b=e},
ciA:function ciA(d){this.a=d},
ciB:function ciB(d){this.a=d},
ciC:function ciC(d){this.a=d},
ciD:function ciD(d,e){this.a=d
this.b=e},
ciE:function ciE(d,e){this.a=d
this.b=e}},D,E,F
B=c[0]
C=c[2]
A=a.updateHolder(c[17],A)
D=c[321]
E=c[184]
F=c[180]
A.Fd.prototype={
R(){return new A.aLn()}}
A.aLn.prototype={
ag(){this.av()
$.az.k4$.push(new A.ciF(this))},
JB(){var x=0,w=B.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n
var $async$JB=B.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:B.tf("partner_invite_open",s.a.d.toUpperCase())
x=s.gP().a_(0,$.be(),y.e).a!==C.iL?3:4
break
case 3:x=5
return B.d(B.aWL(s.a.d),$async$JB)
case 5:x=1
break
case 4:s.p(new A.cix(s))
u=7
x=10
return B.d(B.alM(s.a.d),$async$JB)
case 10:r=e
if(s.c==null){x=1
break}s.p(new A.ciy(s,r))
u=2
x=9
break
case 7:u=6
n=t.pop()
o=B.a9(n)
if(o instanceof B.a6r){q=o
if(s.c==null){x=1
break}s.p(new A.ciz(s,q))}else throw n
x=9
break
case 6:x=2
break
case 9:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$JB,w)},
ganY(){var x=this.gP().a_(0,$.be(),y.e).b
switch(x==null?null:x.e){case C.dx:x="/home"
break
case C.dy:x="/partner-home"
break
default:x="/eventos"
break}return x},
t(d){var x,w,v,u,t=this,s=null,r="Continuar",q=t.gP().F($.be(),y.e),p=t.w
if(q.a!==C.iL){x=B.a([new B.fK("Criar conta",new A.ciA(d),!1,s),new B.ao(B.cU(E.IT,s,s,new A.ciB(d),s,s),s)],y.l)
x.push(new B.ao(B.cU(D.ab9,s,s,new A.ciC(d),s,s),s))
w=B.tQ(x,s,s,"Organiza o teu evento na \xc0 Nossa!: or\xe7amento, convidados, contratos e pagamentos seguros num s\xf3 s\xedtio. Cria conta (ou entra) e o convite fica ligado a ti. Contas novas t\xeam 50 % de desconto na taxa de servi\xe7o da primeira transa\xe7\xe3o.",C.Gl,"Foste convidado para a \xc0 Nossa!")}else{if(!t.y)x=p==null&&t.x==null
else x=!0
if(x)w=C.kG
else{x=t.x
if(x!=null)w=B.tQ(B.a([new B.fK(r,new A.ciD(t,d),!1,s)],y.l),s,s,x,C.oI,"N\xe3o deu para abrir o convite")
else{x=p.c
v=p.b
u=x?"Convite de "+v:"J\xe1 est\xe1s ligado a "+v
if(!p.d)x=x?v+" convidou-te para a \xc0 Nossa!. Tens 50 % de desconto na taxa de servi\xe7o da tua primeira transa\xe7\xe3o.":"Este convite j\xe1 n\xe3o conta para ti, mas podes usar a app normalmente."
else x=x?v+" convidou-te para a \xc0 Nossa!. Faz as reservas e os pagamentos com eles pela app: fica tudo com contrato, recibo e pagamento protegido.":"J\xe1 tinhas falado com "+v+" pela app \u2014 continua tudo como estava."
w=B.tQ(B.a([new B.fK(r,new A.ciE(t,d),!1,s)],y.l),s,s,x,C.a1w,u)}}}return B.cT(s,C.bv,B.bG(!0,new B.N(C.im,B.ca(w,s,s),s),s,C.a_,!0),!0,s)}}
var z=a.updateTypes([])
A.ciF.prototype={
$1(d){return this.a.JB()},
$S:4}
A.cix.prototype={
$0(){return this.a.y=!0},
$S:0}
A.ciy.prototype={
$0(){var x=this.a
x.y=!1
x.w=this.b},
$S:0}
A.ciz.prototype={
$0(){var x=this.a
x.y=!1
x.x=this.b.geX(0)},
$S:0}
A.ciA.prototype={
$0(){return B.ac(this.a).ad("/comecar",null,y.a)},
$S:0}
A.ciB.prototype={
$0(){return B.ac(this.a).ad("/login",null,y.a)},
$S:0}
A.ciC.prototype={
$0(){return F.a_W(this.a,null)},
$S:0}
A.ciD.prototype={
$0(){var x=this.a.ganY()
return B.ac(this.b).bQ(0,x,null)},
$S:0}
A.ciE.prototype={
$0(){var x=this.a.ganY()
return B.ac(this.b).bQ(0,x,null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.Fd,B.dJ)
x(A.aLn,B.dE)
x(A.ciF,B.bE)
w(B.bY,[A.cix,A.ciy,A.ciz,A.ciA,A.ciB,A.ciC,A.ciD,A.ciE])})()
B.bI(b.typeUniverse,JSON.parse('{"Fd":{"J":[],"e":[],"f":[]},"aLn":{"a2":["Fd"]}}'))
var y={e:B.D("cJ"),l:B.D("r<e>"),a:B.D("P?"),f:B.D("~")}};
(a=>{a["xsLkwqnsPM1UqlOi3Uval9dTq80="]=a.current})($__dart_deferred_initializers__);