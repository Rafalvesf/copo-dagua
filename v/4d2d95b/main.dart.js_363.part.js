((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dvW(d){return new A.F6(d,null)},
dcg(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
dcf(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.iI||x===C.kp
case 1:x=d.y
return x===C.hz||x===C.dU
case 2:return d.y===C.fx}},
H6:function H6(d,e){this.a=d
this.b=e},
cG5:function cG5(){},
F6:function F6(d,e){this.d=d
this.a=e},
afK:function afK(){var _=this
_.d=_.w=$
_.c=_.a=null},
ceY:function ceY(d,e,f){this.a=d
this.b=e
this.c=f},
ceR:function ceR(d){this.a=d},
ceS:function ceS(d,e,f){this.a=d
this.b=e
this.c=f},
ceT:function ceT(){},
ceU:function ceU(){},
ceV:function ceV(d,e,f){this.a=d
this.b=e
this.c=f},
ceW:function ceW(){},
ceX:function ceX(){},
cf7:function cf7(d){this.a=d},
cf8:function cf8(d){this.a=d},
cf3:function cf3(d,e){this.a=d
this.b=e},
cf2:function cf2(d,e){this.a=d
this.b=e},
cf6:function cf6(){},
cf5:function cf5(d){this.a=d},
ceZ:function ceZ(d){this.a=d},
cf4:function cf4(d,e){this.a=d
this.b=e},
cf_:function cf_(){},
cf0:function cf0(){},
cf1:function cf1(){}},D,F
J=c[1]
B=c[0]
C=c[2]
E=c[180]
A=a.updateHolder(c[33],A)
D=c[348]
F=c[103]
A.H6.prototype={
I(){return"_BookingSegment."+this.b}}
A.F6.prototype={
P(){return new A.afK()}}
A.afK.prototype={
Uk(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.H)(f),++w){v=f[w]
u.push(new F.Vo(v,new A.ceY(this,e,v),!0,null))}return B.eV(u,0)},
aTD(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gR(),l=m.G($.dmx(),y.w),k=l.gv(l)
if(k==null)k=C.m8
m=m.G($.p6().$1(n),y.T)
x=m.gv(m)
if(x==null)x=C.ok
w=B.a([],y.p)
for(m=J.al(k),l=J.c7(x);m.q();){v=m.gD(m)
u=J.a6(v)
t=u.h(v,"booking_id")
s=B.eU(l.cg(x,new A.ceR(B.x(t==null?u.h(v,"quote_request_id"):t))))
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
break}r=B.x(u.h(v,"from_value"))
q=r==null?n:C.f.B(r)
if(q==null)q=""
v=B.x(u.h(v,"to_value"))
p=v==null?n:C.f.B(v)
if(p==null)p=""
v=s.d
u=s.as
r=s.Q
t+=": "
t=q.length===0?t+p:t+q+" \u2192 "+p
o=s.f
w.push(new B.E5(new B.cj(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.ceS(this,d,s),C.j.aL(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.c5("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b_m(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzE()===D.zH?h.aTD(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.dcg(h.gzE())
switch(h.gzE().a){case 0:w="Sem pedidos por tratar"
break
case 1:w="Ainda sem reservas confirmadas"
break
case 2:w="Ainda sem eventos conclu\xeddos"
break
default:w=g}switch(h.gzE().a){case 0:v="Os pedidos de or\xe7amento e de reserva aparecem aqui."
break
case 1:v="As reservas aceites e pagas aparecem aqui."
break
case 2:v="Os eventos que j\xe1 fizeste aparecem aqui."
break
default:v=g}u=y.p
return B.a([new B.c5(x,g,B.a([B.E3(C.ec,C.eb,v,w)],u),16,g)],u)}switch(h.gzE().a){case 0:x=B.a8(e).i("a7<1>")
w=x.i("z.E")
t=B.W(new B.a7(e,new A.ceT(),x),w)
s=B.W(new B.a7(e,new A.ceU(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.H)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.aw(m)+" "+C.ba[B.ap(m)-1]+" "+B.az(m)],q)
k=o.CW
if(k!=null)l.push(B.p(k)+" pessoas")
u.push(new B.E5(new B.cj(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.a2(l,", "),"Responder",new A.ceV(h,d,o),C.j.aL(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.c5("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.c5("Proposta enviada ("+v+")",g,B.a([h.Uk(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a7<1>")
w=x.i("z.E")
j=B.W(new B.a7(e,new A.ceW(),x),w)
i=B.W(new B.a7(e,new A.ceX(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.c5("\xc0 espera do sinal ("+v+")",g,B.a([h.Uk(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.c5("Confirmadas ("+v+")",g,B.a([h.Uk(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.c5("Conclu\xeddos ("+e.length+")",g,B.a([h.Uk(0,d,e)],x),16,g)],x)}},
gzE(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.abI
break
case"concluidos":x=D.abJ
break
default:x=D.zH
break}w=this.w=x}return w},
b7p(d){return A.dcf(d,this.gzE())},
t(d){var x,w,v,u,t=this,s=null,r=t.gR().G($.p6().$1(s),y.T),q=r.gv(r),p=new A.cf7(q==null?C.ok:q),o=B.aR(d,C.b3,y.l).w,n=B.a([],y.E)
for(x=0;x<3;++x){w=D.brQ[x]
v=A.dcg(w)
u=w===D.zH?p.$1(w):s
n.push(new B.eE(v,t.gzE()===w,u,new A.cf3(t,w),s))}v=y.p
n=B.a([D.bXf,new E.n3(n,16,!1,s)],v)
C.e.n(n,B.hS(r,new A.cf4(t,d),new A.cf5(t),new A.cf6(),!1,!0,!1))
return B.cO(s,C.cP,B.bH(C.au,B.a([B.d5(n,s,new B.Z(20,o.r.b+12,20,140),s,!1,!1),D.bPe],v),C.x,C.ay,s),!0,s)}}
var z=a.updateTypes(["B(eG)","v(H6)"])
A.cG5.prototype={
$1(d){return this.aES(d)},
aES(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&B.b()
x=7
return B.d(p.S("booking_change_requests").aj(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").V("status","open").Bl("requested_by_role","partner").cC(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.al(s),o=y.f,n=y.N,m=y.z;p.q();){q=p.gD(p)
J.bf(r,B.dZ(o.a(q),n,m))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=C.m8
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1518}
A.ceY.prototype={
$0(){var x=this.c
return B.ae(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.ceR.prototype={
$1(d){return d.a===this.a},
$S:34}
A.ceS.prototype={
$0(){var x=this.c
return B.ae(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.ceT.prototype={
$1(d){return!d.ax},
$S:34}
A.ceU.prototype={
$1(d){return d.ax},
$S:34}
A.ceV.prototype={
$0(){var x=this.c
return B.ae(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.ceW.prototype={
$1(d){return d.y===C.hz},
$S:34}
A.ceX.prototype={
$1(d){return d.y===C.dU},
$S:34}
A.cf7.prototype={
$1(d){return J.dN(this.a,new A.cf8(d)).gA(0)},
$S:z+1}
A.cf8.prototype={
$1(d){return A.dcf(d,this.a)},
$S:34}
A.cf3.prototype={
$0(){var x=this.a
return x.p(new A.cf2(x,this.b))},
$S:0}
A.cf2.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.cf6.prototype={
$0(){return D.buW},
$S:73}
A.cf5.prototype={
$2(d,e){return B.a([new B.jh("N\xe3o foi poss\xedvel carregar.",new A.ceZ(this.a),null)],y.p)},
$S:1519}
A.ceZ.prototype={
$0(){return this.a.gR().ak($.p6().$1(null))},
$S:0}
A.cf4.prototype={
$1(d){var x,w=null,v=this.a,u=J.c7(d),t=u.cg(d,v.gb7o()),s=B.W(t,t.$ti.i("z.E")),r=u.cg(d,new A.cf_()).gA(0),q=u.cg(d,new A.cf0()).gA(0),p=u.cg(d,new A.cf1()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.xK(new B.Q(C.iV,B.es(C.bl,B.a([new B.dY(""+q+" por responder",C.ik,w),new B.dY(""+p+" "+t,C.dd,w)],x),C.r,C.bs,8,8),w),w,"Pedidos recebidos",C.iq,w,u,""+r)],x)
C.e.n(x,v.b_m(this.b,s))
return x},
$S:1520}
A.cf_.prototype={
$1(d){return d.at},
$S:34}
A.cf0.prototype={
$1(d){return d.y===C.iI&&!d.ax},
$S:34}
A.cf1.prototype={
$1(d){return d.ax&&d.y===C.kp},
$S:34};(function installTearOffs(){var x=a._instance_1u
x(A.afK.prototype,"gb7o","b7p",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.H6,B.fi)
w(B.bx,[A.cG5,A.ceR,A.ceT,A.ceU,A.ceW,A.ceX,A.cf7,A.cf8,A.cf4,A.cf_,A.cf0,A.cf1])
x(A.F6,B.dF)
x(A.afK,B.dB)
w(B.bS,[A.ceY,A.ceS,A.ceV,A.cf3,A.cf2,A.cf6,A.ceZ])
x(A.cf5,B.cI)})()
B.bF(b.typeUniverse,JSON.parse('{"F6":{"I":[],"e":[],"f":[]},"afK":{"a2":["F6"]}}'))
var y=(function rtii(){var x=B.C
return{T:x("ax<t<eG>>"),w:x("ax<t<a4<c,@>>>"),E:x("r<eE>"),t:x("r<a4<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a4<c,@>>"),f:x("a4<@,@>"),l:x("dQ"),N:x("c"),z:x("@"),X:x("N?")}})();(function constants(){var x=a.makeConstList
D.zH=new A.H6(0,"recebidos")
D.abI=new A.H6(1,"confirmados")
D.abJ=new A.H6(2,"concluidos")
D.brQ=x([D.zH,D.abI,D.abJ],B.C("r<H6>"))
D.buW=x([C.a1F],y.p)
D.bLI=new B.Lw(C.a1V,null)
D.bPe=new B.eL(0,null,0,0,null,null,D.bLI,null)
D.c8t=new B.F("Pedidos",null,C.hv,null,null,null,null,null,null,null)
D.ad2=new B.di(C.bj,null,null,D.c8t,null)
D.bXf=new B.bR(null,44,D.ad2,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dXS","dmx",()=>C.bw.$1$1(new A.cG5(),y.D))})()};
(a=>{a["kCJn3lnWEe6Rb0VhpJak5Z3gEco="]=a.current})($__dart_deferred_initializers__);