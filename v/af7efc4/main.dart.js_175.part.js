((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
dvu(d){return new A.F8(d,null)},
F8:function F8(d,e){this.d=d
this.a=e},
aKK:function aKK(){var _=this
_.x=_.w=null
_.y=!1
_.d=$
_.c=_.a=null},
cgp:function cgp(d){this.a=d},
cgh:function cgh(d){this.a=d},
cgi:function cgi(d,e){this.a=d
this.b=e},
cgj:function cgj(d,e){this.a=d
this.b=e},
cgk:function cgk(d){this.a=d},
cgl:function cgl(d){this.a=d},
cgm:function cgm(d){this.a=d},
cgn:function cgn(d,e){this.a=d
this.b=e},
cgo:function cgo(d,e){this.a=d
this.b=e}},D,E,F
B=c[0]
C=c[2]
A=a.updateHolder(c[17],A)
D=c[328]
E=c[184]
F=c[181]
A.F8.prototype={
P(){return new A.aKK()}}
A.aKK.prototype={
ag(){this.av()
$.aA.k4$.push(new A.cgp(this))},
IY(){var x=0,w=B.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n
var $async$IY=B.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:B.ta("partner_invite_open",s.a.d.toUpperCase())
x=s.gS().a_(0,$.bc(),y.e).a!==C.iC?3:4
break
case 3:x=5
return B.d(B.aVT(s.a.d),$async$IY)
case 5:x=1
break
case 4:s.p(new A.cgh(s))
u=7
x=10
return B.d(B.ale(s.a.d),$async$IY)
case 10:r=e
if(s.c==null){x=1
break}s.p(new A.cgi(s,r))
u=2
x=9
break
case 7:u=6
n=t.pop()
o=B.a9(n)
if(o instanceof B.a64){q=o
if(s.c==null){x=1
break}s.p(new A.cgj(s,q))}else throw n
x=9
break
case 6:x=2
break
case 9:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$IY,w)},
gan_(){var x=this.gS().a_(0,$.bc(),y.e).b
switch(x==null?null:x.e){case C.dm:x="/home"
break
case C.dn:x="/partner-home"
break
default:x="/eventos"
break}return x},
t(d){var x,w,v,u,t=this,s=null,r="Continuar",q=t.gS().G($.bc(),y.e),p=t.w
if(q.a!==C.iC){x=B.a([new B.fU("Criar conta",new A.cgk(d),!1,s),new B.an(B.cT(E.It,s,s,new A.cgl(d),s,s),s)],y.l)
x.push(new B.an(B.cT(D.aat,s,s,new A.cgm(d),s,s),s))
w=B.tK(x,s,s,"Organiza o teu evento na \xc0 Nossa!: or\xe7amento, convidados, contratos e pagamentos seguros num s\xf3 s\xedtio. Cria conta (ou entra) e o convite fica ligado a ti. Contas novas t\xeam 50 % de desconto na taxa de servi\xe7o da primeira transa\xe7\xe3o.",C.G4,"Foste convidado para a \xc0 Nossa!")}else{if(!t.y)x=p==null&&t.x==null
else x=!0
if(x)w=C.kw
else{x=t.x
if(x!=null)w=B.tK(B.a([new B.fU(r,new A.cgn(t,d),!1,s)],y.l),s,s,x,C.os,"N\xe3o deu para abrir o convite")
else{x=p.c
v=p.b
u=x?"Convite de "+v:"J\xe1 est\xe1s ligado a "+v
if(!p.d)x=x?v+" convidou-te para a \xc0 Nossa!. Tens 50 % de desconto na taxa de servi\xe7o da tua primeira transa\xe7\xe3o.":"Este convite j\xe1 n\xe3o conta para ti, mas podes usar a app normalmente."
else x=x?v+" convidou-te para a \xc0 Nossa!. Faz as reservas e os pagamentos com eles pela app: fica tudo com contrato, recibo e pagamento protegido.":"J\xe1 tinhas falado com "+v+" pela app \u2014 continua tudo como estava."
w=B.tK(B.a([new B.fU(r,new A.cgo(t,d),!1,s)],y.l),s,s,x,C.a0W,u)}}}return B.cO(s,C.bw,B.bE(!0,new B.Q(C.i8,B.bY(w,s,s),s),s,C.Z,!0),!0,s)}}
var z=a.updateTypes([])
A.cgp.prototype={
$1(d){return this.a.IY()},
$S:5}
A.cgh.prototype={
$0(){return this.a.y=!0},
$S:0}
A.cgi.prototype={
$0(){var x=this.a
x.y=!1
x.w=this.b},
$S:0}
A.cgj.prototype={
$0(){var x=this.a
x.y=!1
x.x=this.b.geR(0)},
$S:0}
A.cgk.prototype={
$0(){return B.ae(this.a).ad("/comecar",null,y.a)},
$S:0}
A.cgl.prototype={
$0(){return B.ae(this.a).ad("/login",null,y.a)},
$S:0}
A.cgm.prototype={
$0(){return F.a_y(this.a,null)},
$S:0}
A.cgn.prototype={
$0(){var x=this.a.gan_()
return B.ae(this.b).bQ(0,x,null)},
$S:0}
A.cgo.prototype={
$0(){var x=this.a.gan_()
return B.ae(this.b).bQ(0,x,null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.F8,B.dF)
x(A.aKK,B.dB)
x(A.cgp,B.bx)
w(B.bS,[A.cgh,A.cgi,A.cgj,A.cgk,A.cgl,A.cgm,A.cgn,A.cgo])})()
B.bF(b.typeUniverse,JSON.parse('{"F8":{"I":[],"e":[],"f":[]},"aKK":{"a2":["F8"]}}'))
var y={e:B.B("cH"),l:B.B("r<e>"),a:B.B("M?"),f:B.B("~")}};
(a=>{a["luY7anVTrQf7mbt7LC5bgRFvIw0="]=a.current})($__dart_deferred_initializers__);