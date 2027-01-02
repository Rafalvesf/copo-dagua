((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,K,L,E,F,H,M,N,O,P,Q,I,R,A={
e7N(d){var x=B.dI(new B.eA(new B.a3(P.Zl,new A.d11(d),y.A),new A.d12(),y.U))
return x},
d11:function d11(d){this.a=d},
d12:function d12(){},
dXS(){return new A.adC(null)},
aX3:function aX3(d,e){this.a=d
this.b=e},
adC:function adC(d){this.a=d},
aX2:function aX2(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cTr:function cTr(d){this.a=d},
cTf:function cTf(){},
cTg:function cTg(){},
cTh:function cTh(){},
cTq:function cTq(){},
cTi:function cTi(d,e){this.a=d
this.b=e},
cTj:function cTj(d){this.a=d},
cTe:function cTe(d){this.a=d},
cTk:function cTk(d){this.a=d},
cTd:function cTd(d){this.a=d},
cTl:function cTl(d,e){this.a=d
this.b=e},
cTm:function cTm(){},
cTn:function cTn(){},
cTo:function cTo(d,e){this.a=d
this.b=e},
cTp:function cTp(d,e){this.a=d
this.b=e},
cTc:function cTc(){},
aPX:function aPX(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Ro:function Ro(d){this.a=d},
aPY:function aPY(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
coX:function coX(d){this.a=d},
coW:function coW(d,e){this.a=d
this.b=e},
coY:function coY(d){this.a=d},
coV:function coV(d,e){this.a=d
this.b=e},
coZ:function coZ(d,e){this.a=d
this.b=e},
coU:function coU(d){this.a=d},
ak8:function ak8(d){this.a=d},
cyB:function cyB(){},
cyC:function cyC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cyA:function cyA(d){this.a=d},
e31(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.e7N(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dAR(d,e,f){var x,w=B.de(e,0,null)
if(w.gdq(w)==="/partners"){x=w.gdU().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ac(d).ag("/partners",new Q.Cm(x,!1),y.X)
return}B.ac(d).ag(e,null,y.X)},
SM(d,e,f){return A.eaX(d,e,f)},
eaX(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$SM=B.j(function(g,h){if(g===1){t.push(h)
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
return B.d(A.b1w(s,p),$async$SM)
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
return B.d(B.ra(d,e,p,null,null,null),$async$SM)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.V(0,$.dLs().gbS(),y.e),$async$SM)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.e31(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.ac1||l==null?18:19
break
case 18:x=20
return B.d(B.bA(null,new A.d5B(f,l),!1,d,!0,!1,null,y.N),$async$SM)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.Gy(f.a),$async$SM)
case 24:if(d.e!=null)d.S(y.q).f.a2(B.c3(null,null,null,null,null,C.y,null,B.f('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.W,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dAR(d,l,m)
case 22:x=1
break
case 19:if(q===C.ac0)j.Zi(f.a)
A.dAR(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$SM,w)},
deQ:function deQ(){},
d5B:function d5B(d,e){this.a=d
this.b=e},
d5y:function d5y(d){this.a=d},
d5z:function d5z(d){this.a=d},
d5A:function d5A(d){this.a=d},
b1w(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$b1w=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.O().b
p===$&&B.b()
x=3
return B.d(p.R("proposals").aj(0,"partner_id, partner_profiles(business_name, cover_photo_url)").T("id",e).e6(0),$async$b1w)
case 3:u=g
p=J.a7(u)
t=B.a1(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.oO(d,t),$async$b1w)
case 4:r=g
p=s==null
q=B.y(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eN(r,q,t,B.y(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.iu)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$b1w,w)}},D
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
D=c[467]
A.aX3.prototype={
J(){return"_TasksTab."+this.b}}
A.adC.prototype={
P(){return new A.aX2(D.BR)}}
A.aX2.prototype={
ac(){this.an()
B.jF(new A.cTr(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gN().E($.vR(),y.z),e=B.X(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a3<1>")
C.e.n(e,new B.a3(d,new A.cTf(),a1))
C.e.c9(e,new A.cTg())
x=f.b
w=x.length+new B.a3(d,new A.cTh(),a1).gA(0)
v=w+e.length
u=new A.cTq()
t=y.p
s=B.a([new B.uv(new A.cTi(h,a2),"Nova tarefa",g)],t)
r=h.w
r=F.Gg(B.a([new F.ip("Por fazer",r===D.BR,w,new A.cTj(h),g),new F.ip("Feito",r===D.afJ,e.length,new A.cTk(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.qp(s,g),D.aL8,r,B.Wc(g,g,"O vosso plano",C.n6,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.BR){e=B.a([D.cxw,D.aKL],t)
if(x.length===0)e.push(D.aKB)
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
i=n.ax?g:D.aKX
s.push(new B.kt(D.aKz,n.e,k,i,!0,new A.cTl(h,n),!1,g))}e.push(B.hr(s,0))}e.push(D.aKK)
e.push(D.bPl)
x=B.a([],t)
if(!new B.a3(d,new A.cTm(),a1).gU(0).p())x.push(D.aKC)
else for(d=C.e.gU(d),a0=new B.eQ(d,new A.cTn(),a0.i("eQ<1>"));a0.p();){a1=d.gB(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.o(u.$1(s))
x.push(new B.kt(new I.MD(!1,!1,new A.cTo(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.hr(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aKH)
else for(o=0;o<e.length;e.length===a0||(0,B.G)(e),++o){n=e[o]
d.push(new B.kt(R.Sa,n.e,new A.cTp(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aKJ,B.hr(d,0)],t))}return B.cx(g,C.cJ,B.jI(D.c0K,40,q,g,!0,!1),!0,g)},
Nj(d,e){return this.bsl(d,e)},
bsl(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$Nj=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bA(null,new A.cTc(),!1,d,!0,!0,null,y.g),$async$Nj)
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
A.aPX.prototype={}
A.Ro.prototype={
P(){var x=$.ae()
return new A.aPY(new B.aO(C.ax,x),new B.aO(C.ax,x))}}
A.aPY.prototype={
q(){var x=this.d,w=$.ae()
x.a_$=w
x.X$=0
x=this.e
x.a_$=w
x.X$=0
this.a7()},
t(d){var x=this,w=null,v=B.aK(d,w,y.w).w
return B.e9(B.x(B.a([B.f("Nova tarefa",w,w,w,w,B.aH(d).ok.r,w,w),C.Y,H.AX(x.d,x.w,"T\xedtulo"),C.R,H.AX(x.e,w,"Descri\xe7\xe3o (opcional)"),C.R,N.dqW("Prazo (opcional)",new A.coX(x),x.f),C.aB,new O.a4A(x.r,new A.coY(x),w),C.Y,new B.fO("Adicionar",new A.coZ(x,d),!1,w)],y.p),C.C,C.h,C.I),C.y,w,w,new B.Z(20,20,20,v.f.d+20),w,C.aw)}}
A.ak8.prototype={
Nw(d,e,f,g){return this.biU(0,e,f,g)},
biU(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$Nw=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)G.df7(g.a)
x=3
return B.d(f.V(0,$.ri().$1(g.a).gbS(),y.B),$async$Nw)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(L.X8(e,u,!1),$async$Nw)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Nw,w)},
b8(d,e){var x,w,v,u,t,s=null,r=y.T,q=e.E(B.cI($.cG(),new A.cyB(),y.v,r),r)
r=e.E($.dg8().$1(new B.a0T(s,4,q)),y.F)
x=r.gu(r)
if(x==null||J.dq(x))return C.ae
r=B.a([],y.G)
for(w=J.bP(x),v=w.gU(x),u=y.D;v.p();){t=v.gB(v)
t=e.E($.ri().$1(t.a),u)
t=t.gu(t)
if(t!=null)r.push(t)}v=B.aM(y.N)
for(w=w.gU(x);w.p();){u=w.gB(w)
if(u.f)v.D(0,u.a)}return new B.I(C.Eg,B.x(B.a([D.bOP,D.bOQ,G.diT(K.za,s,v,s,new A.cyC(this,d,e,x),r,C.v)],y.p),C.C,C.h,C.i),s)}}
var z=a.updateTypes(["Ro(N)","C(of)"])
A.d11.prototype={
$1(d){return d.a===this.a},
$S:95}
A.d12.prototype={
$1(d){return d.b},
$S:1629}
A.cTr.prototype={
$0(){return this.a.gN().V(0,$.vR().gaZ(),y.I).mj()},
$S:1}
A.cTf.prototype={
$1(d){return d.x===C.Kg},
$S:117}
A.cTg.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bn(0,x==null?d.ch:x)},
$S:473}
A.cTh.prototype={
$1(d){return d.x===C.m1},
$S:117}
A.cTq.prototype={
$1(d){return C.f.aI(C.k.k(B.at(d)),2,"0")+"/"+C.f.aI(C.k.k(B.ag(d)),2,"0")},
$S:134}
A.cTi.prototype={
$0(){var x=this.a
return x.Nj(this.b,x.gN())},
$S:0}
A.cTj.prototype={
$0(){var x=this.a
return x.m(new A.cTe(x))},
$S:0}
A.cTe.prototype={
$0(){return this.a.w=D.BR},
$S:0}
A.cTk.prototype={
$0(){var x=this.a
return x.m(new A.cTd(x))},
$S:0}
A.cTd.prototype={
$0(){return this.a.w=D.afJ},
$S:0}
A.cTl.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.SM(w,x.gN(),this.b)},
$S:0}
A.cTm.prototype={
$1(d){return d.x===C.m1},
$S:117}
A.cTn.prototype={
$1(d){return d.x===C.m1},
$S:117}
A.cTo.prototype={
$0(){return this.a.gN().V(0,$.vR().gaZ(),y.I).Gy(this.b.a)},
$S:0}
A.cTp.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.o(this.b.$1(v))},
$S:18}
A.cTc.prototype={
$1(d){return D.cxh},
$S:z+0}
A.coX.prototype={
$1(d){var x=this.a
return x.m(new A.coW(x,d))},
$S:499}
A.coW.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.coY.prototype={
$1(d){var x=this.a
return x.m(new A.coV(x,d))},
$S:97}
A.coV.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.coZ.prototype={
$0(){var x,w,v,u=this.a
u.m(new A.coU(u))
if(u.w!=null)return
x=B.ah(this.b,!1)
w=C.f.C(u.d.a.a)
v=C.f.C(u.e.a.a)
if(v.length===0)v=null
x.af(new A.aPX(w,v,u.f,u.r))},
$S:0}
A.coU.prototype={
$0(){var x=this.a
x.w=C.f.C(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cyB.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:48}
A.cyC.prototype={
$1(d){var x=this
return x.a.Nw(0,x.b,x.c,J.dgC(x.d,new A.cyA(d)))},
$S:291}
A.cyA.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
A.deQ.prototype={
$1(d){return this.aNm(d)},
aNm(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&B.b()
x=7
return B.d(p.R("task_templates").ck(0),$async$$1)
case 7:s=f
r=B.J(y.N,y.c)
for(p=J.ab(s),o=y.P;p.p();){q=p.gB(p)
J.b6(r,B.a1(J.i(o.a(q),"id")),B.dXR(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bKW
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1630}
A.d5B.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.f(w.e,x,x,x,x,C.ad5,x,x)],v)
w=w.f
if(C.f.C(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.N,B.f(C.f.C(w),x,x,x,x,D.ccu,x,x)],v))}u.push(C.bs)
u.push(new B.aq(B.FC(D.aH7,D.cpc,new A.d5y(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.N,new B.aq(B.fG(M.ady,new A.d5z(d),x),x)],v))
u.push(C.am)
u.push(new B.aq(B.d2(C.nM,x,x,new A.d5A(d),x,x),x))
return B.bM(!0,new B.I(C.PR,B.x(u,C.C,C.h,C.I),x),x,C.a4,!0)},
$S:32}
A.d5y.prototype={
$0(){return B.ah(this.a,!1).af("done")},
$S:0}
A.d5z.prototype={
$0(){return B.ah(this.a,!1).af("open")},
$S:0}
A.d5A.prototype={
$0(){return B.ah(this.a,!1).bg()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bs,[A.d11,A.d12,A.cTf,A.cTh,A.cTq,A.cTm,A.cTn,A.cTc,A.coX,A.coY,A.cyB,A.cyC,A.cyA,A.deQ,A.d5B])
w(A.aX3,B.fd)
w(A.adC,B.dF)
w(A.aX2,B.dB)
x(B.bN,[A.cTr,A.cTi,A.cTj,A.cTe,A.cTk,A.cTd,A.cTl,A.cTo,A.cTp,A.coW,A.coV,A.coZ,A.coU,A.d5y,A.d5z,A.d5A])
w(A.cTg,B.ci)
w(A.aPX,B.P)
w(A.Ro,B.K)
w(A.aPY,B.a0)
w(A.ak8,B.ev)})()
B.bt(b.typeUniverse,JSON.parse('{"adC":{"K":[],"e":[],"h":[]},"Ro":{"K":[],"e":[],"h":[]},"aX2":{"a0":["adC"]},"aPY":{"a0":["Ro"]},"ak8":{"K":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=B.B
return{F:x("as<r<of>?>"),D:x("as<dz?>"),R:x("eN"),v:x("eU"),Z:x("qc"),e:x("E<a2<c,Dd>>"),B:x("E<dz?>"),E:x("p<ip>"),G:x("p<dz>"),s:x("p<c>"),p:x("p<e>"),r:x("a2<c,Dd>"),P:x("a2<c,@>"),U:x("eA<+(c,c),c>"),w:x("dv"),N:x("c"),I:x("qM"),z:x("Dc"),c:x("Dd"),A:x("a3<+(c,c)>"),g:x("aPX"),q:x("dh"),h:x("a2<c,@>?"),X:x("P?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aH7=new B.b0(C.cy,null,null,null,null,null)
D.aKz=new I.MD(!1,!1,null,null)
D.aKG=new B.kt(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bhn=x([D.aKG],y.p)
D.aKB=new B.Wb(D.bhn,0,null)
D.aKC=new B.kt(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aKH=new B.kt(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aKJ=new E.Gh("Feito",null)
D.aKK=new E.Gh("As vossas tarefas",null)
D.aKL=new E.Gh("Pr\xf3ximas tarefas",null)
D.aKX=new B.eX("Nova",C.et,null)
D.aL8=new B.k5("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bKW=new B.cb(C.cL,[],B.B("cb<c,Dd>"))
D.bOP=new B.I(C.bu,C.adh,null)
D.aws=new B.Z(20,2,20,10)
D.cfi=new B.A("Com base no que tens procurado.",null,C.G,null,null,null,null,null,null,null)
D.bOQ=new B.I(D.aws,D.cfi,null)
D.cjZ=new B.A("Criadas por voc\xeas, sem limite.",null,C.G,null,null,null,null,null,null,null)
D.bPl=new B.I(C.kh,D.cjZ,null)
D.csS=B.ch("ak8")
D.c0K=new B.fs([D.csS],B.B("fs<l3>"))
D.ccu=new B.Q(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cpc=new B.A("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cxh=new A.Ro(null)
D.cxw=new A.ak8(null)
D.BR=new A.aX3(0,"todo")
D.afJ=new A.aX3(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eqH","dLs",()=>B.dW(new A.deQ(),null,!1,null,null,y.r))})()};
(a=>{a["pvKCTgEbobDP7C4myscD6B3d1q8="]=a.current})($__dart_deferred_initializers__);