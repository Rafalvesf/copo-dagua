((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
dvm(d){return new A.F5(d,null)},
F5:function F5(d,e){this.d=d
this.a=e},
aKY:function aKY(){var _=this
_.x=_.w=null
_.y=!1
_.d=$
_.c=_.a=null},
cgT:function cgT(d){this.a=d},
cgL:function cgL(d){this.a=d},
cgM:function cgM(d,e){this.a=d
this.b=e},
cgN:function cgN(d,e){this.a=d
this.b=e},
cgO:function cgO(d){this.a=d},
cgP:function cgP(d){this.a=d},
cgQ:function cgQ(d){this.a=d},
cgR:function cgR(d,e){this.a=d
this.b=e},
cgS:function cgS(d,e){this.a=d
this.b=e}},D,E,F
B=c[0]
C=c[2]
A=a.updateHolder(c[17],A)
D=c[334]
E=c[187]
F=c[184]
A.F5.prototype={
P(){return new A.aKY()}}
A.aKY.prototype={
ad(){this.aq()
$.aA.k4$.push(new A.cgT(this))},
J4(){var x=0,w=B.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n
var $async$J4=B.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:B.tg("partner_invite_open",s.a.d.toUpperCase())
x=s.gS().a0(0,$.bc(),y.e).a!==C.ix?3:4
break
case 3:x=5
return B.d(B.aW2(s.a.d),$async$J4)
case 5:x=1
break
case 4:s.p(new A.cgL(s))
u=7
x=10
return B.d(B.alo(s.a.d),$async$J4)
case 10:r=e
if(s.c==null){x=1
break}s.p(new A.cgM(s,r))
u=2
x=9
break
case 7:u=6
n=t.pop()
o=B.a9(n)
if(o instanceof B.a6g){q=o
if(s.c==null){x=1
break}s.p(new A.cgN(s,q))}else throw n
x=9
break
case 6:x=2
break
case 9:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$J4,w)},
ganc(){var x=this.gS().a0(0,$.bc(),y.e).b
switch(x==null?null:x.e){case C.dr:x="/home"
break
case C.d4:x="/partner-home"
break
default:x="/eventos"
break}return x},
t(d){var x,w,v,u,t=this,s=null,r="Continuar",q=t.gS().G($.bc(),y.e),p=t.w
if(q.a!==C.ix){x=B.a([new B.h_("Criar conta",new A.cgO(d),!1,s),new B.am(B.cR(E.IB,s,s,new A.cgP(d),s,s),s)],y.l)
x.push(new B.am(B.cR(D.aaF,s,s,new A.cgQ(d),s,s),s))
w=B.tO(x,s,s,"Organiza o teu evento na \xc0 Nossa!: or\xe7amento, convidados, contratos e pagamentos seguros num s\xf3 s\xedtio. Cria conta (ou entra) e o convite fica ligado a ti. Contas novas t\xeam 50 % de desconto na taxa de servi\xe7o da primeira transa\xe7\xe3o.",C.Gd,"Foste convidado para a \xc0 Nossa!")}else{if(!t.y)x=p==null&&t.x==null
else x=!0
if(x)w=C.kx
else{x=t.x
if(x!=null)w=B.tO(B.a([new B.h_(r,new A.cgR(t,d),!1,s)],y.l),s,s,x,C.om,"N\xe3o deu para abrir o convite")
else{x=p.c
v=p.b
u=x?"Convite de "+v:"J\xe1 est\xe1s ligado a "+v
if(!p.d)x=x?v+" convidou-te para a \xc0 Nossa!. Tens 50 % de desconto na taxa de servi\xe7o da tua primeira transa\xe7\xe3o.":"Este convite j\xe1 n\xe3o conta para ti, mas podes usar a app normalmente."
else x=x?v+" convidou-te para a \xc0 Nossa!. Faz as reservas e os pagamentos com eles pela app: fica tudo com contrato, recibo e pagamento protegido.":"J\xe1 tinhas falado com "+v+" pela app \u2014 continua tudo como estava."
w=B.tO(B.a([new B.h_(r,new A.cgS(t,d),!1,s)],y.l),s,s,x,C.a17,u)}}}return B.cO(s,C.bA,B.bF(!0,new B.S(C.i8,B.c_(w,s,s),s),s,C.Y,!0),!0,s)}}
var z=a.updateTypes([])
A.cgT.prototype={
$1(d){return this.a.J4()},
$S:5}
A.cgL.prototype={
$0(){return this.a.y=!0},
$S:0}
A.cgM.prototype={
$0(){var x=this.a
x.y=!1
x.w=this.b},
$S:0}
A.cgN.prototype={
$0(){var x=this.a
x.y=!1
x.x=this.b.geS(0)},
$S:0}
A.cgO.prototype={
$0(){return B.ae(this.a).ag("/comecar",null,y.a)},
$S:0}
A.cgP.prototype={
$0(){return B.ae(this.a).ag("/login",null,y.a)},
$S:0}
A.cgQ.prototype={
$0(){return F.a_H(this.a,null)},
$S:0}
A.cgR.prototype={
$0(){var x=this.a.ganc()
return B.ae(this.b).bQ(0,x,null)},
$S:0}
A.cgS.prototype={
$0(){var x=this.a.ganc()
return B.ae(this.b).bQ(0,x,null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.F5,B.dB)
x(A.aKY,B.dx)
x(A.cgT,B.bz)
w(B.bM,[A.cgL,A.cgM,A.cgN,A.cgO,A.cgP,A.cgQ,A.cgR,A.cgS])})()
B.bt(b.typeUniverse,JSON.parse('{"F5":{"G":[],"e":[],"f":[]},"aKY":{"Y":["F5"]}}'))
var y={e:B.B("cH"),l:B.B("r<e>"),a:B.B("L?"),f:B.B("~")}};
(a=>{a["QXIUNm4XQCcbVQHoTSmaMVxRNmM="]=a.current})($__dart_deferred_initializers__);