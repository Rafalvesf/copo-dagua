((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
dvZ(d){return new A.F7(d,null)},
F7:function F7(d,e){this.d=d
this.a=e},
aL6:function aL6(){var _=this
_.x=_.w=null
_.y=!1
_.d=$
_.c=_.a=null},
chc:function chc(d){this.a=d},
ch4:function ch4(d){this.a=d},
ch5:function ch5(d,e){this.a=d
this.b=e},
ch6:function ch6(d,e){this.a=d
this.b=e},
ch7:function ch7(d){this.a=d},
ch8:function ch8(d){this.a=d},
ch9:function ch9(d){this.a=d},
cha:function cha(d,e){this.a=d
this.b=e},
chb:function chb(d,e){this.a=d
this.b=e}},D,E,F
B=c[0]
C=c[2]
A=a.updateHolder(c[17],A)
D=c[339]
E=c[188]
F=c[184]
A.F7.prototype={
P(){return new A.aL6()}}
A.aL6.prototype={
ae(){this.ar()
$.aB.k4$.push(new A.chc(this))},
J1(){var x=0,w=B.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n
var $async$J1=B.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:B.tf("partner_invite_open",s.a.d.toUpperCase())
x=s.gS().a0(0,$.bc(),y.e).a!==C.iz?3:4
break
case 3:x=5
return B.d(B.aWg(s.a.d),$async$J1)
case 5:x=1
break
case 4:s.p(new A.ch4(s))
u=7
x=10
return B.d(B.alx(s.a.d),$async$J1)
case 10:r=e
if(s.c==null){x=1
break}s.p(new A.ch5(s,r))
u=2
x=9
break
case 7:u=6
n=t.pop()
o=B.a9(n)
if(o instanceof B.a6l){q=o
if(s.c==null){x=1
break}s.p(new A.ch6(s,q))}else throw n
x=9
break
case 6:x=2
break
case 9:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$J1,w)},
gane(){var x=this.gS().a0(0,$.bc(),y.e).b
switch(x==null?null:x.e){case C.dm:x="/home"
break
case C.dn:x="/partner-home"
break
default:x="/eventos"
break}return x},
t(d){var x,w,v,u,t=this,s=null,r="Continuar",q=t.gS().G($.bc(),y.e),p=t.w
if(q.a!==C.iz){x=B.a([new B.h_("Criar conta",new A.ch7(d),!1,s),new B.am(B.cR(E.ID,s,s,new A.ch8(d),s,s),s)],y.l)
x.push(new B.am(B.cR(D.aaD,s,s,new A.ch9(d),s,s),s))
w=B.tO(x,s,s,"Organiza o teu evento na \xc0 Nossa!: or\xe7amento, convidados, contratos e pagamentos seguros num s\xf3 s\xedtio. Cria conta (ou entra) e o convite fica ligado a ti. Contas novas t\xeam 50 % de desconto na taxa de servi\xe7o da primeira transa\xe7\xe3o.",C.Ge,"Foste convidado para a \xc0 Nossa!")}else{if(!t.y)x=p==null&&t.x==null
else x=!0
if(x)w=C.kw
else{x=t.x
if(x!=null)w=B.tO(B.a([new B.h_(r,new A.cha(t,d),!1,s)],y.l),s,s,x,C.oq,"N\xe3o deu para abrir o convite")
else{x=p.c
v=p.b
u=x?"Convite de "+v:"J\xe1 est\xe1s ligado a "+v
if(!p.d)x=x?v+" convidou-te para a \xc0 Nossa!. Tens 50 % de desconto na taxa de servi\xe7o da tua primeira transa\xe7\xe3o.":"Este convite j\xe1 n\xe3o conta para ti, mas podes usar a app normalmente."
else x=x?v+" convidou-te para a \xc0 Nossa!. Faz as reservas e os pagamentos com eles pela app: fica tudo com contrato, recibo e pagamento protegido.":"J\xe1 tinhas falado com "+v+" pela app \u2014 continua tudo como estava."
w=B.tO(B.a([new B.h_(r,new A.chb(t,d),!1,s)],y.l),s,s,x,C.a13,u)}}}return B.cN(s,C.bx,B.bF(!0,new B.Q(C.ib,B.bZ(w,s,s),s),s,C.Z,!0),!0,s)}}
var z=a.updateTypes([])
A.chc.prototype={
$1(d){return this.a.J1()},
$S:5}
A.ch4.prototype={
$0(){return this.a.y=!0},
$S:0}
A.ch5.prototype={
$0(){var x=this.a
x.y=!1
x.w=this.b},
$S:0}
A.ch6.prototype={
$0(){var x=this.a
x.y=!1
x.x=this.b.geT(0)},
$S:0}
A.ch7.prototype={
$0(){return B.ae(this.a).ag("/comecar",null,y.a)},
$S:0}
A.ch8.prototype={
$0(){return B.ae(this.a).ag("/login",null,y.a)},
$S:0}
A.ch9.prototype={
$0(){return F.a_P(this.a,null)},
$S:0}
A.cha.prototype={
$0(){var x=this.a.gane()
return B.ae(this.b).bQ(0,x,null)},
$S:0}
A.chb.prototype={
$0(){var x=this.a.gane()
return B.ae(this.b).bQ(0,x,null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.F7,B.dN)
x(A.aL6,B.dD)
x(A.chc,B.bv)
w(B.bU,[A.ch4,A.ch5,A.ch6,A.ch7,A.ch8,A.ch9,A.cha,A.chb])})()
B.bD(b.typeUniverse,JSON.parse('{"F7":{"H":[],"e":[],"f":[]},"aL6":{"Z":["F7"]}}'))
var y={e:B.B("cH"),l:B.B("r<e>"),a:B.B("M?"),f:B.B("~")}};
(a=>{a["ROymwrwtCXtwqWSEo7YvojeLiqg="]=a.current})($__dart_deferred_initializers__);