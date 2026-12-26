((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
dCN(d){return new A.Fs(d,null)},
diO(d){var x
switch(d.a){case 0:x="Recebidos"
break
case 1:x="Confirmados"
break
case 2:x="Conclu\xeddos"
break
default:x=null}return x},
diN(d,e){var x
switch(e.a){case 0:x=d.y
return x===C.hR||x===C.jK
case 1:x=d.y
return x===C.ha||x===C.dF
case 2:return d.y===C.eL}},
Hu:function Hu(d,e){this.a=d
this.b=e},
cLI:function cLI(){},
Fs:function Fs(d,e){this.d=d
this.a=e},
ah2:function ah2(){var _=this
_.d=_.w=$
_.c=_.a=null},
cim:function cim(d,e,f){this.a=d
this.b=e
this.c=f},
cif:function cif(d){this.a=d},
cig:function cig(d,e,f){this.a=d
this.b=e
this.c=f},
cih:function cih(){},
cii:function cii(){},
cij:function cij(d,e,f){this.a=d
this.b=e
this.c=f},
cik:function cik(){},
cil:function cil(){},
cix:function cix(d){this.a=d},
ciy:function ciy(d){this.a=d},
cis:function cis(d){this.a=d},
cit:function cit(d,e){this.a=d
this.b=e},
cir:function cir(d,e){this.a=d
this.b=e},
ciw:function ciw(){},
civ:function civ(d){this.a=d},
cin:function cin(d){this.a=d},
ciu:function ciu(d,e){this.a=d
this.b=e},
cio:function cio(){},
cip:function cip(){},
ciq:function ciq(){}},D,G,F
J=c[1]
B=c[0]
C=c[2]
E=c[177]
A=a.updateHolder(c[34],A)
D=c[348]
G=c[102]
F=c[96]
A.Hu.prototype={
J(){return"_BookingSegment."+this.b}}
A.Fs.prototype={
P(){return new A.ah2()}}
A.ah2.prototype={
Ub(d,e,f){var x,w,v,u=B.a([],y.p)
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.J)(f),++w){v=f[w]
u.push(new G.Wb(v,new A.cim(this,e,v),!0,null))}return B.h9(u,0)},
aVs(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=this.gR(),l=m.F($.dte(),y.w),k=l.gu(l)
if(k==null)k=C.mz
m=m.F($.nD().$1(n),y.T)
x=m.gu(m)
if(x==null)x=C.oO
w=B.a([],y.p)
for(m=J.ag(k),l=J.c1(x);m.q();){v=m.gD(m)
u=J.a7(v)
t=u.h(v,"booking_id")
s=B.eK(l.bS(x,new A.cif(B.y(t==null?u.h(v,"quote_request_id"):t))))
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
w.push(new F.TA(new B.cf(v,44,u,!1,!0,n),v+", "+r.c,t,"Ver",new A.cig(this,d,s),C.k.aO(o.b+1000*(o.a-Date.now()),864e8)<=3,n))}m=w.length
if(m===0)return n
return new B.cv("Altera\xe7\xf5es ("+m+")",n,w,16,n)},
b1b(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gzZ()===D.Ah?h.aVs(d):g
if(e.length===0){if(f!=null)return B.a([f],y.p)
x=A.diO(h.gzZ())
switch(h.gzZ().a){case 0:w="Sem pedidos por tratar"
break
case 1:w="Ainda sem reservas confirmadas"
break
case 2:w="Ainda sem eventos conclu\xeddos"
break
default:w=g}switch(h.gzZ().a){case 0:v="Os pedidos de or\xe7amento e de reserva aparecem aqui."
break
case 1:v="As reservas aceites e pagas aparecem aqui."
break
case 2:v="Os eventos que j\xe1 fizeste aparecem aqui."
break
default:v=g}u=y.p
return B.a([new B.cv(x,g,B.a([B.Tz(C.eD,C.em,v,w)],u),16,g)],u)}switch(h.gzZ().a){case 0:x=B.a8(e).i("a6<1>")
w=x.i("z.E")
t=B.W(new B.a6(e,new A.cih(),x),w)
s=B.W(new B.a6(e,new A.cii(),x),w)
x=y.p
w=B.a([],x)
v=t.length
if(v!==0){u=B.a([],x)
for(r=t.length,q=y.s,p=0;p<t.length;t.length===r||(0,B.J)(t),++p){o=t[p]
n=o.d
m=o.f
l=B.a([""+B.aw(m)+" "+C.aX[B.aj(m)-1]+" "+B.az(m)],q)
k=o.CW
if(k!=null)l.push(B.p(k)+" pessoas")
u.push(new F.TA(new B.cf(n,44,o.as,!1,!0,g),n+", "+o.Q.c,C.e.Z(l,", "),"Responder",new A.cij(h,d,o),C.k.aO(m.b+1000*(m.a-Date.now()),864e8)<=3,g))}w.push(new B.cv("Por responder ("+v+")",g,u,16,g))}if(f!=null)w.push(f)
v=s.length
if(v!==0)w.push(new B.cv("Proposta enviada ("+v+")",g,B.a([h.Ub(0,d,s)],x),16,g))
return w
case 1:x=B.a8(e).i("a6<1>")
w=x.i("z.E")
j=B.W(new B.a6(e,new A.cik(),x),w)
i=B.W(new B.a6(e,new A.cil(),x),w)
x=y.p
w=B.a([],x)
v=j.length
if(v!==0)w.push(new B.cv("\xc0 espera do sinal ("+v+")",g,B.a([h.Ub(0,d,j)],x),16,g))
v=i.length
if(v!==0)w.push(new B.cv("Confirmadas ("+v+")",g,B.a([h.Ub(0,d,i)],x),16,g))
return w
case 2:x=y.p
return B.a([new B.cv("Conclu\xeddos ("+e.length+")",g,B.a([h.Ub(0,d,e)],x),16,g)],x)}},
gzZ(){var x,w=this.w
if(w===$){switch(this.a.d){case"confirmados":x=D.acE
break
case"concluidos":x=D.acF
break
default:x=D.Ah
break}w=this.w=x}return w},
b9h(d){return A.diN(d,this.gzZ())},
t(d){var x,w,v,u,t=this,s=null,r=t.gR().F($.nD().$1(s),y.T),q=r.gu(r),p=new A.cix(q==null?C.oO:q),o=B.aO(d,C.aU,y.l).w,n=B.j0(C.k2,!1,new A.cis(d),"Voltar"),m=B.a([],y.E)
for(x=0;x<3;++x){w=D.btg[x]
v=A.diO(w)
u=w===D.Ah?p.$1(w):s
m.push(new E.ic(v,t.gzZ()===w,u,new A.cit(t,w),s))}v=y.p
m=B.a([new B.d8(C.b9,s,s,n,s),C.M,D.cbh,C.V,E.F0(m,16)],v)
C.e.n(m,B.i8(r,new A.ciu(t,d),new A.civ(t),new A.ciw(),!1,!0,!1))
return B.cq(s,C.cB,B.bu(C.an,B.a([B.d6(m,s,new B.Z(20,o.r.b+12,20,140),s,!1,!1),C.a6C],v),C.x,C.ax,s),!0,s)}}
var z=a.updateTypes(["B(fv)","u(Hu)"])
A.cLI.prototype={
$1(d){return this.aGj(d)},
aGj(d){var x=0,w=B.n(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.S("booking_change_requests").ak(0,"id, booking_id, quote_request_id, kind, from_value, to_value, created_at").U("status","open").BQ("requested_by_role","partner").cJ(0,"created_at",!1),$async$$1)
case 7:s=f
r=B.a([],y.t)
for(p=J.ag(s),o=y.f,n=y.N,m=y.z;p.q();){q=p.gD(p)
J.bd(r,B.e1(o.a(q),n,m))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=C.mz
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1561}
A.cim.prototype={
$0(){var x=this.c
return B.af(this.b).ai("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cif.prototype={
$1(d){return d.a===this.a},
$S:29}
A.cig.prototype={
$0(){var x=this.c
return B.af(this.b).ai("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cih.prototype={
$1(d){return!d.ax},
$S:29}
A.cii.prototype={
$1(d){return d.ax},
$S:29}
A.cij.prototype={
$0(){var x=this.c
return B.af(this.b).ai("/partner-requests/"+x.a,x,y.X)},
$S:0}
A.cik.prototype={
$1(d){return d.y===C.ha},
$S:29}
A.cil.prototype={
$1(d){return d.y===C.dF},
$S:29}
A.cix.prototype={
$1(d){return J.dG(this.a,new A.ciy(d)).gA(0)},
$S:z+1}
A.ciy.prototype={
$1(d){return A.diN(d,this.a)},
$S:29}
A.cis.prototype={
$0(){return B.hQ(this.a,!1)},
$S:0}
A.cit.prototype={
$0(){var x=this.a
return x.p(new A.cir(x,this.b))},
$S:0}
A.cir.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.ciw.prototype={
$0(){return D.bwn},
$S:62}
A.civ.prototype={
$2(d,e){return B.a([new B.jj("N\xe3o foi poss\xedvel carregar.",new A.cin(this.a),null)],y.p)},
$S:294}
A.cin.prototype={
$0(){return this.a.gR().ah($.nD().$1(null))},
$S:0}
A.ciu.prototype={
$1(d){var x,w=null,v=this.a,u=J.c1(d),t=u.bS(d,v.gb9g()),s=B.W(t,t.$ti.i("z.E")),r=u.bS(d,new A.cio()).gA(0),q=u.bS(d,new A.cip()).gA(0),p=u.bS(d,new A.ciq()).gA(0)
u=r===1?"pedido no total":"pedidos no total"
t=p===1?"proposta enviada":"propostas enviadas"
x=y.p
x=B.a([B.L8(new B.N(C.iu,B.ex(C.bq,B.a([new B.eD(""+q+" por responder",C.k8,w),new B.eD(""+p+" "+t,C.eb,w)],x),C.p,C.bz,8,8),w),w,"Pedidos recebidos",C.lb,w,u,""+r)],x)
C.e.n(x,v.b1b(this.b,s))
return x},
$S:1562}
A.cio.prototype={
$1(d){return d.at},
$S:29}
A.cip.prototype={
$1(d){return d.y===C.hR&&!d.ax},
$S:29}
A.ciq.prototype={
$1(d){return d.ax&&d.y===C.jK},
$S:29};(function installTearOffs(){var x=a._instance_1u
x(A.ah2.prototype,"gb9g","b9h",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.Hu,B.fn)
w(B.bz,[A.cLI,A.cif,A.cih,A.cii,A.cik,A.cil,A.cix,A.ciy,A.ciu,A.cio,A.cip,A.ciq])
x(A.Fs,B.dI)
x(A.ah2,B.dA)
w(B.bQ,[A.cim,A.cig,A.cij,A.cis,A.cit,A.cir,A.ciw,A.cin])
x(A.civ,B.cy)})()
B.bD(b.typeUniverse,JSON.parse('{"Fs":{"I":[],"e":[],"h":[]},"ah2":{"Y":["Fs"]}}'))
var y=(function rtii(){var x=B.D
return{T:x("av<t<fv>>"),w:x("av<t<a4<c,@>>>"),E:x("r<ic>"),t:x("r<a4<c,@>>"),s:x("r<c>"),p:x("r<e>"),D:x("t<a4<c,@>>"),f:x("a4<@,@>"),l:x("dK"),N:x("c"),z:x("@"),X:x("O?")}})();(function constants(){var x=a.makeConstList
D.Ah=new A.Hu(0,"recebidos")
D.acE=new A.Hu(1,"confirmados")
D.acF=new A.Hu(2,"concluidos")
D.btg=x([D.Ah,D.acE,D.acF],B.D("r<Hu>"))
D.bwn=x([C.a2x],y.p)
D.cbh=new B.C("Pedidos",null,C.hN,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e4d","dte",()=>C.bp.$1$1(new A.cLI(),y.D))})()};
(a=>{a["sdzBHgcSwgPd5IF8fV83ABY1W1U="]=a.current})($__dart_deferred_initializers__);