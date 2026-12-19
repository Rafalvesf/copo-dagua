((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
dwk(d){return new A.Fb(d,null)},
Fb:function Fb(d,e){this.d=d
this.a=e},
aLc:function aLc(){var _=this
_.x=_.w=null
_.y=!1
_.d=$
_.c=_.a=null},
chr:function chr(d){this.a=d},
chj:function chj(d){this.a=d},
chk:function chk(d,e){this.a=d
this.b=e},
chl:function chl(d,e){this.a=d
this.b=e},
chm:function chm(d){this.a=d},
chn:function chn(d){this.a=d},
cho:function cho(d){this.a=d},
chp:function chp(d,e){this.a=d
this.b=e},
chq:function chq(d,e){this.a=d
this.b=e}},D,E,F
B=c[0]
C=c[2]
A=a.updateHolder(c[17],A)
D=c[335]
E=c[185]
F=c[182]
A.Fb.prototype={
P(){return new A.aLc()}}
A.aLc.prototype={
ae(){this.ar()
$.aB.k4$.push(new A.chr(this))},
J1(){var x=0,w=B.n(y.f),v,u=2,t=[],s=this,r,q,p,o,n
var $async$J1=B.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:B.tg("partner_invite_open",s.a.d.toUpperCase())
x=s.gS().a0(0,$.bc(),y.e).a!==C.iC?3:4
break
case 3:x=5
return B.d(B.aWo(s.a.d),$async$J1)
case 5:x=1
break
case 4:s.p(new A.chj(s))
u=7
x=10
return B.d(B.alC(s.a.d),$async$J1)
case 10:r=e
if(s.c==null){x=1
break}s.p(new A.chk(s,r))
u=2
x=9
break
case 7:u=6
n=t.pop()
o=B.a9(n)
if(o instanceof B.a6q){q=o
if(s.c==null){x=1
break}s.p(new A.chl(s,q))}else throw n
x=9
break
case 6:x=2
break
case 9:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$J1,w)},
gang(){var x=this.gS().a0(0,$.bc(),y.e).b
switch(x==null?null:x.e){case C.dl:x="/home"
break
case C.dm:x="/partner-home"
break
default:x="/eventos"
break}return x},
t(d){var x,w,v,u,t=this,s=null,r="Continuar",q=t.gS().G($.bc(),y.e),p=t.w
if(q.a!==C.iC){x=B.a([new B.h_("Criar conta",new A.chm(d),!1,s),new B.am(B.cR(E.ID,s,s,new A.chn(d),s,s),s)],y.l)
x.push(new B.am(B.cR(D.aaK,s,s,new A.cho(d),s,s),s))
w=B.tP(x,s,s,"Organiza o teu evento na \xc0 Nossa!: or\xe7amento, convidados, contratos e pagamentos seguros num s\xf3 s\xedtio. Cria conta (ou entra) e o convite fica ligado a ti. Contas novas t\xeam 50 % de desconto na taxa de servi\xe7o da primeira transa\xe7\xe3o.",C.Gf,"Foste convidado para a \xc0 Nossa!")}else{if(!t.y)x=p==null&&t.x==null
else x=!0
if(x)w=C.kw
else{x=t.x
if(x!=null)w=B.tP(B.a([new B.h_(r,new A.chp(t,d),!1,s)],y.l),s,s,x,C.or,"N\xe3o deu para abrir o convite")
else{x=p.c
v=p.b
u=x?"Convite de "+v:"J\xe1 est\xe1s ligado a "+v
if(!p.d)x=x?v+" convidou-te para a \xc0 Nossa!. Tens 50 % de desconto na taxa de servi\xe7o da tua primeira transa\xe7\xe3o.":"Este convite j\xe1 n\xe3o conta para ti, mas podes usar a app normalmente."
else x=x?v+" convidou-te para a \xc0 Nossa!. Faz as reservas e os pagamentos com eles pela app: fica tudo com contrato, recibo e pagamento protegido.":"J\xe1 tinhas falado com "+v+" pela app \u2014 continua tudo como estava."
w=B.tP(B.a([new B.h_(r,new A.chq(t,d),!1,s)],y.l),s,s,x,C.a19,u)}}}return B.cN(s,C.by,B.bF(!0,new B.Q(C.id,B.bY(w,s,s),s),s,C.Z,!0),!0,s)}}
var z=a.updateTypes([])
A.chr.prototype={
$1(d){return this.a.J1()},
$S:5}
A.chj.prototype={
$0(){return this.a.y=!0},
$S:0}
A.chk.prototype={
$0(){var x=this.a
x.y=!1
x.w=this.b},
$S:0}
A.chl.prototype={
$0(){var x=this.a
x.y=!1
x.x=this.b.geT(0)},
$S:0}
A.chm.prototype={
$0(){return B.ae(this.a).ag("/comecar",null,y.a)},
$S:0}
A.chn.prototype={
$0(){return B.ae(this.a).ag("/login",null,y.a)},
$S:0}
A.cho.prototype={
$0(){return F.a_T(this.a,null)},
$S:0}
A.chp.prototype={
$0(){var x=this.a.gang()
return B.ae(this.b).bQ(0,x,null)},
$S:0}
A.chq.prototype={
$0(){var x=this.a.gang()
return B.ae(this.b).bQ(0,x,null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.Fb,B.dG)
x(A.aLc,B.dB)
x(A.chr,B.bx)
w(B.bQ,[A.chj,A.chk,A.chl,A.chm,A.chn,A.cho,A.chp,A.chq])})()
B.bD(b.typeUniverse,JSON.parse('{"Fb":{"H":[],"e":[],"f":[]},"aLc":{"a_":["Fb"]}}'))
var y={e:B.B("cH"),l:B.B("r<e>"),a:B.B("N?"),f:B.B("~")}};
(a=>{a["dKpeCKGJxlQmaQxqeLoP4KNv1Ow="]=a.current})($__dart_deferred_initializers__);