((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
dDd(d){return new A.FC(d,null)},
FC:function FC(d,e){this.d=d
this.a=e},
aMI:function aMI(){var _=this
_.x=_.w=null
_.y=!1
_.d=$
_.c=_.a=null},
cl8:function cl8(d){this.a=d},
cl0:function cl0(d){this.a=d},
cl1:function cl1(d,e){this.a=d
this.b=e},
cl2:function cl2(d,e){this.a=d
this.b=e},
cl3:function cl3(d){this.a=d},
cl4:function cl4(d){this.a=d},
cl5:function cl5(d){this.a=d},
cl6:function cl6(d,e){this.a=d
this.b=e},
cl7:function cl7(d,e){this.a=d
this.b=e}},D,E,F
B=c[0]
C=c[2]
A=a.updateHolder(c[17],A)
D=c[330]
E=c[192]
F=c[187]
A.FC.prototype={
O(){return new A.aMI()}}
A.aMI.prototype={
af(){this.ar()
$.aB.k4$.push(new A.cl8(this))},
JM(){var x=0,w=B.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n
var $async$JM=B.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:B.tq("partner_invite_open",s.a.d.toUpperCase())
x=s.gR().a_(0,$.ba(),y.e).a!==C.iV?3:4
break
case 3:x=5
return B.d(B.aYd(s.a.d),$async$JM)
case 5:x=1
break
case 4:s.p(new A.cl0(s))
u=7
x=10
return B.d(B.amU(s.a.d),$async$JM)
case 10:r=e
if(s.c==null){x=1
break}s.p(new A.cl1(s,r))
u=2
x=9
break
case 7:u=6
n=t.pop()
o=B.a9(n)
if(o instanceof B.a7a){q=o
if(s.c==null){x=1
break}s.p(new A.cl2(s,q))}else throw n
x=9
break
case 6:x=2
break
case 9:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$JM,w)},
gaol(){var x=this.gR().a_(0,$.ba(),y.e).b
switch(x==null?null:x.e){case C.dD:x="/home"
break
case C.dq:x="/partner-home"
break
default:x="/eventos"
break}return x},
t(d){var x,w,v,u,t=this,s=null,r="Continuar",q=t.gR().F($.ba(),y.e),p=t.w
if(q.a!==C.iV){x=B.a([new B.ha("Criar conta",new A.cl3(d),!1,s),new B.ap(B.cW(E.Jb,s,s,new A.cl4(d),s,s),s)],y.l)
x.push(new B.ap(B.cW(D.abx,s,s,new A.cl5(d),s,s),s))
w=B.u_(x,s,s,"Organiza o teu evento na \xc0 Nossa!: or\xe7amento, convidados, contratos e pagamentos seguros num s\xf3 s\xedtio. Cria conta (ou entra) e o convite fica ligado a ti. Contas novas t\xeam 50 % de desconto na taxa de servi\xe7o da primeira transa\xe7\xe3o.",C.GA,"Foste convidado para a \xc0 Nossa!")}else{if(!t.y)x=p==null&&t.x==null
else x=!0
if(x)w=C.kL
else{x=t.x
if(x!=null)w=B.u_(B.a([new B.ha(r,new A.cl6(t,d),!1,s)],y.l),s,s,x,C.oU,"N\xe3o deu para abrir o convite")
else{x=p.c
v=p.b
u=x?"Convite de "+v:"J\xe1 est\xe1s ligado a "+v
if(!p.d)x=x?v+" convidou-te para a \xc0 Nossa!. Tens 50 % de desconto na taxa de servi\xe7o da tua primeira transa\xe7\xe3o.":"Este convite j\xe1 n\xe3o conta para ti, mas podes usar a app normalmente."
else x=x?v+" convidou-te para a \xc0 Nossa!. Faz as reservas e os pagamentos com eles pela app: fica tudo com contrato, recibo e pagamento protegido.":"J\xe1 tinhas falado com "+v+" pela app \u2014 continua tudo como estava."
w=B.u_(B.a([new B.ha(r,new A.cl7(t,d),!1,s)],y.l),s,s,x,C.a1V,u)}}}return B.cq(s,C.bs,B.bJ(!0,new B.N(C.iy,B.c2(w,s,s),s),s,C.a3,!0),!0,s)}}
var z=a.updateTypes([])
A.cl8.prototype={
$1(d){return this.a.JM()},
$S:5}
A.cl0.prototype={
$0(){return this.a.y=!0},
$S:0}
A.cl1.prototype={
$0(){var x=this.a
x.y=!1
x.w=this.b},
$S:0}
A.cl2.prototype={
$0(){var x=this.a
x.y=!1
x.x=this.b.geu(0)},
$S:0}
A.cl3.prototype={
$0(){return B.af(this.a).ai("/comecar",null,y.a)},
$S:0}
A.cl4.prototype={
$0(){return B.af(this.a).ai("/login",null,y.a)},
$S:0}
A.cl5.prototype={
$0(){return F.a0A(this.a,null)},
$S:0}
A.cl6.prototype={
$0(){var x=this.a.gaol()
return B.af(this.b).bQ(0,x,null)},
$S:0}
A.cl7.prototype={
$0(){var x=this.a.gaol()
return B.af(this.b).bQ(0,x,null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.FC,B.dI)
x(A.aMI,B.dA)
x(A.cl8,B.bz)
w(B.bQ,[A.cl0,A.cl1,A.cl2,A.cl3,A.cl4,A.cl5,A.cl6,A.cl7])})()
B.bD(b.typeUniverse,JSON.parse('{"FC":{"I":[],"e":[],"h":[]},"aMI":{"Y":["FC"]}}'))
var y={e:B.D("cE"),l:B.D("r<e>"),a:B.D("O?"),f:B.D("~")}};
(a=>{a["+Naoru+uvew3Hf1YB04Yb5wN5F0="]=a.current})($__dart_deferred_initializers__);