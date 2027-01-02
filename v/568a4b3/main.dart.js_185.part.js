((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
dUk(d){return new A.GW(d,null)},
GW:function GW(d,e){this.d=d
this.a=e},
aQI:function aQI(){var _=this
_.x=_.w=null
_.y=!1
_.d=$
_.c=_.a=null},
cvD:function cvD(d){this.a=d},
cvv:function cvv(d){this.a=d},
cvw:function cvw(d,e){this.a=d
this.b=e},
cvx:function cvx(d,e){this.a=d
this.b=e},
cvy:function cvy(d){this.a=d},
cvz:function cvz(d){this.a=d},
cvA:function cvA(d){this.a=d},
cvB:function cvB(d,e){this.a=d
this.b=e},
cvC:function cvC(d,e){this.a=d
this.b=e}},D,E,F
B=c[0]
C=c[2]
A=a.updateHolder(c[18],A)
D=c[379]
E=c[222]
F=c[214]
A.GW.prototype={
P(){return new A.aQI()}}
A.aQI.prototype={
ac(){this.an()
$.aD.k4$.push(new A.cvD(this))},
L4(){var x=0,w=B.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n
var $async$L4=B.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:B.wo("partner_invite_open",s.a.d.toUpperCase())
x=s.gN().X(0,$.bb(),y.e).a!==C.je?3:4
break
case 3:x=5
return B.d(B.b1J(s.a.d),$async$L4)
case 5:x=1
break
case 4:s.m(new A.cvv(s))
u=7
x=10
return B.d(B.aq1(s.a.d),$async$L4)
case 10:r=e
if(s.c==null){x=1
break}s.m(new A.cvw(s,r))
u=2
x=9
break
case 7:u=6
n=t.pop()
o=B.aa(n)
if(o instanceof B.a9s){q=o
if(s.c==null){x=1
break}s.m(new A.cvx(s,q))}else throw n
x=9
break
case 6:x=2
break
case 9:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$L4,w)},
garR(){var x=this.gN().X(0,$.bb(),y.e).b
switch(x==null?null:x.e){case C.dP:x="/home"
break
case C.dE:x="/partner-home"
break
default:x="/eventos"
break}return x},
t(d){var x,w,v,u,t=this,s=null,r="Continuar",q=t.gN().E($.bb(),y.e),p=t.w
if(q.a!==C.je){x=B.a([new B.fQ("Criar conta",new A.cvy(d),!1,s),new B.aq(B.d2(E.KH,s,s,new A.cvz(d),s,s),s)],y.l)
x.push(new B.aq(B.d2(D.adl,s,s,new A.cvA(d),s,s),s))
w=B.uW(x,s,s,"Organiza o teu evento na \xc0 Nossa!: or\xe7amento, convidados, contratos e pagamentos seguros num s\xf3 s\xedtio. Cria conta (ou entra) e o convite fica ligado a ti. Contas novas t\xeam 50 % de desconto na taxa de servi\xe7o da primeira transa\xe7\xe3o.",C.HW,"Foste convidado para a \xc0 Nossa!")}else{if(!t.y)x=p==null&&t.x==null
else x=!0
if(x)w=C.ka
else{x=t.x
if(x!=null)w=B.uW(B.a([new B.fQ(r,new A.cvB(t,d),!1,s)],y.l),s,s,x,C.pB,"N\xe3o deu para abrir o convite")
else{x=p.c
v=p.b
u=x?"Convite de "+v:"J\xe1 est\xe1s ligado a "+v
if(!p.d)x=x?v+" convidou-te para a \xc0 Nossa!. Tens 50 % de desconto na taxa de servi\xe7o da tua primeira transa\xe7\xe3o.":"Este convite j\xe1 n\xe3o conta para ti, mas podes usar a app normalmente."
else x=x?v+" convidou-te para a \xc0 Nossa!. Faz as reservas e os pagamentos com eles pela app: fica tudo com contrato, recibo e pagamento protegido.":"J\xe1 tinhas falado com "+v+" pela app \u2014 continua tudo como estava."
w=B.uW(B.a([new B.fQ(r,new A.cvC(t,d),!1,s)],y.l),s,s,x,C.a3L,u)}}}return B.cx(s,C.bu,B.bN(!0,new B.I(C.jv,B.bY(w,s,s),s),s,C.a5,!0),!0,s)}}
var z=a.updateTypes([])
A.cvD.prototype={
$1(d){return this.a.L4()},
$S:5}
A.cvv.prototype={
$0(){return this.a.y=!0},
$S:0}
A.cvw.prototype={
$0(){var x=this.a
x.y=!1
x.w=this.b},
$S:0}
A.cvx.prototype={
$0(){var x=this.a
x.y=!1
x.x=this.b.geI(0)},
$S:0}
A.cvy.prototype={
$0(){return B.ac(this.a).ah("/comecar",null,y.a)},
$S:0}
A.cvz.prototype={
$0(){return B.ac(this.a).ah("/login",null,y.a)},
$S:0}
A.cvA.prototype={
$0(){return F.a2z(this.a,null)},
$S:0}
A.cvB.prototype={
$0(){var x=this.a.garR()
return B.ac(this.b).bO(0,x,null)},
$S:0}
A.cvC.prototype={
$0(){var x=this.a.garR()
return B.ac(this.b).bO(0,x,null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.GW,B.dH)
x(A.aQI,B.dB)
x(A.cvD,B.bs)
w(B.bO,[A.cvv,A.cvw,A.cvx,A.cvy,A.cvz,A.cvA,A.cvB,A.cvC])})()
B.bt(b.typeUniverse,JSON.parse('{"GW":{"K":[],"e":[],"h":[]},"aQI":{"a0":["GW"]}}'))
var y={e:B.B("cK"),l:B.B("p<e>"),a:B.B("P?"),f:B.B("~")}};
(a=>{a["lnx4AV9ulLe86qplJKvQtzbSvoM="]=a.current})($__dart_deferred_initializers__);