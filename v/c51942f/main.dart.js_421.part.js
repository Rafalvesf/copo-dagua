((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dQ_(d){return new A.GG(d,null)},
dvk(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
dvj(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.ht||x===C.k_
case 1:x=d.y
return x===C.hu||x===C.e0
case 2:return d.y===C.eX}},
IE:function IE(d,e){this.a=d
this.b=e},
cWA:function cWA(){},
GG:function GG(d,e){this.d=d
this.a=e},
ajs:function ajs(){var _=this
_.d=_.w=$
_.c=_.a=null},
crr:function crr(d,e,f){this.a=d
this.b=e
this.c=f},
crk:function crk(d){this.a=d},
crl:function crl(d,e,f){this.a=d
this.b=e
this.c=f},
crm:function crm(){},
crn:function crn(){},
cro:function cro(d,e,f){this.a=d
this.b=e
this.c=f},
crp:function crp(){},
crq:function crq(){},
crC:function crC(d){this.a=d},
crD:function crD(d){this.a=d},
crx:function crx(d){this.a=d},
cry:function cry(d,e){this.a=d
this.b=e},
crw:function crw(d,e){this.a=d
this.b=e},
crB:function crB(){},
crA:function crA(d){this.a=d},
crs:function crs(d){this.a=d},
crz:function crz(d,e){this.a=d
this.b=e},
crt:function crt(){},
cru:function cru(){},
crv:function crv(){}},D,G,F
J=c[1]
B=c[0]
C=c[2]
E=c[194]
A=a.updateHolder(c[34],A)
D=c[388]
G=c[110]
F=c[103]
A.IE.prototype={
J(){return"_BookingSegment."+this.b}}
A.GG.prototype={
P(){return new A.ajs()}}
A.ajs.prototype={
VG(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.H)(f),++w){v=f[w]
u.push(new G.XL(v,new A.crr(this,e,v),!0,null))}return B.hm(u,0)},
aZB(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gO(),l=m.E($.dGb(),y.w),k=l.gu(l)
if(k==null)k=C.mZ
m=m.E($.o2().$1(n),y.T)
x=m.gu(m)
if(x==null)x=C.pn
w=B.a([],y.p)
for(m=J.ab(k),l=J.bR(x);m.q();){v=m.gC(m)
u=J.a7(v)
t=u.h(v,"booking_id")
s=B.e3(l.bP(x,new A.crk(B.y(t==null?u.h(v,"quote_request_id"):t))))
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
q=r==null?n:C.f.B(r)
if(q==null)q=""
v=B.y(u.h(v,"to_value"))
p=v==null?n:C.f.B(v)
if(p==null)p=""
v=s.d
u=s.as
r=s.Q
t+=": "
t=q.length===0?t+p:t+q+" \u2192 "+p
o=s.f
w.push(new F.V3(new B.co(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.crl(this,d,s),C.l.aQ(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.cN("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b5M(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gAC()===D.B4?h.aZB(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.dvk(h.gAC())
switch(h.gAC().a){case 0:w="Sem pedidos por tratar"
break
case 1:w="Ainda sem reservas confirmadas"
break
case 2:w="Ainda sem eventos conclu\xeddos"
break
default:w=g}switch(h.gAC().a){case 0:v="Os pedidos de or\xe7amento e de reserva aparecem aqui."
break
case 1:v="As reservas aceites e pagas aparecem aqui."
break
case 2:v="Os eventos que j\xe1 fizeste aparecem aqui."
break
default:v=g}u=y.p
return B.a([new B.cN(x,g,B.a([B.V2(C.ep,C.ex,v,w)],u),16,g)],u)}switch(h.gAC().a){case 0:x=B.a8(e).i("a3<1>")
w=x.i("D.E")
t=B.W(new B.a3(e,new A.crm(),x),w)
s=B.W(new B.a3(e,new A.crn(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.H)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.at(m)+" "+C.aI[B.aj(m)-1]+" "+B.aC(m)],q)
k=o.CW
if(k!=null)l.push(B.o(k)+" pessoas")
u.push(new F.V3(new B.co(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.Z(l,", "),"Responder",new A.cro(h,d,o),C.l.aQ(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.cN("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.cN("Proposta enviada ("+v+")",g,B.a([h.VG(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a3<1>")
w=x.i("D.E")
j=B.W(new B.a3(e,new A.crp(),x),w)
i=B.W(new B.a3(e,new A.crq(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.cN("\xc0 espera do sinal ("+v+")",g,B.a([h.VG(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.cN("Confirmadas ("+v+")",g,B.a([h.VG(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.cN("Conclu\xeddos ("+e.length+")",g,B.a([h.VG(0,d,e)],x),16,g)],x)}},
gAC(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.ae8
break
case"concluidos":x=D.ae9
break
default:x=D.B4
break}w=this.w=x}return w},
bef(d){return A.dvj(d,this.gAC())},
t(d){var x,w,v,u,t=this,s=null,r=t.gO().E($.o2().$1(s),y.T),q=r.gu(r),p=new A.crC(q==null?C.pn:q),o=B.aN(d,C.aO,y.l).w,n=B.iZ(C.lk,!1,new A.crx(d),"Voltar"),m=B.a([],y.E)
for(x=0;x<3;++x){w=D.bvt[x]
v=A.dvk(w)
u=w===D.B4?p.$1(w):s
m.push(new E.io(v,t.gAC()===w,u,new A.cry(t,w),s))}v=y.p
m=B.a([new B.d3(C.b6,s,s,n,s),C.N,D.ceP,C.V,E.Gb(m,16)],v)
C.e.m(m,B.iN(r,new A.crz(t,d),new A.crA(t),new A.crB(),!1,!0,!1))
return B.cu(s,C.cE,B.bo(C.al,B.a([B.db(m,s,new B.a1(20,o.r.b+12,20,140),s,!1,!1),C.a7Y],v),C.x,C.at,s),!0,s)}}
var z=a.updateTypes(["z(fH)","u(IE)"])
A.cWA.prototype={
$1(d){return this.aJQ(d)},
aJQ(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.R("booking_change_requests").ak(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").T("status","open").Cw("requested_by_role","partner").cq(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.ab(s),o=y.f,n=y.N,m=y.z;p.q();){q=p.gC(p)
J.b6(r,B.e7(o.a(q),n,m))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=C.mZ
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1608}
A.crr.prototype={
$0(){var x=this.c
return B.ac(this.b).ah("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.crk.prototype={
$1(d){return d.a===this.a},
$S:33}
A.crl.prototype={
$0(){var x=this.c
return B.ac(this.b).ah("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.crm.prototype={
$1(d){return!d.ax},
$S:33}
A.crn.prototype={
$1(d){return d.ax},
$S:33}
A.cro.prototype={
$0(){var x=this.c
return B.ac(this.b).ah("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.crp.prototype={
$1(d){return d.y===C.hu},
$S:33}
A.crq.prototype={
$1(d){return d.y===C.e0},
$S:33}
A.crC.prototype={
$1(d){return J.dp(this.a,new A.crD(d)).gA(0)},
$S:z+1}
A.crD.prototype={
$1(d){return A.dvj(d,this.a)},
$S:33}
A.crx.prototype={
$0(){return B.i0(this.a,!1)},
$S:0}
A.cry.prototype={
$0(){var x=this.a
return x.n(new A.crw(x,this.b))},
$S:0}
A.crw.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.crB.prototype={
$0(){return D.byG},
$S:64}
A.crA.prototype={
$2(d,e){return B.a([new B.jV("N\xe3o foi poss\xedvel carregar.",new A.crs(this.a),null)],y.p)},
$S:302}
A.crs.prototype={
$0(){return this.a.gO().ac($.o2().$1(null))},
$S:0}
A.crz.prototype={
$1(d){var x,w=null,v=this.a,u=J.bR(d),t=u.bP(d,v.gbee()),s=B.W(t,t.$ti.i("D.E")),r=u.bP(d,new A.crt()).gA(0),q=u.bP(d,new A.cru()).gA(0),p=u.bP(d,new A.crv()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.VZ(new B.M(C.fi,B.eC(C.bq,B.a([new B.eV(""+q+" por responder",C.mR,w),new B.eV(""+p+" "+t,C.eo,w)],x),C.m,C.bD,8,8),w),w,"Pedidos recebidos",C.mX,w,u,""+r)],x)
C.e.m(x,v.b5M(this.b,s))
return x},
$S:1609}
A.crt.prototype={
$1(d){return d.at},
$S:33}
A.cru.prototype={
$1(d){return d.y===C.ht&&!d.ax},
$S:33}
A.crv.prototype={
$1(d){return d.ax&&d.y===C.k_},
$S:33};(function installTearOffs(){var x=a._instance_1u
x(A.ajs.prototype,"gbee","bef",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.IE,B.fk)
w(B.bt,[A.cWA,A.crk,A.crm,A.crn,A.crp,A.crq,A.crC,A.crD,A.crz,A.crt,A.cru,A.crv])
x(A.GG,B.dH)
x(A.ajs,B.dE)
w(B.bN,[A.crr,A.crl,A.cro,A.crx,A.cry,A.crw,A.crB,A.crs])
x(A.crA,B.cj)})()
B.bw(b.typeUniverse,JSON.parse('{"GG":{"J":[],"e":[],"h":[]},"ajs":{"a_":["GG"]}}'))
var y=(function rtii(){var x=B.A
return{T:x("ar<r<fH>>"),w:x("ar<r<a2<c,@>>>"),E:x("q<io>"),t:x("q<a2<c,@>>"),s:x("q<c>"),p:x("q<e>"),D:x("r<a2<c,@>>"),f:x("a2<@,@>"),l:x("dz"),N:x("c"),z:x("@"),X:x("O?")}})();(function constants(){var x=a.makeConstList
D.B4=new A.IE(0,"recebidos")
D.ae8=new A.IE(1,"confirmados")
D.ae9=new A.IE(2,"concluidos")
D.bvt=x([D.B4,D.ae8,D.ae9],B.A("q<IE>"))
D.byG=x([C.a43],y.p)
D.ceP=new B.C("Pedidos",null,C.hp,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"ei3","dGb",()=>C.bl.$1$1(new A.cWA(),y.D))})()};
(a=>{a["v5ftfm/SCQkUtQeU1T0NDTfRVDo="]=a.current})($__dart_deferred_initializers__);