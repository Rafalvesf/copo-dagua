((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
dwT(d){return new A.Fe(d,null)},
Fe:function Fe(d,e){this.d=d
this.a=e},
aLi:function aLi(){var _=this
_.x=_.w=null
_.y=!1
_.d=$
_.c=_.a=null},
chG:function chG(d){this.a=d},
chy:function chy(d){this.a=d},
chz:function chz(d,e){this.a=d
this.b=e},
chA:function chA(d,e){this.a=d
this.b=e},
chB:function chB(d){this.a=d},
chC:function chC(d){this.a=d},
chD:function chD(d){this.a=d},
chE:function chE(d,e){this.a=d
this.b=e},
chF:function chF(d,e){this.a=d
this.b=e}},D,E,F
B=c[0]
C=c[2]
A=a.updateHolder(c[17],A)
D=c[334]
E=c[185]
F=c[182]
A.Fe.prototype={
P(){return new A.aLi()}}
A.aLi.prototype={
ae(){this.ar()
$.aA.k4$.push(new A.chG(this))},
J3(){var x=0,w=B.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n
var $async$J3=B.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:B.ti("partner_invite_open",s.a.d.toUpperCase())
x=s.gS().a_(0,$.bc(),y.e).a!==C.iF?3:4
break
case 3:x=5
return B.d(B.aWu(s.a.d),$async$J3)
case 5:x=1
break
case 4:s.p(new A.chy(s))
u=7
x=10
return B.d(B.alG(s.a.d),$async$J3)
case 10:r=e
if(s.c==null){x=1
break}s.p(new A.chz(s,r))
u=2
x=9
break
case 7:u=6
n=t.pop()
o=B.a9(n)
if(o instanceof B.a6s){q=o
if(s.c==null){x=1
break}s.p(new A.chA(s,q))}else throw n
x=9
break
case 6:x=2
break
case 9:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$J3,w)},
ganh(){var x=this.gS().a_(0,$.bc(),y.e).b
switch(x==null?null:x.e){case C.dl:x="/home"
break
case C.dm:x="/partner-home"
break
default:x="/eventos"
break}return x},
t(d){var x,w,v,u,t=this,s=null,r="Continuar",q=t.gS().F($.bc(),y.e),p=t.w
if(q.a!==C.iF){x=B.a([new B.fZ("Criar conta",new A.chB(d),!1,s),new B.an(B.cT(E.IH,s,s,new A.chC(d),s,s),s)],y.l)
x.push(new B.an(B.cT(D.aaQ,s,s,new A.chD(d),s,s),s))
w=B.tR(x,s,s,"Organiza o teu evento na \xc0 Nossa!: or\xe7amento, convidados, contratos e pagamentos seguros num s\xf3 s\xedtio. Cria conta (ou entra) e o convite fica ligado a ti. Contas novas t\xeam 50 % de desconto na taxa de servi\xe7o da primeira transa\xe7\xe3o.",C.Gi,"Foste convidado para a \xc0 Nossa!")}else{if(!t.y)x=p==null&&t.x==null
else x=!0
if(x)w=C.ky
else{x=t.x
if(x!=null)w=B.tR(B.a([new B.fZ(r,new A.chE(t,d),!1,s)],y.l),s,s,x,C.ow,"N\xe3o deu para abrir o convite")
else{x=p.c
v=p.b
u=x?"Convite de "+v:"J\xe1 est\xe1s ligado a "+v
if(!p.d)x=x?v+" convidou-te para a \xc0 Nossa!. Tens 50 % de desconto na taxa de servi\xe7o da tua primeira transa\xe7\xe3o.":"Este convite j\xe1 n\xe3o conta para ti, mas podes usar a app normalmente."
else x=x?v+" convidou-te para a \xc0 Nossa!. Faz as reservas e os pagamentos com eles pela app: fica tudo com contrato, recibo e pagamento protegido.":"J\xe1 tinhas falado com "+v+" pela app \u2014 continua tudo como estava."
w=B.tR(B.a([new B.fZ(r,new A.chF(t,d),!1,s)],y.l),s,s,x,C.a1c,u)}}}return B.cN(s,C.bz,B.bG(!0,new B.Q(C.ic,B.bX(w,s,s),s),s,C.Z,!0),!0,s)}}
var z=a.updateTypes([])
A.chG.prototype={
$1(d){return this.a.J3()},
$S:5}
A.chy.prototype={
$0(){return this.a.y=!0},
$S:0}
A.chz.prototype={
$0(){var x=this.a
x.y=!1
x.w=this.b},
$S:0}
A.chA.prototype={
$0(){var x=this.a
x.y=!1
x.x=this.b.geT(0)},
$S:0}
A.chB.prototype={
$0(){return B.ae(this.a).af("/comecar",null,y.a)},
$S:0}
A.chC.prototype={
$0(){return B.ae(this.a).af("/login",null,y.a)},
$S:0}
A.chD.prototype={
$0(){return F.a_V(this.a,null)},
$S:0}
A.chE.prototype={
$0(){var x=this.a.ganh()
return B.ae(this.b).bQ(0,x,null)},
$S:0}
A.chF.prototype={
$0(){var x=this.a.ganh()
return B.ae(this.b).bQ(0,x,null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.Fe,B.dH)
x(A.aLi,B.dB)
x(A.chG,B.by)
w(B.bR,[A.chy,A.chz,A.chA,A.chB,A.chC,A.chD,A.chE,A.chF])})()
B.bE(b.typeUniverse,JSON.parse('{"Fe":{"H":[],"e":[],"f":[]},"aLi":{"a_":["Fe"]}}'))
var y={e:B.C("cH"),l:B.C("r<e>"),a:B.C("N?"),f:B.C("~")}};
(a=>{a["VfFmSCWbkPok8EgUKx6FWxaE7ow="]=a.current})($__dart_deferred_initializers__);