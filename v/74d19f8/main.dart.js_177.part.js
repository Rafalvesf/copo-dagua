((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
dvW(d){return new A.F9(d,null)},
F9:function F9(d,e){this.d=d
this.a=e},
aL4:function aL4(){var _=this
_.x=_.w=null
_.y=!1
_.d=$
_.c=_.a=null},
ch8:function ch8(d){this.a=d},
ch0:function ch0(d){this.a=d},
ch1:function ch1(d,e){this.a=d
this.b=e},
ch2:function ch2(d,e){this.a=d
this.b=e},
ch3:function ch3(d){this.a=d},
ch4:function ch4(d){this.a=d},
ch5:function ch5(d){this.a=d},
ch6:function ch6(d,e){this.a=d
this.b=e},
ch7:function ch7(d,e){this.a=d
this.b=e}},D,E,F
B=c[0]
C=c[2]
A=a.updateHolder(c[17],A)
D=c[343]
E=c[189]
F=c[185]
A.F9.prototype={
P(){return new A.aL4()}}
A.aL4.prototype={
ae(){this.ar()
$.aB.k4$.push(new A.ch8(this))},
J1(){var x=0,w=B.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n
var $async$J1=B.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:B.tf("partner_invite_open",s.a.d.toUpperCase())
x=s.gS().a0(0,$.bc(),y.e).a!==C.iB?3:4
break
case 3:x=5
return B.d(B.aWe(s.a.d),$async$J1)
case 5:x=1
break
case 4:s.p(new A.ch0(s))
u=7
x=10
return B.d(B.alv(s.a.d),$async$J1)
case 10:r=e
if(s.c==null){x=1
break}s.p(new A.ch1(s,r))
u=2
x=9
break
case 7:u=6
n=t.pop()
o=B.a9(n)
if(o instanceof B.a6k){q=o
if(s.c==null){x=1
break}s.p(new A.ch2(s,q))}else throw n
x=9
break
case 6:x=2
break
case 9:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$J1,w)},
gane(){var x=this.gS().a0(0,$.bc(),y.e).b
switch(x==null?null:x.e){case C.dk:x="/home"
break
case C.dl:x="/partner-home"
break
default:x="/eventos"
break}return x},
t(d){var x,w,v,u,t=this,s=null,r="Continuar",q=t.gS().G($.bc(),y.e),p=t.w
if(q.a!==C.iB){x=B.a([new B.h_("Criar conta",new A.ch3(d),!1,s),new B.am(B.cR(E.IC,s,s,new A.ch4(d),s,s),s)],y.l)
x.push(new B.am(B.cR(D.aaG,s,s,new A.ch5(d),s,s),s))
w=B.tP(x,s,s,"Organiza o teu evento na \xc0 Nossa!: or\xe7amento, convidados, contratos e pagamentos seguros num s\xf3 s\xedtio. Cria conta (ou entra) e o convite fica ligado a ti. Contas novas t\xeam 50 % de desconto na taxa de servi\xe7o da primeira transa\xe7\xe3o.",C.Gd,"Foste convidado para a \xc0 Nossa!")}else{if(!t.y)x=p==null&&t.x==null
else x=!0
if(x)w=C.kx
else{x=t.x
if(x!=null)w=B.tP(B.a([new B.h_(r,new A.ch6(t,d),!1,s)],y.l),s,s,x,C.oq,"N\xe3o deu para abrir o convite")
else{x=p.c
v=p.b
u=x?"Convite de "+v:"J\xe1 est\xe1s ligado a "+v
if(!p.d)x=x?v+" convidou-te para a \xc0 Nossa!. Tens 50 % de desconto na taxa de servi\xe7o da tua primeira transa\xe7\xe3o.":"Este convite j\xe1 n\xe3o conta para ti, mas podes usar a app normalmente."
else x=x?v+" convidou-te para a \xc0 Nossa!. Faz as reservas e os pagamentos com eles pela app: fica tudo com contrato, recibo e pagamento protegido.":"J\xe1 tinhas falado com "+v+" pela app \u2014 continua tudo como estava."
w=B.tP(B.a([new B.h_(r,new A.ch7(t,d),!1,s)],y.l),s,s,x,C.a16,u)}}}return B.cN(s,C.by,B.bF(!0,new B.Q(C.ic,B.bY(w,s,s),s),s,C.Z,!0),!0,s)}}
var z=a.updateTypes([])
A.ch8.prototype={
$1(d){return this.a.J1()},
$S:5}
A.ch0.prototype={
$0(){return this.a.y=!0},
$S:0}
A.ch1.prototype={
$0(){var x=this.a
x.y=!1
x.w=this.b},
$S:0}
A.ch2.prototype={
$0(){var x=this.a
x.y=!1
x.x=this.b.geT(0)},
$S:0}
A.ch3.prototype={
$0(){return B.ae(this.a).ag("/comecar",null,y.a)},
$S:0}
A.ch4.prototype={
$0(){return B.ae(this.a).ag("/login",null,y.a)},
$S:0}
A.ch5.prototype={
$0(){return F.a_O(this.a,null)},
$S:0}
A.ch6.prototype={
$0(){var x=this.a.gane()
return B.ae(this.b).bQ(0,x,null)},
$S:0}
A.ch7.prototype={
$0(){var x=this.a.gane()
return B.ae(this.b).bQ(0,x,null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.F9,B.dN)
x(A.aL4,B.dF)
x(A.ch8,B.bv)
w(B.bQ,[A.ch0,A.ch1,A.ch2,A.ch3,A.ch4,A.ch5,A.ch6,A.ch7])})()
B.bC(b.typeUniverse,JSON.parse('{"F9":{"H":[],"e":[],"f":[]},"aL4":{"Z":["F9"]}}'))
var y={e:B.B("cH"),l:B.B("r<e>"),a:B.B("M?"),f:B.B("~")}};
(a=>{a["Hhe58RzeGoee290g1O7W7ZBS7nI="]=a.current})($__dart_deferred_initializers__);