((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
dwy(d){return new A.Ff(d,null)},
Ff:function Ff(d,e){this.d=d
this.a=e},
aKZ:function aKZ(){var _=this
_.x=_.w=null
_.y=!1
_.d=$
_.c=_.a=null},
cho:function cho(d){this.a=d},
chg:function chg(d){this.a=d},
chh:function chh(d,e){this.a=d
this.b=e},
chi:function chi(d,e){this.a=d
this.b=e},
chj:function chj(d){this.a=d},
chk:function chk(d){this.a=d},
chl:function chl(d){this.a=d},
chm:function chm(d,e){this.a=d
this.b=e},
chn:function chn(d,e){this.a=d
this.b=e}},D,E,F
B=c[0]
C=c[2]
A=a.updateHolder(c[17],A)
D=c[327]
E=c[186]
F=c[183]
A.Ff.prototype={
R(){return new A.aKZ()}}
A.aKZ.prototype={
ag(){this.aq()
$.az.k4$.push(new A.cho(this))},
IZ(){var x=0,w=B.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n
var $async$IZ=B.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:B.te("partner_invite_open",s.a.d.toUpperCase())
x=s.gP().a_(0,$.bc(),y.e).a!==C.iG?3:4
break
case 3:x=5
return B.d(B.aW7(s.a.d),$async$IZ)
case 5:x=1
break
case 4:s.p(new A.chg(s))
u=7
x=10
return B.d(B.alr(s.a.d),$async$IZ)
case 10:r=e
if(s.c==null){x=1
break}s.p(new A.chh(s,r))
u=2
x=9
break
case 7:u=6
n=t.pop()
o=B.a9(n)
if(o instanceof B.a6b){q=o
if(s.c==null){x=1
break}s.p(new A.chi(s,q))}else throw n
x=9
break
case 6:x=2
break
case 9:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$IZ,w)},
gan9(){var x=this.gP().a_(0,$.bc(),y.e).b
switch(x==null?null:x.e){case C.dl:x="/home"
break
case C.dm:x="/partner-home"
break
default:x="/eventos"
break}return x},
t(d){var x,w,v,u,t=this,s=null,r="Continuar",q=t.gP().F($.bc(),y.e),p=t.w
if(q.a!==C.iG){x=B.a([new B.fX("Criar conta",new A.chj(d),!1,s),new B.an(B.cT(E.Ix,s,s,new A.chk(d),s,s),s)],y.l)
x.push(new B.an(B.cT(D.aaH,s,s,new A.chl(d),s,s),s))
w=B.tO(x,s,s,"Organiza o teu evento na \xc0 Nossa!: or\xe7amento, convidados, contratos e pagamentos seguros num s\xf3 s\xedtio. Cria conta (ou entra) e o convite fica ligado a ti. Contas novas t\xeam 50 % de desconto na taxa de servi\xe7o da primeira transa\xe7\xe3o.",C.G8,"Foste convidado para a \xc0 Nossa!")}else{if(!t.y)x=p==null&&t.x==null
else x=!0
if(x)w=C.kx
else{x=t.x
if(x!=null)w=B.tO(B.a([new B.fX(r,new A.chm(t,d),!1,s)],y.l),s,s,x,C.ou,"N\xe3o deu para abrir o convite")
else{x=p.c
v=p.b
u=x?"Convite de "+v:"J\xe1 est\xe1s ligado a "+v
if(!p.d)x=x?v+" convidou-te para a \xc0 Nossa!. Tens 50 % de desconto na taxa de servi\xe7o da tua primeira transa\xe7\xe3o.":"Este convite j\xe1 n\xe3o conta para ti, mas podes usar a app normalmente."
else x=x?v+" convidou-te para a \xc0 Nossa!. Faz as reservas e os pagamentos com eles pela app: fica tudo com contrato, recibo e pagamento protegido.":"J\xe1 tinhas falado com "+v+" pela app \u2014 continua tudo como estava."
w=B.tO(B.a([new B.fX(r,new A.chn(t,d),!1,s)],y.l),s,s,x,C.a18,u)}}}return B.cO(s,C.bv,B.bF(!0,new B.P(C.ic,B.bV(w,s,s),s),s,C.Y,!0),!0,s)}}
var z=a.updateTypes([])
A.cho.prototype={
$1(d){return this.a.IZ()},
$S:4}
A.chg.prototype={
$0(){return this.a.y=!0},
$S:0}
A.chh.prototype={
$0(){var x=this.a
x.y=!1
x.w=this.b},
$S:0}
A.chi.prototype={
$0(){var x=this.a
x.y=!1
x.x=this.b.geR(0)},
$S:0}
A.chj.prototype={
$0(){return B.ae(this.a).ad("/comecar",null,y.a)},
$S:0}
A.chk.prototype={
$0(){return B.ae(this.a).ad("/login",null,y.a)},
$S:0}
A.chl.prototype={
$0(){return F.a_H(this.a,null)},
$S:0}
A.chm.prototype={
$0(){var x=this.a.gan9()
return B.ae(this.b).bQ(0,x,null)},
$S:0}
A.chn.prototype={
$0(){var x=this.a.gan9()
return B.ae(this.b).bQ(0,x,null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.Ff,B.dF)
x(A.aKZ,B.dC)
x(A.cho,B.bx)
w(B.bS,[A.chg,A.chh,A.chi,A.chj,A.chk,A.chl,A.chm,A.chn])})()
B.bG(b.typeUniverse,JSON.parse('{"Ff":{"I":[],"e":[],"f":[]},"aKZ":{"a2":["Ff"]}}'))
var y={e:B.C("cH"),l:B.C("r<e>"),a:B.C("N?"),f:B.C("~")}};
(a=>{a["8mjxJjWghwvl6/5GwCCF+EBkasY="]=a.current})($__dart_deferred_initializers__);