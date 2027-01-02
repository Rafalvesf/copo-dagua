((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,K,L,E,F,H,M,N,O,P,Q,I,R,A={
e82(d){var x=B.dC(new B.eA(new B.a3(P.Zl,new A.d1c(d),y.A),new A.d1d(),y.U))
return x},
d1c:function d1c(d){this.a=d},
d1d:function d1d(){},
dY7(){return new A.adE(null)},
aX9:function aX9(d,e){this.a=d
this.b=e},
adE:function adE(d){this.a=d},
aX8:function aX8(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cTC:function cTC(d){this.a=d},
cTq:function cTq(){},
cTr:function cTr(){},
cTs:function cTs(){},
cTB:function cTB(){},
cTt:function cTt(d,e){this.a=d
this.b=e},
cTu:function cTu(d){this.a=d},
cTp:function cTp(d){this.a=d},
cTv:function cTv(d){this.a=d},
cTo:function cTo(d){this.a=d},
cTw:function cTw(d,e){this.a=d
this.b=e},
cTx:function cTx(){},
cTy:function cTy(){},
cTz:function cTz(d,e){this.a=d
this.b=e},
cTA:function cTA(d,e){this.a=d
this.b=e},
cTn:function cTn(){},
aQ3:function aQ3(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Rp:function Rp(d){this.a=d},
aQ4:function aQ4(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cp2:function cp2(d){this.a=d},
cp1:function cp1(d,e){this.a=d
this.b=e},
cp3:function cp3(d){this.a=d},
cp0:function cp0(d,e){this.a=d
this.b=e},
cp4:function cp4(d,e){this.a=d
this.b=e},
cp_:function cp_(d){this.a=d},
akb:function akb(d){this.a=d},
cyM:function cyM(){},
cyN:function cyN(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cyL:function cyL(d){this.a=d},
e3h(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.e82(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dB4(d,e,f){var x,w=B.de(e,0,null)
if(w.gdq(w)==="/partners"){x=w.gdU().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ac(d).ag("/partners",new Q.Cn(x,!1),y.X)
return}B.ac(d).ag(e,null,y.X)},
SO(d,e,f){return A.ebc(d,e,f)},
ebc(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$SO=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.V(0,$.vR().gaZ(),y.I)
if(!f.ax)j.PX(f.a)
q=f.r
x=q==="parceiros"&&C.f.aL(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.V(0,$.cG(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.b1C(s,p),$async$SO)
case 11:r=h
if(d.e!=null){p=r.a
B.ac(d).ag("/chat/"+p,r,y.X)}x=1
break
u=2
x=10
break
case 8:u=7
i=t.pop()
x=10
break
case 7:x=2
break
case 10:case 6:case 4:p=f.ay
x=q==="pagamentos"&&p!=null?12:13
break
case 12:x=d.e!=null?14:15
break
case 14:x=16
return B.d(B.ra(d,e,p,null,null,null),$async$SO)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.V(0,$.dLI().gbS(),y.e),$async$SO)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.e3h(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.ac1||l==null?18:19
break
case 18:x=20
return B.d(B.bA(null,new A.d5N(f,l),!1,d,!0,!1,null,y.N),$async$SO)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.Gy(f.a),$async$SO)
case 24:if(d.e!=null)d.S(y.q).f.a2(B.c3(null,null,null,null,null,C.y,null,B.f('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.W,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dB4(d,l,m)
case 22:x=1
break
case 19:if(q===C.ac0)j.Zi(f.a)
A.dB4(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$SO,w)},
df1:function df1(){},
d5N:function d5N(d,e){this.a=d
this.b=e},
d5K:function d5K(d){this.a=d},
d5L:function d5L(d){this.a=d},
d5M:function d5M(d){this.a=d},
b1C(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$b1C=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.O().b
p===$&&B.b()
x=3
return B.d(p.R("proposals").aj(0,"partner_id, partner_profiles(business_name, cover_photo_url)").T("id",e).e6(0),$async$b1C)
case 3:u=g
p=J.a7(u)
t=B.a0(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.oO(d,t),$async$b1C)
case 4:r=g
p=s==null
q=B.y(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eO(r,q,t,B.y(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.iu)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$b1C,w)}},D
J=c[1]
B=c[0]
C=c[2]
G=c[181]
K=c[282]
L=c[196]
E=c[174]
F=c[199]
H=c[180]
M=c[385]
N=c[136]
O=c[126]
P=c[299]
Q=c[155]
I=c[93]
R=c[270]
A=a.updateHolder(c[54],A)
D=c[466]
A.aX9.prototype={
J(){return"_TasksTab."+this.b}}
A.adE.prototype={
P(){return new A.aX8(D.BS)}}
A.aX8.prototype={
ac(){this.an()
B.jF(new A.cTC(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gN().E($.vR(),y.z),e=B.X(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a3<1>")
C.e.n(e,new B.a3(d,new A.cTq(),a1))
C.e.c9(e,new A.cTr())
x=f.b
w=x.length+new B.a3(d,new A.cTs(),a1).gA(0)
v=w+e.length
u=new A.cTB()
t=y.p
s=B.a([new B.uw(new A.cTt(h,a2),"Nova tarefa",g)],t)
r=h.w
r=F.Gh(B.a([new F.ip("Por fazer",r===D.BS,w,new A.cTu(h),g),new F.ip("Feito",r===D.afK,e.length,new A.cTv(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.qp(s,g),D.aL9,r,B.Wf(g,g,"O vosso plano",C.n7,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.BS){e=B.a([D.cxy,D.aKM],t)
if(x.length===0)e.push(D.aKC)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.G)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.ac2?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.C(C.e.gI(C.f.eK(k,B.aW("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.Z(k,", ")
i=n.ax?g:D.aKY
s.push(new B.kt(D.aKA,n.e,k,i,!0,new A.cTw(h,n),!1,g))}e.push(B.hr(s,0))}e.push(D.aKL)
e.push(D.bPm)
x=B.a([],t)
if(!new B.a3(d,new A.cTx(),a1).gU(0).p())x.push(D.aKD)
else for(d=C.e.gU(d),a0=new B.eQ(d,new A.cTy(),a0.i("eQ<1>"));a0.p();){a1=d.gB(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.o(u.$1(s))
x.push(new B.kt(new I.ME(!1,!1,new A.cTz(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.hr(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aKI)
else for(o=0;o<e.length;e.length===a0||(0,B.G)(e),++o){n=e[o]
d.push(new B.kt(R.S9,n.e,new A.cTA(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aKK,B.hr(d,0)],t))}return B.cx(g,C.cJ,B.jI(D.c0L,40,q,g,!0,!1),!0,g)},
Nj(d,e){return this.bsm(d,e)},
bsm(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$Nj=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bA(null,new A.cTn(),!1,d,!0,!0,null,y.g),$async$Nj)
case 3:q=g
if(q==null){x=1
break}u=e.V(0,$.vR().gaZ(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.OJ(q.d,s,r,t),$async$Nj)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Nj,w)}}
A.aQ3.prototype={}
A.Rp.prototype={
P(){var x=$.ae()
return new A.aQ4(new B.aO(C.ax,x),new B.aO(C.ax,x))}}
A.aQ4.prototype={
q(){var x=this.d,w=$.ae()
x.a_$=w
x.X$=0
x=this.e
x.a_$=w
x.X$=0
this.a7()},
t(d){var x=this,w=null,v=B.aK(d,w,y.w).w
return B.e9(B.x(B.a([B.f("Nova tarefa",w,w,w,w,B.aH(d).ok.r,w,w),C.Y,H.AY(x.d,x.w,"T\xedtulo"),C.R,H.AY(x.e,w,"Descri\xe7\xe3o (opcional)"),C.R,N.dr9("Prazo (opcional)",new A.cp2(x),x.f),C.aB,new O.a4C(x.r,new A.cp3(x),w),C.Y,new B.fO("Adicionar",new A.cp4(x,d),!1,w)],y.p),C.C,C.h,C.I),C.y,w,w,new B.Z(20,20,20,v.f.d+20),w,C.aw)}}
A.akb.prototype={
Nw(d,e,f,g){return this.biV(0,e,f,g)},
biV(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$Nw=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)G.dfj(g.a)
x=3
return B.d(f.V(0,$.ri().$1(g.a).gbS(),y.B),$async$Nw)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(L.Xb(e,u,!1),$async$Nw)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Nw,w)},
b7(d,e){var x,w,v,u,t,s=null,r=y.T,q=e.E(B.cI($.cG(),new A.cyM(),y.v,r),r)
r=e.E($.dgk().$1(new B.a0W(s,4,q)),y.F)
x=r.gu(r)
if(x==null||J.dr(x))return C.ae
r=B.a([],y.G)
for(w=J.bO(x),v=w.gU(x),u=y.D;v.p();){t=v.gB(v)
t=e.E($.ri().$1(t.a),u)
t=t.gu(t)
if(t!=null)r.push(t)}v=B.aM(y.N)
for(w=w.gU(x);w.p();){u=w.gB(w)
if(u.f)v.D(0,u.a)}return new B.I(C.Ei,B.x(B.a([D.bOQ,D.bOR,G.dj4(K.zb,s,v,s,new A.cyN(this,d,e,x),r,C.v)],y.p),C.C,C.h,C.i),s)}}
var z=a.updateTypes(["Rp(N)","C(of)"])
A.d1c.prototype={
$1(d){return d.a===this.a},
$S:95}
A.d1d.prototype={
$1(d){return d.b},
$S:1630}
A.cTC.prototype={
$0(){return this.a.gN().V(0,$.vR().gaZ(),y.I).mj()},
$S:1}
A.cTq.prototype={
$1(d){return d.x===C.Ki},
$S:117}
A.cTr.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bn(0,x==null?d.ch:x)},
$S:473}
A.cTs.prototype={
$1(d){return d.x===C.m2},
$S:117}
A.cTB.prototype={
$1(d){return C.f.aI(C.k.k(B.at(d)),2,"0")+"/"+C.f.aI(C.k.k(B.ag(d)),2,"0")},
$S:134}
A.cTt.prototype={
$0(){var x=this.a
return x.Nj(this.b,x.gN())},
$S:0}
A.cTu.prototype={
$0(){var x=this.a
return x.m(new A.cTp(x))},
$S:0}
A.cTp.prototype={
$0(){return this.a.w=D.BS},
$S:0}
A.cTv.prototype={
$0(){var x=this.a
return x.m(new A.cTo(x))},
$S:0}
A.cTo.prototype={
$0(){return this.a.w=D.afK},
$S:0}
A.cTw.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.SO(w,x.gN(),this.b)},
$S:0}
A.cTx.prototype={
$1(d){return d.x===C.m2},
$S:117}
A.cTy.prototype={
$1(d){return d.x===C.m2},
$S:117}
A.cTz.prototype={
$0(){return this.a.gN().V(0,$.vR().gaZ(),y.I).Gy(this.b.a)},
$S:0}
A.cTA.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.o(this.b.$1(v))},
$S:18}
A.cTn.prototype={
$1(d){return D.cxj},
$S:z+0}
A.cp2.prototype={
$1(d){var x=this.a
return x.m(new A.cp1(x,d))},
$S:499}
A.cp1.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cp3.prototype={
$1(d){var x=this.a
return x.m(new A.cp0(x,d))},
$S:97}
A.cp0.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cp4.prototype={
$0(){var x,w,v,u=this.a
u.m(new A.cp_(u))
if(u.w!=null)return
x=B.ah(this.b,!1)
w=C.f.C(u.d.a.a)
v=C.f.C(u.e.a.a)
if(v.length===0)v=null
x.af(new A.aQ3(w,v,u.f,u.r))},
$S:0}
A.cp_.prototype={
$0(){var x=this.a
x.w=C.f.C(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cyM.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:48}
A.cyN.prototype={
$1(d){var x=this
return x.a.Nw(0,x.b,x.c,J.dgO(x.d,new A.cyL(d)))},
$S:291}
A.cyL.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
A.df1.prototype={
$1(d){return this.aNn(d)},
aNn(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&B.b()
x=7
return B.d(p.R("task_templates").ck(0),$async$$1)
case 7:s=f
r=B.J(y.N,y.c)
for(p=J.ab(s),o=y.P;p.p();){q=p.gB(p)
J.b7(r,B.a0(J.i(o.a(q),"id")),B.dY6(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bKX
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1631}
A.d5N.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.f(w.e,x,x,x,x,C.ad5,x,x)],v)
w=w.f
if(C.f.C(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.N,B.f(C.f.C(w),x,x,x,x,D.ccv,x,x)],v))}u.push(C.bs)
u.push(new B.aq(B.FD(D.aH8,D.cpe,new A.d5K(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.N,new B.aq(B.fG(M.ady,new A.d5L(d),x),x)],v))
u.push(C.am)
u.push(new B.aq(B.d2(C.nN,x,x,new A.d5M(d),x,x),x))
return B.bM(!0,new B.I(C.PR,B.x(u,C.C,C.h,C.I),x),x,C.a4,!0)},
$S:32}
A.d5K.prototype={
$0(){return B.ah(this.a,!1).af("done")},
$S:0}
A.d5L.prototype={
$0(){return B.ah(this.a,!1).af("open")},
$S:0}
A.d5M.prototype={
$0(){return B.ah(this.a,!1).bg()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bs,[A.d1c,A.d1d,A.cTq,A.cTs,A.cTB,A.cTx,A.cTy,A.cTn,A.cp2,A.cp3,A.cyM,A.cyN,A.cyL,A.df1,A.d5N])
w(A.aX9,B.fe)
w(A.adE,B.dG)
w(A.aX8,B.dB)
x(B.bN,[A.cTC,A.cTt,A.cTu,A.cTp,A.cTv,A.cTo,A.cTw,A.cTz,A.cTA,A.cp1,A.cp0,A.cp4,A.cp_,A.d5K,A.d5L,A.d5M])
w(A.cTr,B.ci)
w(A.aQ3,B.P)
w(A.Rp,B.K)
w(A.aQ4,B.a1)
w(A.akb,B.ev)})()
B.bt(b.typeUniverse,JSON.parse('{"adE":{"K":[],"e":[],"h":[]},"Rp":{"K":[],"e":[],"h":[]},"aX8":{"a1":["adE"]},"aQ4":{"a1":["Rp"]},"akb":{"K":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=B.B
return{F:x("as<q<of>?>"),D:x("as<dz?>"),R:x("eO"),v:x("eU"),Z:x("qc"),e:x("E<a2<c,Df>>"),B:x("E<dz?>"),E:x("p<ip>"),G:x("p<dz>"),s:x("p<c>"),p:x("p<e>"),r:x("a2<c,Df>"),P:x("a2<c,@>"),U:x("eA<+(c,c),c>"),w:x("dv"),N:x("c"),I:x("qM"),z:x("De"),c:x("Df"),A:x("a3<+(c,c)>"),g:x("aQ3"),q:x("dh"),h:x("a2<c,@>?"),X:x("P?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aH8=new B.b0(C.cy,null,null,null,null,null)
D.aKA=new I.ME(!1,!1,null,null)
D.aKH=new B.kt(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bho=x([D.aKH],y.p)
D.aKC=new B.We(D.bho,0,null)
D.aKD=new B.kt(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aKI=new B.kt(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aKK=new E.Gi("Feito",null)
D.aKL=new E.Gi("As vossas tarefas",null)
D.aKM=new E.Gi("Pr\xf3ximas tarefas",null)
D.aKY=new B.eX("Nova",C.et,null)
D.aL9=new B.k6("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bKX=new B.cc(C.cL,[],B.B("cc<c,Df>"))
D.bOQ=new B.I(C.bu,C.adh,null)
D.awt=new B.Z(20,2,20,10)
D.cfj=new B.A("Com base no que tens procurado.",null,C.G,null,null,null,null,null,null,null)
D.bOR=new B.I(D.awt,D.cfj,null)
D.ck_=new B.A("Criadas por voc\xeas, sem limite.",null,C.G,null,null,null,null,null,null,null)
D.bPm=new B.I(C.kj,D.ck_,null)
D.csU=B.ch("akb")
D.c0L=new B.fs([D.csU],B.B("fs<l3>"))
D.ccv=new B.Q(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cpe=new B.A("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cxj=new A.Rp(null)
D.cxy=new A.akb(null)
D.BS=new A.aX9(0,"todo")
D.afK=new A.aX9(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eqY","dLI",()=>B.dW(new A.df1(),null,!1,null,null,y.r))})()};
(a=>{a["b+3UyvFZ2necVGa1Hllis2OIdyI="]=a.current})($__dart_deferred_initializers__);