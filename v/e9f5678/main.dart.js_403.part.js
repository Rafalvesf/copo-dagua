((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,A={
dBA(d){return new A.Ff(d,null)},
dhA(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
dhz(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.fK||x===C.ig
case 1:x=d.y
return x===C.fp||x===C.d3
case 2:return d.y===C.ed}},
Hg:function Hg(d,e){this.a=d
this.b=e},
cKI:function cKI(){},
Ff:function Ff(d,e){this.d=d
this.a=e},
agE:function agE(){var _=this
_.d=_.w=$
_.c=_.a=null},
ci5:function ci5(d,e,f){this.a=d
this.b=e
this.c=f},
chZ:function chZ(d){this.a=d},
ci_:function ci_(d,e,f){this.a=d
this.b=e
this.c=f},
ci0:function ci0(){},
ci1:function ci1(){},
ci2:function ci2(d,e,f){this.a=d
this.b=e
this.c=f},
ci3:function ci3(){},
ci4:function ci4(){},
cig:function cig(d){this.a=d},
cih:function cih(d){this.a=d},
cib:function cib(d){this.a=d},
cic:function cic(d,e){this.a=d
this.b=e},
cia:function cia(d,e){this.a=d
this.b=e},
cif:function cif(){},
cie:function cie(d){this.a=d},
ci6:function ci6(d){this.a=d},
cid:function cid(d,e){this.a=d
this.b=e},
ci7:function ci7(){},
ci8:function ci8(){},
ci9:function ci9(){}},D,G,E
J=c[1]
B=c[0]
C=c[2]
F=c[184]
A=a.updateHolder(c[34],A)
D=c[352]
G=c[104]
E=c[98]
A.Hg.prototype={
J(){return"_BookingSegment."+this.b}}
A.Ff.prototype={
P(){return new A.agE()}}
A.agE.prototype={
V1(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.J)(f),++w){v=f[w]
u.push(new G.VY(v,new A.ci5(this,e,v),!0,null))}return B.fF(u,0)},
aVc(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gR(),l=m.F($.ds2(),y.w),k=l.gu(l)
if(k==null)k=C.mw
m=m.F($.nC().$1(n),y.T)
x=m.gu(m)
if(x==null)x=C.oN
w=B.a([],y.p)
for(m=J.ag(k),l=J.c0(x);m.q();){v=m.gD(m)
u=J.a7(v)
t=u.h(v,"booking_id")
s=B.eJ(l.bP(x,new A.chZ(B.y(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new E.Tl(new B.cc(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.ci_(this,d,s),C.k.aL(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.cl("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b0W(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzV()===D.A9?h.aVc(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.dhA(h.gzV())
switch(h.gzV().a){case 0:w="Sem pedidos por tratar"
break
case 1:w="Ainda sem reservas confirmadas"
break
case 2:w="Ainda sem eventos conclu\xeddos"
break
default:w=g}switch(h.gzV().a){case 0:v="Os pedidos de or\xe7amento e de reserva aparecem aqui."
break
case 1:v="As reservas aceites e pagas aparecem aqui."
break
case 2:v="Os eventos que j\xe1 fizeste aparecem aqui."
break
default:v=g}u=y.p
return B.a([new B.cl(x,g,B.a([B.Tk(C.ex,C.ej,v,w)],u),16,g)],u)}switch(h.gzV().a){case 0:x=B.a8(e).i("a6<1>")
w=x.i("z.E")
t=B.V(new B.a6(e,new A.ci0(),x),w)
s=B.V(new B.a6(e,new A.ci1(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.J)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.aw(m)+" "+C.b5[B.an(m)-1]+" "+B.aC(m)],q)
k=o.CW
if(k!=null)l.push(B.o(k)+" pessoas")
u.push(new E.Tl(new B.cc(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.Z(l,", "),"Responder",new A.ci2(h,d,o),C.k.aL(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.cl("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.cl("Proposta enviada ("+v+")",g,B.a([h.V1(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a6<1>")
w=x.i("z.E")
j=B.V(new B.a6(e,new A.ci3(),x),w)
i=B.V(new B.a6(e,new A.ci4(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.cl("\xc0 espera do sinal ("+v+")",g,B.a([h.V1(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.cl("Confirmadas ("+v+")",g,B.a([h.V1(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.cl("Conclu\xeddos ("+e.length+")",g,B.a([h.V1(0,d,e)],x),16,g)],x)}},
gzV(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.acs
break
case"concluidos":x=D.act
break
default:x=D.A9
break}w=this.w=x}return w},
b91(d){return A.dhz(d,this.gzV())},
t(d){var x,w,v,u,t=this,s=null,r=t.gR().F($.nC().$1(s),y.T),q=r.gu(r),p=new A.cig(q==null?C.oN:q),o=B.aO(d,C.aW,y.l).w,n=B.j0(C.k0,!1,new A.cib(d),"Voltar"),m=B.a([],y.E)
for(x=0;x<3;++x){w=D.bsY[x]
v=A.dhA(w)
u=w===D.A9?p.$1(w):s
m.push(new B.fa(v,t.gzV()===w,u,new A.cic(t,w),s))}v=y.p
m=B.a([new B.dj(C.bj,s,s,n,s),C.M,D.caA,C.V,F.tw(m,16)],v)
C.e.n(m,B.i8(r,new A.cid(t,d),new A.cie(t),new A.cif(),!1,!0,!1))
return B.cP(s,C.dd,B.bD(C.aq,B.a([B.d7(m,s,new B.Y(20,o.r.b+12,20,140),s,!1,!1),C.a6o],v),C.x,C.ax,s),!0,s)}}
var z=a.updateTypes(["C(fw)","u(Hg)"])
A.cKI.prototype={
$1(d){return this.aG7(d)},
aG7(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("booking_change_requests").ak(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").U("status","open").BL("requested_by_role","partner").cJ(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.ag(s),o=y.f,n=y.N,m=y.z;p.q();){q=p.gD(p)
J.bc(r,B.e1(o.a(q),n,m))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=C.mw
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1551}
A.ci5.prototype={
$0(){var x=this.c
return B.af(this.b).ah("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.chZ.prototype={
$1(d){return d.a===this.a},
$S:28}
A.ci_.prototype={
$0(){var x=this.c
return B.af(this.b).ah("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.ci0.prototype={
$1(d){return!d.ax},
$S:28}
A.ci1.prototype={
$1(d){return d.ax},
$S:28}
A.ci2.prototype={
$0(){var x=this.c
return B.af(this.b).ah("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.ci3.prototype={
$1(d){return d.y===C.fp},
$S:28}
A.ci4.prototype={
$1(d){return d.y===C.d3},
$S:28}
A.cig.prototype={
$1(d){return J.dV(this.a,new A.cih(d)).gA(0)},
$S:z+1}
A.cih.prototype={
$1(d){return A.dhz(d,this.a)},
$S:28}
A.cib.prototype={
$0(){return B.hQ(this.a,!1)},
$S:0}
A.cic.prototype={
$0(){var x=this.a
return x.p(new A.cia(x,this.b))},
$S:0}
A.cia.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.cif.prototype={
$0(){return D.bw3},
$S:67}
A.cie.prototype={
$2(d,e){return B.a([new B.jk("N\xe3o foi poss\xedvel carregar.",new A.ci6(this.a),null)],y.p)},
$S:529}
A.ci6.prototype={
$0(){return this.a.gR().ai($.nC().$1(null))},
$S:0}
A.cid.prototype={
$1(d){var x,w=null,v=this.a,u=J.c0(d),t=u.bP(d,v.gb90()),s=B.V(t,t.$ti.i("z.E")),r=u.bP(d,new A.ci7()).gA(0),q=u.bP(d,new A.ci8()).gA(0),p=u.bP(d,new A.ci9()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.KY(new B.N(C.iq,B.eC(C.bq,B.a([new B.er(""+q+" por responder",C.k6,w),new B.er(""+p+" "+t,C.e6,w)],x),C.q,C.bG,8,8),w),w,"Pedidos recebidos",C.l7,w,u,""+r)],x)
C.e.n(x,v.b0W(this.b,s))
return x},
$S:1552}
A.ci7.prototype={
$1(d){return d.at},
$S:28}
A.ci8.prototype={
$1(d){return d.y===C.fK&&!d.ax},
$S:28}
A.ci9.prototype={
$1(d){return d.ax&&d.y===C.ig},
$S:28};(function installTearOffs(){var x=a._instance_1u
x(A.agE.prototype,"gb90","b91",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.Hg,B.fn)
w(B.by,[A.cKI,A.chZ,A.ci0,A.ci1,A.ci3,A.ci4,A.cig,A.cih,A.cid,A.ci7,A.ci8,A.ci9])
x(A.Ff,B.dG)
x(A.agE,B.dz)
w(B.bR,[A.ci5,A.ci_,A.ci2,A.cib,A.cic,A.cia,A.cif,A.ci6])
x(A.cie,B.cz)})()
B.bB(b.typeUniverse,JSON.parse('{"Ff":{"I":[],"e":[],"f":[]},"agE":{"Z":["Ff"]}}'))
var y=(function rtii(){var x=B.B
return{T:x("av<t<fw>>"),w:x("av<t<a4<c,@>>>"),E:x("r<fa>"),t:x("r<a4<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a4<c,@>>"),f:x("a4<@,@>"),l:x("dI"),N:x("c"),z:x("@"),X:x("O?")}})();(function constants(){var x=a.makeConstList
D.A9=new A.Hg(0,"recebidos")
D.acs=new A.Hg(1,"confirmados")
D.act=new A.Hg(2,"concluidos")
D.bsY=x([D.A9,D.acs,D.act],B.B("r<Hg>"))
D.bw3=x([C.a2j],y.p)
D.caA=new B.D("Pedidos",null,C.hK,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e2R","ds2",()=>C.bo.$1$1(new A.cKI(),y.D))})()};
(a=>{a["nhONmPvlhYzDoMxZ7GKBmmy948U="]=a.current})($__dart_deferred_initializers__);