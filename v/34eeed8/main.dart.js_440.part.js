((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dTI(d){return new A.GM(d,null)},
dz_(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
dyZ(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.hD||x===C.k6
case 1:x=d.y
return x===C.hE||x===C.e6
case 2:return d.y===C.f6}},
IL:function IL(d,e){this.a=d
this.b=e},
cZJ:function cZJ(){},
GM:function GM(d,e){this.d=d
this.a=e},
ajR:function ajR(){var _=this
_.d=_.w=$
_.c=_.a=null},
ct2:function ct2(d,e,f){this.a=d
this.b=e
this.c=f},
csW:function csW(d){this.a=d},
csX:function csX(d,e,f){this.a=d
this.b=e
this.c=f},
csY:function csY(){},
csZ:function csZ(){},
ct_:function ct_(d,e,f){this.a=d
this.b=e
this.c=f},
ct0:function ct0(){},
ct1:function ct1(){},
ctd:function ctd(d){this.a=d},
cte:function cte(d){this.a=d},
ct8:function ct8(d){this.a=d},
ct9:function ct9(d,e){this.a=d
this.b=e},
ct7:function ct7(d,e){this.a=d
this.b=e},
ctc:function ctc(){},
ctb:function ctb(d){this.a=d},
ct3:function ct3(d){this.a=d},
cta:function cta(d,e){this.a=d
this.b=e},
ct4:function ct4(){},
ct5:function ct5(){},
ct6:function ct6(){}},D,G,F
J=c[1]
B=c[0]
C=c[2]
E=c[199]
A=a.updateHolder(c[35],A)
D=c[400]
G=c[114]
F=c[105]
A.IL.prototype={
J(){return"_BookingSegment."+this.b}}
A.GM.prototype={
P(){return new A.ajR()}}
A.ajR.prototype={
W6(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.G)(f),++w){v=f[w]
u.push(new G.XZ(v,new A.ct2(this,e,v),!0,null))}return B.hr(u,0)},
b_E(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gN(),l=m.E($.dJU(),y.w),k=l.gu(l)
if(k==null)k=C.n8
m=m.E($.o6().$1(n),y.T)
x=m.gu(m)
if(x==null)x=C.pv
w=B.a([],y.p)
for(m=J.ab(k),l=J.bP(x);m.p();){v=m.gB(m)
u=J.a7(v)
t=u.h(v,"booking_id")
s=B.dI(l.bK(x,new A.csW(B.y(t==null?u.h(v,"quote_request_id"):t))))
if(s==null)continue
switch(u.h(v,"kind")){case"people":t="Pessoas"
break
case"time":t="Hora"
break
case"scope":t="O que inclui"
break
case"date":t="Outro dia"
break
default:t="Outra coisa"
break}r=B.y(u.h(v,"from_value"))
q=r==null?n:C.f.C(r)
if(q==null)q=""
v=B.y(u.h(v,"to_value"))
p=v==null?n:C.f.C(v)
if(p==null)p=""
v=s.d
u=s.as
r=s.Q
t+=": "
t=q.length===0?t+p:t+q+" \u2192 "+p
o=s.f
w.push(new F.Vi(new B.cm(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.csX(this,d,s),C.k.aO(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.cK("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b6S(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gAL()===D.Bf?h.b_E(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.dz_(h.gAL())
switch(h.gAL().a){case 0:w="Sem pedidos por tratar"
break
case 1:w="Ainda sem reservas confirmadas"
break
case 2:w="Ainda sem eventos conclu\xeddos"
break
default:w=g}switch(h.gAL().a){case 0:v="Os pedidos de or\xe7amento e de reserva aparecem aqui."
break
case 1:v="As reservas aceites e pagas aparecem aqui."
break
case 2:v="Os eventos que j\xe1 fizeste aparecem aqui."
break
default:v=g}u=y.p
return B.a([new B.cK(x,g,B.a([B.Vh(C.eg,C.eE,v,w)],u),16,g)],u)}switch(h.gAL().a){case 0:x=B.a8(e).i("a3<1>")
w=x.i("D.E")
t=B.X(new B.a3(e,new A.csY(),x),w)
s=B.X(new B.a3(e,new A.csZ(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.G)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.at(m)+" "+C.aJ[B.ag(m)-1]+" "+B.aA(m)],q)
k=o.CW
if(k!=null)l.push(B.o(k)+" pessoas")
u.push(new F.Vi(new B.cm(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.Z(l,", "),"Responder",new A.ct_(h,d,o),C.k.aO(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.cK("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.cK("Proposta enviada ("+v+")",g,B.a([h.W6(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a3<1>")
w=x.i("D.E")
j=B.X(new B.a3(e,new A.ct0(),x),w)
i=B.X(new B.a3(e,new A.ct1(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.cK("\xc0 espera do sinal ("+v+")",g,B.a([h.W6(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.cK("Confirmadas ("+v+")",g,B.a([h.W6(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.cK("Conclu\xeddos ("+e.length+")",g,B.a([h.W6(0,d,e)],x),16,g)],x)}},
gAL(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.aet
break
case"concluidos":x=D.aeu
break
default:x=D.Bf
break}w=this.w=x}return w},
bfu(d){return A.dyZ(d,this.gAL())},
t(d){var x,w,v,u,t=this,s=null,r=t.gN().E($.o6().$1(s),y.T),q=r.gu(r),p=new A.ctd(q==null?C.pv:q),o=B.aK(d,C.aI,y.l).w,n=B.j_(C.lq,!1,new A.ct8(d),"Voltar"),m=B.a([],y.E)
for(x=0;x<3;++x){w=D.bw_[x]
v=A.dz_(w)
u=w===D.Bf?p.$1(w):s
m.push(new E.ip(v,t.gAL()===w,u,new A.ct9(t,w),s))}v=y.p
m=B.a([new B.d0(C.b7,s,s,n,s),C.N,D.cfR,C.R,E.Gg(m,16)],v)
C.e.n(m,B.iO(r,new A.cta(t,d),new A.ctb(t),new A.ctc(),!1,!0,!1))
return B.cx(s,C.cJ,B.bn(C.ak,B.a([B.d6(m,s,new B.Z(20,o.r.b+12,20,140),s,!1,!1),C.a8i],v),C.y,C.as,s),!0,s)}}
var z=a.updateTypes(["C(fL)","u(IL)"])
A.cZJ.prototype={
$1(d){return this.aKM(d)},
aKM(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&B.b()
x=7
return B.d(p.R("booking_change_requests").aj(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").T("status","open").CH("requested_by_role","partner").cs(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.ab(s),o=y.f,n=y.N,m=y.z;p.p();){q=p.gB(p)
J.b4(r,B.e8(o.a(q),n,m))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=C.n8
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1613}
A.ct2.prototype={
$0(){var x=this.c
return B.ac(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.csW.prototype={
$1(d){return d.a===this.a},
$S:33}
A.csX.prototype={
$0(){var x=this.c
return B.ac(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.csY.prototype={
$1(d){return!d.ax},
$S:33}
A.csZ.prototype={
$1(d){return d.ax},
$S:33}
A.ct_.prototype={
$0(){var x=this.c
return B.ac(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.ct0.prototype={
$1(d){return d.y===C.hE},
$S:33}
A.ct1.prototype={
$1(d){return d.y===C.e6},
$S:33}
A.ctd.prototype={
$1(d){return J.dr(this.a,new A.cte(d)).gA(0)},
$S:z+1}
A.cte.prototype={
$1(d){return A.dyZ(d,this.a)},
$S:33}
A.ct8.prototype={
$0(){return B.i2(this.a,!1)},
$S:0}
A.ct9.prototype={
$0(){var x=this.a
return x.m(new A.ct7(x,this.b))},
$S:0}
A.ct7.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.ctc.prototype={
$0(){return D.bzd},
$S:61}
A.ctb.prototype={
$2(d,e){return B.a([new B.k_("N\xe3o foi poss\xedvel carregar.",new A.ct3(this.a),null)],y.p)},
$S:308}
A.ct3.prototype={
$0(){return this.a.gN().ab($.o6().$1(null))},
$S:0}
A.cta.prototype={
$1(d){var x,w=null,v=this.a,u=J.bP(d),t=u.bK(d,v.gbft()),s=B.X(t,t.$ti.i("D.E")),r=u.bK(d,new A.ct4()).gA(0),q=u.bK(d,new A.ct5()).gA(0),p=u.bK(d,new A.ct6()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.Wc(new B.I(C.fb,B.eD(C.br,B.a([new B.eX(""+q+" por responder",C.mZ,w),new B.eX(""+p+" "+t,C.eu,w)],x),C.m,C.bF,8,8),w),w,"Pedidos recebidos",C.n6,w,u,""+r)],x)
C.e.n(x,v.b6S(this.b,s))
return x},
$S:1614}
A.ct4.prototype={
$1(d){return d.at},
$S:33}
A.ct5.prototype={
$1(d){return d.y===C.hD&&!d.ax},
$S:33}
A.ct6.prototype={
$1(d){return d.ax&&d.y===C.k6},
$S:33};(function installTearOffs(){var x=a._instance_1u
x(A.ajR.prototype,"gbft","bfu",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.IL,B.fd)
w(B.bs,[A.cZJ,A.csW,A.csY,A.csZ,A.ct0,A.ct1,A.ctd,A.cte,A.cta,A.ct4,A.ct5,A.ct6])
x(A.GM,B.dF)
x(A.ajR,B.dB)
w(B.bN,[A.ct2,A.csX,A.ct_,A.ct8,A.ct9,A.ct7,A.ctc,A.ct3])
x(A.ctb,B.ci)})()
B.bt(b.typeUniverse,JSON.parse('{"GM":{"K":[],"e":[],"h":[]},"ajR":{"a0":["GM"]}}'))
var y=(function rtii(){var x=B.B
return{T:x("as<r<fL>>"),w:x("as<r<a2<c,@>>>"),E:x("p<ip>"),t:x("p<a2<c,@>>"),s:x("p<c>"),p:x("p<e>"),D:x("r<a2<c,@>>"),f:x("a2<@,@>"),l:x("dv"),N:x("c"),z:x("@"),X:x("P?")}})();(function constants(){var x=a.makeConstList
D.Bf=new A.IL(0,"recebidos")
D.aet=new A.IL(1,"confirmados")
D.aeu=new A.IL(2,"concluidos")
D.bw_=x([D.Bf,D.aet,D.aeu],B.B("p<IL>"))
D.bzd=x([C.a4n],y.p)
D.cfR=new B.A("Pedidos",null,C.fN,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"elV","dJU",()=>C.bk.$1$1(new A.cZJ(),y.D))})()};
(a=>{a["vFiMQZXMxaI8hpf2Wt/CPGGvhmg="]=a.current})($__dart_deferred_initializers__);