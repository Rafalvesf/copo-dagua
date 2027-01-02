((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
dvI(d){return new A.Fa(d,null)},
Fa:function Fa(d,e){this.d=d
this.a=e},
aKQ:function aKQ(){var _=this
_.x=_.w=null
_.y=!1
_.d=$
_.c=_.a=null},
cgG:function cgG(d){this.a=d},
cgy:function cgy(d){this.a=d},
cgz:function cgz(d,e){this.a=d
this.b=e},
cgA:function cgA(d,e){this.a=d
this.b=e},
cgB:function cgB(d){this.a=d},
cgC:function cgC(d){this.a=d},
cgD:function cgD(d){this.a=d},
cgE:function cgE(d,e){this.a=d
this.b=e},
cgF:function cgF(d,e){this.a=d
this.b=e}},D,E,F
B=c[0]
C=c[2]
A=a.updateHolder(c[17],A)
D=c[329]
E=c[186]
F=c[183]
A.Fa.prototype={
P(){return new A.aKQ()}}
A.aKQ.prototype={
ag(){this.au()
$.aA.k4$.push(new A.cgG(this))},
IY(){var x=0,w=B.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n
var $async$IY=B.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:B.tb("partner_invite_open",s.a.d.toUpperCase())
x=s.gR().a_(0,$.bc(),y.e).a!==C.iG?3:4
break
case 3:x=5
return B.d(B.aVZ(s.a.d),$async$IY)
case 5:x=1
break
case 4:s.p(new A.cgy(s))
u=7
x=10
return B.d(B.alh(s.a.d),$async$IY)
case 10:r=e
if(s.c==null){x=1
break}s.p(new A.cgz(s,r))
u=2
x=9
break
case 7:u=6
n=t.pop()
o=B.a9(n)
if(o instanceof B.a64){q=o
if(s.c==null){x=1
break}s.p(new A.cgA(s,q))}else throw n
x=9
break
case 6:x=2
break
case 9:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$IY,w)},
gan0(){var x=this.gR().a_(0,$.bc(),y.e).b
switch(x==null?null:x.e){case C.dk:x="/home"
break
case C.dl:x="/partner-home"
break
default:x="/eventos"
break}return x},
t(d){var x,w,v,u,t=this,s=null,r="Continuar",q=t.gR().G($.bc(),y.e),p=t.w
if(q.a!==C.iG){x=B.a([new B.fX("Criar conta",new A.cgB(d),!1,s),new B.an(B.cT(E.Iq,s,s,new A.cgC(d),s,s),s)],y.l)
x.push(new B.an(B.cT(D.aax,s,s,new A.cgD(d),s,s),s))
w=B.tK(x,s,s,"Organiza o teu evento na \xc0 Nossa!: or\xe7amento, convidados, contratos e pagamentos seguros num s\xf3 s\xedtio. Cria conta (ou entra) e o convite fica ligado a ti. Contas novas t\xeam 50 % de desconto na taxa de servi\xe7o da primeira transa\xe7\xe3o.",C.G5,"Foste convidado para a \xc0 Nossa!")}else{if(!t.y)x=p==null&&t.x==null
else x=!0
if(x)w=C.kv
else{x=t.x
if(x!=null)w=B.tK(B.a([new B.fX(r,new A.cgE(t,d),!1,s)],y.l),s,s,x,C.oq,"N\xe3o deu para abrir o convite")
else{x=p.c
v=p.b
u=x?"Convite de "+v:"J\xe1 est\xe1s ligado a "+v
if(!p.d)x=x?v+" convidou-te para a \xc0 Nossa!. Tens 50 % de desconto na taxa de servi\xe7o da tua primeira transa\xe7\xe3o.":"Este convite j\xe1 n\xe3o conta para ti, mas podes usar a app normalmente."
else x=x?v+" convidou-te para a \xc0 Nossa!. Faz as reservas e os pagamentos com eles pela app: fica tudo com contrato, recibo e pagamento protegido.":"J\xe1 tinhas falado com "+v+" pela app \u2014 continua tudo como estava."
w=B.tK(B.a([new B.fX(r,new A.cgF(t,d),!1,s)],y.l),s,s,x,C.a0Y,u)}}}return B.cO(s,C.bv,B.bE(!0,new B.Q(C.ic,B.bY(w,s,s),s),s,C.Y,!0),!0,s)}}
var z=a.updateTypes([])
A.cgG.prototype={
$1(d){return this.a.IY()},
$S:5}
A.cgy.prototype={
$0(){return this.a.y=!0},
$S:0}
A.cgz.prototype={
$0(){var x=this.a
x.y=!1
x.w=this.b},
$S:0}
A.cgA.prototype={
$0(){var x=this.a
x.y=!1
x.x=this.b.geR(0)},
$S:0}
A.cgB.prototype={
$0(){return B.ad(this.a).ac("/comecar",null,y.a)},
$S:0}
A.cgC.prototype={
$0(){return B.ad(this.a).ac("/login",null,y.a)},
$S:0}
A.cgD.prototype={
$0(){return F.a_y(this.a,null)},
$S:0}
A.cgE.prototype={
$0(){var x=this.a.gan0()
return B.ad(this.b).bQ(0,x,null)},
$S:0}
A.cgF.prototype={
$0(){var x=this.a.gan0()
return B.ad(this.b).bQ(0,x,null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.Fa,B.dF)
x(A.aKQ,B.dB)
x(A.cgG,B.bx)
w(B.bS,[A.cgy,A.cgz,A.cgA,A.cgB,A.cgC,A.cgD,A.cgE,A.cgF])})()
B.bF(b.typeUniverse,JSON.parse('{"Fa":{"I":[],"e":[],"f":[]},"aKQ":{"a2":["Fa"]}}'))
var y={e:B.B("cG"),l:B.B("r<e>"),a:B.B("M?"),f:B.B("~")}};
(a=>{a["PXfz/PLVUgziqzfPA5w3E5mSedk="]=a.current})($__dart_deferred_initializers__);