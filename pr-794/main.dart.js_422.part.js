((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,F,G,H,C={cFN:function cFN(){},cIC:function cIC(){},
dqR(d){return new C.a7u(d,null)},
a7u:function a7u(d,e){this.d=d
this.a=e},
agE:function agE(d,e,f){var _=this
_.w=$
_.x=d
_.y=e
_.z=f
_.at=_.as=_.Q=null
_.ax=!1
_.ay=!0
_.d=$
_.c=_.a=null},
crh:function crh(d){this.a=d},
crg:function crg(){},
crb:function crb(d,e){this.a=d
this.b=e},
cr6:function cr6(d){this.a=d},
cr7:function cr7(){},
cr8:function cr8(){},
cr9:function cr9(d,e){this.a=d
this.b=e},
cra:function cra(d){this.a=d},
cre:function cre(d){this.a=d},
crd:function crd(){},
crf:function crf(d){this.a=d},
crc:function crc(d,e){this.a=d
this.b=e},
aD1:function aD1(d,e){this.e=d
this.a=e},
bMD:function bMD(){},
bMC:function bMC(){},
bMB:function bMB(){}},D,I,K,E
J=c[1]
A=c[0]
B=c[2]
F=c[149]
G=c[134]
H=c[189]
C=a.updateHolder(c[35],C)
D=c[342]
I=c[113]
K=c[235]
E=c[169]
C.a7u.prototype={
R(){var x=$.a8()
return new C.agE(new A.aG(B.as,x),new A.aG(B.as,x),new A.aG(B.as,x))}}
C.agE.prototype={
gTT(d){var x,w=this.w
if(w===$){x=this.a.d.w
if(x==null)x=""
w=this.w=new A.aG(new A.bI(x,B.aH,B.aA),$.a8())}return w},
ad(){this.aq()
this.y.ai(0,new C.crh(this))},
m(){var x=this,w=x.gTT(0),v=w.U$=$.a8()
w.W$=0
w=x.x
w.U$=v
w.W$=0
w=x.y
w.U$=v
w.W$=0
w=x.z
w.U$=v
w.W$=0
x.a7()},
bjV(){var x=this,w=B.f.B(x.y.a.a)
x.n(new C.crb(x,A.fs(A.b3(w,",","."))))
return x.Q==null&&x.as==null},
zo(){var x=0,w=A.m(y.v),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$zo=A.i(function(a3,a4){if(a3===1){t.push(a4)
x=u}for(;;)switch(x){case 0:if(!s.bjV()){x=1
break}k=s.c
k.toString
j=s.y
i=B.f.B(j.a.a)
i=A.fs(A.b3(i,",","."))
i.toString
x=3
return A.d(F.YP(k,i),$async$zo)
case 3:if(!a4){x=1
break}if(s.c==null){x=1
break}s.n(new C.cr6(s))
u=5
r=B.f.B(s.gTT(0).a.a)
k=B.f.B(j.a.a)
k=A.fs(A.b3(k,",","."))
k.toString
q=k
k=s.gS()
j=y.b
p=A.iN(k.a0(0,$.cPJ(),y.D),new C.cr7(),new C.cr8(),j,j)
o=A.j1(B.l.a5(q*p/100,2))
j=$.P()
i=j.b
i===$&&A.b()
h=s.a.d
g=B.f.B(s.x.a.a)
if(g.length===0)g=null
f=B.f.B(s.z.a.a)
if(f.length===0)f=null
e=y.m
a2=A
x=8
return A.d(i.aB("send_proposal",A.T(["p_quote_request_id",h.a,"p_title",r,"p_description",g,"p_price",q,"p_payment_terms",f,"p_deposit_refundable",s.ay],y.w,e),e),$async$zo)
case 8:n=a2.Z(a4)
u=10
i=s.a.d
j=j.b.gbq().e.a
x=13
return A.d(A.oH(i.c,(j==null?null:j.r).a),$async$zo)
case 13:m=a4
x=14
return A.d(G.aT7(m,o,q,n,r),$async$zo)
case 14:u=5
x=12
break
case 10:u=9
a0=t.pop()
x=12
break
case 9:x=5
break
case 12:k.aj($.oJ())
k=s.c
if(k==null){x=1
break}A.ab(k).an(null)
k=s.c
if(k==null){x=1
break}A.ab(k).an(null)
u=2
x=7
break
case 5:u=4
a1=t.pop()
k=A.ad(a1)
if(k instanceof A.cL){l=k
if(s.c==null){x=1
break}s.n(new C.cr9(s,l))}else{if(s.c==null){x=1
break}s.n(new C.cra(s))}x=7
break
case 4:x=2
break
case 7:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$zo,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o="Enviar proposta",n=q.gS().F($.cPJ(),y.D)
n=n.gu(n)
x=(n==null?0:n)>=100
n=y.u
w=A.a([A.aB(p,A.aM(d,B.b2,y.x).w.r.b,p),A.Ku(!1,"Para "+q.a.d.d,o,p)],n)
n=A.a([],n)
v=q.at
if(v!=null)n.push(new A.ID(v,p))
n.push(E.i8(!1,q.gTT(0),q.Q,p,p,"T\xedtulo do servi\xe7o",p,p))
n.push(B.a0)
n.push(D.bJ_)
n.push(B.M)
v=A.a3(22)
u=A.aR(B.y,1.5)
n.push(A.w(p,A.cr(p,B.ac,!1,p,!0,B.x,p,A.ct(),q.x,p,p,p,p,p,2,D.aFa,B.a2,!0,p,!0,p,!1,p,B.aE,p,p,p,p,p,p,p,p,4,3,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,B.ap,p,p,p,p,p,p,p,p,p,p,p,B.dO,!0,B.az,p,B.b7,p,p,p,p),B.r,p,p,new A.Q(B.t,p,u,v,p,p,B.z),p,p,p,D.as7,p,p,p))
n.push(B.a0)
v=q.y
n.push(E.i8(!1,v,q.as,p,B.hU,"Valor total (\u20ac)",p,new C.cre(q)))
n.push(B.V)
n.push(new C.aD1(v.a.a,p))
n.push(B.V)
v=A.a3(22)
u=q.ay
t=$.az
s=A.f(x?"Cancel\xe1vel nas primeiras 48 h":"Sinal cancel\xe1vel",p,p,p,p,B.p9,p,p)
if(x)r=u?"O cliente paga tudo ao aceitar. Se cancelar nas 48 h depois de pagar, recebe tudo de volta; depois valem as tuas regras de cancelamento.":"O cliente paga tudo ao aceitar. Se cancelar, valem as tuas regras de cancelamento. Se fores tu a cancelar, recebe tudo de volta."
else r=u?"Se o organizador cancelar nas 48 h depois de pagar, recebe o sinal de volta. Depois disso, fica contigo.":"Se o organizador cancelar, o sinal fica sempre contigo. Se fores tu a cancelar, o organizador recebe tudo de volta."
n.push(A.w(p,A.a8o(t,p,new C.crf(q),A.f(r,p,p,p,p,B.L,p,p),s,u),B.r,p,p,new A.Q(B.t,p,p,v,p,p,B.z),p,p,p,p,p,p,p))
n.push(B.V)
n.push(E.i8(!1,q.z,p,"Ex.: restante at\xe9 30 dias antes",p,"Condi\xe7\xf5es de pagamento (opcional)",p,p))
n.push(B.bm)
n.push(new A.fR(o,q.gbfD(),q.ax,p))
return A.cN(p,B.bu,A.bE(!0,new A.ns(w,A.dM(A.v(n,B.E,B.h,B.k),B.x,p,K.Ng,p,B.av),p),p,B.a_,!1),!0,p)}}
C.aD1.prototype={
b8(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=a5.F($.cPJ(),y.D),a3=a2.gu(a2)
a2=$.P().b
a2===$&&A.b()
a2=a2.gbq().e.a
a2=a2==null?a1:a2.r
x=a2==null?a1:a2.a
a2=y.y
if(x==null){w=a5.F($.w1(),a2)
v=w.gu(w)}else{w=a5.F($.u6().$1(x),a2)
v=w.gu(w)}a2=a5.F($.cXr(),a2)
u=a2.gu(a2)
if(u==null)u=B.fA
if(a3==null||v==null)return B.aa
a2=B.f.B(this.e)
a2=A.b3(a2," ","")
t=A.fs(A.b3(a2,",","."))
a2=t==null
s=v.kc(a2?0:t)
w=new C.bMD()
r=a2?a1:t*a3/100
q=a2?a1:I.cVP(t,r,s)
if(a2)p=a1
else{q.toString
p=q-t}o=r==null
n=o?a1:A.jG(r,s)
m=B.l.aA(s,1)===0?B.l.a5(s,0):B.l.a5(s,1)
l=a3>=100
k=!a2
if(!k||o)j=a1
else j=l?u.Wy(t,t):u.Wy(r,t)+u.Wy(t-r,t)
if(a2)i=a1
else{j.toString
i=t-j}h=o||a2?a1:r-u.Wy(r,t)
g=!k||t<=0||j==null?a1:j/t*100
if(g==null)f=""
else{a2=B.l.a5(g,B.l.aA(g,1)===0?0:1)
f=" ("+A.b3(a2,".",",")+"%)"}a2=new C.bMC()
o=A.a3(16)
k=a2.$3$muted("O teu valor",w.$1(t),!0)
e=p==null?"\u2014":"+ "+A.o(w.$1(p))
d=y.u
e=A.a([k,a2.$3$muted("Taxa de servi\xe7o do cliente ("+m+"% + 1 \u20ac/pagamento)",e,!0),a2.$3$strong("Total para o cliente",w.$1(q),!0),D.MA],d)
k=u.a
if(!(k.length===0&&u.b<=0)){a0=j==null?"\u2014":"\u2212 "+A.o(w.$1(j))
B.e.p(e,A.a([a2.$3$muted("A tua taxa de servi\xe7o"+f,a0,!0),a2.$3$strong("Recebes no total",w.$1(i),!0)],d))}if(!l){a0=a2.$3$strong("Sinal ("+B.l.a5(a3,0)+"%) para o cliente",w.$1(n),!0)
B.e.p(e,A.a([D.MA,a0,a2.$3$muted("Recebes de sinal",w.$1(k.length===0&&u.b<=0?r:h),!0)],d))}e.push(B.aw)
if(!(k.length===0&&u.b<=0)){a2=u.awb(new C.bMB())
w=l?"Sem sinal: o cliente paga tudo ao aceitar e recebes 3 dias depois do evento.":"Recebes o sinal 48 h depois de o cliente o pagar e o restante 3 dias depois do evento."
w="O cliente paga a taxa de servi\xe7o por cima do teu valor. A tua \xe9 de "+a2+" por pagamento. "+w+" Valores com IVA inclu\xeddo."
a2=w}else a2="A taxa de servi\xe7o \xe9 paga pelo cliente, por cima do teu valor \u2014 recebes o valor por inteiro."
e.push(A.f(a2,a1,a1,a1,a1,H.z0,a1,a1))
return A.w(a1,A.v(e,B.E,B.h,B.k),B.r,a1,a1,new A.Q(B.am,a1,a1,o,a1,a1,B.z),a1,a1,a1,B.N6,a1,a1,a1)}}
var z=a.updateTypes(["F<~>()"])
C.cFN.prototype={
$1(d){return this.aEl(d)},
aEl(d){var x=0,w=A.m(y.b),v,u=2,t=[],s,r,q,p,o,n
var $async$$1=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:o=$.P().b
o===$&&A.b()
q=o.gbq().e.a
q=q==null?null:q.r
s=q==null?null:q.a
x=s!=null?3:4
break
case 3:u=6
q=y.m
x=9
return A.d(o.aB("partner_deposit_pct",A.T(["p_partner_id",s],y.w,q),q),$async$$1)
case 9:r=f
if(typeof r=="number"){v=r
x=1
break}u=2
x=8
break
case 6:u=5
n=t.pop()
x=8
break
case 5:x=2
break
case 8:case 4:v=d.F($.dgh().gdF(),y.j)
x=1
break
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$$1,w)},
$S:188}
C.cIC.prototype={
$1(d){return this.aFl(d)},
aFl(d){var x=0,w=A.m(y.b),v,u,t
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:u=A
t=J
x=3
return A.d(A.Z6(),$async$$1)
case 3:v=u.dk(t.h(f,"deposit_percentage"))
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$$1,w)},
$S:188}
C.crh.prototype={
$0(){return this.a.n(new C.crg())},
$S:0}
C.crg.prototype={
$0(){},
$S:0}
C.crb.prototype={
$0(){var x,w=this.a
w.Q=B.f.B(w.gTT(0).a.a).length===0?"Indica um t\xedtulo para a proposta":null
x=this.b
w.as=x==null||x<=0?"Indica um valor total v\xe1lido":null},
$S:0}
C.cr6.prototype={
$0(){var x=this.a
x.ax=!0
x.at=null},
$S:0}
C.cr7.prototype={
$1(d){return d},
$S:2}
C.cr8.prototype={
$0(){return 20},
$S:175}
C.cr9.prototype={
$0(){var x,w=this.a
w.ax=!1
x=this.b.b
if(x==="P0001")x="Este pedido j\xe1 teve uma proposta enviada ou j\xe1 n\xe3o est\xe1 dispon\xedvel."
else x=x==="P0008"?"Este cliente j\xe1 tem uma reserva contigo. S\xf3 podes enviar outra proposta se essa for cancelada sem nada pago.":"N\xe3o foi poss\xedvel enviar a proposta."
w.at=x},
$S:0}
C.cra.prototype={
$0(){var x=this.a
x.ax=!1
x.at="N\xe3o foi poss\xedvel enviar a proposta."},
$S:0}
C.cre.prototype={
$1(d){return this.a.n(new C.crd())},
$S:3}
C.crd.prototype={
$0(){},
$S:0}
C.crf.prototype={
$1(d){var x=this.a
return x.n(new C.crc(x,d))},
$S:10}
C.crc.prototype={
$0(){return this.a.ay=this.b},
$S:0}
C.bMD.prototype={
$1(d){return d==null?"\u2014":A.aK(d,!0)},
$S:269}
C.bMC.prototype={
$4$muted$strong(d,e,f,g){var x,w=null,v=g?14:13,u=g?B.F:B.bj
v=A.W(A.f(d,w,w,w,w,A.aI(w,w,g?B.y:B.Z,w,w,w,w,w,w,w,w,v,w,w,u,w,w,!0,w,w,w,w,w,w,w,w),w,w),1)
u=g?14:13
x=g?B.F:B.bj
return new A.N(B.Cr,A.D(A.a([v,A.f(e,w,w,w,w,A.aI(w,w,f?B.Z:B.y,w,w,w,w,w,w,w,w,u,w,w,x,w,w,!0,w,w,w,w,w,w,w,w),w,w)],y.u),B.u,B.h,B.k,0,w),w)},
$2(d,e){return this.$4$muted$strong(d,e,!1,!1)},
$3$muted(d,e,f){return this.$4$muted$strong(d,e,f,!1)},
$3$strong(d,e,f){return this.$4$muted$strong(d,e,!1,f)},
$S:1357}
C.bMB.prototype={
$1(d){return A.aK(d,B.l.aA(d,1)!==0)},
$S:191};(function installTearOffs(){var x=a._instance_0u
x(C.agE.prototype,"gbfD","zo",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bA,[C.cFN,C.cIC,C.cr7,C.cre,C.crf,C.bMD,C.bMC,C.bMB])
w(C.a7u,A.dA)
w(C.agE,A.dx)
x(A.bW,[C.crh,C.crg,C.crb,C.cr6,C.cr8,C.cr9,C.cra,C.crd,C.crc])
w(C.aD1,A.eS)})()
A.bH(b.typeUniverse,JSON.parse('{"a7u":{"G":[],"e":[]},"agE":{"a0":["a7u"]},"aD1":{"G":[],"e":[]}}'))
var y={y:A.A("aw<fd>"),D:A.A("aw<V>"),j:A.A("V/"),u:A.A("q<e>"),x:A.A("dC"),w:A.A("c"),b:A.A("V"),m:A.A("@"),v:A.A("~")};(function constants(){D.MA=new A.jN(16,null,null,null,B.c6,null)
D.as7=new A.Y(18,12,18,12)
D.aFa=new A.dB(null,null,null,null,null,null,null,null,null,null,"Conta o que est\xe1 inclu\xeddo.",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!1,null,null,null,null,B.aM,null,null,B.aM,B.aM,!0,null,null,null,null)
D.bJ_=new E.lR("Descri\xe7\xe3o (opcional)",null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dR1","cPJ",()=>A.eh(new C.cFN(),null,!1,null,null,y.b))
x($,"dSf","dgh",()=>A.eh(new C.cIC(),null,!1,null,null,y.b))})()};
(a=>{a["J643O7vXpqOPZuLaV5bHOFLyr2U="]=a.current})($__dart_deferred_initializers__);