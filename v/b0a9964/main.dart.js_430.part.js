((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,F,G,H,C={cRb:function cRb(){},cU8:function cU8(){},
dFi(d){return new C.a9T(d,null)},
a9T:function a9T(d,e){this.d=d
this.a=e},
ajv:function ajv(d,e,f){var _=this
_.w=$
_.x=d
_.y=e
_.z=f
_.at=_.as=_.Q=null
_.ax=!1
_.ay=!0
_.d=$
_.c=_.a=null},
cBC:function cBC(d){this.a=d},
cBB:function cBB(){},
cBw:function cBw(d,e){this.a=d
this.b=e},
cBr:function cBr(d){this.a=d},
cBs:function cBs(){},
cBt:function cBt(){},
cBu:function cBu(d,e){this.a=d
this.b=e},
cBv:function cBv(d){this.a=d},
cBz:function cBz(d){this.a=d},
cBy:function cBy(){},
cBA:function cBA(d){this.a=d},
cBx:function cBx(d,e){this.a=d
this.b=e},
aHv:function aHv(d,e){this.e=d
this.a=e},
bUP:function bUP(){},
bUO:function bUO(){},
bUN:function bUN(){}},D,I,K,E
J=c[1]
A=c[0]
B=c[2]
F=c[155]
G=c[137]
H=c[196]
C=a.updateHolder(c[36],C)
D=c[347]
I=c[134]
K=c[245]
E=c[176]
C.a9T.prototype={
P(){var x=$.ac()
return new C.ajv(new A.aM(B.av,x),new A.aM(B.av,x),new A.aM(B.av,x))}}
C.ajv.prototype={
gVf(d){var x,w=this.w
if(w===$){x=this.a.d.w
if(x==null)x=""
w=this.w=new A.aM(new A.bL(x,B.aG,B.aB),$.ac())}return w},
af(){this.ar()
this.y.am(0,new C.cBC(this))},
m(){var x=this,w=x.gVf(0),v=w.a0$=$.ac()
w.X$=0
w=x.x
w.a0$=v
w.X$=0
w=x.y
w.a0$=v
w.X$=0
w=x.z
w.a0$=v
w.X$=0
x.a8()},
boh(){var x=this,w=B.f.B(x.y.a.a)
x.p(new C.cBw(x,A.fj(A.aR(w,",","."))))
return x.Q==null&&x.as==null},
Ad(){var x=0,w=A.n(y.v),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$Ad=A.j(function(a3,a4){if(a3===1){t.push(a4)
x=u}for(;;)switch(x){case 0:if(!s.boh()){x=1
break}k=s.c
k.toString
j=s.y
i=B.f.B(j.a.a)
i=A.fj(A.aR(i,",","."))
i.toString
x=3
return A.d(F.a03(k,i),$async$Ad)
case 3:if(!a4){x=1
break}if(s.c==null){x=1
break}s.p(new C.cBr(s))
u=5
r=B.f.B(s.gVf(0).a.a)
k=B.f.B(j.a.a)
k=A.fj(A.aR(k,",","."))
k.toString
q=k
k=s.gR()
j=y.b
p=A.kp(k.a_(0,$.d0H(),y.D),new C.cBs(),new C.cBt(),j,j)
o=A.jh(B.l.a5(q*p/100,2))
j=$.Q()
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
return A.d(i.aG("send_proposal",A.S(["p_quote_request_id",h.a,"p_title",r,"p_description",g,"p_price",q,"p_payment_terms",f,"p_deposit_refundable",s.ay],y.w,e),e),$async$Ad)
case 8:n=a2.a_(a4)
u=10
i=s.a.d
j=j.b.gbo().e.a
x=13
return A.d(A.pd(i.c,(j==null?null:j.r).a),$async$Ad)
case 13:m=a4
x=14
return A.d(G.aY8(m,o,q,n,r),$async$Ad)
case 14:u=5
x=12
break
case 10:u=9
a0=t.pop()
x=12
break
case 9:x=5
break
case 12:k.ai($.nC())
k=s.c
if(k==null){x=1
break}A.ad(k).an(null)
k=s.c
if(k==null){x=1
break}A.ad(k).an(null)
u=2
x=7
break
case 5:u=4
a1=t.pop()
k=A.a9(a1)
if(k instanceof A.cH){l=k
if(s.c==null){x=1
break}s.p(new C.cBu(s,l))}else{if(s.c==null){x=1
break}s.p(new C.cBv(s))}x=7
break
case 4:x=2
break
case 7:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$Ad,w)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o="Enviar proposta",n=q.gR().F($.d0H(),y.D)
n=n.gu(n)
x=(n==null?0:n)>=100
n=y.u
w=A.a([A.aB(p,A.aO(d,B.aU,y.x).w.r.b,p),A.Vc(!1,"Para "+q.a.d.d,o,p)],n)
n=A.a([],n)
v=q.at
if(v!=null)n.push(new A.JU(v,p))
n.push(E.j8(!1,q.gVf(0),q.Q,p,p,"T\xedtulo do servi\xe7o",p,p))
n.push(B.a_)
n.push(D.bKP)
n.push(B.M)
v=A.a4(22)
u=A.aX(B.y,1.5)
n.push(A.x(p,A.cu(p,B.a7,!1,p,!0,B.x,p,A.cz(),q.x,p,p,p,p,p,2,D.aGD,B.a1,!0,p,!0,p,!1,p,B.aF,p,p,p,p,p,p,p,p,4,3,p,!1,"\u2022",p,p,p,p,p,!1,p,p,!1,p,!0,p,B.aq,p,p,p,p,p,p,p,p,p,p,p,B.dH,!0,B.az,p,B.b8,p,p,p,p),B.p,p,p,new A.R(B.u,p,u,v,p,p,B.z),p,p,p,D.aty,p,p,p))
n.push(B.a_)
v=q.y
n.push(E.j8(!1,v,q.as,p,B.h5,"Valor total (\u20ac)",p,new C.cBz(q)))
n.push(B.V)
n.push(new C.aHv(v.a.a,p))
n.push(B.V)
v=A.a4(22)
u=q.ay
t=$.aI
s=A.f(x?"Cancel\xe1vel nas primeiras 48 h":"Sinal cancel\xe1vel",p,p,p,p,B.px,p,p)
if(x)r=u?"O cliente paga tudo ao aceitar. Se cancelar nas 48 h depois de pagar, recebe tudo de volta; depois valem as tuas regras de cancelamento.":"O cliente paga tudo ao aceitar. Se cancelar, valem as tuas regras de cancelamento. Se fores tu a cancelar, recebe tudo de volta."
else r=u?"Se o organizador cancelar nas 48 h depois de pagar, recebe o sinal de volta. Depois disso, fica contigo.":"Se o organizador cancelar, o sinal fica sempre contigo. Se fores tu a cancelar, o organizador recebe tudo de volta."
n.push(A.x(p,A.aaQ(t,p,new C.cBA(q),A.f(r,p,p,p,p,B.J,p,p),s,u),B.p,p,p,new A.R(B.u,p,p,v,p,p,B.z),p,p,p,p,p,p,p))
n.push(B.V)
n.push(E.j8(!1,q.z,p,"Ex.: restante at\xe9 30 dias antes",p,"Condi\xe7\xf5es de pagamento (opcional)",p,p))
n.push(B.bk)
n.push(new A.hb(o,q.gbjT(),q.ax,p))
return A.cE(p,B.br,A.bK(!0,new A.oN(w,A.dX(A.w(n,B.C,B.h,B.j),B.x,p,K.Of,p,B.aw),p),p,B.a2,!1),!0,p)}}
C.aHv.prototype={
b8(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=a5.F($.d0H(),y.D),a3=a2.gu(a2)
a2=$.Q().b
a2===$&&A.b()
a2=a2.gbo().e.a
a2=a2==null?a1:a2.r
x=a2==null?a1:a2.a
a2=y.y
if(x==null){w=a5.F($.rT(),a2)
v=w.gu(w)}else{w=a5.F($.uN().$1(x),a2)
v=w.gu(w)}a2=a5.F($.anS(),a2)
u=a2.gu(a2)
if(u==null)u=B.f6
if(a3==null||v==null)return B.a8
a2=B.f.B(this.e)
a2=A.aR(a2," ","")
t=A.fj(A.aR(a2,",","."))
a2=t==null
s=v.jt(a2?0:t)
w=new C.bUP()
r=a2?a1:t*a3/100
q=a2?a1:I.d_B(t,r,s)
if(a2)p=a1
else{q.toString
p=q-t}o=r==null
n=o?a1:A.jg(r,s)
m=B.l.aD(s,1)===0?B.l.a5(s,0):B.l.a5(s,1)
l=a3>=100
k=!a2
if(!k||o)j=a1
else j=l?u.Bh(t,t):u.Bh(r,t)+u.Bh(t-r,t)
if(a2)i=a1
else{j.toString
i=t-j}h=o||a2?a1:r-u.Bh(r,t)
g=!k||t<=0||j==null?a1:j/t*100
if(g==null)f=""
else{a2=B.l.a5(g,B.l.aD(g,1)===0?0:1)
f=" ("+A.aR(a2,".",",")+"%)"}a2=new C.bUO()
o=A.a4(16)
k=a2.$3$muted("O teu valor",w.$1(t),!0)
e=p==null?"\u2014":"+ "+A.o(w.$1(p))
d=y.u
e=A.a([k,a2.$3$muted("Taxa de servi\xe7o do cliente ("+m+"% + 1 \u20ac/pagamento)",e,!0),a2.$3$strong("Total para o cliente",w.$1(q),!0),D.NB],d)
k=u.a
if(!(k.length===0&&u.b<=0)){a0=j==null?"\u2014":"\u2212 "+A.o(w.$1(j))
B.e.n(e,A.a([a2.$3$muted("A tua taxa de servi\xe7o"+f,a0,!0),a2.$3$strong("Recebes no total",w.$1(i),!0)],d))}if(!l){a0=a2.$3$strong("Sinal ("+B.l.a5(a3,0)+"%) para o cliente",w.$1(n),!0)
B.e.n(e,A.a([D.NB,a0,a2.$3$muted("Recebes de sinal",w.$1(k.length===0&&u.b<=0?r:h),!0)],d))}e.push(B.an)
if(!(k.length===0&&u.b<=0)){a2=u.ayR(new C.bUN())
w=l?"Sem sinal: o cliente paga tudo ao aceitar e recebes 3 dias depois do evento.":"Recebes o sinal 48 h depois de o cliente o pagar e o restante 3 dias depois do evento."
w="O cliente paga a taxa de servi\xe7o por cima do teu valor. A tua \xe9 de "+a2+" por pagamento. "+w+" Valores com IVA inclu\xeddo."
a2=w}else a2="A taxa de servi\xe7o \xe9 paga pelo cliente, por cima do teu valor \u2014 recebes o valor por inteiro."
e.push(A.f(a2,a1,a1,a1,a1,H.zL,a1,a1))
return A.x(a1,A.w(e,B.C,B.h,B.j),B.p,a1,a1,new A.R(B.ah,a1,a1,o,a1,a1,B.z),a1,a1,a1,B.O5,a1,a1,a1)}}
var z=a.updateTypes(["E<~>()"])
C.cRb.prototype={
$1(d){return this.aHi(d)},
aHi(d){var x=0,w=A.n(y.b),v,u=2,t=[],s,r,q,p,o,n
var $async$$1=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:o=$.Q().b
o===$&&A.b()
q=o.gbo().e.a
q=q==null?null:q.r
s=q==null?null:q.a
x=s!=null?3:4
break
case 3:u=6
q=y.m
x=9
return A.d(o.aG("partner_deposit_pct",A.S(["p_partner_id",s],y.w,q),q),$async$$1)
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
case 8:case 4:v=d.F($.duf().gde(),y.j)
x=1
break
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$$1,w)},
$S:166}
C.cU8.prototype={
$1(d){return this.aIl(d)},
aIl(d){var x=0,w=A.n(y.b),v,u,t
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=A
t=J
x=3
return A.d(A.R0(),$async$$1)
case 3:v=u.du(t.i(f,"deposit_percentage"))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:166}
C.cBC.prototype={
$0(){return this.a.p(new C.cBB())},
$S:0}
C.cBB.prototype={
$0(){},
$S:0}
C.cBw.prototype={
$0(){var x,w=this.a
w.Q=B.f.B(w.gVf(0).a.a).length===0?"Indica um t\xedtulo para a proposta":null
x=this.b
w.as=x==null||x<=0?"Indica um valor total v\xe1lido":null},
$S:0}
C.cBr.prototype={
$0(){var x=this.a
x.ax=!0
x.at=null},
$S:0}
C.cBs.prototype={
$1(d){return d},
$S:2}
C.cBt.prototype={
$0(){return 20},
$S:184}
C.cBu.prototype={
$0(){var x,w=this.a
w.ax=!1
x=this.b.b
if(x==="P0001")x="Este pedido j\xe1 teve uma proposta enviada ou j\xe1 n\xe3o est\xe1 dispon\xedvel."
else x=x==="P0008"?"Este cliente j\xe1 tem uma reserva contigo. S\xf3 podes enviar outra proposta se essa for cancelada sem nada pago.":"N\xe3o foi poss\xedvel enviar a proposta."
w.at=x},
$S:0}
C.cBv.prototype={
$0(){var x=this.a
x.ax=!1
x.at="N\xe3o foi poss\xedvel enviar a proposta."},
$S:0}
C.cBz.prototype={
$1(d){return this.a.p(new C.cBy())},
$S:3}
C.cBy.prototype={
$0(){},
$S:0}
C.cBA.prototype={
$1(d){var x=this.a
return x.p(new C.cBx(x,d))},
$S:10}
C.cBx.prototype={
$0(){return this.a.ay=this.b},
$S:0}
C.bUP.prototype={
$1(d){return d==null?"\u2014":A.aE(d,!0)},
$S:280}
C.bUO.prototype={
$4$muted$strong(d,e,f,g){var x,w=null,v=g?14:13,u=g?B.D:B.bp
v=A.W(A.f(d,w,w,w,w,A.aJ(w,w,g?B.y:B.Z,w,w,w,w,w,w,w,w,v,w,w,u,w,w,!0,w,w,w,w,w,w,w,w),w,w),1)
u=g?14:13
x=g?B.D:B.bp
return new A.N(B.D8,A.G(A.a([v,A.f(e,w,w,w,w,A.aJ(w,w,f?B.Z:B.y,w,w,w,w,w,w,w,w,u,w,w,x,w,w,!0,w,w,w,w,w,w,w,w),w,w)],y.u),B.t,B.h,B.j,0,w),w)},
$2(d,e){return this.$4$muted$strong(d,e,!1,!1)},
$3$muted(d,e,f){return this.$4$muted$strong(d,e,f,!1)},
$3$strong(d,e,f){return this.$4$muted$strong(d,e,!1,f)},
$S:1477}
C.bUN.prototype={
$1(d){return A.aE(d,B.l.aD(d,1)!==0)},
$S:178};(function installTearOffs(){var x=a._instance_0u
x(C.ajv.prototype,"gbjT","Ad",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bA,[C.cRb,C.cU8,C.cBs,C.cBz,C.cBA,C.bUP,C.bUO,C.bUN])
w(C.a9T,A.dI)
w(C.ajv,A.dB)
x(A.bQ,[C.cBC,C.cBB,C.cBw,C.cBr,C.cBt,C.cBu,C.cBv,C.cBy,C.cBx])
w(C.aHv,A.eS)})()
A.bC(b.typeUniverse,JSON.parse('{"a9T":{"I":[],"e":[],"h":[]},"ajv":{"Z":["a9T"]},"aHv":{"I":[],"e":[],"h":[]}}'))
var y={y:A.C("au<fd>"),D:A.C("au<U>"),j:A.C("U/"),u:A.C("r<e>"),x:A.C("dE"),w:A.C("c"),b:A.C("U"),m:A.C("@"),v:A.C("~")};(function constants(){D.NB=new A.k_(16,null,null,null,B.c6,null)
D.aty=new A.Y(18,12,18,12)
D.aGD=new A.dD(null,null,null,null,null,null,null,null,null,null,"Conta o que est\xe1 inclu\xeddo.",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!1,null,null,null,null,B.aJ,null,null,B.aJ,B.aJ,!0,null,null,null,null)
D.bKP=new E.pL("Descri\xe7\xe3o (opcional)",null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e6z","d0H",()=>A.ei(new C.cRb(),null,!1,null,null,y.b))
x($,"e7Q","duf",()=>A.ei(new C.cU8(),null,!1,null,null,y.b))})()};
(a=>{a["YnDup6doUCO1H9NvVhpdNpX/8RQ="]=a.current})($__dart_deferred_initializers__);