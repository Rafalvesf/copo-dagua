((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dvO(d){return new A.F2(d,null)},
dcd(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
dcc(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.mT||x===C.tK
case 1:x=d.y
return x===C.jB||x===C.eN
case 2:return d.y===C.hx}},
H3:function H3(d,e){this.a=d
this.b=e},
cG1:function cG1(){},
F2:function F2(d,e){this.d=d
this.a=e},
afX:function afX(){var _=this
_.d=_.w=$
_.c=_.a=null},
cf9:function cf9(d,e,f){this.a=d
this.b=e
this.c=f},
cf2:function cf2(d){this.a=d},
cf3:function cf3(d,e,f){this.a=d
this.b=e
this.c=f},
cf4:function cf4(){},
cf5:function cf5(){},
cf6:function cf6(d,e,f){this.a=d
this.b=e
this.c=f},
cf7:function cf7(){},
cf8:function cf8(){},
cfj:function cfj(d){this.a=d},
cfk:function cfk(d){this.a=d},
cff:function cff(d,e){this.a=d
this.b=e},
cfe:function cfe(d,e){this.a=d
this.b=e},
cfi:function cfi(){},
cfh:function cfh(d){this.a=d},
cfa:function cfa(d){this.a=d},
cfg:function cfg(d,e){this.a=d
this.b=e},
cfb:function cfb(){},
cfc:function cfc(){},
cfd:function cfd(){}},D,F
J=c[1]
B=c[0]
C=c[2]
E=c[184]
A=a.updateHolder(c[33],A)
D=c[363]
F=c[105]
A.H3.prototype={
I(){return"_BookingSegment."+this.b}}
A.F2.prototype={
P(){return new A.afX()}}
A.afX.prototype={
Ul(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.I)(f),++w){v=f[w]
u.push(new F.Vw(v,new A.cf9(this,e,v),!0,null))}return B.eQ(u,0)},
aTI(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gS(),l=m.G($.dmp(),y.w),k=l.gv(l)
if(k==null)k=C.m0
m=m.G($.p6().$1(n),y.T)
x=m.gv(m)
if(x==null)x=C.oj
w=B.a([],y.p)
for(m=J.an(k),l=J.c9(x);m.q();){v=m.gD(m)
u=J.a6(v)
t=u.h(v,"booking_id")
s=B.f9(l.ce(x,new A.cf2(B.x(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new B.td(new B.ci(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.cf3(this,d,s),C.j.aL(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.c1("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b_t(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzH()===D.zH?h.aTI(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.dcd(h.gzH())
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
return B.a([new B.c1(x,g,B.a([B.JX(C.eE,C.eV,v,w)],u),16,g)],u)}switch(h.gzH().a){case 0:x=B.a8(e).i("a7<1>")
w=x.i("A.E")
t=B.V(new B.a7(e,new A.cf4(),x),w)
s=B.V(new B.a7(e,new A.cf5(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.I)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.aw(m)+" "+C.be[B.ao(m)-1]+" "+B.az(m)],q)
k=o.CW
if(k!=null)l.push(B.p(k)+" pessoas")
u.push(new B.td(new B.ci(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.a2(l,", "),"Responder",new A.cf6(h,d,o),C.j.aL(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.c1("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.c1("Proposta enviada ("+v+")",g,B.a([h.Ul(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a7<1>")
w=x.i("A.E")
j=B.V(new B.a7(e,new A.cf7(),x),w)
i=B.V(new B.a7(e,new A.cf8(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.c1("\xc0 espera do sinal ("+v+")",g,B.a([h.Ul(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.c1("Confirmadas ("+v+")",g,B.a([h.Ul(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.c1("Conclu\xeddos ("+e.length+")",g,B.a([h.Ul(0,d,e)],x),16,g)],x)}},
gzH(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.abO
break
case"concluidos":x=D.abP
break
default:x=D.zH
break}w=this.w=x}return w},
b7s(d){return A.dcc(d,this.gzH())},
t(d){var x,w,v,u,t=this,s=null,r=t.gS().G($.p6().$1(s),y.T),q=r.gv(r),p=new A.cfj(q==null?C.oj:q),o=B.aS(d,C.b4,y.l).w,n=B.a([],y.E)
for(x=0;x<3;++x){w=D.bsf[x]
v=A.dcd(w)
u=w===D.zH?p.$1(w):s
n.push(new B.es(v,t.gzH()===w,u,new A.cff(t,w),s))}v=y.p
n=B.a([D.bXp,new E.md(n,16,!1,s)],v)
C.e.n(n,B.hB(r,new A.cfg(t,d),new A.cfh(t),new A.cfi(),!1,!0,!1))
return B.cN(s,C.cR,new B.br(C.aw,s,C.aB,C.x,B.a([B.cX(n,s,new B.a1(20,o.r.b+12,20,140),s,s,!1,!1),D.bPA],v),s),!0,s)}}
var z=a.updateTypes(["C(eJ)","v(H3)"])
A.cG1.prototype={
$1(d){return this.aF1(d)},
aF1(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&B.b()
x=7
return B.d(p.R("booking_change_requests").al(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").V("status","open").Bp("requested_by_role","partner").cK(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.an(s),o=y.f,n=y.N,m=y.z;p.q();){q=p.gD(p)
J.bo(r,B.e_(o.a(q),n,m))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=C.m0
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
A.cf9.prototype={
$0(){var x=this.c
return B.ae(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cf2.prototype={
$1(d){return d.a===this.a},
$S:35}
A.cf3.prototype={
$0(){var x=this.c
return B.ae(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cf4.prototype={
$1(d){return!d.ax},
$S:35}
A.cf5.prototype={
$1(d){return d.ax},
$S:35}
A.cf6.prototype={
$0(){var x=this.c
return B.ae(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cf7.prototype={
$1(d){return d.y===C.jB},
$S:35}
A.cf8.prototype={
$1(d){return d.y===C.eN},
$S:35}
A.cfj.prototype={
$1(d){return J.dP(this.a,new A.cfk(d)).gA(0)},
$S:z+1}
A.cfk.prototype={
$1(d){return A.dcc(d,this.a)},
$S:35}
A.cff.prototype={
$0(){var x=this.a
return x.p(new A.cfe(x,this.b))},
$S:0}
A.cfe.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.cfi.prototype={
$0(){return D.bvo},
$S:77}
A.cfh.prototype={
$2(d,e){return B.a([new B.jk("N\xe3o foi poss\xedvel carregar.",new A.cfa(this.a),null)],y.p)},
$S:1519}
A.cfa.prototype={
$0(){return this.a.gS().ak($.p6().$1(null))},
$S:0}
A.cfg.prototype={
$1(d){var x,w=null,v=this.a,u=J.c9(d),t=u.ce(d,v.gb7r()),s=B.V(t,t.$ti.i("A.E")),r=u.ce(d,new A.cfb()).gA(0),q=u.ce(d,new A.cfc()).gA(0),p=u.ce(d,new A.cfd()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.vj(new B.Q(C.jM,B.eq(C.bm,B.a([new B.dV(""+q+" por responder",C.hL,w),new B.dV(""+p+" "+t,C.d6,w)],x),C.r,C.bu,8,8),w),w,"Pedidos recebidos",C.hN,w,u,""+r)],x)
C.e.n(x,v.b_t(this.b,s))
return x},
$S:1520}
A.cfb.prototype={
$1(d){return d.at},
$S:35}
A.cfc.prototype={
$1(d){return d.y===C.mT&&!d.ax},
$S:35}
A.cfd.prototype={
$1(d){return d.ax&&d.y===C.tK},
$S:35};(function installTearOffs(){var x=a._instance_1u
x(A.afX.prototype,"gb7r","b7s",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.H3,B.fm)
w(B.bv,[A.cG1,A.cf2,A.cf4,A.cf5,A.cf7,A.cf8,A.cfj,A.cfk,A.cfg,A.cfb,A.cfc,A.cfd])
x(A.F2,B.dN)
x(A.afX,B.dF)
w(B.bQ,[A.cf9,A.cf3,A.cf6,A.cff,A.cfe,A.cfi,A.cfa])
x(A.cfh,B.cL)})()
B.bC(b.typeUniverse,JSON.parse('{"F2":{"H":[],"e":[],"f":[]},"afX":{"Z":["F2"]}}'))
var y=(function rtii(){var x=B.B
return{T:x("ax<t<eJ>>"),w:x("ax<t<a4<c,@>>>"),E:x("r<es>"),t:x("r<a4<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a4<c,@>>"),f:x("a4<@,@>"),l:x("dS"),N:x("c"),z:x("@"),X:x("M?")}})();(function constants(){var x=a.makeConstList
D.zH=new A.H3(0,"recebidos")
D.abO=new A.H3(1,"confirmados")
D.abP=new A.H3(2,"concluidos")
D.bsf=x([D.zH,D.abO,D.abP],B.B("r<H3>"))
D.bvo=x([C.a1M],y.p)
D.bM3=new B.Ly(C.a20,null)
D.bPA=new B.eS(0,null,0,0,null,null,D.bM3,null)
D.c8z=new B.F("Pedidos",null,C.hu,null,null,null,null,null,null,null)
D.ad7=new B.dc(C.bl,null,null,D.c8z,null)
D.bXp=new B.bR(null,44,D.ad7,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dXC","dmp",()=>C.bH.$1$1(new A.cG1(),y.D))})()};
(a=>{a["i3FT8CaE9ThmvxSU6Q+oxzsSSSA="]=a.current})($__dart_deferred_initializers__);