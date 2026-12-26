((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dvB(d){return new A.EZ(d,null)},
dc1(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
dc0(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.mP||x===C.tI
case 1:x=d.y
return x===C.jB||x===C.eN
case 2:return d.y===C.hs}},
H1:function H1(d,e){this.a=d
this.b=e},
cFU:function cFU(){},
EZ:function EZ(d,e){this.d=d
this.a=e},
afV:function afV(){var _=this
_.d=_.w=$
_.c=_.a=null},
cf7:function cf7(d,e,f){this.a=d
this.b=e
this.c=f},
cf0:function cf0(d){this.a=d},
cf1:function cf1(d,e,f){this.a=d
this.b=e
this.c=f},
cf2:function cf2(){},
cf3:function cf3(){},
cf4:function cf4(d,e,f){this.a=d
this.b=e
this.c=f},
cf5:function cf5(){},
cf6:function cf6(){},
cfh:function cfh(d){this.a=d},
cfi:function cfi(d){this.a=d},
cfd:function cfd(d,e){this.a=d
this.b=e},
cfc:function cfc(d,e){this.a=d
this.b=e},
cfg:function cfg(){},
cff:function cff(d){this.a=d},
cf8:function cf8(d){this.a=d},
cfe:function cfe(d,e){this.a=d
this.b=e},
cf9:function cf9(){},
cfa:function cfa(){},
cfb:function cfb(){}},D,F
J=c[1]
B=c[0]
C=c[2]
E=c[182]
A=a.updateHolder(c[33],A)
D=c[356]
F=c[104]
A.H1.prototype={
I(){return"_BookingSegment."+this.b}}
A.EZ.prototype={
P(){return new A.afV()}}
A.afV.prototype={
Uj(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.I)(f),++w){v=f[w]
u.push(new F.Vr(v,new A.cf7(this,e,v),!0,null))}return B.eR(u,0)},
aTI(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gS(),l=m.G($.dmd(),y.w),k=l.gv(l)
if(k==null)k=C.m_
m=m.G($.p8().$1(n),y.T)
x=m.gv(m)
if(x==null)x=C.oh
w=B.a([],y.p)
for(m=J.ao(k),l=J.c7(x);m.q();){v=m.gD(m)
u=J.a6(v)
t=u.h(v,"booking_id")
s=B.f7(l.ce(x,new A.cf0(B.w(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new B.te(new B.ci(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.cf1(this,d,s),C.j.aL(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.c1("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b_t(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzI()===D.zB?h.aTI(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.dc1(h.gzI())
switch(h.gzI().a){case 0:w="Sem pedidos por tratar"
break
case 1:w="Ainda sem reservas confirmadas"
break
case 2:w="Ainda sem eventos conclu\xeddos"
break
default:w=g}switch(h.gzI().a){case 0:v="Os pedidos de or\xe7amento e de reserva aparecem aqui."
break
case 1:v="As reservas aceites e pagas aparecem aqui."
break
case 2:v="Os eventos que j\xe1 fizeste aparecem aqui."
break
default:v=g}u=y.p
return B.a([new B.c1(x,g,B.a([B.JU(C.eo,C.eV,v,w)],u),16,g)],u)}switch(h.gzI().a){case 0:x=B.a8(e).i("a7<1>")
w=x.i("A.E")
t=B.U(new B.a7(e,new A.cf2(),x),w)
s=B.U(new B.a7(e,new A.cf3(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.I)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.aw(m)+" "+C.b6[B.aq(m)-1]+" "+B.aC(m)],q)
k=o.CW
if(k!=null)l.push(B.p(k)+" pessoas")
u.push(new B.te(new B.ci(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.a0(l,", "),"Responder",new A.cf4(h,d,o),C.j.aL(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.c1("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.c1("Proposta enviada ("+v+")",g,B.a([h.Uj(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a7<1>")
w=x.i("A.E")
j=B.U(new B.a7(e,new A.cf5(),x),w)
i=B.U(new B.a7(e,new A.cf6(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.c1("\xc0 espera do sinal ("+v+")",g,B.a([h.Uj(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.c1("Confirmadas ("+v+")",g,B.a([h.Uj(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.c1("Conclu\xeddos ("+e.length+")",g,B.a([h.Uj(0,d,e)],x),16,g)],x)}},
gzI(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.abN
break
case"concluidos":x=D.abO
break
default:x=D.zB
break}w=this.w=x}return w},
b7s(d){return A.dc0(d,this.gzI())},
t(d){var x,w,v,u,t=this,s=null,r=t.gS().G($.p8().$1(s),y.T),q=r.gv(r),p=new A.cfh(q==null?C.oh:q),o=B.aS(d,C.b3,y.l).w,n=B.a([],y.E)
for(x=0;x<3;++x){w=D.brS[x]
v=A.dc1(w)
u=w===D.zB?p.$1(w):s
n.push(new B.es(v,t.gzI()===w,u,new A.cfd(t,w),s))}v=y.p
n=B.a([D.bWT,new E.me(n,16,!1,s)],v)
C.e.n(n,B.hA(r,new A.cfe(t,d),new A.cff(t),new A.cfg(),!1,!0,!1))
return B.cO(s,C.cS,new B.bx(C.av,s,C.aB,C.y,B.a([B.cX(n,s,new B.a3(20,o.r.b+12,20,140),s,s,!1,!1),D.bP4],v),s),!0,s)}}
var z=a.updateTypes(["C(eJ)","v(H1)"])
A.cFU.prototype={
$1(d){return this.aF1(d)},
aF1(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&B.b()
x=7
return B.d(p.R("booking_change_requests").al(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").V("status","open").Bq("requested_by_role","partner").cL(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.ao(s),o=y.f,n=y.N,m=y.z;p.q();){q=p.gD(p)
J.bo(r,B.dZ(o.a(q),n,m))}v=r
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
$S:1515}
A.cf7.prototype={
$0(){var x=this.c
return B.ae(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cf0.prototype={
$1(d){return d.a===this.a},
$S:35}
A.cf1.prototype={
$0(){var x=this.c
return B.ae(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cf2.prototype={
$1(d){return!d.ax},
$S:35}
A.cf3.prototype={
$1(d){return d.ax},
$S:35}
A.cf4.prototype={
$0(){var x=this.c
return B.ae(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cf5.prototype={
$1(d){return d.y===C.jB},
$S:35}
A.cf6.prototype={
$1(d){return d.y===C.eN},
$S:35}
A.cfh.prototype={
$1(d){return J.dP(this.a,new A.cfi(d)).gA(0)},
$S:z+1}
A.cfi.prototype={
$1(d){return A.dc0(d,this.a)},
$S:35}
A.cfd.prototype={
$0(){var x=this.a
return x.p(new A.cfc(x,this.b))},
$S:0}
A.cfc.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.cfg.prototype={
$0(){return D.bv_},
$S:79}
A.cff.prototype={
$2(d,e){return B.a([new B.jk("N\xe3o foi poss\xedvel carregar.",new A.cf8(this.a),null)],y.p)},
$S:1516}
A.cf8.prototype={
$0(){return this.a.gS().ak($.p8().$1(null))},
$S:0}
A.cfe.prototype={
$1(d){var x,w=null,v=this.a,u=J.c7(d),t=u.ce(d,v.gb7r()),s=B.U(t,t.$ti.i("A.E")),r=u.ce(d,new A.cf9()).gA(0),q=u.ce(d,new A.cfa()).gA(0),p=u.ce(d,new A.cfb()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.vm(new B.S(C.jN,B.ei(C.bj,B.a([new B.dY(""+q+" por responder",C.hJ,w),new B.dY(""+p+" "+t,C.d9,w)],x),C.r,C.bp,8,8),w),w,"Pedidos recebidos",C.hL,w,u,""+r)],x)
C.e.n(x,v.b_t(this.b,s))
return x},
$S:1517}
A.cf9.prototype={
$1(d){return d.at},
$S:35}
A.cfa.prototype={
$1(d){return d.y===C.mP&&!d.ax},
$S:35}
A.cfb.prototype={
$1(d){return d.ax&&d.y===C.tI},
$S:35};(function installTearOffs(){var x=a._instance_1u
x(A.afV.prototype,"gb7r","b7s",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.H1,B.fk)
w(B.bt,[A.cFU,A.cf0,A.cf2,A.cf3,A.cf5,A.cf6,A.cfh,A.cfi,A.cfe,A.cf9,A.cfa,A.cfb])
x(A.EZ,B.dF)
x(A.afV,B.dA)
w(B.bU,[A.cf7,A.cf1,A.cf4,A.cfd,A.cfc,A.cfg,A.cf8])
x(A.cff,B.cJ)})()
B.bD(b.typeUniverse,JSON.parse('{"EZ":{"H":[],"e":[],"f":[]},"afV":{"a0":["EZ"]}}'))
var y=(function rtii(){var x=B.B
return{T:x("ax<t<eJ>>"),w:x("ax<t<a4<c,@>>>"),E:x("r<es>"),t:x("r<a4<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a4<c,@>>"),f:x("a4<@,@>"),l:x("dS"),N:x("c"),z:x("@"),X:x("M?")}})();(function constants(){var x=a.makeConstList
D.zB=new A.H1(0,"recebidos")
D.abN=new A.H1(1,"confirmados")
D.abO=new A.H1(2,"concluidos")
D.brS=x([D.zB,D.abN,D.abO],B.B("r<H1>"))
D.bv_=x([C.a1P],y.p)
D.bLy=new B.Ls(C.a23,null)
D.bP4=new B.eV(0,null,0,0,null,null,D.bLy,null)
D.c84=new B.F("Pedidos",null,C.hp,null,null,null,null,null,null,null)
D.ad6=new B.dc(C.bk,null,null,D.c84,null)
D.bWT=new B.bQ(null,44,D.ad6,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dXl","dmd",()=>C.bF.$1$1(new A.cFU(),y.D))})()};
(a=>{a["xTICRLmNOe6PiHWpGr6GvwmEV0k="]=a.current})($__dart_deferred_initializers__);