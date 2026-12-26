((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dy3(d){return new A.F5(d,null)},
dek(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
dej(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.i8||x===C.jF
case 1:x=d.y
return x===C.h4||x===C.dz
case 2:return d.y===C.eS}},
H7:function H7(d,e){this.a=d
this.b=e},
cHR:function cHR(){},
F5:function F5(d,e){this.d=d
this.a=e},
ag6:function ag6(){var _=this
_.d=_.w=$
_.c=_.a=null},
cgi:function cgi(d,e,f){this.a=d
this.b=e
this.c=f},
cgb:function cgb(d){this.a=d},
cgc:function cgc(d,e,f){this.a=d
this.b=e
this.c=f},
cgd:function cgd(){},
cge:function cge(){},
cgf:function cgf(d,e,f){this.a=d
this.b=e
this.c=f},
cgg:function cgg(){},
cgh:function cgh(){},
cgs:function cgs(d){this.a=d},
cgt:function cgt(d){this.a=d},
cgo:function cgo(d,e){this.a=d
this.b=e},
cgn:function cgn(d,e){this.a=d
this.b=e},
cgr:function cgr(){},
cgq:function cgq(d){this.a=d},
cgj:function cgj(d){this.a=d},
cgp:function cgp(d,e){this.a=d
this.b=e},
cgk:function cgk(){},
cgl:function cgl(){},
cgm:function cgm(){}},D,F
J=c[1]
B=c[0]
C=c[2]
E=c[176]
A=a.updateHolder(c[33],A)
D=c[343]
F=c[99]
A.H7.prototype={
J(){return"_BookingSegment."+this.b}}
A.F5.prototype={
R(){return new A.ag6()}}
A.ag6.prototype={
US(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.I)(f),++w){v=f[w]
u.push(new F.VE(v,new A.cgi(this,e,v),!0,null))}return B.fc(u,0)},
aUT(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gP(),l=m.F($.doA(),y.w),k=l.gv(l)
if(k==null)k=C.mp
m=m.F($.p7().$1(n),y.T)
x=m.gv(m)
if(x==null)x=C.oC
w=B.a([],y.p)
for(m=J.al(k),l=J.c9(x);m.q();){v=m.gD(m)
u=J.a6(v)
t=u.h(v,"booking_id")
s=B.eM(l.ce(x,new A.cgb(B.y(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new B.E5(new B.ce(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.cgc(this,d,s),C.j.aM(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.c3("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b0B(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzQ()===D.zQ?h.aUT(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.dek(h.gzQ())
switch(h.gzQ().a){case 0:w="Sem pedidos por tratar"
break
case 1:w="Ainda sem reservas confirmadas"
break
case 2:w="Ainda sem eventos conclu\xeddos"
break
default:w=g}switch(h.gzQ().a){case 0:v="Os pedidos de or\xe7amento e de reserva aparecem aqui."
break
case 1:v="As reservas aceites e pagas aparecem aqui."
break
case 2:v="Os eventos que j\xe1 fizeste aparecem aqui."
break
default:v=g}u=y.p
return B.a([new B.c3(x,g,B.a([B.T5(C.e3,C.eH,v,w)],u),16,g)],u)}switch(h.gzQ().a){case 0:x=B.a8(e).i("a7<1>")
w=x.i("z.E")
t=B.V(new B.a7(e,new A.cgd(),x),w)
s=B.V(new B.a7(e,new A.cge(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.I)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.av(m)+" "+C.b9[B.ap(m)-1]+" "+B.aA(m)],q)
k=o.CW
if(k!=null)l.push(B.p(k)+" pessoas")
u.push(new B.E5(new B.ce(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.a1(l,", "),"Responder",new A.cgf(h,d,o),C.j.aM(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.c3("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.c3("Proposta enviada ("+v+")",g,B.a([h.US(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a7<1>")
w=x.i("z.E")
j=B.V(new B.a7(e,new A.cgg(),x),w)
i=B.V(new B.a7(e,new A.cgh(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.c3("\xc0 espera do sinal ("+v+")",g,B.a([h.US(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.c3("Confirmadas ("+v+")",g,B.a([h.US(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.c3("Conclu\xeddos ("+e.length+")",g,B.a([h.US(0,d,e)],x),16,g)],x)}},
gzQ(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.ach
break
case"concluidos":x=D.aci
break
default:x=D.zQ
break}w=this.w=x}return w},
b8G(d){return A.dej(d,this.gzQ())},
t(d){var x,w,v,u,t=this,s=null,r=t.gP().F($.p7().$1(s),y.T),q=r.gv(r),p=new A.cgs(q==null?C.oC:q),o=B.aP(d,C.b4,y.l).w,n=B.a([],y.E)
for(x=0;x<3;++x){w=D.bsz[x]
v=A.dek(w)
u=w===D.zQ?p.$1(w):s
n.push(new B.fd(v,t.gzQ()===w,u,new A.cgo(t,w),s))}v=y.p
n=B.a([D.bYm,E.vk(n,16)],v)
C.e.n(n,B.i5(r,new A.cgp(t,d),new A.cgq(t),new A.cgr(),!1,!0,!1))
return B.cS(s,C.d4,B.bH(C.at,B.a([B.db(n,s,new B.a0(20,o.r.b+12,20,140),s,!1,!1),D.bPV],v),C.x,C.ay,s),!0,s)}}
var z=a.updateTypes(["B(eK)","v(H7)"])
A.cHR.prototype={
$1(d){return this.aFR(d)},
aFR(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("booking_change_requests").ap(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").W("status","open").BD("requested_by_role","partner").cO(0,"created_at",!1),$async$$1)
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
v=C.mp
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1531}
A.cgi.prototype={
$0(){var x=this.c
return B.ad(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cgb.prototype={
$1(d){return d.a===this.a},
$S:36}
A.cgc.prototype={
$0(){var x=this.c
return B.ad(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cgd.prototype={
$1(d){return!d.ax},
$S:36}
A.cge.prototype={
$1(d){return d.ax},
$S:36}
A.cgf.prototype={
$0(){var x=this.c
return B.ad(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cgg.prototype={
$1(d){return d.y===C.h4},
$S:36}
A.cgh.prototype={
$1(d){return d.y===C.dz},
$S:36}
A.cgs.prototype={
$1(d){return J.dY(this.a,new A.cgt(d)).gA(0)},
$S:z+1}
A.cgt.prototype={
$1(d){return A.dej(d,this.a)},
$S:36}
A.cgo.prototype={
$0(){var x=this.a
return x.p(new A.cgn(x,this.b))},
$S:0}
A.cgn.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.cgr.prototype={
$0(){return D.bvF},
$S:72}
A.cgq.prototype={
$2(d,e){return B.a([new B.jj("N\xe3o foi poss\xedvel carregar.",new A.cgj(this.a),null)],y.p)},
$S:1532}
A.cgj.prototype={
$0(){return this.a.gP().aj($.p7().$1(null))},
$S:0}
A.cgp.prototype={
$1(d){var x,w=null,v=this.a,u=J.c9(d),t=u.ce(d,v.gb8F()),s=B.V(t,t.$ti.i("z.E")),r=u.ce(d,new A.cgk()).gA(0),q=u.ce(d,new A.cgl()).gA(0),p=u.ce(d,new A.cgm()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.KN(new B.O(C.ih,B.eu(C.bm,B.a([new B.ei(""+q+" por responder",C.j6,w),new B.ei(""+p+" "+t,C.dE,w)],x),C.r,C.bt,8,8),w),w,"Pedidos recebidos",C.kZ,w,u,""+r)],x)
C.e.n(x,v.b0B(this.b,s))
return x},
$S:1533}
A.cgk.prototype={
$1(d){return d.at},
$S:36}
A.cgl.prototype={
$1(d){return d.y===C.i8&&!d.ax},
$S:36}
A.cgm.prototype={
$1(d){return d.ax&&d.y===C.jF},
$S:36};(function installTearOffs(){var x=a._instance_1u
x(A.ag6.prototype,"gb8F","b8G",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.H7,B.fs)
w(B.bD,[A.cHR,A.cgb,A.cgd,A.cge,A.cgg,A.cgh,A.cgs,A.cgt,A.cgp,A.cgk,A.cgl,A.cgm])
x(A.F5,B.dK)
x(A.ag6,B.dE)
w(B.bZ,[A.cgi,A.cgc,A.cgf,A.cgo,A.cgn,A.cgr,A.cgj])
x(A.cgq,B.cM)})()
B.bI(b.typeUniverse,JSON.parse('{"F5":{"J":[],"e":[],"f":[]},"ag6":{"a2":["F5"]}}'))
var y=(function rtii(){var x=B.C
return{T:x("ax<t<eK>>"),w:x("ax<t<a4<c,@>>>"),E:x("r<fd>"),t:x("r<a4<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a4<c,@>>"),f:x("a4<@,@>"),l:x("dM"),N:x("c"),z:x("@"),X:x("N?")}})();(function constants(){var x=a.makeConstList
D.zQ=new A.H7(0,"recebidos")
D.ach=new A.H7(1,"confirmados")
D.aci=new A.H7(2,"concluidos")
D.bsz=x([D.zQ,D.ach,D.aci],B.C("r<H7>"))
D.bvF=x([C.a29],y.p)
D.bMn=new B.LG(C.a2n,null)
D.bPV=new B.eI(0,null,0,0,null,null,D.bMn,null)
D.c9P=new B.D("Pedidos",null,C.h0,null,null,null,null,null,null,null)
D.adC=new B.dv(C.bj,null,null,D.c9P,null)
D.bYm=new B.bK(null,44,D.adC,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e_2","doA",()=>C.bw.$1$1(new A.cHR(),y.D))})()};
(a=>{a["oqP3LqqzPF2UI+OjYvwWYVI4Bio="]=a.current})($__dart_deferred_initializers__);