((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dxW(d){return new A.F5(d,null)},
dee(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
ded(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.i8||x===C.jF
case 1:x=d.y
return x===C.h4||x===C.dz
case 2:return d.y===C.eR}},
H7:function H7(d,e){this.a=d
this.b=e},
cHN:function cHN(){},
F5:function F5(d,e){this.d=d
this.a=e},
ag5:function ag5(){var _=this
_.d=_.w=$
_.c=_.a=null},
cge:function cge(d,e,f){this.a=d
this.b=e
this.c=f},
cg7:function cg7(d){this.a=d},
cg8:function cg8(d,e,f){this.a=d
this.b=e
this.c=f},
cg9:function cg9(){},
cga:function cga(){},
cgb:function cgb(d,e,f){this.a=d
this.b=e
this.c=f},
cgc:function cgc(){},
cgd:function cgd(){},
cgo:function cgo(d){this.a=d},
cgp:function cgp(d){this.a=d},
cgk:function cgk(d,e){this.a=d
this.b=e},
cgj:function cgj(d,e){this.a=d
this.b=e},
cgn:function cgn(){},
cgm:function cgm(d){this.a=d},
cgf:function cgf(d){this.a=d},
cgl:function cgl(d,e){this.a=d
this.b=e},
cgg:function cgg(){},
cgh:function cgh(){},
cgi:function cgi(){}},D,F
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
R(){return new A.ag5()}}
A.ag5.prototype={
US(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.I)(f),++w){v=f[w]
u.push(new F.VC(v,new A.cge(this,e,v),!0,null))}return B.fc(u,0)},
aUR(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gP(),l=m.G($.dou(),y.w),k=l.gv(l)
if(k==null)k=C.mp
m=m.G($.p7().$1(n),y.T)
x=m.gv(m)
if(x==null)x=C.oC
w=B.a([],y.p)
for(m=J.al(k),l=J.c9(x);m.q();){v=m.gD(m)
u=J.a6(v)
t=u.h(v,"booking_id")
s=B.eM(l.ce(x,new A.cg7(B.y(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new B.E5(new B.ce(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.cg8(this,d,s),C.j.aM(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.c3("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b0z(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzP()===D.zQ?h.aUR(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.dee(h.gzP())
switch(h.gzP().a){case 0:w="Sem pedidos por tratar"
break
case 1:w="Ainda sem reservas confirmadas"
break
case 2:w="Ainda sem eventos conclu\xeddos"
break
default:w=g}switch(h.gzP().a){case 0:v="Os pedidos de or\xe7amento e de reserva aparecem aqui."
break
case 1:v="As reservas aceites e pagas aparecem aqui."
break
case 2:v="Os eventos que j\xe1 fizeste aparecem aqui."
break
default:v=g}u=y.p
return B.a([new B.c3(x,g,B.a([B.T4(C.e3,C.eH,v,w)],u),16,g)],u)}switch(h.gzP().a){case 0:x=B.a8(e).i("a7<1>")
w=x.i("z.E")
t=B.V(new B.a7(e,new A.cg9(),x),w)
s=B.V(new B.a7(e,new A.cga(),x),w)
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
u.push(new B.E5(new B.ce(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.a1(l,", "),"Responder",new A.cgb(h,d,o),C.j.aM(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.c3("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.c3("Proposta enviada ("+v+")",g,B.a([h.US(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a7<1>")
w=x.i("z.E")
j=B.V(new B.a7(e,new A.cgc(),x),w)
i=B.V(new B.a7(e,new A.cgd(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.c3("\xc0 espera do sinal ("+v+")",g,B.a([h.US(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.c3("Confirmadas ("+v+")",g,B.a([h.US(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.c3("Conclu\xeddos ("+e.length+")",g,B.a([h.US(0,d,e)],x),16,g)],x)}},
gzP(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.ach
break
case"concluidos":x=D.aci
break
default:x=D.zQ
break}w=this.w=x}return w},
b8E(d){return A.ded(d,this.gzP())},
t(d){var x,w,v,u,t=this,s=null,r=t.gP().G($.p7().$1(s),y.T),q=r.gv(r),p=new A.cgo(q==null?C.oC:q),o=B.aP(d,C.b4,y.l).w,n=B.a([],y.E)
for(x=0;x<3;++x){w=D.bsA[x]
v=A.dee(w)
u=w===D.zQ?p.$1(w):s
n.push(new B.fd(v,t.gzP()===w,u,new A.cgk(t,w),s))}v=y.p
n=B.a([D.bYq,E.vk(n,16)],v)
C.e.n(n,B.i5(r,new A.cgl(t,d),new A.cgm(t),new A.cgn(),!1,!0,!1))
return B.cS(s,C.d4,B.bH(C.at,B.a([B.db(n,s,new B.a_(20,o.r.b+12,20,140),s,!1,!1),D.bPY],v),C.x,C.ay,s),!0,s)}}
var z=a.updateTypes(["B(eK)","v(H7)"])
A.cHN.prototype={
$1(d){return this.aFR(d)},
aFR(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("booking_change_requests").ap(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").W("status","open").BC("requested_by_role","partner").cO(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.al(s),o=y.f,n=y.N,m=y.z;p.q();){q=p.gD(p)
J.bh(r,B.dZ(o.a(q),n,m))}v=r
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
$S:1530}
A.cge.prototype={
$0(){var x=this.c
return B.ad(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cg7.prototype={
$1(d){return d.a===this.a},
$S:34}
A.cg8.prototype={
$0(){var x=this.c
return B.ad(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cg9.prototype={
$1(d){return!d.ax},
$S:34}
A.cga.prototype={
$1(d){return d.ax},
$S:34}
A.cgb.prototype={
$0(){var x=this.c
return B.ad(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cgc.prototype={
$1(d){return d.y===C.h4},
$S:34}
A.cgd.prototype={
$1(d){return d.y===C.dz},
$S:34}
A.cgo.prototype={
$1(d){return J.dY(this.a,new A.cgp(d)).gA(0)},
$S:z+1}
A.cgp.prototype={
$1(d){return A.ded(d,this.a)},
$S:34}
A.cgk.prototype={
$0(){var x=this.a
return x.p(new A.cgj(x,this.b))},
$S:0}
A.cgj.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.cgn.prototype={
$0(){return D.bvG},
$S:73}
A.cgm.prototype={
$2(d,e){return B.a([new B.jj("N\xe3o foi poss\xedvel carregar.",new A.cgf(this.a),null)],y.p)},
$S:1531}
A.cgf.prototype={
$0(){return this.a.gP().al($.p7().$1(null))},
$S:0}
A.cgl.prototype={
$1(d){var x,w=null,v=this.a,u=J.c9(d),t=u.ce(d,v.gb8D()),s=B.V(t,t.$ti.i("z.E")),r=u.ce(d,new A.cgg()).gA(0),q=u.ce(d,new A.cgh()).gA(0),p=u.ce(d,new A.cgi()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.KN(new B.O(C.ih,B.eu(C.bm,B.a([new B.eh(""+q+" por responder",C.j6,w),new B.eh(""+p+" "+t,C.dE,w)],x),C.r,C.bt,8,8),w),w,"Pedidos recebidos",C.kZ,w,u,""+r)],x)
C.e.n(x,v.b0z(this.b,s))
return x},
$S:1532}
A.cgg.prototype={
$1(d){return d.at},
$S:34}
A.cgh.prototype={
$1(d){return d.y===C.i8&&!d.ax},
$S:34}
A.cgi.prototype={
$1(d){return d.ax&&d.y===C.jF},
$S:34};(function installTearOffs(){var x=a._instance_1u
x(A.ag5.prototype,"gb8D","b8E",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.H7,B.fs)
w(B.bD,[A.cHN,A.cg7,A.cg9,A.cga,A.cgc,A.cgd,A.cgo,A.cgp,A.cgl,A.cgg,A.cgh,A.cgi])
x(A.F5,B.dJ)
x(A.ag5,B.dE)
w(B.bY,[A.cge,A.cg8,A.cgb,A.cgk,A.cgj,A.cgn,A.cgf])
x(A.cgm,B.cM)})()
B.bI(b.typeUniverse,JSON.parse('{"F5":{"J":[],"e":[],"f":[]},"ag5":{"a2":["F5"]}}'))
var y=(function rtii(){var x=B.C
return{T:x("ax<t<eK>>"),w:x("ax<t<a4<c,@>>>"),E:x("r<fd>"),t:x("r<a4<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a4<c,@>>"),f:x("a4<@,@>"),l:x("dL"),N:x("c"),z:x("@"),X:x("N?")}})();(function constants(){var x=a.makeConstList
D.zQ=new A.H7(0,"recebidos")
D.ach=new A.H7(1,"confirmados")
D.aci=new A.H7(2,"concluidos")
D.bsA=x([D.zQ,D.ach,D.aci],B.C("r<H7>"))
D.bvG=x([C.a29],y.p)
D.bMq=new B.LG(C.a2n,null)
D.bPY=new B.eI(0,null,0,0,null,null,D.bMq,null)
D.c9S=new B.D("Pedidos",null,C.h0,null,null,null,null,null,null,null)
D.adC=new B.dv(C.bj,null,null,D.c9S,null)
D.bYq=new B.bK(null,44,D.adC,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dZV","dou",()=>C.bw.$1$1(new A.cHN(),y.D))})()};
(a=>{a["taoukOx7KAVzqBEvx5pv5/wqVKk="]=a.current})($__dart_deferred_initializers__);