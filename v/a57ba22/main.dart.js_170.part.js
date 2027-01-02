((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
dDq(d){return new A.FD(d,null)},
FD:function FD(d,e){this.d=d
this.a=e},
aML:function aML(){var _=this
_.x=_.w=null
_.y=!1
_.d=$
_.c=_.a=null},
clh:function clh(d){this.a=d},
cl9:function cl9(d){this.a=d},
cla:function cla(d,e){this.a=d
this.b=e},
clb:function clb(d,e){this.a=d
this.b=e},
clc:function clc(d){this.a=d},
cld:function cld(d){this.a=d},
cle:function cle(d){this.a=d},
clf:function clf(d,e){this.a=d
this.b=e},
clg:function clg(d,e){this.a=d
this.b=e}},D,E,F
B=c[0]
C=c[2]
A=a.updateHolder(c[17],A)
D=c[331]
E=c[192]
F=c[187]
A.FD.prototype={
O(){return new A.aML()}}
A.aML.prototype={
af(){this.ar()
$.aA.k4$.push(new A.clh(this))},
JM(){var x=0,w=B.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n
var $async$JM=B.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:B.tp("partner_invite_open",s.a.d.toUpperCase())
x=s.gR().a0(0,$.ba(),y.e).a!==C.iV?3:4
break
case 3:x=5
return B.d(B.aYg(s.a.d),$async$JM)
case 5:x=1
break
case 4:s.p(new A.cl9(s))
u=7
x=10
return B.d(B.amZ(s.a.d),$async$JM)
case 10:r=e
if(s.c==null){x=1
break}s.p(new A.cla(s,r))
u=2
x=9
break
case 7:u=6
n=t.pop()
o=B.a9(n)
if(o instanceof B.a7d){q=o
if(s.c==null){x=1
break}s.p(new A.clb(s,q))}else throw n
x=9
break
case 6:x=2
break
case 9:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$JM,w)},
gaok(){var x=this.gR().a0(0,$.ba(),y.e).b
switch(x==null?null:x.e){case C.dE:x="/home"
break
case C.dr:x="/partner-home"
break
default:x="/eventos"
break}return x},
t(d){var x,w,v,u,t=this,s=null,r="Continuar",q=t.gR().F($.ba(),y.e),p=t.w
if(q.a!==C.iV){x=B.a([new B.ha("Criar conta",new A.clc(d),!1,s),new B.ap(B.cX(E.Jd,s,s,new A.cld(d),s,s),s)],y.l)
x.push(new B.ap(B.cX(D.abD,s,s,new A.cle(d),s,s),s))
w=B.tZ(x,s,s,"Organiza o teu evento na \xc0 Nossa!: or\xe7amento, convidados, contratos e pagamentos seguros num s\xf3 s\xedtio. Cria conta (ou entra) e o convite fica ligado a ti. Contas novas t\xeam 50 % de desconto na taxa de servi\xe7o da primeira transa\xe7\xe3o.",C.GC,"Foste convidado para a \xc0 Nossa!")}else{if(!t.y)x=p==null&&t.x==null
else x=!0
if(x)w=C.kK
else{x=t.x
if(x!=null)w=B.tZ(B.a([new B.ha(r,new A.clf(t,d),!1,s)],y.l),s,s,x,C.oU,"N\xe3o deu para abrir o convite")
else{x=p.c
v=p.b
u=x?"Convite de "+v:"J\xe1 est\xe1s ligado a "+v
if(!p.d)x=x?v+" convidou-te para a \xc0 Nossa!. Tens 50 % de desconto na taxa de servi\xe7o da tua primeira transa\xe7\xe3o.":"Este convite j\xe1 n\xe3o conta para ti, mas podes usar a app normalmente."
else x=x?v+" convidou-te para a \xc0 Nossa!. Faz as reservas e os pagamentos com eles pela app: fica tudo com contrato, recibo e pagamento protegido.":"J\xe1 tinhas falado com "+v+" pela app \u2014 continua tudo como estava."
w=B.tZ(B.a([new B.ha(r,new A.clg(t,d),!1,s)],y.l),s,s,x,C.a20,u)}}}return B.cq(s,C.bs,B.bK(!0,new B.N(C.iy,B.c2(w,s,s),s),s,C.a3,!0),!0,s)}}
var z=a.updateTypes([])
A.clh.prototype={
$1(d){return this.a.JM()},
$S:4}
A.cl9.prototype={
$0(){return this.a.y=!0},
$S:0}
A.cla.prototype={
$0(){var x=this.a
x.y=!1
x.w=this.b},
$S:0}
A.clb.prototype={
$0(){var x=this.a
x.y=!1
x.x=this.b.geu(0)},
$S:0}
A.clc.prototype={
$0(){return B.af(this.a).ai("/comecar",null,y.a)},
$S:0}
A.cld.prototype={
$0(){return B.af(this.a).ai("/login",null,y.a)},
$S:0}
A.cle.prototype={
$0(){return F.a0B(this.a,null)},
$S:0}
A.clf.prototype={
$0(){var x=this.a.gaok()
return B.af(this.b).bQ(0,x,null)},
$S:0}
A.clg.prototype={
$0(){var x=this.a.gaok()
return B.af(this.b).bQ(0,x,null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.FD,B.dJ)
x(A.aML,B.dA)
x(A.clh,B.bz)
w(B.bQ,[A.cl9,A.cla,A.clb,A.clc,A.cld,A.cle,A.clf,A.clg])})()
B.bE(b.typeUniverse,JSON.parse('{"FD":{"I":[],"e":[],"h":[]},"aML":{"Y":["FD"]}}'))
var y={e:B.D("cE"),l:B.D("r<e>"),a:B.D("P?"),f:B.D("~")}};
(a=>{a["P0PxLDeGCDPa0pIVSiCeZbvZJeg="]=a.current})($__dart_deferred_initializers__);