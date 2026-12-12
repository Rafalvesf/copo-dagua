((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
dvC(d){return new A.F5(d,null)},
F5:function F5(d,e){this.d=d
this.a=e},
aL3:function aL3(){var _=this
_.x=_.w=null
_.y=!1
_.d=$
_.c=_.a=null},
ch4:function ch4(d){this.a=d},
cgX:function cgX(d){this.a=d},
cgY:function cgY(d,e){this.a=d
this.b=e},
cgZ:function cgZ(d,e){this.a=d
this.b=e},
ch_:function ch_(d){this.a=d},
ch0:function ch0(d){this.a=d},
ch1:function ch1(d){this.a=d},
ch2:function ch2(d,e){this.a=d
this.b=e},
ch3:function ch3(d,e){this.a=d
this.b=e}},D,E,F
B=c[0]
C=c[2]
A=a.updateHolder(c[17],A)
D=c[334]
E=c[189]
F=c[184]
A.F5.prototype={
P(){return new A.aL3()}}
A.aL3.prototype={
ac(){this.ap()
$.aA.k4$.push(new A.ch4(this))},
J6(){var x=0,w=B.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n
var $async$J6=B.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:B.tf("partner_invite_open",s.a.d.toUpperCase())
x=s.gS().a0(0,$.bb(),y.e).a!==C.ix?3:4
break
case 3:x=5
return B.d(B.aW8(s.a.d),$async$J6)
case 5:x=1
break
case 4:s.p(new A.cgX(s))
u=7
x=10
return B.d(B.alv(s.a.d),$async$J6)
case 10:r=e
if(s.c==null){x=1
break}s.p(new A.cgY(s,r))
u=2
x=9
break
case 7:u=6
n=t.pop()
o=B.a9(n)
if(o instanceof B.a6k){q=o
if(s.c==null){x=1
break}s.p(new A.cgZ(s,q))}else throw n
x=9
break
case 6:x=2
break
case 9:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$J6,w)},
ganh(){var x=this.gS().a0(0,$.bb(),y.e).b
switch(x==null?null:x.e){case C.dq:x="/home"
break
case C.d4:x="/partner-home"
break
default:x="/eventos"
break}return x},
t(d){var x,w,v,u,t=this,s=null,r="Continuar",q=t.gS().F($.bb(),y.e),p=t.w
if(q.a!==C.ix){x=B.a([new B.h_("Criar conta",new A.ch_(d),!1,s),new B.al(B.cP(E.IA,s,s,new A.ch0(d),s,s),s)],y.l)
x.push(new B.al(B.cP(D.aaG,s,s,new A.ch1(d),s,s),s))
w=B.tN(x,s,s,"Organiza o teu evento na \xc0 Nossa!: or\xe7amento, convidados, contratos e pagamentos seguros num s\xf3 s\xedtio. Cria conta (ou entra) e o convite fica ligado a ti. Contas novas t\xeam 50 % de desconto na taxa de servi\xe7o da primeira transa\xe7\xe3o.",C.Gc,"Foste convidado para a \xc0 Nossa!")}else{if(!t.y)x=p==null&&t.x==null
else x=!0
if(x)w=C.kw
else{x=t.x
if(x!=null)w=B.tN(B.a([new B.h_(r,new A.ch2(t,d),!1,s)],y.l),s,s,x,C.ol,"N\xe3o deu para abrir o convite")
else{x=p.c
v=p.b
u=x?"Convite de "+v:"J\xe1 est\xe1s ligado a "+v
if(!p.d)x=x?v+" convidou-te para a \xc0 Nossa!. Tens 50 % de desconto na taxa de servi\xe7o da tua primeira transa\xe7\xe3o.":"Este convite j\xe1 n\xe3o conta para ti, mas podes usar a app normalmente."
else x=x?v+" convidou-te para a \xc0 Nossa!. Faz as reservas e os pagamentos com eles pela app: fica tudo com contrato, recibo e pagamento protegido.":"J\xe1 tinhas falado com "+v+" pela app \u2014 continua tudo como estava."
w=B.tN(B.a([new B.h_(r,new A.ch3(t,d),!1,s)],y.l),s,s,x,C.a17,u)}}}return B.cO(s,C.bA,B.bF(!0,new B.S(C.i6,B.bY(w,s,s),s),s,C.Y,!0),!0,s)}}
var z=a.updateTypes([])
A.ch4.prototype={
$1(d){return this.a.J6()},
$S:5}
A.cgX.prototype={
$0(){return this.a.y=!0},
$S:0}
A.cgY.prototype={
$0(){var x=this.a
x.y=!1
x.w=this.b},
$S:0}
A.cgZ.prototype={
$0(){var x=this.a
x.y=!1
x.x=this.b.geT(0)},
$S:0}
A.ch_.prototype={
$0(){return B.ae(this.a).ag("/comecar",null,y.a)},
$S:0}
A.ch0.prototype={
$0(){return B.ae(this.a).ag("/login",null,y.a)},
$S:0}
A.ch1.prototype={
$0(){return F.a_I(this.a,null)},
$S:0}
A.ch2.prototype={
$0(){var x=this.a.ganh()
return B.ae(this.b).bQ(0,x,null)},
$S:0}
A.ch3.prototype={
$0(){var x=this.a.ganh()
return B.ae(this.b).bQ(0,x,null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.F5,B.dC)
x(A.aL3,B.dx)
x(A.ch4,B.bv)
w(B.bN,[A.cgX,A.cgY,A.cgZ,A.ch_,A.ch0,A.ch1,A.ch2,A.ch3])})()
B.bq(b.typeUniverse,JSON.parse('{"F5":{"G":[],"e":[],"f":[]},"aL3":{"Z":["F5"]}}'))
var y={e:B.A("cH"),l:B.A("r<e>"),a:B.A("L?"),f:B.A("~")}};
(a=>{a["b9ndaiXo1ZZRR7scflTHL+DxgXM="]=a.current})($__dart_deferred_initializers__);