((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
dvk(d){return new A.F7(d,null)},
F7:function F7(d,e){this.d=d
this.a=e},
aKJ:function aKJ(){var _=this
_.x=_.w=null
_.y=!1
_.d=$
_.c=_.a=null},
cgl:function cgl(d){this.a=d},
cgd:function cgd(d){this.a=d},
cge:function cge(d,e){this.a=d
this.b=e},
cgf:function cgf(d,e){this.a=d
this.b=e},
cgg:function cgg(d){this.a=d},
cgh:function cgh(d){this.a=d},
cgi:function cgi(d){this.a=d},
cgj:function cgj(d,e){this.a=d
this.b=e},
cgk:function cgk(d,e){this.a=d
this.b=e}},D,E,F
B=c[0]
C=c[2]
A=a.updateHolder(c[17],A)
D=c[328]
E=c[184]
F=c[181]
A.F7.prototype={
P(){return new A.aKJ()}}
A.aKJ.prototype={
ag(){this.av()
$.aA.k4$.push(new A.cgl(this))},
IX(){var x=0,w=B.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n
var $async$IX=B.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:B.ta("partner_invite_open",s.a.d.toUpperCase())
x=s.gS().a_(0,$.bc(),y.e).a!==C.iC?3:4
break
case 3:x=5
return B.d(B.aVS(s.a.d),$async$IX)
case 5:x=1
break
case 4:s.p(new A.cgd(s))
u=7
x=10
return B.d(B.alb(s.a.d),$async$IX)
case 10:r=e
if(s.c==null){x=1
break}s.p(new A.cge(s,r))
u=2
x=9
break
case 7:u=6
n=t.pop()
o=B.a9(n)
if(o instanceof B.a62){q=o
if(s.c==null){x=1
break}s.p(new A.cgf(s,q))}else throw n
x=9
break
case 6:x=2
break
case 9:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$IX,w)},
gamZ(){var x=this.gS().a_(0,$.bc(),y.e).b
switch(x==null?null:x.e){case C.dm:x="/home"
break
case C.dn:x="/partner-home"
break
default:x="/eventos"
break}return x},
t(d){var x,w,v,u,t=this,s=null,r="Continuar",q=t.gS().G($.bc(),y.e),p=t.w
if(q.a!==C.iC){x=B.a([new B.fU("Criar conta",new A.cgg(d),!1,s),new B.an(B.cT(E.Is,s,s,new A.cgh(d),s,s),s)],y.l)
x.push(new B.an(B.cT(D.aas,s,s,new A.cgi(d),s,s),s))
w=B.tK(x,s,s,"Organiza o teu evento na \xc0 Nossa!: or\xe7amento, convidados, contratos e pagamentos seguros num s\xf3 s\xedtio. Cria conta (ou entra) e o convite fica ligado a ti. Contas novas t\xeam 50 % de desconto na taxa de servi\xe7o da primeira transa\xe7\xe3o.",C.G3,"Foste convidado para a \xc0 Nossa!")}else{if(!t.y)x=p==null&&t.x==null
else x=!0
if(x)w=C.kw
else{x=t.x
if(x!=null)w=B.tK(B.a([new B.fU(r,new A.cgj(t,d),!1,s)],y.l),s,s,x,C.or,"N\xe3o deu para abrir o convite")
else{x=p.c
v=p.b
u=x?"Convite de "+v:"J\xe1 est\xe1s ligado a "+v
if(!p.d)x=x?v+" convidou-te para a \xc0 Nossa!. Tens 50 % de desconto na taxa de servi\xe7o da tua primeira transa\xe7\xe3o.":"Este convite j\xe1 n\xe3o conta para ti, mas podes usar a app normalmente."
else x=x?v+" convidou-te para a \xc0 Nossa!. Faz as reservas e os pagamentos com eles pela app: fica tudo com contrato, recibo e pagamento protegido.":"J\xe1 tinhas falado com "+v+" pela app \u2014 continua tudo como estava."
w=B.tK(B.a([new B.fU(r,new A.cgk(t,d),!1,s)],y.l),s,s,x,C.a0V,u)}}}return B.cO(s,C.bw,B.bE(!0,new B.Q(C.i8,B.bY(w,s,s),s),s,C.Z,!0),!0,s)}}
var z=a.updateTypes([])
A.cgl.prototype={
$1(d){return this.a.IX()},
$S:5}
A.cgd.prototype={
$0(){return this.a.y=!0},
$S:0}
A.cge.prototype={
$0(){var x=this.a
x.y=!1
x.w=this.b},
$S:0}
A.cgf.prototype={
$0(){var x=this.a
x.y=!1
x.x=this.b.geR(0)},
$S:0}
A.cgg.prototype={
$0(){return B.ae(this.a).ad("/comecar",null,y.a)},
$S:0}
A.cgh.prototype={
$0(){return B.ae(this.a).ad("/login",null,y.a)},
$S:0}
A.cgi.prototype={
$0(){return F.a_w(this.a,null)},
$S:0}
A.cgj.prototype={
$0(){var x=this.a.gamZ()
return B.ae(this.b).bQ(0,x,null)},
$S:0}
A.cgk.prototype={
$0(){var x=this.a.gamZ()
return B.ae(this.b).bQ(0,x,null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.F7,B.dF)
x(A.aKJ,B.dB)
x(A.cgl,B.bx)
w(B.bS,[A.cgd,A.cge,A.cgf,A.cgg,A.cgh,A.cgi,A.cgj,A.cgk])})()
B.bF(b.typeUniverse,JSON.parse('{"F7":{"I":[],"e":[],"f":[]},"aKJ":{"a2":["F7"]}}'))
var y={e:B.C("cH"),l:B.C("r<e>"),a:B.C("M?"),f:B.C("~")}};
(a=>{a["i0DhjYIqP1RBzKOWkldFhqxaMkQ="]=a.current})($__dart_deferred_initializers__);