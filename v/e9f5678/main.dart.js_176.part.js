((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
dBJ(d){return new A.Fm(d,null)},
Fm:function Fm(d,e){this.d=d
this.a=e},
aMa:function aMa(){var _=this
_.x=_.w=null
_.y=!1
_.d=$
_.c=_.a=null},
cki:function cki(d){this.a=d},
cka:function cka(d){this.a=d},
ckb:function ckb(d,e){this.a=d
this.b=e},
ckc:function ckc(d,e){this.a=d
this.b=e},
ckd:function ckd(d){this.a=d},
cke:function cke(d){this.a=d},
ckf:function ckf(d){this.a=d},
ckg:function ckg(d,e){this.a=d
this.b=e},
ckh:function ckh(d,e){this.a=d
this.b=e}},D,E,F
B=c[0]
C=c[2]
A=a.updateHolder(c[17],A)
D=c[334]
E=c[194]
F=c[189]
A.Fm.prototype={
P(){return new A.aMa()}}
A.aMa.prototype={
af(){this.ar()
$.ay.k4$.push(new A.cki(this))},
JG(){var x=0,w=B.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n
var $async$JG=B.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:B.tj("partner_invite_open",s.a.d.toUpperCase())
x=s.gR().a_(0,$.bb(),y.e).a!==C.iS?3:4
break
case 3:x=5
return B.d(B.aXG(s.a.d),$async$JG)
case 5:x=1
break
case 4:s.p(new A.cka(s))
u=7
x=10
return B.d(B.amj(s.a.d),$async$JG)
case 10:r=e
if(s.c==null){x=1
break}s.p(new A.ckb(s,r))
u=2
x=9
break
case 7:u=6
n=t.pop()
o=B.a9(n)
if(o instanceof B.a6P){q=o
if(s.c==null){x=1
break}s.p(new A.ckc(s,q))}else throw n
x=9
break
case 6:x=2
break
case 9:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$JG,w)},
gao6(){var x=this.gR().a_(0,$.bb(),y.e).b
switch(x==null?null:x.e){case C.dE:x="/home"
break
case C.dp:x="/partner-home"
break
default:x="/eventos"
break}return x},
t(d){var x,w,v,u,t=this,s=null,r="Continuar",q=t.gR().F($.bb(),y.e),p=t.w
if(q.a!==C.iS){x=B.a([new B.fJ("Criar conta",new A.ckd(d),!1,s),new B.ap(B.cY(E.Jd,s,s,new A.cke(d),s,s),s)],y.l)
x.push(new B.ap(B.cY(D.abl,s,s,new A.ckf(d),s,s),s))
w=B.tV(x,s,s,"Organiza o teu evento na \xc0 Nossa!: or\xe7amento, convidados, contratos e pagamentos seguros num s\xf3 s\xedtio. Cria conta (ou entra) e o convite fica ligado a ti. Contas novas t\xeam 50 % de desconto na taxa de servi\xe7o da primeira transa\xe7\xe3o.",C.Gy,"Foste convidado para a \xc0 Nossa!")}else{if(!t.y)x=p==null&&t.x==null
else x=!0
if(x)w=C.kH
else{x=t.x
if(x!=null)w=B.tV(B.a([new B.fJ(r,new A.ckg(t,d),!1,s)],y.l),s,s,x,C.oT,"N\xe3o deu para abrir o convite")
else{x=p.c
v=p.b
u=x?"Convite de "+v:"J\xe1 est\xe1s ligado a "+v
if(!p.d)x=x?v+" convidou-te para a \xc0 Nossa!. Tens 50 % de desconto na taxa de servi\xe7o da tua primeira transa\xe7\xe3o.":"Este convite j\xe1 n\xe3o conta para ti, mas podes usar a app normalmente."
else x=x?v+" convidou-te para a \xc0 Nossa!. Faz as reservas e os pagamentos com eles pela app: fica tudo com contrato, recibo e pagamento protegido.":"J\xe1 tinhas falado com "+v+" pela app \u2014 continua tudo como estava."
w=B.tV(B.a([new B.fJ(r,new A.ckh(t,d),!1,s)],y.l),s,s,x,C.a1H,u)}}}return B.cP(s,C.bt,B.bI(!0,new B.N(C.is,B.c7(w,s,s),s),s,C.a0,!0),!0,s)}}
var z=a.updateTypes([])
A.cki.prototype={
$1(d){return this.a.JG()},
$S:4}
A.cka.prototype={
$0(){return this.a.y=!0},
$S:0}
A.ckb.prototype={
$0(){var x=this.a
x.y=!1
x.w=this.b},
$S:0}
A.ckc.prototype={
$0(){var x=this.a
x.y=!1
x.x=this.b.gf4(0)},
$S:0}
A.ckd.prototype={
$0(){return B.af(this.a).ah("/comecar",null,y.a)},
$S:0}
A.cke.prototype={
$0(){return B.af(this.a).ah("/login",null,y.a)},
$S:0}
A.ckf.prototype={
$0(){return F.a0g(this.a,null)},
$S:0}
A.ckg.prototype={
$0(){var x=this.a.gao6()
return B.af(this.b).bR(0,x,null)},
$S:0}
A.ckh.prototype={
$0(){var x=this.a.gao6()
return B.af(this.b).bR(0,x,null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.Fm,B.dG)
x(A.aMa,B.dz)
x(A.cki,B.by)
w(B.bR,[A.cka,A.ckb,A.ckc,A.ckd,A.cke,A.ckf,A.ckg,A.ckh])})()
B.bB(b.typeUniverse,JSON.parse('{"Fm":{"I":[],"e":[],"f":[]},"aMa":{"Z":["Fm"]}}'))
var y={e:B.B("cD"),l:B.B("r<e>"),a:B.B("O?"),f:B.B("~")}};
(a=>{a["b3/kGSTiPoLrFOrOCxgcLC3QD8c="]=a.current})($__dart_deferred_initializers__);