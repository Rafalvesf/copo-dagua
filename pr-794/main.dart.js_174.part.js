((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
dob(d){return new A.Eo(d,null)},
Eo:function Eo(d,e){this.d=d
this.a=e},
aHU:function aHU(){var _=this
_.x=_.w=null
_.y=!1
_.d=$
_.c=_.a=null},
caV:function caV(d){this.a=d},
caN:function caN(d){this.a=d},
caO:function caO(d,e){this.a=d
this.b=e},
caP:function caP(d,e){this.a=d
this.b=e},
caQ:function caQ(d){this.a=d},
caR:function caR(d){this.a=d},
caS:function caS(d){this.a=d},
caT:function caT(d,e){this.a=d
this.b=e},
caU:function caU(d,e){this.a=d
this.b=e}},D,E,F
B=c[0]
C=c[2]
A=a.updateHolder(c[17],A)
D=c[322]
E=c[185]
F=c[181]
A.Eo.prototype={
R(){return new A.aHU()}}
A.aHU.prototype={
ad(){this.aq()
$.ay.ry$.push(new A.caV(this))},
ID(){var x=0,w=B.m(y.f),v,u=2,t=[],s=this,r,q,p,o,n
var $async$ID=B.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:B.rO("partner_invite_open",s.a.d.toUpperCase())
x=s.gS().a0(0,$.b8(),y.e).a!==C.iD?3:4
break
case 3:x=5
return B.d(B.aT2(s.a.d),$async$ID)
case 5:x=1
break
case 4:s.n(new A.caN(s))
u=7
x=10
return B.d(B.ajN(s.a.d),$async$ID)
case 10:r=e
if(s.c==null){x=1
break}s.n(new A.caO(s,r))
u=2
x=9
break
case 7:u=6
n=t.pop()
o=B.ad(n)
if(o instanceof B.a4I){q=o
if(s.c==null){x=1
break}s.n(new A.caP(s,q))}else throw n
x=9
break
case 6:x=2
break
case 9:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$ID,w)},
galR(){var x=this.gS().a0(0,$.b8(),y.e).b
switch(x==null?null:x.e){case C.dq:x="/home"
break
case C.dr:x="/partner-home"
break
default:x="/eventos"
break}return x},
t(d){var x,w,v,u,t=this,s=null,r="Continuar",q=t.gS().F($.b8(),y.e),p=t.w
if(q.a!==C.iD){x=B.a([new B.fR("Criar conta",new A.caQ(d),!1,s),new B.ak(B.cO(E.Ij,s,s,new A.caR(d),s,s),s)],y.l)
x.push(new B.ak(B.cO(D.aak,s,s,new A.caS(d),s,s),s))
w=B.tn(x,s,s,"Organiza o teu evento na \xc0 Nossa!: or\xe7amento, convidados, contratos e pagamentos seguros num s\xf3 s\xedtio. Cria conta (ou entra) e o convite fica ligado a ti. Contas novas t\xeam 50 % de desconto na taxa de servi\xe7o da primeira transa\xe7\xe3o.",C.FR,"Foste convidado para a \xc0 Nossa!")}else{if(!t.y)x=p==null&&t.x==null
else x=!0
if(x)w=C.ks
else{x=t.x
if(x!=null)w=B.tn(B.a([new B.fR(r,new A.caT(t,d),!1,s)],y.l),s,s,x,C.ou,"N\xe3o deu para abrir o convite")
else{x=p.c
v=p.b
u=x?"Convite de "+v:"J\xe1 est\xe1s ligado a "+v
if(!p.d)x=x?v+" convidou-te para a \xc0 Nossa!. Tens 50 % de desconto na taxa de servi\xe7o da tua primeira transa\xe7\xe3o.":"Este convite j\xe1 n\xe3o conta para ti, mas podes usar a app normalmente."
else x=x?v+" convidou-te para a \xc0 Nossa!. Faz as reservas e os pagamentos com eles pela app: fica tudo com contrato, recibo e pagamento protegido.":"J\xe1 tinhas falado com "+v+" pela app \u2014 continua tudo como estava."
w=B.tn(B.a([new B.fR(r,new A.caU(t,d),!1,s)],y.l),s,s,x,C.a0O,u)}}}return B.cN(s,C.bu,B.bE(!0,new B.N(C.ic,B.bS(w,s,s),s),s,C.a_,!0),!0,s)}}
var z=a.updateTypes([])
A.caV.prototype={
$1(d){return this.a.ID()},
$S:4}
A.caN.prototype={
$0(){return this.a.y=!0},
$S:0}
A.caO.prototype={
$0(){var x=this.a
x.y=!1
x.w=this.b},
$S:0}
A.caP.prototype={
$0(){var x=this.a
x.y=!1
x.x=this.b.geJ(0)},
$S:0}
A.caQ.prototype={
$0(){return B.ab(this.a).af("/comecar",null,y.a)},
$S:0}
A.caR.prototype={
$0(){return B.ab(this.a).af("/login",null,y.a)},
$S:0}
A.caS.prototype={
$0(){return F.Ze(this.a,null)},
$S:0}
A.caT.prototype={
$0(){var x=this.a.galR()
return B.ab(this.b).bN(0,x,null)},
$S:0}
A.caU.prototype={
$0(){var x=this.a.galR()
return B.ab(this.b).bN(0,x,null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.Eo,B.dA)
x(A.aHU,B.dx)
x(A.caV,B.bA)
w(B.bW,[A.caN,A.caO,A.caP,A.caQ,A.caR,A.caS,A.caT,A.caU])})()
B.bH(b.typeUniverse,JSON.parse('{"Eo":{"G":[],"e":[]},"aHU":{"a0":["Eo"]}}'))
var y={e:B.A("cF"),l:B.A("q<e>"),a:B.A("O?"),f:B.A("~")}};
(a=>{a["/AYBgoxczjMzEAAdn334UeyAGQQ="]=a.current})($__dart_deferred_initializers__);