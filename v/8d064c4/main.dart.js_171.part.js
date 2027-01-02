((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
dD6(d){return new A.FB(d,null)},
FB:function FB(d,e){this.d=d
this.a=e},
aMH:function aMH(){var _=this
_.x=_.w=null
_.y=!1
_.d=$
_.c=_.a=null},
cl0:function cl0(d){this.a=d},
ckT:function ckT(d){this.a=d},
ckU:function ckU(d,e){this.a=d
this.b=e},
ckV:function ckV(d,e){this.a=d
this.b=e},
ckW:function ckW(d){this.a=d},
ckX:function ckX(d){this.a=d},
ckY:function ckY(d){this.a=d},
ckZ:function ckZ(d,e){this.a=d
this.b=e},
cl_:function cl_(d,e){this.a=d
this.b=e}},D,E,F
B=c[0]
C=c[2]
A=a.updateHolder(c[17],A)
D=c[328]
E=c[192]
F=c[187]
A.FB.prototype={
P(){return new A.aMH()}}
A.aMH.prototype={
af(){this.ar()
$.aC.k4$.push(new A.cl0(this))},
JM(){var x=0,w=B.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n
var $async$JM=B.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:B.tr("partner_invite_open",s.a.d.toUpperCase())
x=s.gR().a_(0,$.b8(),y.e).a!==C.iU?3:4
break
case 3:x=5
return B.d(B.aYb(s.a.d),$async$JM)
case 5:x=1
break
case 4:s.p(new A.ckT(s))
u=7
x=10
return B.d(B.amR(s.a.d),$async$JM)
case 10:r=e
if(s.c==null){x=1
break}s.p(new A.ckU(s,r))
u=2
x=9
break
case 7:u=6
n=t.pop()
o=B.a9(n)
if(o instanceof B.a79){q=o
if(s.c==null){x=1
break}s.p(new A.ckV(s,q))}else throw n
x=9
break
case 6:x=2
break
case 9:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$JM,w)},
gaoi(){var x=this.gR().a_(0,$.b8(),y.e).b
switch(x==null?null:x.e){case C.dD:x="/home"
break
case C.dn:x="/partner-home"
break
default:x="/eventos"
break}return x},
t(d){var x,w,v,u,t=this,s=null,r="Continuar",q=t.gR().F($.b8(),y.e),p=t.w
if(q.a!==C.iU){x=B.a([new B.ha("Criar conta",new A.ckW(d),!1,s),new B.ap(B.cW(E.Jc,s,s,new A.ckX(d),s,s),s)],y.l)
x.push(new B.ap(B.cW(D.aby,s,s,new A.ckY(d),s,s),s))
w=B.u0(x,s,s,"Organiza o teu evento na \xc0 Nossa!: or\xe7amento, convidados, contratos e pagamentos seguros num s\xf3 s\xedtio. Cria conta (ou entra) e o convite fica ligado a ti. Contas novas t\xeam 50 % de desconto na taxa de servi\xe7o da primeira transa\xe7\xe3o.",C.GD,"Foste convidado para a \xc0 Nossa!")}else{if(!t.y)x=p==null&&t.x==null
else x=!0
if(x)w=C.kM
else{x=t.x
if(x!=null)w=B.u0(B.a([new B.ha(r,new A.ckZ(t,d),!1,s)],y.l),s,s,x,C.oT,"N\xe3o deu para abrir o convite")
else{x=p.c
v=p.b
u=x?"Convite de "+v:"J\xe1 est\xe1s ligado a "+v
if(!p.d)x=x?v+" convidou-te para a \xc0 Nossa!. Tens 50 % de desconto na taxa de servi\xe7o da tua primeira transa\xe7\xe3o.":"Este convite j\xe1 n\xe3o conta para ti, mas podes usar a app normalmente."
else x=x?v+" convidou-te para a \xc0 Nossa!. Faz as reservas e os pagamentos com eles pela app: fica tudo com contrato, recibo e pagamento protegido.":"J\xe1 tinhas falado com "+v+" pela app \u2014 continua tudo como estava."
w=B.u0(B.a([new B.ha(r,new A.cl_(t,d),!1,s)],y.l),s,s,x,C.a1U,u)}}}return B.cr(s,C.bs,B.bJ(!0,new B.N(C.ix,B.c2(w,s,s),s),s,C.a3,!0),!0,s)}}
var z=a.updateTypes([])
A.cl0.prototype={
$1(d){return this.a.JM()},
$S:5}
A.ckT.prototype={
$0(){return this.a.y=!0},
$S:0}
A.ckU.prototype={
$0(){var x=this.a
x.y=!1
x.w=this.b},
$S:0}
A.ckV.prototype={
$0(){var x=this.a
x.y=!1
x.x=this.b.geu(0)},
$S:0}
A.ckW.prototype={
$0(){return B.af(this.a).ai("/comecar",null,y.a)},
$S:0}
A.ckX.prototype={
$0(){return B.af(this.a).ai("/login",null,y.a)},
$S:0}
A.ckY.prototype={
$0(){return F.a0z(this.a,null)},
$S:0}
A.ckZ.prototype={
$0(){var x=this.a.gaoi()
return B.af(this.b).bP(0,x,null)},
$S:0}
A.cl_.prototype={
$0(){var x=this.a.gaoi()
return B.af(this.b).bP(0,x,null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.FB,B.dI)
x(A.aMH,B.dB)
x(A.cl0,B.bz)
w(B.bQ,[A.ckT,A.ckU,A.ckV,A.ckW,A.ckX,A.ckY,A.ckZ,A.cl_])})()
B.bD(b.typeUniverse,JSON.parse('{"FB":{"I":[],"e":[],"h":[]},"aMH":{"Z":["FB"]}}'))
var y={e:B.D("cF"),l:B.D("r<e>"),a:B.D("O?"),f:B.D("~")}};
(a=>{a["d0ivYvE38WIKqqDTpiIqgXoRZdY="]=a.current})($__dart_deferred_initializers__);