((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dxS(d){return new A.F3(d,null)},
de7(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
de6(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.i7||x===C.jF
case 1:x=d.y
return x===C.h3||x===C.dz
case 2:return d.y===C.eS}},
H5:function H5(d,e){this.a=d
this.b=e},
cHF:function cHF(){},
F3:function F3(d,e){this.d=d
this.a=e},
ag2:function ag2(){var _=this
_.d=_.w=$
_.c=_.a=null},
cgc:function cgc(d,e,f){this.a=d
this.b=e
this.c=f},
cg5:function cg5(d){this.a=d},
cg6:function cg6(d,e,f){this.a=d
this.b=e
this.c=f},
cg7:function cg7(){},
cg8:function cg8(){},
cg9:function cg9(d,e,f){this.a=d
this.b=e
this.c=f},
cga:function cga(){},
cgb:function cgb(){},
cgm:function cgm(d){this.a=d},
cgn:function cgn(d){this.a=d},
cgi:function cgi(d,e){this.a=d
this.b=e},
cgh:function cgh(d,e){this.a=d
this.b=e},
cgl:function cgl(){},
cgk:function cgk(d){this.a=d},
cgd:function cgd(d){this.a=d},
cgj:function cgj(d,e){this.a=d
this.b=e},
cge:function cge(){},
cgf:function cgf(){},
cgg:function cgg(){}},D,F
J=c[1]
B=c[0]
C=c[2]
E=c[175]
A=a.updateHolder(c[33],A)
D=c[341]
F=c[99]
A.H5.prototype={
J(){return"_BookingSegment."+this.b}}
A.F3.prototype={
R(){return new A.ag2()}}
A.ag2.prototype={
US(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.I)(f),++w){v=f[w]
u.push(new F.VE(v,new A.cgc(this,e,v),!0,null))}return B.fc(u,0)},
aUR(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gP(),l=m.F($.don(),y.w),k=l.gv(l)
if(k==null)k=C.mp
m=m.F($.p7().$1(n),y.T)
x=m.gv(m)
if(x==null)x=C.oB
w=B.a([],y.p)
for(m=J.al(k),l=J.c8(x);m.q();){v=m.gD(m)
u=J.a6(v)
t=u.h(v,"booking_id")
s=B.eM(l.ce(x,new A.cg5(B.y(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new B.E5(new B.cd(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.cg6(this,d,s),C.j.aM(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.c3("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b0z(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzT()===D.zP?h.aUR(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.de7(h.gzT())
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
return B.a([new B.c3(x,g,B.a([B.T4(C.e2,C.eH,v,w)],u),16,g)],u)}switch(h.gzT().a){case 0:x=B.a8(e).i("a7<1>")
w=x.i("z.E")
t=B.V(new B.a7(e,new A.cg7(),x),w)
s=B.V(new B.a7(e,new A.cg8(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.I)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.av(m)+" "+C.b8[B.ap(m)-1]+" "+B.aA(m)],q)
k=o.CW
if(k!=null)l.push(B.p(k)+" pessoas")
u.push(new B.E5(new B.cd(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.a1(l,", "),"Responder",new A.cg9(h,d,o),C.j.aM(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.c3("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.c3("Proposta enviada ("+v+")",g,B.a([h.US(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a7<1>")
w=x.i("z.E")
j=B.V(new B.a7(e,new A.cga(),x),w)
i=B.V(new B.a7(e,new A.cgb(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.c3("\xc0 espera do sinal ("+v+")",g,B.a([h.US(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.c3("Confirmadas ("+v+")",g,B.a([h.US(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.c3("Conclu\xeddos ("+e.length+")",g,B.a([h.US(0,d,e)],x),16,g)],x)}},
gzT(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.acg
break
case"concluidos":x=D.ach
break
default:x=D.zP
break}w=this.w=x}return w},
b8E(d){return A.de6(d,this.gzT())},
t(d){var x,w,v,u,t=this,s=null,r=t.gP().F($.p7().$1(s),y.T),q=r.gv(r),p=new A.cgm(q==null?C.oB:q),o=B.aP(d,C.b4,y.l).w,n=B.a([],y.E)
for(x=0;x<3;++x){w=D.bsC[x]
v=A.de7(w)
u=w===D.zP?p.$1(w):s
n.push(new B.fd(v,t.gzT()===w,u,new A.cgi(t,w),s))}v=y.p
n=B.a([D.bYp,E.vk(n,16)],v)
C.e.n(n,B.i5(r,new A.cgj(t,d),new A.cgk(t),new A.cgl(),!1,!0,!1))
return B.cS(s,C.d4,B.bH(C.au,B.a([B.db(n,s,new B.a0(20,o.r.b+12,20,140),s,!1,!1),D.bPY],v),C.x,C.ay,s),!0,s)}}
var z=a.updateTypes(["B(eK)","v(H5)"])
A.cHF.prototype={
$1(d){return this.aFQ(d)},
aFQ(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("booking_change_requests").ap(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").W("status","open").BG("requested_by_role","partner").cO(0,"created_at",!1),$async$$1)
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
$S:1528}
A.cgc.prototype={
$0(){var x=this.c
return B.ac(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cg5.prototype={
$1(d){return d.a===this.a},
$S:34}
A.cg6.prototype={
$0(){var x=this.c
return B.ac(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cg7.prototype={
$1(d){return!d.ax},
$S:34}
A.cg8.prototype={
$1(d){return d.ax},
$S:34}
A.cg9.prototype={
$0(){var x=this.c
return B.ac(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cga.prototype={
$1(d){return d.y===C.h3},
$S:34}
A.cgb.prototype={
$1(d){return d.y===C.dz},
$S:34}
A.cgm.prototype={
$1(d){return J.dY(this.a,new A.cgn(d)).gA(0)},
$S:z+1}
A.cgn.prototype={
$1(d){return A.de6(d,this.a)},
$S:34}
A.cgi.prototype={
$0(){var x=this.a
return x.p(new A.cgh(x,this.b))},
$S:0}
A.cgh.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.cgl.prototype={
$0(){return D.bvI},
$S:72}
A.cgk.prototype={
$2(d,e){return B.a([new B.ji("N\xe3o foi poss\xedvel carregar.",new A.cgd(this.a),null)],y.p)},
$S:1529}
A.cgd.prototype={
$0(){return this.a.gP().aj($.p7().$1(null))},
$S:0}
A.cgj.prototype={
$1(d){var x,w=null,v=this.a,u=J.c8(d),t=u.ce(d,v.gb8D()),s=B.V(t,t.$ti.i("z.E")),r=u.ce(d,new A.cge()).gA(0),q=u.ce(d,new A.cgf()).gA(0),p=u.ce(d,new A.cgg()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.KM(new B.N(C.ih,B.eu(C.bm,B.a([new B.ei(""+q+" por responder",C.j6,w),new B.ei(""+p+" "+t,C.dE,w)],x),C.r,C.bt,8,8),w),w,"Pedidos recebidos",C.kZ,w,u,""+r)],x)
C.e.n(x,v.b0z(this.b,s))
return x},
$S:1530}
A.cge.prototype={
$1(d){return d.at},
$S:34}
A.cgf.prototype={
$1(d){return d.y===C.i7&&!d.ax},
$S:34}
A.cgg.prototype={
$1(d){return d.ax&&d.y===C.jF},
$S:34};(function installTearOffs(){var x=a._instance_1u
x(A.ag2.prototype,"gb8D","b8E",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.H5,B.fs)
w(B.bD,[A.cHF,A.cg5,A.cg7,A.cg8,A.cga,A.cgb,A.cgm,A.cgn,A.cgj,A.cge,A.cgf,A.cgg])
x(A.F3,B.dK)
x(A.ag2,B.dE)
w(B.bZ,[A.cgc,A.cg6,A.cg9,A.cgi,A.cgh,A.cgl,A.cgd])
x(A.cgk,B.cM)})()
B.bI(b.typeUniverse,JSON.parse('{"F3":{"J":[],"e":[],"f":[]},"ag2":{"a2":["F3"]}}'))
var y=(function rtii(){var x=B.C
return{T:x("ax<t<eK>>"),w:x("ax<t<a4<c,@>>>"),E:x("r<fd>"),t:x("r<a4<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a4<c,@>>"),f:x("a4<@,@>"),l:x("dM"),N:x("c"),z:x("@"),X:x("O?")}})();(function constants(){var x=a.makeConstList
D.zP=new A.H5(0,"recebidos")
D.acg=new A.H5(1,"confirmados")
D.ach=new A.H5(2,"concluidos")
D.bsC=x([D.zP,D.acg,D.ach],B.C("r<H5>"))
D.bvI=x([C.a28],y.p)
D.bMq=new B.LH(C.a2m,null)
D.bPY=new B.eI(0,null,0,0,null,null,D.bMq,null)
D.c9S=new B.D("Pedidos",null,C.h_,null,null,null,null,null,null,null)
D.adB=new B.dv(C.bj,null,null,D.c9S,null)
D.bYp=new B.bL(null,44,D.adB,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dZR","don",()=>C.bw.$1$1(new A.cHF(),y.D))})()};
(a=>{a["qrMNwUzjKENdUEYU8jUReIe4qB0="]=a.current})($__dart_deferred_initializers__);