((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dUh(d){return new A.GQ(d,null)},
dzu(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
dzt(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.hC||x===C.k7
case 1:x=d.y
return x===C.hD||x===C.e8
case 2:return d.y===C.f6}},
IQ:function IQ(d,e){this.a=d
this.b=e},
d_6:function d_6(){},
GQ:function GQ(d,e){this.d=d
this.a=e},
ajT:function ajT(){var _=this
_.d=_.w=$
_.c=_.a=null},
ctf:function ctf(d,e,f){this.a=d
this.b=e
this.c=f},
ct8:function ct8(d){this.a=d},
ct9:function ct9(d,e,f){this.a=d
this.b=e
this.c=f},
cta:function cta(){},
ctb:function ctb(){},
ctc:function ctc(d,e,f){this.a=d
this.b=e
this.c=f},
ctd:function ctd(){},
cte:function cte(){},
ctq:function ctq(d){this.a=d},
ctr:function ctr(d){this.a=d},
ctl:function ctl(d){this.a=d},
ctm:function ctm(d,e){this.a=d
this.b=e},
ctk:function ctk(d,e){this.a=d
this.b=e},
ctp:function ctp(){},
cto:function cto(d){this.a=d},
ctg:function ctg(d){this.a=d},
ctn:function ctn(d,e){this.a=d
this.b=e},
cth:function cth(){},
cti:function cti(){},
ctj:function ctj(){}},D,G,F
J=c[1]
B=c[0]
C=c[2]
E=c[200]
A=a.updateHolder(c[35],A)
D=c[399]
G=c[114]
F=c[105]
A.IQ.prototype={
J(){return"_BookingSegment."+this.b}}
A.GQ.prototype={
P(){return new A.ajT()}}
A.ajT.prototype={
W6(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.G)(f),++w){v=f[w]
u.push(new G.Y0(v,new A.ctf(this,e,v),!0,null))}return B.hs(u,0)},
b_L(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gN(),l=m.E($.dKr(),y.w),k=l.gu(l)
if(k==null)k=C.n7
m=m.E($.o5().$1(n),y.T)
x=m.gu(m)
if(x==null)x=C.pu
w=B.a([],y.p)
for(m=J.ab(k),l=J.bP(x);m.p();){v=m.gB(m)
u=J.a7(v)
t=u.h(v,"booking_id")
s=B.dC(l.bK(x,new A.ct8(B.y(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new F.Vl(new B.co(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.ct9(this,d,s),C.k.aQ(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.cL("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b7_(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gAM()===D.Bh?h.b_L(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.dzu(h.gAM())
switch(h.gAM().a){case 0:w="Sem pedidos por tratar"
break
case 1:w="Ainda sem reservas confirmadas"
break
case 2:w="Ainda sem eventos conclu\xeddos"
break
default:w=g}switch(h.gAM().a){case 0:v="Os pedidos de or\xe7amento e de reserva aparecem aqui."
break
case 1:v="As reservas aceites e pagas aparecem aqui."
break
case 2:v="Os eventos que j\xe1 fizeste aparecem aqui."
break
default:v=g}u=y.p
return B.a([new B.cL(x,g,B.a([B.Vk(C.dM,C.eH,v,w)],u),16,g)],u)}switch(h.gAM().a){case 0:x=B.a8(e).i("a3<1>")
w=x.i("D.E")
t=B.X(new B.a3(e,new A.cta(),x),w)
s=B.X(new B.a3(e,new A.ctb(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.G)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.au(m)+" "+C.aJ[B.aj(m)-1]+" "+B.aB(m)],q)
k=o.CW
if(k!=null)l.push(B.o(k)+" pessoas")
u.push(new F.Vl(new B.co(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.Z(l,", "),"Responder",new A.ctc(h,d,o),C.k.aQ(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.cL("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.cL("Proposta enviada ("+v+")",g,B.a([h.W6(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a3<1>")
w=x.i("D.E")
j=B.X(new B.a3(e,new A.ctd(),x),w)
i=B.X(new B.a3(e,new A.cte(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.cL("\xc0 espera do sinal ("+v+")",g,B.a([h.W6(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.cL("Confirmadas ("+v+")",g,B.a([h.W6(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.cL("Conclu\xeddos ("+e.length+")",g,B.a([h.W6(0,d,e)],x),16,g)],x)}},
gAM(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.aeA
break
case"concluidos":x=D.aeB
break
default:x=D.Bh
break}w=this.w=x}return w},
bfE(d){return A.dzt(d,this.gAM())},
t(d){var x,w,v,u,t=this,s=null,r=t.gN().E($.o5().$1(s),y.T),q=r.gu(r),p=new A.ctq(q==null?C.pu:q),o=B.aF(d,C.aI,y.l).w,n=B.j0(C.dW,!1,new A.ctl(d),"Voltar"),m=B.a([],y.E)
for(x=0;x<3;++x){w=D.bw4[x]
v=A.dzu(w)
u=w===D.Bh?p.$1(w):s
m.push(new E.iq(v,t.gAM()===w,u,new A.ctm(t,w),s))}v=y.p
m=B.a([new B.cX(C.bc,s,s,n,s),C.O,D.cfP,C.R,E.Gj(m,16)],v)
C.e.n(m,B.iO(r,new A.ctn(t,d),new A.cto(t),new A.ctp(),!1,!0,!1))
return B.cx(s,C.cJ,B.bf(C.aj,B.a([B.d5(m,s,new B.Z(20,o.r.b+12,20,140),s,!1,!1),C.a8p],v),C.x,C.ao,s),!0,s)}}
var z=a.updateTypes(["C(fN)","u(IQ)"])
A.d_6.prototype={
$1(d){return this.aKO(d)},
aKO(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&B.b()
x=7
return B.d(p.R("booking_change_requests").ak(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").T("status","open").CJ("requested_by_role","partner").cs(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.ab(s),o=y.f,n=y.N,m=y.z;p.p();){q=p.gB(p)
J.b4(r,B.ea(o.a(q),n,m))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=C.n7
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1618}
A.ctf.prototype={
$0(){var x=this.c
return B.ac(this.b).ah("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.ct8.prototype={
$1(d){return d.a===this.a},
$S:33}
A.ct9.prototype={
$0(){var x=this.c
return B.ac(this.b).ah("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cta.prototype={
$1(d){return!d.ax},
$S:33}
A.ctb.prototype={
$1(d){return d.ax},
$S:33}
A.ctc.prototype={
$0(){var x=this.c
return B.ac(this.b).ah("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.ctd.prototype={
$1(d){return d.y===C.hD},
$S:33}
A.cte.prototype={
$1(d){return d.y===C.e8},
$S:33}
A.ctq.prototype={
$1(d){return J.dr(this.a,new A.ctr(d)).gA(0)},
$S:z+1}
A.ctr.prototype={
$1(d){return A.dzt(d,this.a)},
$S:33}
A.ctl.prototype={
$0(){return B.i3(this.a,!1)},
$S:0}
A.ctm.prototype={
$0(){var x=this.a
return x.m(new A.ctk(x,this.b))},
$S:0}
A.ctk.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.ctp.prototype={
$0(){return D.bzj},
$S:64}
A.cto.prototype={
$2(d,e){return B.a([new B.k1("N\xe3o foi poss\xedvel carregar.",new A.ctg(this.a),null)],y.p)},
$S:266}
A.ctg.prototype={
$0(){return this.a.gN().aa($.o5().$1(null))},
$S:0}
A.ctn.prototype={
$1(d){var x,w=null,v=this.a,u=J.bP(d),t=u.bK(d,v.gbfD()),s=B.X(t,t.$ti.i("D.E")),r=u.bK(d,new A.cth()).gA(0),q=u.bK(d,new A.cti()).gA(0),p=u.bK(d,new A.ctj()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.Wf(new B.I(C.fb,B.eH(C.bs,B.a([new B.f_(""+q+" por responder",C.mY,w),new B.f_(""+p+" "+t,C.eu,w)],x),C.m,C.bF,8,8),w),w,"Pedidos recebidos",C.n5,w,u,""+r)],x)
C.e.n(x,v.b7_(this.b,s))
return x},
$S:1619}
A.cth.prototype={
$1(d){return d.at},
$S:33}
A.cti.prototype={
$1(d){return d.y===C.hC&&!d.ax},
$S:33}
A.ctj.prototype={
$1(d){return d.ax&&d.y===C.k7},
$S:33};(function installTearOffs(){var x=a._instance_1u
x(A.ajT.prototype,"gbfD","bfE",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.IQ,B.ff)
w(B.bt,[A.d_6,A.ct8,A.cta,A.ctb,A.ctd,A.cte,A.ctq,A.ctr,A.ctn,A.cth,A.cti,A.ctj])
x(A.GQ,B.dH)
x(A.ajT,B.dB)
w(B.bO,[A.ctf,A.ct9,A.ctc,A.ctl,A.ctm,A.ctk,A.ctp,A.ctg])
x(A.cto,B.ck)})()
B.bu(b.typeUniverse,JSON.parse('{"GQ":{"K":[],"e":[],"h":[]},"ajT":{"a0":["GQ"]}}'))
var y=(function rtii(){var x=B.B
return{T:x("as<q<fN>>"),w:x("as<q<a2<c,@>>>"),E:x("p<iq>"),t:x("p<a2<c,@>>"),s:x("p<c>"),p:x("p<e>"),D:x("q<a2<c,@>>"),f:x("a2<@,@>"),l:x("dx"),N:x("c"),z:x("@"),X:x("P?")}})();(function constants(){var x=a.makeConstList
D.Bh=new A.IQ(0,"recebidos")
D.aeA=new A.IQ(1,"confirmados")
D.aeB=new A.IQ(2,"concluidos")
D.bw4=x([D.Bh,D.aeA,D.aeB],B.B("p<IQ>"))
D.bzj=x([C.a4u],y.p)
D.cfP=new B.A("Pedidos",null,C.fP,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"emw","dKr",()=>C.bi.$1$1(new A.d_6(),y.D))})()};
(a=>{a["+yQ9D6G2lApdcMu7XAGzrp0Wi4o="]=a.current})($__dart_deferred_initializers__);