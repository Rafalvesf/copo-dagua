((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dyq(d){return new A.F6(d,null)},
deE(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
deD(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.i8||x===C.jG
case 1:x=d.y
return x===C.h3||x===C.dz
case 2:return d.y===C.eS}},
H7:function H7(d,e){this.a=d
this.b=e},
cI6:function cI6(){},
F6:function F6(d,e){this.d=d
this.a=e},
ag6:function ag6(){var _=this
_.d=_.w=$
_.c=_.a=null},
cgp:function cgp(d,e,f){this.a=d
this.b=e
this.c=f},
cgi:function cgi(d){this.a=d},
cgj:function cgj(d,e,f){this.a=d
this.b=e
this.c=f},
cgk:function cgk(){},
cgl:function cgl(){},
cgm:function cgm(d,e,f){this.a=d
this.b=e
this.c=f},
cgn:function cgn(){},
cgo:function cgo(){},
cgz:function cgz(d){this.a=d},
cgA:function cgA(d){this.a=d},
cgv:function cgv(d,e){this.a=d
this.b=e},
cgu:function cgu(d,e){this.a=d
this.b=e},
cgy:function cgy(){},
cgx:function cgx(d){this.a=d},
cgq:function cgq(d){this.a=d},
cgw:function cgw(d,e){this.a=d
this.b=e},
cgr:function cgr(){},
cgs:function cgs(){},
cgt:function cgt(){}},D,F
J=c[1]
B=c[0]
C=c[2]
E=c[174]
A=a.updateHolder(c[33],A)
D=c[340]
F=c[99]
A.H7.prototype={
J(){return"_BookingSegment."+this.b}}
A.F6.prototype={
R(){return new A.ag6()}}
A.ag6.prototype={
UV(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.I)(f),++w){v=f[w]
u.push(new F.VF(v,new A.cgp(this,e,v),!0,null))}return B.fg(u,0)},
aUZ(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gP(),l=m.F($.doW(),y.w),k=l.gv(l)
if(k==null)k=C.mq
m=m.F($.p7().$1(n),y.T)
x=m.gv(m)
if(x==null)x=C.oC
w=B.a([],y.p)
for(m=J.aj(k),l=J.c6(x);m.q();){v=m.gD(m)
u=J.a6(v)
t=u.h(v,"booking_id")
s=B.eM(l.ce(x,new A.cgi(B.y(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new B.E7(new B.cd(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.cgj(this,d,s),C.j.aM(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.c2("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b0H(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzT()===D.zS?h.aUZ(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.deE(h.gzT())
switch(h.gzT().a){case 0:w="Sem pedidos por tratar"
break
case 1:w="Ainda sem reservas confirmadas"
break
case 2:w="Ainda sem eventos conclu\xeddos"
break
default:w=g}switch(h.gzT().a){case 0:v="Os pedidos de or\xe7amento e de reserva aparecem aqui."
break
case 1:v="As reservas aceites e pagas aparecem aqui."
break
case 2:v="Os eventos que j\xe1 fizeste aparecem aqui."
break
default:v=g}u=y.p
return B.a([new B.c2(x,g,B.a([B.T5(C.e2,C.eH,v,w)],u),16,g)],u)}switch(h.gzT().a){case 0:x=B.a8(e).i("a7<1>")
w=x.i("z.E")
t=B.V(new B.a7(e,new A.cgk(),x),w)
s=B.V(new B.a7(e,new A.cgl(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.I)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.av(m)+" "+C.b7[B.ap(m)-1]+" "+B.aA(m)],q)
k=o.CW
if(k!=null)l.push(B.p(k)+" pessoas")
u.push(new B.E7(new B.cd(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.a0(l,", "),"Responder",new A.cgm(h,d,o),C.j.aM(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.c2("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.c2("Proposta enviada ("+v+")",g,B.a([h.UV(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a7<1>")
w=x.i("z.E")
j=B.V(new B.a7(e,new A.cgn(),x),w)
i=B.V(new B.a7(e,new A.cgo(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.c2("\xc0 espera do sinal ("+v+")",g,B.a([h.UV(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.c2("Confirmadas ("+v+")",g,B.a([h.UV(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.c2("Conclu\xeddos ("+e.length+")",g,B.a([h.UV(0,d,e)],x),16,g)],x)}},
gzT(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.ach
break
case"concluidos":x=D.aci
break
default:x=D.zS
break}w=this.w=x}return w},
b8M(d){return A.deD(d,this.gzT())},
t(d){var x,w,v,u,t=this,s=null,r=t.gP().F($.p7().$1(s),y.T),q=r.gv(r),p=new A.cgz(q==null?C.oC:q),o=B.aP(d,C.b2,y.l).w,n=B.a([],y.E)
for(x=0;x<3;++x){w=D.bsL[x]
v=A.deE(w)
u=w===D.zS?p.$1(w):s
n.push(new B.f7(v,t.gzT()===w,u,new A.cgv(t,w),s))}v=y.p
n=B.a([D.bYD,E.tt(n,16)],v)
C.e.n(n,B.i5(r,new A.cgw(t,d),new A.cgx(t),new A.cgy(),!1,!0,!1))
return B.cT(s,C.d4,B.bH(C.at,B.a([B.db(n,s,new B.X(20,o.r.b+12,20,140),s,!1,!1),D.bQ7],v),C.x,C.ay,s),!0,s)}}
var z=a.updateTypes(["B(eK)","v(H7)"])
A.cI6.prototype={
$1(d){return this.aFX(d)},
aFX(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("booking_change_requests").ap(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").W("status","open").BG("requested_by_role","partner").cO(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.aj(s),o=y.f,n=y.N,m=y.z;p.q();){q=p.gD(p)
J.bf(r,B.dZ(o.a(q),n,m))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=C.mq
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1540}
A.cgp.prototype={
$0(){var x=this.c
return B.ac(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cgi.prototype={
$1(d){return d.a===this.a},
$S:35}
A.cgj.prototype={
$0(){var x=this.c
return B.ac(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cgk.prototype={
$1(d){return!d.ax},
$S:35}
A.cgl.prototype={
$1(d){return d.ax},
$S:35}
A.cgm.prototype={
$0(){var x=this.c
return B.ac(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cgn.prototype={
$1(d){return d.y===C.h3},
$S:35}
A.cgo.prototype={
$1(d){return d.y===C.dz},
$S:35}
A.cgz.prototype={
$1(d){return J.dY(this.a,new A.cgA(d)).gA(0)},
$S:z+1}
A.cgA.prototype={
$1(d){return A.deD(d,this.a)},
$S:35}
A.cgv.prototype={
$0(){var x=this.a
return x.p(new A.cgu(x,this.b))},
$S:0}
A.cgu.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.cgy.prototype={
$0(){return D.bvR},
$S:70}
A.cgx.prototype={
$2(d,e){return B.a([new B.jh("N\xe3o foi poss\xedvel carregar.",new A.cgq(this.a),null)],y.p)},
$S:1541}
A.cgq.prototype={
$0(){return this.a.gP().aj($.p7().$1(null))},
$S:0}
A.cgw.prototype={
$1(d){var x,w=null,v=this.a,u=J.c6(d),t=u.ce(d,v.gb8L()),s=B.V(t,t.$ti.i("z.E")),r=u.ce(d,new A.cgr()).gA(0),q=u.ce(d,new A.cgs()).gA(0),p=u.ce(d,new A.cgt()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.KO(new B.N(C.ii,B.ep(C.bl,B.a([new B.ei(""+q+" por responder",C.j7,w),new B.ei(""+p+" "+t,C.dC,w)],x),C.q,C.bt,8,8),w),w,"Pedidos recebidos",C.l0,w,u,""+r)],x)
C.e.n(x,v.b0H(this.b,s))
return x},
$S:1542}
A.cgr.prototype={
$1(d){return d.at},
$S:35}
A.cgs.prototype={
$1(d){return d.y===C.i8&&!d.ax},
$S:35}
A.cgt.prototype={
$1(d){return d.ax&&d.y===C.jG},
$S:35};(function installTearOffs(){var x=a._instance_1u
x(A.ag6.prototype,"gb8L","b8M",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.H7,B.ft)
w(B.bE,[A.cI6,A.cgi,A.cgk,A.cgl,A.cgn,A.cgo,A.cgz,A.cgA,A.cgw,A.cgr,A.cgs,A.cgt])
x(A.F6,B.dJ)
x(A.ag6,B.dE)
w(B.bY,[A.cgp,A.cgj,A.cgm,A.cgv,A.cgu,A.cgy,A.cgq])
x(A.cgx,B.cS)})()
B.bI(b.typeUniverse,JSON.parse('{"F6":{"J":[],"e":[],"f":[]},"ag6":{"a2":["F6"]}}'))
var y=(function rtii(){var x=B.D
return{T:x("aw<t<eK>>"),w:x("aw<t<a4<c,@>>>"),E:x("r<f7>"),t:x("r<a4<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a4<c,@>>"),f:x("a4<@,@>"),l:x("dL"),N:x("c"),z:x("@"),X:x("P?")}})();(function constants(){var x=a.makeConstList
D.zS=new A.H7(0,"recebidos")
D.ach=new A.H7(1,"confirmados")
D.aci=new A.H7(2,"concluidos")
D.bsL=x([D.zS,D.ach,D.aci],B.D("r<H7>"))
D.bvR=x([C.a29],y.p)
D.bMA=new B.LI(C.a2n,null)
D.bQ7=new B.eI(0,null,0,0,null,null,D.bMA,null)
D.ca6=new B.C("Pedidos",null,C.h_,null,null,null,null,null,null,null)
D.adC=new B.dn(C.bj,null,null,D.ca6,null)
D.bYD=new B.bL(null,44,D.adC,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e_s","doW",()=>C.bw.$1$1(new A.cI6(),y.D))})()};
(a=>{a["DmtbmGhom91nE0UyYGbjfNecSKs="]=a.current})($__dart_deferred_initializers__);