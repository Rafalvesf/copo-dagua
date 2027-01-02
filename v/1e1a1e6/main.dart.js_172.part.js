((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
dCJ(d){return new A.Fw(d,null)},
Fw:function Fw(d,e){this.d=d
this.a=e},
aMz:function aMz(){var _=this
_.x=_.w=null
_.y=!1
_.d=$
_.c=_.a=null},
ckC:function ckC(d){this.a=d},
cku:function cku(d){this.a=d},
ckv:function ckv(d,e){this.a=d
this.b=e},
ckw:function ckw(d,e){this.a=d
this.b=e},
ckx:function ckx(d){this.a=d},
cky:function cky(d){this.a=d},
ckz:function ckz(d){this.a=d},
ckA:function ckA(d,e){this.a=d
this.b=e},
ckB:function ckB(d,e){this.a=d
this.b=e}},D,E,F
B=c[0]
C=c[2]
A=a.updateHolder(c[17],A)
D=c[328]
E=c[192]
F=c[187]
A.Fw.prototype={
R(){return new A.aMz()}}
A.aMz.prototype={
af(){this.ar()
$.aC.k4$.push(new A.ckC(this))},
JK(){var x=0,w=B.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n
var $async$JK=B.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:B.to("partner_invite_open",s.a.d.toUpperCase())
x=s.gP().a_(0,$.b8(),y.e).a!==C.iV?3:4
break
case 3:x=5
return B.d(B.aY4(s.a.d),$async$JK)
case 5:x=1
break
case 4:s.p(new A.cku(s))
u=7
x=10
return B.d(B.amL(s.a.d),$async$JK)
case 10:r=e
if(s.c==null){x=1
break}s.p(new A.ckv(s,r))
u=2
x=9
break
case 7:u=6
n=t.pop()
o=B.a9(n)
if(o instanceof B.a75){q=o
if(s.c==null){x=1
break}s.p(new A.ckw(s,q))}else throw n
x=9
break
case 6:x=2
break
case 9:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$JK,w)},
gaod(){var x=this.gP().a_(0,$.b8(),y.e).b
switch(x==null?null:x.e){case C.dC:x="/home"
break
case C.dp:x="/partner-home"
break
default:x="/eventos"
break}return x},
t(d){var x,w,v,u,t=this,s=null,r="Continuar",q=t.gP().F($.b8(),y.e),p=t.w
if(q.a!==C.iV){x=B.a([new B.hb("Criar conta",new A.ckx(d),!1,s),new B.ap(B.cW(E.Jb,s,s,new A.cky(d),s,s),s)],y.l)
x.push(new B.ap(B.cW(D.abu,s,s,new A.ckz(d),s,s),s))
w=B.u_(x,s,s,"Organiza o teu evento na \xc0 Nossa!: or\xe7amento, convidados, contratos e pagamentos seguros num s\xf3 s\xedtio. Cria conta (ou entra) e o convite fica ligado a ti. Contas novas t\xeam 50 % de desconto na taxa de servi\xe7o da primeira transa\xe7\xe3o.",C.GA,"Foste convidado para a \xc0 Nossa!")}else{if(!t.y)x=p==null&&t.x==null
else x=!0
if(x)w=C.kK
else{x=t.x
if(x!=null)w=B.u_(B.a([new B.hb(r,new A.ckA(t,d),!1,s)],y.l),s,s,x,C.oT,"N\xe3o deu para abrir o convite")
else{x=p.c
v=p.b
u=x?"Convite de "+v:"J\xe1 est\xe1s ligado a "+v
if(!p.d)x=x?v+" convidou-te para a \xc0 Nossa!. Tens 50 % de desconto na taxa de servi\xe7o da tua primeira transa\xe7\xe3o.":"Este convite j\xe1 n\xe3o conta para ti, mas podes usar a app normalmente."
else x=x?v+" convidou-te para a \xc0 Nossa!. Faz as reservas e os pagamentos com eles pela app: fica tudo com contrato, recibo e pagamento protegido.":"J\xe1 tinhas falado com "+v+" pela app \u2014 continua tudo como estava."
w=B.u_(B.a([new B.hb(r,new A.ckB(t,d),!1,s)],y.l),s,s,x,C.a1Q,u)}}}return B.cE(s,C.br,B.bK(!0,new B.N(C.ix,B.c2(w,s,s),s),s,C.a2,!0),!0,s)}}
var z=a.updateTypes([])
A.ckC.prototype={
$1(d){return this.a.JK()},
$S:4}
A.cku.prototype={
$0(){return this.a.y=!0},
$S:0}
A.ckv.prototype={
$0(){var x=this.a
x.y=!1
x.w=this.b},
$S:0}
A.ckw.prototype={
$0(){var x=this.a
x.y=!1
x.x=this.b.gev(0)},
$S:0}
A.ckx.prototype={
$0(){return B.ad(this.a).ag("/comecar",null,y.a)},
$S:0}
A.cky.prototype={
$0(){return B.ad(this.a).ag("/login",null,y.a)},
$S:0}
A.ckz.prototype={
$0(){return F.a0u(this.a,null)},
$S:0}
A.ckA.prototype={
$0(){var x=this.a.gaod()
return B.ad(this.b).bR(0,x,null)},
$S:0}
A.ckB.prototype={
$0(){var x=this.a.gaod()
return B.ad(this.b).bR(0,x,null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.Fw,B.dI)
x(A.aMz,B.dB)
x(A.ckC,B.bA)
w(B.bQ,[A.cku,A.ckv,A.ckw,A.ckx,A.cky,A.ckz,A.ckA,A.ckB])})()
B.bC(b.typeUniverse,JSON.parse('{"Fw":{"I":[],"e":[],"h":[]},"aMz":{"Z":["Fw"]}}'))
var y={e:B.C("cM"),l:B.C("r<e>"),a:B.C("O?"),f:B.C("~")}};
(a=>{a["v3xiQM/ipYf3uFtLUDT9GqiXh5w="]=a.current})($__dart_deferred_initializers__);