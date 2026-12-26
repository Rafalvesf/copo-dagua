((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dzV(d){return new A.Fa(d,null)},
dfY(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
dfX(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.ia||x===C.jI
case 1:x=d.y
return x===C.h3||x===C.dD
case 2:return d.y===C.eT}},
Hb:function Hb(d,e){this.a=d
this.b=e},
cJb:function cJb(){},
Fa:function Fa(d,e){this.d=d
this.a=e},
agq:function agq(){var _=this
_.d=_.w=$
_.c=_.a=null},
chf:function chf(d,e,f){this.a=d
this.b=e
this.c=f},
ch8:function ch8(d){this.a=d},
ch9:function ch9(d,e,f){this.a=d
this.b=e
this.c=f},
cha:function cha(){},
chb:function chb(){},
chc:function chc(d,e,f){this.a=d
this.b=e
this.c=f},
chd:function chd(){},
che:function che(){},
chp:function chp(d){this.a=d},
chq:function chq(d){this.a=d},
chl:function chl(d,e){this.a=d
this.b=e},
chk:function chk(d,e){this.a=d
this.b=e},
cho:function cho(){},
chn:function chn(d){this.a=d},
chg:function chg(d){this.a=d},
chm:function chm(d,e){this.a=d
this.b=e},
chh:function chh(){},
chi:function chi(){},
chj:function chj(){}},D,F
J=c[1]
B=c[0]
C=c[2]
E=c[177]
A=a.updateHolder(c[33],A)
D=c[343]
F=c[100]
A.Hb.prototype={
J(){return"_BookingSegment."+this.b}}
A.Fa.prototype={
P(){return new A.agq()}}
A.agq.prototype={
UX(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.I)(f),++w){v=f[w]
u.push(new F.VK(v,new A.chf(this,e,v),!0,null))}return B.fh(u,0)},
aV4(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gR(),l=m.F($.dqm(),y.w),k=l.gv(l)
if(k==null)k=C.mt
m=m.F($.pa().$1(n),y.T)
x=m.gv(m)
if(x==null)x=C.oE
w=B.a([],y.p)
for(m=J.ai(k),l=J.c7(x);m.q();){v=m.gD(m)
u=J.a7(v)
t=u.h(v,"booking_id")
s=B.eI(l.ce(x,new A.ch8(B.x(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new B.Ec(new B.cf(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.ch9(this,d,s),C.j.aM(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.c3("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b0N(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzU()===D.A_?h.aV4(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.dfY(h.gzU())
switch(h.gzU().a){case 0:w="Sem pedidos por tratar"
break
case 1:w="Ainda sem reservas confirmadas"
break
case 2:w="Ainda sem eventos conclu\xeddos"
break
default:w=g}switch(h.gzU().a){case 0:v="Os pedidos de or\xe7amento e de reserva aparecem aqui."
break
case 1:v="As reservas aceites e pagas aparecem aqui."
break
case 2:v="Os eventos que j\xe1 fizeste aparecem aqui."
break
default:v=g}u=y.p
return B.a([new B.c3(x,g,B.a([B.T6(C.e3,C.ep,v,w)],u),16,g)],u)}switch(h.gzU().a){case 0:x=B.a8(e).i("a6<1>")
w=x.i("z.E")
t=B.W(new B.a6(e,new A.cha(),x),w)
s=B.W(new B.a6(e,new A.chb(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.I)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.aw(m)+" "+C.b8[B.ap(m)-1]+" "+B.aB(m)],q)
k=o.CW
if(k!=null)l.push(B.p(k)+" pessoas")
u.push(new B.Ec(new B.cf(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.a0(l,", "),"Responder",new A.chc(h,d,o),C.j.aM(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.c3("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.c3("Proposta enviada ("+v+")",g,B.a([h.UX(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a6<1>")
w=x.i("z.E")
j=B.W(new B.a6(e,new A.chd(),x),w)
i=B.W(new B.a6(e,new A.che(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.c3("\xc0 espera do sinal ("+v+")",g,B.a([h.UX(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.c3("Confirmadas ("+v+")",g,B.a([h.UX(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.c3("Conclu\xeddos ("+e.length+")",g,B.a([h.UX(0,d,e)],x),16,g)],x)}},
gzU(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.aco
break
case"concluidos":x=D.acp
break
default:x=D.A_
break}w=this.w=x}return w},
b8S(d){return A.dfX(d,this.gzU())},
t(d){var x,w,v,u,t=this,s=null,r=t.gR().F($.pa().$1(s),y.T),q=r.gv(r),p=new A.chp(q==null?C.oE:q),o=B.aP(d,C.b3,y.l).w,n=B.a([],y.E)
for(x=0;x<3;++x){w=D.bt8[x]
v=A.dfY(w)
u=w===D.A_?p.$1(w):s
n.push(new B.f8(v,t.gzU()===w,u,new A.chl(t,w),s))}v=y.p
n=B.a([D.bZ6,E.tv(n,16)],v)
C.e.n(n,B.i8(r,new A.chm(t,d),new A.chn(t),new A.cho(),!1,!0,!1))
return B.cS(s,C.d7,B.bH(C.ar,B.a([B.db(n,s,new B.X(20,o.r.b+12,20,140),s,!1,!1),D.bQz],v),C.x,C.ay,s),!0,s)}}
var z=a.updateTypes(["B(eL)","v(Hb)"])
A.cJb.prototype={
$1(d){return this.aG0(d)},
aG0(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("booking_change_requests").ap(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").W("status","open").BK("requested_by_role","partner").cH(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.ai(s),o=y.f,n=y.N,m=y.z;p.q();){q=p.gD(p)
J.bc(r,B.e_(o.a(q),n,m))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=C.mt
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1547}
A.chf.prototype={
$0(){var x=this.c
return B.ac(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.ch8.prototype={
$1(d){return d.a===this.a},
$S:36}
A.ch9.prototype={
$0(){var x=this.c
return B.ac(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cha.prototype={
$1(d){return!d.ax},
$S:36}
A.chb.prototype={
$1(d){return d.ax},
$S:36}
A.chc.prototype={
$0(){var x=this.c
return B.ac(this.b).ad("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.chd.prototype={
$1(d){return d.y===C.h3},
$S:36}
A.che.prototype={
$1(d){return d.y===C.dD},
$S:36}
A.chp.prototype={
$1(d){return J.dX(this.a,new A.chq(d)).gA(0)},
$S:z+1}
A.chq.prototype={
$1(d){return A.dfX(d,this.a)},
$S:36}
A.chl.prototype={
$0(){var x=this.a
return x.p(new A.chk(x,this.b))},
$S:0}
A.chk.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.cho.prototype={
$0(){return D.bwe},
$S:73}
A.chn.prototype={
$2(d,e){return B.a([new B.jh("N\xe3o foi poss\xedvel carregar.",new A.chg(this.a),null)],y.p)},
$S:1548}
A.chg.prototype={
$0(){return this.a.gR().aj($.pa().$1(null))},
$S:0}
A.chm.prototype={
$1(d){var x,w=null,v=this.a,u=J.c7(d),t=u.ce(d,v.gb8R()),s=B.W(t,t.$ti.i("z.E")),r=u.ce(d,new A.chh()).gA(0),q=u.ce(d,new A.chi()).gA(0),p=u.ce(d,new A.chj()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.KQ(new B.N(C.ik,B.ep(C.bm,B.a([new B.ei(""+q+" por responder",C.j9,w),new B.ei(""+p+" "+t,C.dF,w)],x),C.q,C.bu,8,8),w),w,"Pedidos recebidos",C.l5,w,u,""+r)],x)
C.e.n(x,v.b0N(this.b,s))
return x},
$S:1549}
A.chh.prototype={
$1(d){return d.at},
$S:36}
A.chi.prototype={
$1(d){return d.y===C.ia&&!d.ax},
$S:36}
A.chj.prototype={
$1(d){return d.ax&&d.y===C.jI},
$S:36};(function installTearOffs(){var x=a._instance_1u
x(A.agq.prototype,"gb8R","b8S",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.Hb,B.fu)
w(B.bF,[A.cJb,A.ch8,A.cha,A.chb,A.chd,A.che,A.chp,A.chq,A.chm,A.chh,A.chi,A.chj])
x(A.Fa,B.dK)
x(A.agq,B.dF)
w(B.bU,[A.chf,A.ch9,A.chc,A.chl,A.chk,A.cho,A.chg])
x(A.chn,B.cN)})()
B.bI(b.typeUniverse,JSON.parse('{"Fa":{"J":[],"e":[],"f":[]},"agq":{"a1":["Fa"]}}'))
var y=(function rtii(){var x=B.C
return{T:x("av<t<eL>>"),w:x("av<t<a4<c,@>>>"),E:x("r<f8>"),t:x("r<a4<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a4<c,@>>"),f:x("a4<@,@>"),l:x("dM"),N:x("c"),z:x("@"),X:x("P?")}})();(function constants(){var x=a.makeConstList
D.A_=new A.Hb(0,"recebidos")
D.aco=new A.Hb(1,"confirmados")
D.acp=new A.Hb(2,"concluidos")
D.bt8=x([D.A_,D.aco,D.acp],B.C("r<Hb>"))
D.bwe=x([C.a2f],y.p)
D.bN1=new B.LK(C.a2t,null)
D.bQz=new B.ez(0,null,0,0,null,null,D.bN1,null)
D.caD=new B.D("Pedidos",null,C.h_,null,null,null,null,null,null,null)
D.adJ=new B.dh(C.bk,null,null,D.caD,null)
D.bZ6=new B.bK(null,44,D.adJ,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e15","dqm",()=>C.bt.$1$1(new A.cJb(),y.D))})()};
(a=>{a["NnPZ0O5VbQIpzPcsK3WKKsjpPO0="]=a.current})($__dart_deferred_initializers__);