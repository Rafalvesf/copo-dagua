((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
dvB(d){return new A.F7(d,null)},
F7:function F7(d,e){this.d=d
this.a=e},
aKN:function aKN(){var _=this
_.x=_.w=null
_.y=!1
_.d=$
_.c=_.a=null},
cgz:function cgz(d){this.a=d},
cgr:function cgr(d){this.a=d},
cgs:function cgs(d,e){this.a=d
this.b=e},
cgt:function cgt(d,e){this.a=d
this.b=e},
cgu:function cgu(d){this.a=d},
cgv:function cgv(d){this.a=d},
cgw:function cgw(d){this.a=d},
cgx:function cgx(d,e){this.a=d
this.b=e},
cgy:function cgy(d,e){this.a=d
this.b=e}},D,E,F
B=c[0]
C=c[2]
A=a.updateHolder(c[17],A)
D=c[329]
E=c[185]
F=c[182]
A.F7.prototype={
R(){return new A.aKN()}}
A.aKN.prototype={
ag(){this.av()
$.aA.k4$.push(new A.cgz(this))},
IY(){var x=0,w=B.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n
var $async$IY=B.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:B.ta("partner_invite_open",s.a.d.toUpperCase())
x=s.gP().a_(0,$.bc(),y.e).a!==C.iF?3:4
break
case 3:x=5
return B.d(B.aVW(s.a.d),$async$IY)
case 5:x=1
break
case 4:s.p(new A.cgr(s))
u=7
x=10
return B.d(B.alg(s.a.d),$async$IY)
case 10:r=e
if(s.c==null){x=1
break}s.p(new A.cgs(s,r))
u=2
x=9
break
case 7:u=6
n=t.pop()
o=B.a9(n)
if(o instanceof B.a63){q=o
if(s.c==null){x=1
break}s.p(new A.cgt(s,q))}else throw n
x=9
break
case 6:x=2
break
case 9:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$IY,w)},
gan0(){var x=this.gP().a_(0,$.bc(),y.e).b
switch(x==null?null:x.e){case C.dk:x="/home"
break
case C.dl:x="/partner-home"
break
default:x="/eventos"
break}return x},
t(d){var x,w,v,u,t=this,s=null,r="Continuar",q=t.gP().G($.bc(),y.e),p=t.w
if(q.a!==C.iF){x=B.a([new B.fW("Criar conta",new A.cgu(d),!1,s),new B.an(B.cT(E.Io,s,s,new A.cgv(d),s,s),s)],y.l)
x.push(new B.an(B.cT(D.aas,s,s,new A.cgw(d),s,s),s))
w=B.tK(x,s,s,"Organiza o teu evento na \xc0 Nossa!: or\xe7amento, convidados, contratos e pagamentos seguros num s\xf3 s\xedtio. Cria conta (ou entra) e o convite fica ligado a ti. Contas novas t\xeam 50 % de desconto na taxa de servi\xe7o da primeira transa\xe7\xe3o.",C.G1,"Foste convidado para a \xc0 Nossa!")}else{if(!t.y)x=p==null&&t.x==null
else x=!0
if(x)w=C.kv
else{x=t.x
if(x!=null)w=B.tK(B.a([new B.fW(r,new A.cgx(t,d),!1,s)],y.l),s,s,x,C.or,"N\xe3o deu para abrir o convite")
else{x=p.c
v=p.b
u=x?"Convite de "+v:"J\xe1 est\xe1s ligado a "+v
if(!p.d)x=x?v+" convidou-te para a \xc0 Nossa!. Tens 50 % de desconto na taxa de servi\xe7o da tua primeira transa\xe7\xe3o.":"Este convite j\xe1 n\xe3o conta para ti, mas podes usar a app normalmente."
else x=x?v+" convidou-te para a \xc0 Nossa!. Faz as reservas e os pagamentos com eles pela app: fica tudo com contrato, recibo e pagamento protegido.":"J\xe1 tinhas falado com "+v+" pela app \u2014 continua tudo como estava."
w=B.tK(B.a([new B.fW(r,new A.cgy(t,d),!1,s)],y.l),s,s,x,C.a0V,u)}}}return B.cO(s,C.bv,B.bE(!0,new B.Q(C.ib,B.bY(w,s,s),s),s,C.Y,!0),!0,s)}}
var z=a.updateTypes([])
A.cgz.prototype={
$1(d){return this.a.IY()},
$S:5}
A.cgr.prototype={
$0(){return this.a.y=!0},
$S:0}
A.cgs.prototype={
$0(){var x=this.a
x.y=!1
x.w=this.b},
$S:0}
A.cgt.prototype={
$0(){var x=this.a
x.y=!1
x.x=this.b.geR(0)},
$S:0}
A.cgu.prototype={
$0(){return B.ad(this.a).ac("/comecar",null,y.a)},
$S:0}
A.cgv.prototype={
$0(){return B.ad(this.a).ac("/login",null,y.a)},
$S:0}
A.cgw.prototype={
$0(){return F.a_y(this.a,null)},
$S:0}
A.cgx.prototype={
$0(){var x=this.a.gan0()
return B.ad(this.b).bQ(0,x,null)},
$S:0}
A.cgy.prototype={
$0(){var x=this.a.gan0()
return B.ad(this.b).bQ(0,x,null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.F7,B.dF)
x(A.aKN,B.dB)
x(A.cgz,B.bx)
w(B.bS,[A.cgr,A.cgs,A.cgt,A.cgu,A.cgv,A.cgw,A.cgx,A.cgy])})()
B.bG(b.typeUniverse,JSON.parse('{"F7":{"I":[],"e":[],"f":[]},"aKN":{"a2":["F7"]}}'))
var y={e:B.B("cG"),l:B.B("r<e>"),a:B.B("M?"),f:B.B("~")}};
(a=>{a["ilLnlGK8Zge96eHi7M+OKbUejUo="]=a.current})($__dart_deferred_initializers__);