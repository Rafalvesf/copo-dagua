((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dxm(d){return new A.F9(d,null)},
ddG(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
ddF(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.i4||x===C.jH
case 1:x=d.y
return x===C.h1||x===C.ds
case 2:return d.y===C.eQ}},
H9:function H9(d,e){this.a=d
this.b=e},
cHg:function cHg(){},
F9:function F9(d,e){this.d=d
this.a=e},
afV:function afV(){var _=this
_.d=_.w=$
_.c=_.a=null},
cg8:function cg8(d,e,f){this.a=d
this.b=e
this.c=f},
cg1:function cg1(d){this.a=d},
cg2:function cg2(d,e,f){this.a=d
this.b=e
this.c=f},
cg3:function cg3(){},
cg4:function cg4(){},
cg5:function cg5(d,e,f){this.a=d
this.b=e
this.c=f},
cg6:function cg6(){},
cg7:function cg7(){},
cgi:function cgi(d){this.a=d},
cgj:function cgj(d){this.a=d},
cge:function cge(d,e){this.a=d
this.b=e},
cgd:function cgd(d,e){this.a=d
this.b=e},
cgh:function cgh(){},
cgg:function cgg(d){this.a=d},
cg9:function cg9(d){this.a=d},
cgf:function cgf(d,e){this.a=d
this.b=e},
cga:function cga(){},
cgb:function cgb(){},
cgc:function cgc(){}},D,F
J=c[1]
B=c[0]
C=c[2]
E=c[183]
A=a.updateHolder(c[33],A)
D=c[352]
F=c[102]
A.H9.prototype={
I(){return"_BookingSegment."+this.b}}
A.F9.prototype={
R(){return new A.afV()}}
A.afV.prototype={
Uq(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.H)(f),++w){v=f[w]
u.push(new F.Vv(v,new A.cg8(this,e,v),!0,null))}return B.f9(u,0)},
aTN(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gP(),l=m.F($.dnX(),y.w),k=l.gv(l)
if(k==null)k=C.md
m=m.F($.p9().$1(n),y.T)
x=m.gv(m)
if(x==null)x=C.ou
w=B.a([],y.p)
for(m=J.ak(k),l=J.c7(x);m.q();){v=m.gD(m)
u=J.a6(v)
t=u.h(v,"booking_id")
s=B.eQ(l.ce(x,new A.cg1(B.x(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new B.E9(new B.cc(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.cg2(this,d,s),C.j.aK(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.bU("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b_v(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzG()===D.zO?h.aTN(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.ddG(h.gzG())
switch(h.gzG().a){case 0:w="Sem pedidos por tratar"
break
case 1:w="Ainda sem reservas confirmadas"
break
case 2:w="Ainda sem eventos conclu\xeddos"
break
default:w=g}switch(h.gzG().a){case 0:v="Os pedidos de or\xe7amento e de reserva aparecem aqui."
break
case 1:v="As reservas aceites e pagas aparecem aqui."
break
case 2:v="Os eventos que j\xe1 fizeste aparecem aqui."
break
default:v=g}u=y.p
return B.a([new B.bU(x,g,B.a([B.E7(C.ed,C.ec,v,w)],u),16,g)],u)}switch(h.gzG().a){case 0:x=B.a8(e).i("a7<1>")
w=x.i("z.E")
t=B.W(new B.a7(e,new A.cg3(),x),w)
s=B.W(new B.a7(e,new A.cg4(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.H)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.av(m)+" "+C.b8[B.ap(m)-1]+" "+B.aA(m)],q)
k=o.CW
if(k!=null)l.push(B.p(k)+" pessoas")
u.push(new B.E9(new B.cc(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.a1(l,", "),"Responder",new A.cg5(h,d,o),C.j.aK(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.bU("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.bU("Proposta enviada ("+v+")",g,B.a([h.Uq(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a7<1>")
w=x.i("z.E")
j=B.W(new B.a7(e,new A.cg6(),x),w)
i=B.W(new B.a7(e,new A.cg7(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.bU("\xc0 espera do sinal ("+v+")",g,B.a([h.Uq(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.bU("Confirmadas ("+v+")",g,B.a([h.Uq(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.bU("Conclu\xeddos ("+e.length+")",g,B.a([h.Uq(0,d,e)],x),16,g)],x)}},
gzG(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.abZ
break
case"concluidos":x=D.ac_
break
default:x=D.zO
break}w=this.w=x}return w},
b7y(d){return A.ddF(d,this.gzG())},
t(d){var x,w,v,u,t=this,s=null,r=t.gP().F($.p9().$1(s),y.T),q=r.gv(r),p=new A.cgi(q==null?C.ou:q),o=B.aP(d,C.b3,y.l).w,n=B.a([],y.E)
for(x=0;x<3;++x){w=D.bs3[x]
v=A.ddG(w)
u=w===D.zO?p.$1(w):s
n.push(new B.eF(v,t.gzG()===w,u,new A.cge(t,w),s))}v=y.p
n=B.a([D.bXI,new E.n4(n,16,!1,s)],v)
C.e.n(n,B.hV(r,new A.cgf(t,d),new A.cgg(t),new A.cgh(),!1,!0,!1))
return B.cO(s,C.cO,B.bH(C.at,B.a([B.d8(n,s,new B.a_(20,o.r.b+12,20,140),s,!1,!1),D.bPt],v),C.x,C.ay,s),!0,s)}}
var z=a.updateTypes(["C(eJ)","v(H9)"])
A.cHg.prototype={
$1(d){return this.aF1(d)},
aF1(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("booking_change_requests").aj(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").W("status","open").Bm("requested_by_role","partner").cC(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.ak(s),o=y.f,n=y.N,m=y.z;p.q();){q=p.gD(p)
J.bf(r,B.dZ(o.a(q),n,m))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=C.md
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1526}
A.cg8.prototype={
$0(){var x=this.c
return B.ae(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cg1.prototype={
$1(d){return d.a===this.a},
$S:35}
A.cg2.prototype={
$0(){var x=this.c
return B.ae(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cg3.prototype={
$1(d){return!d.ax},
$S:35}
A.cg4.prototype={
$1(d){return d.ax},
$S:35}
A.cg5.prototype={
$0(){var x=this.c
return B.ae(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cg6.prototype={
$1(d){return d.y===C.h1},
$S:35}
A.cg7.prototype={
$1(d){return d.y===C.ds},
$S:35}
A.cgi.prototype={
$1(d){return J.dP(this.a,new A.cgj(d)).gA(0)},
$S:z+1}
A.cgj.prototype={
$1(d){return A.ddF(d,this.a)},
$S:35}
A.cge.prototype={
$0(){var x=this.a
return x.p(new A.cgd(x,this.b))},
$S:0}
A.cgd.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.cgh.prototype={
$0(){return D.bv9},
$S:78}
A.cgg.prototype={
$2(d,e){return B.a([new B.ji("N\xe3o foi poss\xedvel carregar.",new A.cg9(this.a),null)],y.p)},
$S:1527}
A.cg9.prototype={
$0(){return this.a.gP().ak($.p9().$1(null))},
$S:0}
A.cgf.prototype={
$1(d){var x,w=null,v=this.a,u=J.c7(d),t=u.ce(d,v.gb7x()),s=B.W(t,t.$ti.i("z.E")),r=u.ce(d,new A.cga()).gA(0),q=u.ce(d,new A.cgb()).gA(0),p=u.ce(d,new A.cgc()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.xN(new B.O(C.iX,B.eo(C.bk,B.a([new B.e7(""+q+" por responder",C.io,w),new B.e7(""+p+" "+t,C.dz,w)],x),C.r,C.br,8,8),w),w,"Pedidos recebidos",C.it,w,u,""+r)],x)
C.e.n(x,v.b_v(this.b,s))
return x},
$S:1528}
A.cga.prototype={
$1(d){return d.at},
$S:35}
A.cgb.prototype={
$1(d){return d.y===C.i4&&!d.ax},
$S:35}
A.cgc.prototype={
$1(d){return d.ax&&d.y===C.jH},
$S:35};(function installTearOffs(){var x=a._instance_1u
x(A.afV.prototype,"gb7x","b7y",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.H9,B.fk)
w(B.bu,[A.cHg,A.cg1,A.cg3,A.cg4,A.cg6,A.cg7,A.cgi,A.cgj,A.cgf,A.cga,A.cgb,A.cgc])
x(A.F9,B.dE)
x(A.afV,B.dx)
w(B.bS,[A.cg8,A.cg2,A.cg5,A.cge,A.cgd,A.cgh,A.cg9])
x(A.cgg,B.cC)})()
B.bF(b.typeUniverse,JSON.parse('{"F9":{"J":[],"e":[],"f":[]},"afV":{"a2":["F9"]}}'))
var y=(function rtii(){var x=B.B
return{T:x("ax<t<eJ>>"),w:x("ax<t<a4<c,@>>>"),E:x("r<eF>"),t:x("r<a4<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a4<c,@>>"),f:x("a4<@,@>"),l:x("dI"),N:x("c"),z:x("@"),X:x("N?")}})();(function constants(){var x=a.makeConstList
D.zO=new A.H9(0,"recebidos")
D.abZ=new A.H9(1,"confirmados")
D.ac_=new A.H9(2,"concluidos")
D.bs3=x([D.zO,D.abZ,D.ac_],B.B("r<H9>"))
D.bv9=x([C.a1U],y.p)
D.bLX=new B.LB(C.a29,null)
D.bPt=new B.eH(0,null,0,0,null,null,D.bLX,null)
D.c90=new B.E("Pedidos",null,C.hx,null,null,null,null,null,null,null)
D.adj=new B.dt(C.bl,null,null,D.c90,null)
D.bXI=new B.bP(null,44,D.adj,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dZh","dnX",()=>C.bw.$1$1(new A.cHg(),y.D))})()};
(a=>{a["k6XO2HS0WG9l6teaB6I8EI2d/Ow="]=a.current})($__dart_deferred_initializers__);