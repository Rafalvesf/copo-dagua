((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
dTK(d){return new A.GV(d,null)},
GV:function GV(d,e){this.d=d
this.a=e},
aQA:function aQA(){var _=this
_.x=_.w=null
_.y=!1
_.d=$
_.c=_.a=null},
cvg:function cvg(d){this.a=d},
cv8:function cv8(d){this.a=d},
cv9:function cv9(d,e){this.a=d
this.b=e},
cva:function cva(d,e){this.a=d
this.b=e},
cvb:function cvb(d){this.a=d},
cvc:function cvc(d){this.a=d},
cvd:function cvd(d){this.a=d},
cve:function cve(d,e){this.a=d
this.b=e},
cvf:function cvf(d,e){this.a=d
this.b=e}},D,E,F
B=c[0]
C=c[2]
A=a.updateHolder(c[18],A)
D=c[379]
E=c[222]
F=c[214]
A.GV.prototype={
P(){return new A.aQA()}}
A.aQA.prototype={
ac(){this.an()
$.aD.k4$.push(new A.cvg(this))},
L2(){var x=0,w=B.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n
var $async$L2=B.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:B.wl("partner_invite_open",s.a.d.toUpperCase())
x=s.gN().W(0,$.bb(),y.e).a!==C.jc?3:4
break
case 3:x=5
return B.d(B.b1B(s.a.d),$async$L2)
case 5:x=1
break
case 4:s.m(new A.cv8(s))
u=7
x=10
return B.d(B.apX(s.a.d),$async$L2)
case 10:r=e
if(s.c==null){x=1
break}s.m(new A.cv9(s,r))
u=2
x=9
break
case 7:u=6
n=t.pop()
o=B.aa(n)
if(o instanceof B.a9r){q=o
if(s.c==null){x=1
break}s.m(new A.cva(s,q))}else throw n
x=9
break
case 6:x=2
break
case 9:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$L2,w)},
garJ(){var x=this.gN().W(0,$.bb(),y.e).b
switch(x==null?null:x.e){case C.dO:x="/home"
break
case C.dE:x="/partner-home"
break
default:x="/eventos"
break}return x},
t(d){var x,w,v,u,t=this,s=null,r="Continuar",q=t.gN().E($.bb(),y.e),p=t.w
if(q.a!==C.jc){x=B.a([new B.fO("Criar conta",new A.cvb(d),!1,s),new B.aq(B.d2(E.KD,s,s,new A.cvc(d),s,s),s)],y.l)
x.push(new B.aq(B.d2(D.adf,s,s,new A.cvd(d),s,s),s))
w=B.uU(x,s,s,"Organiza o teu evento na \xc0 Nossa!: or\xe7amento, convidados, contratos e pagamentos seguros num s\xf3 s\xedtio. Cria conta (ou entra) e o convite fica ligado a ti. Contas novas t\xeam 50 % de desconto na taxa de servi\xe7o da primeira transa\xe7\xe3o.",C.HS,"Foste convidado para a \xc0 Nossa!")}else{if(!t.y)x=p==null&&t.x==null
else x=!0
if(x)w=C.k7
else{x=t.x
if(x!=null)w=B.uU(B.a([new B.fO(r,new A.cve(t,d),!1,s)],y.l),s,s,x,C.pC,"N\xe3o deu para abrir o convite")
else{x=p.c
v=p.b
u=x?"Convite de "+v:"J\xe1 est\xe1s ligado a "+v
if(!p.d)x=x?v+" convidou-te para a \xc0 Nossa!. Tens 50 % de desconto na taxa de servi\xe7o da tua primeira transa\xe7\xe3o.":"Este convite j\xe1 n\xe3o conta para ti, mas podes usar a app normalmente."
else x=x?v+" convidou-te para a \xc0 Nossa!. Faz as reservas e os pagamentos com eles pela app: fica tudo com contrato, recibo e pagamento protegido.":"J\xe1 tinhas falado com "+v+" pela app \u2014 continua tudo como estava."
w=B.uU(B.a([new B.fO(r,new A.cvf(t,d),!1,s)],y.l),s,s,x,C.a3G,u)}}}return B.cx(s,C.bu,B.bN(!0,new B.I(C.js,B.bY(w,s,s),s),s,C.a4,!0),!0,s)}}
var z=a.updateTypes([])
A.cvg.prototype={
$1(d){return this.a.L2()},
$S:6}
A.cv8.prototype={
$0(){return this.a.y=!0},
$S:0}
A.cv9.prototype={
$0(){var x=this.a
x.y=!1
x.w=this.b},
$S:0}
A.cva.prototype={
$0(){var x=this.a
x.y=!1
x.x=this.b.geI(0)},
$S:0}
A.cvb.prototype={
$0(){return B.ac(this.a).ag("/comecar",null,y.a)},
$S:0}
A.cvc.prototype={
$0(){return B.ac(this.a).ag("/login",null,y.a)},
$S:0}
A.cvd.prototype={
$0(){return F.a2y(this.a,null)},
$S:0}
A.cve.prototype={
$0(){var x=this.a.garJ()
return B.ac(this.b).bO(0,x,null)},
$S:0}
A.cvf.prototype={
$0(){var x=this.a.garJ()
return B.ac(this.b).bO(0,x,null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.GV,B.dG)
x(A.aQA,B.dA)
x(A.cvg,B.bs)
w(B.bM,[A.cv8,A.cv9,A.cva,A.cvb,A.cvc,A.cvd,A.cve,A.cvf])})()
B.bt(b.typeUniverse,JSON.parse('{"GV":{"K":[],"e":[],"h":[]},"aQA":{"a1":["GV"]}}'))
var y={e:B.B("cI"),l:B.B("p<e>"),a:B.B("P?"),f:B.B("~")}};
(a=>{a["BvlNi4l9QqpEYJXl4gjm7RjHggs="]=a.current})($__dart_deferred_initializers__);