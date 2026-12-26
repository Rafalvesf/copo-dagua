((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dvR(d){return new A.F0(d,null)},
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
return x===C.mT||x===C.tM
case 1:x=d.y
return x===C.jA||x===C.eN
case 2:return d.y===C.hx}},
H2:function H2(d,e){this.a=d
this.b=e},
cG5:function cG5(){},
F0:function F0(d,e){this.d=d
this.a=e},
afZ:function afZ(){var _=this
_.d=_.w=$
_.c=_.a=null},
cfd:function cfd(d,e,f){this.a=d
this.b=e
this.c=f},
cf6:function cf6(d){this.a=d},
cf7:function cf7(d,e,f){this.a=d
this.b=e
this.c=f},
cf8:function cf8(){},
cf9:function cf9(){},
cfa:function cfa(d,e,f){this.a=d
this.b=e
this.c=f},
cfb:function cfb(){},
cfc:function cfc(){},
cfn:function cfn(d){this.a=d},
cfo:function cfo(d){this.a=d},
cfj:function cfj(d,e){this.a=d
this.b=e},
cfi:function cfi(d,e){this.a=d
this.b=e},
cfm:function cfm(){},
cfl:function cfl(d){this.a=d},
cfe:function cfe(d){this.a=d},
cfk:function cfk(d,e){this.a=d
this.b=e},
cff:function cff(){},
cfg:function cfg(){},
cfh:function cfh(){}},D,F
J=c[1]
B=c[0]
C=c[2]
E=c[183]
A=a.updateHolder(c[33],A)
D=c[359]
F=c[105]
A.H2.prototype={
I(){return"_BookingSegment."+this.b}}
A.F0.prototype={
P(){return new A.afZ()}}
A.afZ.prototype={
Ul(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.I)(f),++w){v=f[w]
u.push(new F.Vx(v,new A.cfd(this,e,v),!0,null))}return B.eR(u,0)},
aTI(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gS(),l=m.G($.dms(),y.w),k=l.gv(l)
if(k==null)k=C.m0
m=m.G($.p6().$1(n),y.T)
x=m.gv(m)
if(x==null)x=C.oj
w=B.a([],y.p)
for(m=J.an(k),l=J.c9(x);m.q();){v=m.gD(m)
u=J.a6(v)
t=u.h(v,"booking_id")
s=B.f9(l.ce(x,new A.cf6(B.w(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new B.td(new B.ci(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.cf7(this,d,s),C.j.aL(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.c1("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b_u(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzH()===D.zH?h.aTI(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.dcg(h.gzH())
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
t=B.V(new B.a7(e,new A.cf8(),x),w)
s=B.V(new B.a7(e,new A.cf9(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.I)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.aw(m)+" "+C.be[B.ap(m)-1]+" "+B.az(m)],q)
k=o.CW
if(k!=null)l.push(B.p(k)+" pessoas")
u.push(new B.td(new B.ci(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.a2(l,", "),"Responder",new A.cfa(h,d,o),C.j.aL(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.c1("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.c1("Proposta enviada ("+v+")",g,B.a([h.Ul(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a7<1>")
w=x.i("A.E")
j=B.V(new B.a7(e,new A.cfb(),x),w)
i=B.V(new B.a7(e,new A.cfc(),x),w)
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
if(w===$){switch(this.a.d){case"confirmados":x=D.abL
break
case"concluidos":x=D.abM
break
default:x=D.zH
break}w=this.w=x}return w},
b7t(d){return A.dcf(d,this.gzH())},
t(d){var x,w,v,u,t=this,s=null,r=t.gS().G($.p6().$1(s),y.T),q=r.gv(r),p=new A.cfn(q==null?C.oj:q),o=B.aS(d,C.b3,y.l).w,n=B.a([],y.E)
for(x=0;x<3;++x){w=D.bs9[x]
v=A.dcg(w)
u=w===D.zH?p.$1(w):s
n.push(new B.es(v,t.gzH()===w,u,new A.cfj(t,w),s))}v=y.p
n=B.a([D.bXg,new E.md(n,16,!1,s)],v)
C.e.n(n,B.hB(r,new A.cfk(t,d),new A.cfl(t),new A.cfm(),!1,!0,!1))
return B.cN(s,C.cS,new B.br(C.av,s,C.aA,C.y,B.a([B.cX(n,s,new B.a1(20,o.r.b+12,20,140),s,s,!1,!1),D.bPr],v),s),!0,s)}}
var z=a.updateTypes(["C(eJ)","v(H2)"])
A.cG5.prototype={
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
A.cfd.prototype={
$0(){var x=this.c
return B.ae(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cf6.prototype={
$1(d){return d.a===this.a},
$S:35}
A.cf7.prototype={
$0(){var x=this.c
return B.ae(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cf8.prototype={
$1(d){return!d.ax},
$S:35}
A.cf9.prototype={
$1(d){return d.ax},
$S:35}
A.cfa.prototype={
$0(){var x=this.c
return B.ae(this.b).ag("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cfb.prototype={
$1(d){return d.y===C.jA},
$S:35}
A.cfc.prototype={
$1(d){return d.y===C.eN},
$S:35}
A.cfn.prototype={
$1(d){return J.dP(this.a,new A.cfo(d)).gA(0)},
$S:z+1}
A.cfo.prototype={
$1(d){return A.dcf(d,this.a)},
$S:35}
A.cfj.prototype={
$0(){var x=this.a
return x.p(new A.cfi(x,this.b))},
$S:0}
A.cfi.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.cfm.prototype={
$0(){return D.bvi},
$S:77}
A.cfl.prototype={
$2(d,e){return B.a([new B.jk("N\xe3o foi poss\xedvel carregar.",new A.cfe(this.a),null)],y.p)},
$S:1519}
A.cfe.prototype={
$0(){return this.a.gS().ak($.p6().$1(null))},
$S:0}
A.cfk.prototype={
$1(d){var x,w=null,v=this.a,u=J.c9(d),t=u.ce(d,v.gb7s()),s=B.V(t,t.$ti.i("A.E")),r=u.ce(d,new A.cff()).gA(0),q=u.ce(d,new A.cfg()).gA(0),p=u.ce(d,new A.cfh()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.vi(new B.Q(C.jL,B.ek(C.bk,B.a([new B.dV(""+q+" por responder",C.hL,w),new B.dV(""+p+" "+t,C.d8,w)],x),C.r,C.bp,8,8),w),w,"Pedidos recebidos",C.hN,w,u,""+r)],x)
C.e.n(x,v.b_u(this.b,s))
return x},
$S:1520}
A.cff.prototype={
$1(d){return d.at},
$S:35}
A.cfg.prototype={
$1(d){return d.y===C.mT&&!d.ax},
$S:35}
A.cfh.prototype={
$1(d){return d.ax&&d.y===C.tM},
$S:35};(function installTearOffs(){var x=a._instance_1u
x(A.afZ.prototype,"gb7s","b7t",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.H2,B.fm)
w(B.bv,[A.cG5,A.cf6,A.cf8,A.cf9,A.cfb,A.cfc,A.cfn,A.cfo,A.cfk,A.cff,A.cfg,A.cfh])
x(A.F0,B.dN)
x(A.afZ,B.dD)
w(B.bU,[A.cfd,A.cf7,A.cfa,A.cfj,A.cfi,A.cfm,A.cfe])
x(A.cfl,B.cL)})()
B.bD(b.typeUniverse,JSON.parse('{"F0":{"H":[],"e":[],"f":[]},"afZ":{"Z":["F0"]}}'))
var y=(function rtii(){var x=B.B
return{T:x("ax<t<eJ>>"),w:x("ax<t<a4<c,@>>>"),E:x("r<es>"),t:x("r<a4<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a4<c,@>>"),f:x("a4<@,@>"),l:x("dS"),N:x("c"),z:x("@"),X:x("M?")}})();(function constants(){var x=a.makeConstList
D.zH=new A.H2(0,"recebidos")
D.abL=new A.H2(1,"confirmados")
D.abM=new A.H2(2,"concluidos")
D.bs9=x([D.zH,D.abL,D.abM],B.B("r<H2>"))
D.bvi=x([C.a1J],y.p)
D.bLV=new B.Ly(C.a1Y,null)
D.bPr=new B.eT(0,null,0,0,null,null,D.bLV,null)
D.c8p=new B.F("Pedidos",null,C.hu,null,null,null,null,null,null,null)
D.ad4=new B.dc(C.bl,null,null,D.c8p,null)
D.bXg=new B.bQ(null,44,D.ad4,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dXF","dms",()=>C.bH.$1$1(new A.cG5(),y.D))})()};
(a=>{a["0SAc9Kg4Bl1ZwdDszYQBEkb2th8="]=a.current})($__dart_deferred_initializers__);