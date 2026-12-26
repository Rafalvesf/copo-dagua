((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,E,F,B={
amt(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$amt=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=d.O(y.q).f
x=3
return A.d(A.bO(null,new B.cWL(f,i,h,j,g),!1,d,!0,!1,null,y.w),$async$amt)
case 3:r=l
if(r==null){x=1
break}if(C.f.b0(r,"extra:")){g[A.dg(C.f.bE(r,6),null)].d.$0()
x=1
break}u=e.a_(0,$.bf(),y.e).b
t=u==null?null:u.a
x=t!=null?4:5
break
case 4:x=6
return A.d(e.a_(0,$.cB().gb1(),y.l).c0(0,t),$async$amt)
case 6:case 5:e.aj($.cYZ())
s.a3(A.c0(null,null,null,null,null,C.x,null,A.h(r==="archived"?"Evento arquivado. Est\xe1 em Defini\xe7\xf5es \u2192 Eventos arquivados e apagados.":"Evento apagado. Podes restaur\xe1-lo em Defini\xe7\xf5es \u2192 Eventos arquivados e apagados.",null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)}})
return A.m($async$amt,w)},
cWL:function cWL(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
OP:function OP(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aHD:function aHD(){var _=this
_.e=_.d=!1
_.c=_.a=_.f=null},
bWK:function bWK(d){this.a=d},
bWL:function bWL(d,e){this.a=d
this.b=e},
bWQ:function bWQ(d,e){this.a=d
this.b=e},
bWR:function bWR(d){this.a=d},
bWP:function bWP(d){this.a=d},
bWS:function bWS(d){this.a=d},
bWO:function bWO(d){this.a=d},
bWT:function bWT(d){this.a=d},
bWN:function bWN(d){this.a=d},
bWU:function bWU(d){this.a=d},
bWM:function bWM(d){this.a=d}},D,G,H
A=c[0]
C=c[2]
E=c[198]
F=c[408]
B=a.updateHolder(c[83],B)
D=c[261]
G=c[120]
H=c[252]
B.OP.prototype={
P(){return new B.aHD()},
gaq(d){return this.d}}
B.aHD.prototype={
J3(d,e){return this.bi0(d,e)},
bi0(d,e){var x=0,w=A.n(y.v),v=1,u=[],t=this,s,r,q,p
var $async$J3=A.j(function(f,g){if(f===1){u.push(g)
x=v}for(;;)switch(x){case 0:t.p(new B.bWK(t))
v=3
x=6
return A.d(d.$0(),$async$J3)
case 6:r=t.c
if(r!=null)A.an(r,!1).an(e)
v=1
x=5
break
case 3:v=2
p=u.pop()
s=A.a9(p)
if(t.c!=null)t.p(new B.bWL(t,s))
x=5
break
case 2:x=1
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$J3,w)},
alo(d,e,f,g,h,i){var x=null,w=f?x:E.ib,v=A.y(C.H,A.b1(g,e.l(0,C.y)?C.c8:e,x,x,20),C.q,x,x,C.h5,x,44,x,x,x,x,44),u=y.u,t=A.a([A.h(d,x,x,x,x,A.aL(x,x,e,x,x,x,x,x,x,x,x,16,x,x,C.F,x,x,!0,x,x,x,x,x,x,x,x),x,x)],u)
t.push(A.h(i,x,x,x,x,C.K,x,x))
return A.aF(A.y(x,A.H(A.a([v,C.ae,A.Z(A.w(t,C.G,C.h,C.I),1),C.fr],u),C.u,C.h,C.k,0,x),C.q,x,C.iO,new A.S(x,x,w,x,x,x,C.z),x,x,x,C.ck,x,x,x),h,x)},
aln(d,e,f,g,h){return this.alo(d,C.y,e,f,g,h)},
b_r(d,e,f,g,h){return this.alo(d,e,!1,f,g,h)},
t(d){var x,w,v,u,t=this,s=null,r=y.u,q=A.a([A.h(t.a.d,1,C.P,s,s,C.b2,s,s)],r),p=t.a.f
if(p!=null)q.push(A.h(p,s,s,s,s,C.K,s,s))
q.push(C.M)
if(!t.d){p=A.a([],r)
for(x=0;w=t.a.r,v=w.length,x<v;++x){w=w[x]
v=t.e?s:new B.bWQ(d,x)
p.push(t.aln(w.b,x===0,w.a,v,w.c))}w=t.e?s:new B.bWR(t)
p.push(t.aln("Arquivar evento",v===0,C.Ef,w,"Sai das tuas listas. Os convidados continuam a v\xea-lo."))
if(t.a.e)p.push(t.b_r("Apagar evento",C.bQ,C.qM,t.e?s:new B.bWS(t),"Deixa de aparecer a todos. Podes restaur\xe1-lo."))
C.e.n(q,p)}else{p=A.h("Apagar \xab"+t.a.d+"\xbb? Deixa de aparecer a ti, aos convidados e no Descobrir. Fica nas Defini\xe7\xf5es, de onde o podes restaurar.",s,s,s,s,F.zv,s,s)
w=t.e?s:new B.bWT(t)
w=A.Z(new A.ao(A.hc(C.cY,w,A.h0(s,s,s,s,s,s,s,s,s,C.y,s,C.dw,s,s,C.af,C.ba,s,s,s,s)),s),1)
v=t.e?s:new B.bWU(t)
u=A.c8(C.W,s,s,C.t,C.dw,s,C.af,s,s,s)
C.e.n(q,A.a([p,C.Z,A.H(A.a([w,C.a9,A.Z(new A.ao(A.bB(t.e?C.lm:D.cfP,v,u),s),1)],r),C.u,C.h,C.k,0,s)],r))}p=t.f
if(p!=null)C.e.n(q,A.a([C.V,A.h(p,s,s,s,s,C.n2,s,s)],r))
return new A.N(H.nV,A.w(q,C.E,C.h,C.I),s)}}
var z=a.updateTypes(["OP(L)"])
B.cWL.prototype={
$1(d){var x=this
return new B.OP(x.a,x.b,x.c,x.d,x.e,null)},
$S:z+0}
B.bWK.prototype={
$0(){var x=this.a
x.e=!0
x.f=null},
$S:0}
B.bWL.prototype={
$0(){var x=this.a
x.e=!1
x.f=G.djH(this.b)},
$S:0}
B.bWQ.prototype={
$0(){return A.an(this.a,!1).an("extra:"+this.b)},
$S:0}
B.bWR.prototype={
$0(){var x=this.a
return x.J3(new B.bWP(x),"archived")},
$S:0}
B.bWP.prototype={
$0(){var x=this.a.a.c,w=$.Q().b
w===$&&A.b()
return w.aG("set_event_archived",A.R(["p_wedding",x,"p_archived",!0],y.w,y.b),y.v)},
$S:1}
B.bWS.prototype={
$0(){var x=this.a
return x.p(new B.bWO(x))},
$S:0}
B.bWO.prototype={
$0(){return this.a.d=!0},
$S:0}
B.bWT.prototype={
$0(){var x=this.a
return x.p(new B.bWN(x))},
$S:0}
B.bWN.prototype={
$0(){return this.a.d=!1},
$S:0}
B.bWU.prototype={
$0(){var x=this.a
return x.J3(new B.bWM(x),"deleted")},
$S:0}
B.bWM.prototype={
$0(){var x=this.a.a.c,w=$.Q().b
w===$&&A.b()
return w.aG("delete_event",A.R(["p_wedding",x],y.w,y.b),y.v)},
$S:1};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.cWL,A.bE)
x(B.OP,A.J)
x(B.aHD,A.a1)
w(A.bU,[B.bWK,B.bWL,B.bWQ,B.bWR,B.bWP,B.bWS,B.bWO,B.bWT,B.bWN,B.bWU,B.bWM])})()
A.bI(b.typeUniverse,JSON.parse('{"OP":{"J":[],"e":[],"f":[]},"aHD":{"a1":["OP"]}}'))
var y={e:A.C("cH"),l:A.C("nD"),u:A.C("r<e>"),w:A.C("c"),q:A.C("dl"),b:A.C("@"),v:A.C("~")};(function constants(){var x=a.makeConstList
D.bAB=x([],A.C("r<DV>"))
D.aaY=new A.O(!0,C.y,null,null,null,null,22,C.F,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cfP=new A.D("Apagar",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["2/4SVNZ8GfN2BvjOE0NEDFG8Xbw="]=a.current})($__dart_deferred_initializers__);