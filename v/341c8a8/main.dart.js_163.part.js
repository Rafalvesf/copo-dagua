((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
dvx(d){return new A.F4(d,null)},
F4:function F4(d,e){this.d=d
this.a=e},
aKZ:function aKZ(){var _=this
_.x=_.w=null
_.y=!1
_.d=$
_.c=_.a=null},
ch_:function ch_(d){this.a=d},
cgS:function cgS(d){this.a=d},
cgT:function cgT(d,e){this.a=d
this.b=e},
cgU:function cgU(d,e){this.a=d
this.b=e},
cgV:function cgV(d){this.a=d},
cgW:function cgW(d){this.a=d},
cgX:function cgX(d){this.a=d},
cgY:function cgY(d,e){this.a=d
this.b=e},
cgZ:function cgZ(d,e){this.a=d
this.b=e}},D,E,F
B=c[0]
C=c[2]
A=a.updateHolder(c[17],A)
D=c[323]
E=c[180]
F=c[177]
A.F4.prototype={
P(){return new A.aKZ()}}
A.aKZ.prototype={
ae(){this.aq()
$.aA.k4$.push(new A.ch_(this))},
J3(){var x=0,w=B.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n
var $async$J3=B.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:B.td("partner_invite_open",s.a.d.toUpperCase())
x=s.gS().a0(0,$.bc(),y.e).a!==C.ix?3:4
break
case 3:x=5
return B.d(B.aW4(s.a.d),$async$J3)
case 5:x=1
break
case 4:s.p(new A.cgS(s))
u=7
x=10
return B.d(B.alp(s.a.d),$async$J3)
case 10:r=e
if(s.c==null){x=1
break}s.p(new A.cgT(s,r))
u=2
x=9
break
case 7:u=6
n=t.pop()
o=B.a9(n)
if(o instanceof B.a6i){q=o
if(s.c==null){x=1
break}s.p(new A.cgU(s,q))}else throw n
x=9
break
case 6:x=2
break
case 9:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$J3,w)},
ganb(){var x=this.gS().a0(0,$.bc(),y.e).b
switch(x==null?null:x.e){case C.dr:x="/home"
break
case C.d4:x="/partner-home"
break
default:x="/eventos"
break}return x},
t(d){var x,w,v,u,t=this,s=null,r="Continuar",q=t.gS().F($.bc(),y.e),p=t.w
if(q.a!==C.ix){x=B.a([new B.h_("Criar conta",new A.cgV(d),!1,s),new B.am(B.cR(E.Iz,s,s,new A.cgW(d),s,s),s)],y.l)
x.push(new B.am(B.cR(D.aaE,s,s,new A.cgX(d),s,s),s))
w=B.tM(x,s,s,"Organiza o teu evento na \xc0 Nossa!: or\xe7amento, convidados, contratos e pagamentos seguros num s\xf3 s\xedtio. Cria conta (ou entra) e o convite fica ligado a ti. Contas novas t\xeam 50 % de desconto na taxa de servi\xe7o da primeira transa\xe7\xe3o.",C.G9,"Foste convidado para a \xc0 Nossa!")}else{if(!t.y)x=p==null&&t.x==null
else x=!0
if(x)w=C.kw
else{x=t.x
if(x!=null)w=B.tM(B.a([new B.h_(r,new A.cgY(t,d),!1,s)],y.l),s,s,x,C.ol,"N\xe3o deu para abrir o convite")
else{x=p.c
v=p.b
u=x?"Convite de "+v:"J\xe1 est\xe1s ligado a "+v
if(!p.d)x=x?v+" convidou-te para a \xc0 Nossa!. Tens 50 % de desconto na taxa de servi\xe7o da tua primeira transa\xe7\xe3o.":"Este convite j\xe1 n\xe3o conta para ti, mas podes usar a app normalmente."
else x=x?v+" convidou-te para a \xc0 Nossa!. Faz as reservas e os pagamentos com eles pela app: fica tudo com contrato, recibo e pagamento protegido.":"J\xe1 tinhas falado com "+v+" pela app \u2014 continua tudo como estava."
w=B.tM(B.a([new B.h_(r,new A.cgZ(t,d),!1,s)],y.l),s,s,x,C.a15,u)}}}return B.cO(s,C.bA,B.bF(!0,new B.S(C.i8,B.bZ(w,s,s),s),s,C.Y,!0),!0,s)}}
var z=a.updateTypes([])
A.ch_.prototype={
$1(d){return this.a.J3()},
$S:5}
A.cgS.prototype={
$0(){return this.a.y=!0},
$S:0}
A.cgT.prototype={
$0(){var x=this.a
x.y=!1
x.w=this.b},
$S:0}
A.cgU.prototype={
$0(){var x=this.a
x.y=!1
x.x=this.b.geS(0)},
$S:0}
A.cgV.prototype={
$0(){return B.ae(this.a).ag("/comecar",null,y.a)},
$S:0}
A.cgW.prototype={
$0(){return B.ae(this.a).ag("/login",null,y.a)},
$S:0}
A.cgX.prototype={
$0(){return F.a_H(this.a,null)},
$S:0}
A.cgY.prototype={
$0(){var x=this.a.ganb()
return B.ae(this.b).bQ(0,x,null)},
$S:0}
A.cgZ.prototype={
$0(){var x=this.a.ganb()
return B.ae(this.b).bQ(0,x,null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.F4,B.dE)
x(A.aKZ,B.dz)
x(A.ch_,B.bC)
w(B.bX,[A.cgS,A.cgT,A.cgU,A.cgV,A.cgW,A.cgX,A.cgY,A.cgZ])})()
B.bE(b.typeUniverse,JSON.parse('{"F4":{"G":[],"e":[],"f":[]},"aKZ":{"a0":["F4"]}}'))
var y={e:B.C("cL"),l:B.C("r<e>"),a:B.C("M?"),f:B.C("~")}};
(a=>{a["nU9kcVvjoIGcSN9onhMH1CCYevY="]=a.current})($__dart_deferred_initializers__);