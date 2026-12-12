((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dwc(d){return new A.F4(d,null)},
dcB(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
dcA(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.mS||x===C.tK
case 1:x=d.y
return x===C.jD||x===C.eN
case 2:return d.y===C.hx}},
H6:function H6(d,e){this.a=d
this.b=e},
cGl:function cGl(){},
F4:function F4(d,e){this.d=d
this.a=e},
ag2:function ag2(){var _=this
_.d=_.w=$
_.c=_.a=null},
cfs:function cfs(d,e,f){this.a=d
this.b=e
this.c=f},
cfl:function cfl(d){this.a=d},
cfm:function cfm(d,e,f){this.a=d
this.b=e
this.c=f},
cfn:function cfn(){},
cfo:function cfo(){},
cfp:function cfp(d,e,f){this.a=d
this.b=e
this.c=f},
cfq:function cfq(){},
cfr:function cfr(){},
cfC:function cfC(d){this.a=d},
cfD:function cfD(d){this.a=d},
cfy:function cfy(d,e){this.a=d
this.b=e},
cfx:function cfx(d,e){this.a=d
this.b=e},
cfB:function cfB(){},
cfA:function cfA(d){this.a=d},
cft:function cft(d){this.a=d},
cfz:function cfz(d,e){this.a=d
this.b=e},
cfu:function cfu(){},
cfv:function cfv(){},
cfw:function cfw(){}},D,F
J=c[1]
B=c[0]
C=c[2]
E=c[181]
A=a.updateHolder(c[33],A)
D=c[355]
F=c[104]
A.H6.prototype={
I(){return"_BookingSegment."+this.b}}
A.F4.prototype={
P(){return new A.ag2()}}
A.ag2.prototype={
Un(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.I)(f),++w){v=f[w]
u.push(new F.VB(v,new A.cfs(this,e,v),!0,null))}return B.eR(u,0)},
aTM(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gS(),l=m.G($.dmN(),y.w),k=l.gv(l)
if(k==null)k=C.m_
m=m.G($.p6().$1(n),y.T)
x=m.gv(m)
if(x==null)x=C.ok
w=B.a([],y.p)
for(m=J.an(k),l=J.c9(x);m.q();){v=m.gD(m)
u=J.a6(v)
t=u.h(v,"booking_id")
s=B.f9(l.ce(x,new A.cfl(B.w(t==null?u.h(v,"quote_request_id"):t))))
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
break}r=B.w(u.h(v,"from_value"))
q=r==null?n:C.f.B(r)
if(q==null)q=""
v=B.w(u.h(v,"to_value"))
p=v==null?n:C.f.B(v)
if(p==null)p=""
v=s.d
u=s.as
r=s.Q
t+=": "
t=q.length===0?t+p:t+q+" \u2192 "+p
o=s.f
w.push(new B.te(new B.cg(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.cfm(this,d,s),C.j.aL(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.c1("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b_x(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzH()===D.zI?h.aTM(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.dcB(h.gzH())
switch(h.gzH().a){case 0:w="Sem pedidos por tratar"
break
case 1:w="Ainda sem reservas confirmadas"
break
case 2:w="Ainda sem eventos conclu\xeddos"
break
default:w=g}switch(h.gzH().a){case 0:v="Os pedidos de or\xe7amento e de reserva aparecem aqui."
break
case 1:v="As reservas aceites e pagas aparecem aqui."
break
case 2:v="Os eventos que j\xe1 fizeste aparecem aqui."
break
default:v=g}u=y.p
return B.a([new B.c1(x,g,B.a([B.K0(C.eE,C.eV,v,w)],u),16,g)],u)}switch(h.gzH().a){case 0:x=B.a8(e).i("a7<1>")
w=x.i("A.E")
t=B.V(new B.a7(e,new A.cfn(),x),w)
s=B.V(new B.a7(e,new A.cfo(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.I)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.av(m)+" "+C.be[B.ao(m)-1]+" "+B.az(m)],q)
k=o.CW
if(k!=null)l.push(B.p(k)+" pessoas")
u.push(new B.te(new B.cg(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.a2(l,", "),"Responder",new A.cfp(h,d,o),C.j.aL(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.c1("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.c1("Proposta enviada ("+v+")",g,B.a([h.Un(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a7<1>")
w=x.i("A.E")
j=B.V(new B.a7(e,new A.cfq(),x),w)
i=B.V(new B.a7(e,new A.cfr(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.c1("\xc0 espera do sinal ("+v+")",g,B.a([h.Un(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.c1("Confirmadas ("+v+")",g,B.a([h.Un(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.c1("Conclu\xeddos ("+e.length+")",g,B.a([h.Un(0,d,e)],x),16,g)],x)}},
gzH(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.abS
break
case"concluidos":x=D.abT
break
default:x=D.zI
break}w=this.w=x}return w},
b7x(d){return A.dcA(d,this.gzH())},
t(d){var x,w,v,u,t=this,s=null,r=t.gS().G($.p6().$1(s),y.T),q=r.gv(r),p=new A.cfC(q==null?C.ok:q),o=B.aS(d,C.b4,y.l).w,n=B.a([],y.E)
for(x=0;x<3;++x){w=D.bsl[x]
v=A.dcB(w)
u=w===D.zI?p.$1(w):s
n.push(new B.es(v,t.gzH()===w,u,new A.cfy(t,w),s))}v=y.p
n=B.a([D.bXF,new E.md(n,16,!1,s)],v)
C.e.n(n,B.hB(r,new A.cfz(t,d),new A.cfA(t),new A.cfB(),!1,!0,!1))
return B.cN(s,C.cR,new B.br(C.aw,s,C.az,C.x,B.a([B.cX(n,s,new B.a1(20,o.r.b+12,20,140),s,s,!1,!1),D.bPL],v),s),!0,s)}}
var z=a.updateTypes(["C(eJ)","v(H6)"])
A.cGl.prototype={
$1(d){return this.aF2(d)},
aF2(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&B.b()
x=7
return B.d(p.R("booking_change_requests").al(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").V("status","open").Bp("requested_by_role","partner").cK(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.an(s),o=y.f,n=y.N,m=y.z;p.q();){q=p.gD(p)
J.bk(r,B.e0(o.a(q),n,m))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=C.m_
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1522}
A.cfs.prototype={
$0(){var x=this.c
return B.ae(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cfl.prototype={
$1(d){return d.a===this.a},
$S:35}
A.cfm.prototype={
$0(){var x=this.c
return B.ae(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cfn.prototype={
$1(d){return!d.ax},
$S:35}
A.cfo.prototype={
$1(d){return d.ax},
$S:35}
A.cfp.prototype={
$0(){var x=this.c
return B.ae(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cfq.prototype={
$1(d){return d.y===C.jD},
$S:35}
A.cfr.prototype={
$1(d){return d.y===C.eN},
$S:35}
A.cfC.prototype={
$1(d){return J.dP(this.a,new A.cfD(d)).gA(0)},
$S:z+1}
A.cfD.prototype={
$1(d){return A.dcA(d,this.a)},
$S:35}
A.cfy.prototype={
$0(){var x=this.a
return x.p(new A.cfx(x,this.b))},
$S:0}
A.cfx.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.cfB.prototype={
$0(){return D.bvu},
$S:76}
A.cfA.prototype={
$2(d,e){return B.a([new B.jk("N\xe3o foi poss\xedvel carregar.",new A.cft(this.a),null)],y.p)},
$S:1523}
A.cft.prototype={
$0(){return this.a.gS().aj($.p6().$1(null))},
$S:0}
A.cfz.prototype={
$1(d){var x,w=null,v=this.a,u=J.c9(d),t=u.ce(d,v.gb7w()),s=B.V(t,t.$ti.i("A.E")),r=u.ce(d,new A.cfu()).gA(0),q=u.ce(d,new A.cfv()).gA(0),p=u.ce(d,new A.cfw()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.vj(new B.Q(C.iR,B.eq(C.bm,B.a([new B.dV(""+q+" por responder",C.hL,w),new B.dV(""+p+" "+t,C.d6,w)],x),C.r,C.bu,8,8),w),w,"Pedidos recebidos",C.hN,w,u,""+r)],x)
C.e.n(x,v.b_x(this.b,s))
return x},
$S:1524}
A.cfu.prototype={
$1(d){return d.at},
$S:35}
A.cfv.prototype={
$1(d){return d.y===C.mS&&!d.ax},
$S:35}
A.cfw.prototype={
$1(d){return d.ax&&d.y===C.tK},
$S:35};(function installTearOffs(){var x=a._instance_1u
x(A.ag2.prototype,"gb7w","b7x",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.H6,B.fn)
w(B.bx,[A.cGl,A.cfl,A.cfn,A.cfo,A.cfq,A.cfr,A.cfC,A.cfD,A.cfz,A.cfu,A.cfv,A.cfw])
x(A.F4,B.dG)
x(A.ag2,B.dB)
w(B.bQ,[A.cfs,A.cfm,A.cfp,A.cfy,A.cfx,A.cfB,A.cft])
x(A.cfA,B.cJ)})()
B.bD(b.typeUniverse,JSON.parse('{"F4":{"H":[],"e":[],"f":[]},"ag2":{"a_":["F4"]}}'))
var y=(function rtii(){var x=B.B
return{T:x("ax<t<eJ>>"),w:x("ax<t<a4<c,@>>>"),E:x("r<es>"),t:x("r<a4<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a4<c,@>>"),f:x("a4<@,@>"),l:x("dT"),N:x("c"),z:x("@"),X:x("N?")}})();(function constants(){var x=a.makeConstList
D.zI=new A.H6(0,"recebidos")
D.abS=new A.H6(1,"confirmados")
D.abT=new A.H6(2,"concluidos")
D.bsl=x([D.zI,D.abS,D.abT],B.B("r<H6>"))
D.bvu=x([C.a1P],y.p)
D.bMe=new B.LB(C.a23,null)
D.bPL=new B.eN(0,null,0,0,null,null,D.bMe,null)
D.c8P=new B.E("Pedidos",null,C.hu,null,null,null,null,null,null,null)
D.adb=new B.dc(C.bl,null,null,D.c8P,null)
D.bXF=new B.bS(null,44,D.adb,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dY1","dmN",()=>C.bz.$1$1(new A.cGl(),y.D))})()};
(a=>{a["l7gZvRcs0E4bHVnpo2Q95REqpqc="]=a.current})($__dart_deferred_initializers__);