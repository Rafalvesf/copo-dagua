((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,E,F,B={
akc(d,e,f,g,h,i,j){var x=0,w=A.m(y.v),v,u,t,s,r
var $async$akc=A.i(function(k,l){if(k===1)return A.j(l,w)
for(;;)switch(x){case 0:s=d.P(y.q).f
x=3
return A.d(A.bM(null,new B.cNA(f,i,h,j,g),!1,d,!0,!1,null,y.w),$async$akc)
case 3:r=l
if(r==null){x=1
break}if(C.f.b4(r,"extra:")){g[A.dY(C.f.bE(r,6),null)].d.$0()
x=1
break}u=e.a0(0,$.b8(),y.e).b
t=u==null?null:u.a
x=t!=null?4:5
break
case 4:x=6
return A.d(e.a0(0,$.cE().gaY(),y.l).bV(0,t),$async$akc)
case 6:case 5:e.aj($.cPH())
s.a2(A.bY(null,null,null,null,null,C.x,null,A.f(r==="archived"?"Evento arquivado. Est\xe1 em Defini\xe7\xf5es \u2192 Eventos arquivados e apagados.":"Evento apagado. Podes restaur\xe1-lo em Defini\xe7\xf5es \u2192 Eventos arquivados e apagados.",null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
case 1:return A.k(v,w)}})
return A.l($async$akc,w)},
cNA:function cNA(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
NA:function NA(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aDQ:function aDQ(){var _=this
_.e=_.d=!1
_.c=_.a=_.f=null},
bP9:function bP9(d){this.a=d},
bPa:function bPa(d,e){this.a=d
this.b=e},
bPf:function bPf(d,e){this.a=d
this.b=e},
bPg:function bPg(d){this.a=d},
bPe:function bPe(d){this.a=d},
bPh:function bPh(d){this.a=d},
bPd:function bPd(d){this.a=d},
bPi:function bPi(d){this.a=d},
bPc:function bPc(d){this.a=d},
bPj:function bPj(d){this.a=d},
bPb:function bPb(d){this.a=d}},D,G,H
A=c[0]
C=c[2]
E=c[198]
F=c[406]
B=a.updateHolder(c[83],B)
D=c[259]
G=c[120]
H=c[249]
B.NA.prototype={
R(){return new B.aDQ()}}
B.aDQ.prototype={
I2(d,e){return this.bea(d,e)},
bea(d,e){var x=0,w=A.m(y.v),v=1,u=[],t=this,s,r,q,p
var $async$I2=A.i(function(f,g){if(f===1){u.push(g)
x=v}for(;;)switch(x){case 0:t.n(new B.bP9(t))
v=3
x=6
return A.d(d.$0(),$async$I2)
case 6:r=t.c
if(r!=null)A.am(r,!1).an(e)
v=1
x=5
break
case 3:v=2
p=u.pop()
s=A.ad(p)
if(t.c!=null)t.n(new B.bPa(t,s))
x=5
break
case 2:x=1
break
case 5:return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$I2,w)},
aji(d,e,f,g,h,i){var x=null,w=f?x:E.jw,v=A.w(C.H,A.aX(g,e.l(0,C.y)?C.ca:e,x,x,20),C.r,x,x,C.fZ,x,44,x,x,x,x,44),u=y.u,t=A.a([A.f(d,x,x,x,x,A.aI(x,x,e,x,x,x,x,x,x,x,x,16,x,x,C.F,x,x,!0,x,x,x,x,x,x,x,x),x,x)],u)
t.push(A.f(i,x,x,x,x,C.L,x,x))
return A.aF(A.w(x,A.D(A.a([v,C.ag,A.W(A.v(t,C.G,C.h,C.I),1),C.fF],u),C.u,C.h,C.k,0,x),C.r,x,C.iG,new A.Q(x,x,w,x,x,x,C.z),x,x,x,C.cp,x,x,x),h,x)},
ajh(d,e,f,g,h){return this.aji(d,C.y,e,f,g,h)},
aXf(d,e,f,g,h){return this.aji(d,e,!1,f,g,h)},
t(d){var x,w,v,u,t=this,s=null,r=y.u,q=A.a([A.f(t.a.d,1,C.R,s,s,C.aZ,s,s)],r),p=t.a.f
if(p!=null)q.push(A.f(p,s,s,s,s,C.L,s,s))
q.push(C.M)
if(!t.d){p=A.a([],r)
for(x=0;w=t.a.r,v=w.length,x<v;++x){w=w[x]
v=t.e?s:new B.bPf(d,x)
p.push(t.ajh(w.b,x===0,w.a,v,w.c))}w=t.e?s:new B.bPg(t)
p.push(t.ajh("Arquivar evento",v===0,C.DH,w,"Sai das tuas listas. Os convidados continuam a v\xea-lo."))
if(t.a.e)p.push(t.aXf("Apagar evento",C.bN,C.qq,t.e?s:new B.bPh(t),"Deixa de aparecer a todos. Podes restaur\xe1-lo."))
C.e.p(q,p)}else{p=A.f("Apagar \xab"+t.a.d+"\xbb? Deixa de aparecer a ti, aos convidados e no Descobrir. Fica nas Defini\xe7\xf5es, de onde o podes restaurar.",s,s,s,s,F.Ia,s,s)
w=t.e?s:new B.bPi(t)
w=A.W(new A.ak(A.h0(C.cS,w,A.fP(s,s,s,s,s,s,s,s,s,C.y,s,C.dk,s,s,C.ae,C.b6,s,s,s,s)),s),1)
v=t.e?s:new B.bPj(t)
u=A.c5(C.Y,s,s,C.t,C.dk,s,C.ae,s,s,s)
C.e.p(q,A.a([p,C.a0,A.D(A.a([w,C.ab,A.W(new A.ak(A.bx(t.e?C.l_:D.cdJ,v,u),s),1)],r),C.u,C.h,C.k,0,s)],r))}p=t.f
if(p!=null)C.e.p(q,A.a([C.V,A.f(p,s,s,s,s,C.mJ,s,s)],r))
return new A.N(H.nA,A.v(q,C.E,C.h,C.I),s)}}
var z=a.updateTypes(["NA(K)"])
B.cNA.prototype={
$1(d){var x=this
return new B.NA(x.a,x.b,x.c,x.d,x.e,null)},
$S:z+0}
B.bP9.prototype={
$0(){var x=this.a
x.e=!0
x.f=null},
$S:0}
B.bPa.prototype={
$0(){var x=this.a
x.e=!1
x.f=G.d96(this.b)},
$S:0}
B.bPf.prototype={
$0(){return A.am(this.a,!1).an("extra:"+this.b)},
$S:0}
B.bPg.prototype={
$0(){var x=this.a
return x.I2(new B.bPe(x),"archived")},
$S:0}
B.bPe.prototype={
$0(){var x=this.a.a.c,w=$.P().b
w===$&&A.b()
return w.aB("set_event_archived",A.T(["p_wedding",x,"p_archived",!0],y.w,y.b),y.v)},
$S:1}
B.bPh.prototype={
$0(){var x=this.a
return x.n(new B.bPd(x))},
$S:0}
B.bPd.prototype={
$0(){return this.a.d=!0},
$S:0}
B.bPi.prototype={
$0(){var x=this.a
return x.n(new B.bPc(x))},
$S:0}
B.bPc.prototype={
$0(){return this.a.d=!1},
$S:0}
B.bPj.prototype={
$0(){var x=this.a
return x.I2(new B.bPb(x),"deleted")},
$S:0}
B.bPb.prototype={
$0(){var x=this.a.a.c,w=$.P().b
w===$&&A.b()
return w.aB("delete_event",A.T(["p_wedding",x],y.w,y.b),y.v)},
$S:1};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.cNA,A.bA)
x(B.NA,A.G)
x(B.aDQ,A.a0)
w(A.bW,[B.bP9,B.bPa,B.bPf,B.bPg,B.bPe,B.bPh,B.bPd,B.bPi,B.bPc,B.bPj,B.bPb])})()
A.bH(b.typeUniverse,JSON.parse('{"NA":{"G":[],"e":[]},"aDQ":{"a0":["NA"]}}'))
var y={e:A.A("cF"),l:A.A("na"),u:A.A("q<e>"),w:A.A("c"),q:A.A("dh"),b:A.A("@"),v:A.A("~")};(function constants(){var x=a.makeConstList
D.byV=x([],A.A("q<D1>"))
D.aa1=new A.M(!0,C.y,null,null,null,null,22,C.F,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cdJ=new A.B("Apagar",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["PbX6Yy6ET2p6gVspMPCeFpJmo6I="]=a.current})($__dart_deferred_initializers__);