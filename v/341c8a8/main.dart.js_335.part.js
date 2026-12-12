((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dvp(d){return new A.EY(d,null)},
dbR(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
dbQ(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.mO||x===C.tH
case 1:x=d.y
return x===C.jA||x===C.eM
case 2:return d.y===C.hr}},
H0:function H0(d,e){this.a=d
this.b=e},
cFM:function cFM(){},
EY:function EY(d,e){this.d=d
this.a=e},
afS:function afS(){var _=this
_.d=_.w=$
_.c=_.a=null},
cf0:function cf0(d,e,f){this.a=d
this.b=e
this.c=f},
ceU:function ceU(d){this.a=d},
ceV:function ceV(d,e,f){this.a=d
this.b=e
this.c=f},
ceW:function ceW(){},
ceX:function ceX(){},
ceY:function ceY(d,e,f){this.a=d
this.b=e
this.c=f},
ceZ:function ceZ(){},
cf_:function cf_(){},
cfa:function cfa(d){this.a=d},
cfb:function cfb(d){this.a=d},
cf6:function cf6(d,e){this.a=d
this.b=e},
cf5:function cf5(d,e){this.a=d
this.b=e},
cf9:function cf9(){},
cf8:function cf8(d){this.a=d},
cf1:function cf1(d){this.a=d},
cf7:function cf7(d,e){this.a=d
this.b=e},
cf2:function cf2(){},
cf3:function cf3(){},
cf4:function cf4(){}},D,F
J=c[1]
B=c[0]
C=c[2]
E=c[176]
A=a.updateHolder(c[33],A)
D=c[342]
F=c[103]
A.H0.prototype={
I(){return"_BookingSegment."+this.b}}
A.EY.prototype={
P(){return new A.afS()}}
A.afS.prototype={
Uh(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.I)(f),++w){v=f[w]
u.push(new F.Vo(v,new A.cf0(this,e,v),!0,null))}return B.eR(u,0)},
aTF(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gS(),l=m.F($.dm1(),y.w),k=l.gv(l)
if(k==null)k=C.lZ
m=m.F($.p8().$1(n),y.T)
x=m.gv(m)
if(x==null)x=C.oe
w=B.a([],y.p)
for(m=J.ao(k),l=J.cb(x);m.q();){v=m.gE(m)
u=J.a6(v)
t=u.h(v,"booking_id")
s=B.f7(l.ce(x,new A.ceU(B.w(t==null?u.h(v,"quote_request_id"):t))))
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
q=r==null?n:C.f.C(r)
if(q==null)q=""
v=B.w(u.h(v,"to_value"))
p=v==null?n:C.f.C(v)
if(p==null)p=""
v=s.d
u=s.as
r=s.Q
t+=": "
t=q.length===0?t+p:t+q+" \u2192 "+p
o=s.f
w.push(new B.tb(new B.cg(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.ceV(this,d,s),C.j.aL(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.c1("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b_q(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzI()===D.zz?h.aTF(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.dbR(h.gzI())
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
return B.a([new B.c1(x,g,B.a([B.JR(C.en,C.eT,v,w)],u),16,g)],u)}switch(h.gzI().a){case 0:x=B.a8(e).i("a7<1>")
w=x.i("z.E")
t=B.U(new B.a7(e,new A.ceW(),x),w)
s=B.U(new B.a7(e,new A.ceX(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.I)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.aw(m)+" "+C.bc[B.aq(m)-1]+" "+B.aC(m)],q)
k=o.CW
if(k!=null)l.push(B.p(k)+" pessoas")
u.push(new B.tb(new B.cg(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.a1(l,", "),"Responder",new A.ceY(h,d,o),C.j.aL(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.c1("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.c1("Proposta enviada ("+v+")",g,B.a([h.Uh(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a7<1>")
w=x.i("z.E")
j=B.U(new B.a7(e,new A.ceZ(),x),w)
i=B.U(new B.a7(e,new A.cf_(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.c1("\xc0 espera do sinal ("+v+")",g,B.a([h.Uh(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.c1("Confirmadas ("+v+")",g,B.a([h.Uh(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.c1("Conclu\xeddos ("+e.length+")",g,B.a([h.Uh(0,d,e)],x),16,g)],x)}},
gzI(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.abM
break
case"concluidos":x=D.abN
break
default:x=D.zz
break}w=this.w=x}return w},
b7p(d){return A.dbQ(d,this.gzI())},
t(d){var x,w,v,u,t=this,s=null,r=t.gS().F($.p8().$1(s),y.T),q=r.gv(r),p=new A.cfa(q==null?C.oe:q),o=B.aT(d,C.b3,y.l).w,n=B.a([],y.E)
for(x=0;x<3;++x){w=D.brS[x]
v=A.dbR(w)
u=w===D.zz?p.$1(w):s
n.push(new B.ep(v,t.gzI()===w,u,new A.cf6(t,w),s))}v=y.p
n=B.a([D.bWW,new E.md(n,16,!1,s)],v)
C.e.n(n,B.hA(r,new A.cf7(t,d),new A.cf8(t),new A.cf9(),!1,!0,!1))
return B.cO(s,C.cS,new B.bx(C.av,s,C.aB,C.y,B.a([B.cZ(n,s,new B.a2(20,o.r.b+12,20,140),s,s,!1,!1),D.bP6],v),s),!0,s)}}
var z=a.updateTypes(["B(eK)","v(H0)"])
A.cFM.prototype={
$1(d){return this.aF_(d)},
aF_(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&B.b()
x=7
return B.d(p.R("booking_change_requests").al(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").V("status","open").Bq("requested_by_role","partner").cL(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.ao(s),o=y.f,n=y.N,m=y.z;p.q();){q=p.gE(p)
J.bo(r,B.dY(o.a(q),n,m))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=C.lZ
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1529}
A.cf0.prototype={
$0(){var x=this.c
return B.ae(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.ceU.prototype={
$1(d){return d.a===this.a},
$S:34}
A.ceV.prototype={
$0(){var x=this.c
return B.ae(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.ceW.prototype={
$1(d){return!d.ax},
$S:34}
A.ceX.prototype={
$1(d){return d.ax},
$S:34}
A.ceY.prototype={
$0(){var x=this.c
return B.ae(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.ceZ.prototype={
$1(d){return d.y===C.jA},
$S:34}
A.cf_.prototype={
$1(d){return d.y===C.eM},
$S:34}
A.cfa.prototype={
$1(d){return J.dO(this.a,new A.cfb(d)).gA(0)},
$S:z+1}
A.cfb.prototype={
$1(d){return A.dbQ(d,this.a)},
$S:34}
A.cf6.prototype={
$0(){var x=this.a
return x.p(new A.cf5(x,this.b))},
$S:0}
A.cf5.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.cf9.prototype={
$0(){return D.bv_},
$S:81}
A.cf8.prototype={
$2(d,e){return B.a([new B.ji("N\xe3o foi poss\xedvel carregar.",new A.cf1(this.a),null)],y.p)},
$S:1530}
A.cf1.prototype={
$0(){return this.a.gS().ak($.p8().$1(null))},
$S:0}
A.cf7.prototype={
$1(d){var x,w=null,v=this.a,u=J.cb(d),t=u.ce(d,v.gb7o()),s=B.U(t,t.$ti.i("z.E")),r=u.ce(d,new A.cf2()).gA(0),q=u.ce(d,new A.cf3()).gA(0),p=u.ce(d,new A.cf4()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.vl(new B.S(C.jN,B.em(C.bl,B.a([new B.dX(""+q+" por responder",C.hJ,w),new B.dX(""+p+" "+t,C.db,w)],x),C.r,C.bq,8,8),w),w,"Pedidos recebidos",C.hL,w,u,""+r)],x)
C.e.n(x,v.b_q(this.b,s))
return x},
$S:1531}
A.cf2.prototype={
$1(d){return d.at},
$S:34}
A.cf3.prototype={
$1(d){return d.y===C.mO&&!d.ax},
$S:34}
A.cf4.prototype={
$1(d){return d.ax&&d.y===C.tH},
$S:34};(function installTearOffs(){var x=a._instance_1u
x(A.afS.prototype,"gb7o","b7p",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.H0,B.fj)
w(B.bC,[A.cFM,A.ceU,A.ceW,A.ceX,A.ceZ,A.cf_,A.cfa,A.cfb,A.cf7,A.cf2,A.cf3,A.cf4])
x(A.EY,B.dE)
x(A.afS,B.dz)
w(B.bX,[A.cf0,A.ceV,A.ceY,A.cf6,A.cf5,A.cf9,A.cf1])
x(A.cf8,B.cM)})()
B.bE(b.typeUniverse,JSON.parse('{"EY":{"G":[],"e":[],"f":[]},"afS":{"a0":["EY"]}}'))
var y=(function rtii(){var x=B.C
return{T:x("ay<t<eK>>"),w:x("ay<t<a5<c,@>>>"),E:x("r<ep>"),t:x("r<a5<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a5<c,@>>"),f:x("a5<@,@>"),l:x("dR"),N:x("c"),z:x("@"),X:x("M?")}})();(function constants(){var x=a.makeConstList
D.zz=new A.H0(0,"recebidos")
D.abM=new A.H0(1,"confirmados")
D.abN=new A.H0(2,"concluidos")
D.brS=x([D.zz,D.abM,D.abN],B.C("r<H0>"))
D.bv_=x([C.a1L],y.p)
D.bLA=new B.Lp(C.a2_,null)
D.bP6=new B.eV(0,null,0,0,null,null,D.bLA,null)
D.c89=new B.F("Pedidos",null,C.ho,null,null,null,null,null,null,null)
D.ad5=new B.db(C.bj,null,null,D.c89,null)
D.bWW=new B.bO(null,44,D.ad5,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dX9","dm1",()=>C.bG.$1$1(new A.cFM(),y.D))})()};
(a=>{a["lUsY78ft89iJuW3f9+HDERI+M6Y="]=a.current})($__dart_deferred_initializers__);