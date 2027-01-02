((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,K,L,E,F,H,M,N,O,P,Q,I,R,A={
e7y(d){var x=B.dB(new B.eA(new B.a3(P.Zi,new A.d0G(d),y.A),new A.d0H(),y.U))
return x},
d0G:function d0G(d){this.a=d},
d0H:function d0H(){},
dXC(){return new A.adB(null)},
aWU:function aWU(d,e){this.a=d
this.b=e},
adB:function adB(d){this.a=d},
aWT:function aWT(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cT7:function cT7(d){this.a=d},
cSW:function cSW(){},
cSX:function cSX(){},
cSY:function cSY(){},
cT6:function cT6(){},
cSZ:function cSZ(d,e){this.a=d
this.b=e},
cT_:function cT_(d){this.a=d},
cSV:function cSV(d){this.a=d},
cT0:function cT0(d){this.a=d},
cSU:function cSU(d){this.a=d},
cT1:function cT1(d,e){this.a=d
this.b=e},
cT2:function cT2(){},
cT3:function cT3(){},
cT4:function cT4(d,e){this.a=d
this.b=e},
cT5:function cT5(d,e){this.a=d
this.b=e},
cST:function cST(){},
aPR:function aPR(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Rn:function Rn(d){this.a=d},
aPS:function aPS(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
coI:function coI(d){this.a=d},
coH:function coH(d,e){this.a=d
this.b=e},
coJ:function coJ(d){this.a=d},
coG:function coG(d,e){this.a=d
this.b=e},
coK:function coK(d,e){this.a=d
this.b=e},
coF:function coF(d){this.a=d},
ak5:function ak5(d){this.a=d},
cyo:function cyo(){},
cyp:function cyp(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cyn:function cyn(d){this.a=d},
e2N(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.e7y(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dAw(d,e,f){var x,w=B.de(e,0,null)
if(w.gdq(w)==="/partners"){x=w.gdU().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ac(d).af("/partners",new Q.Cm(x,!1),y.X)
return}B.ac(d).af(e,null,y.X)},
SN(d,e,f){return A.eaI(d,e,f)},
eaI(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$SN=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.X(0,$.vR().gaZ(),y.I)
if(!f.ax)j.PS(f.a)
q=f.r
x=q==="parceiros"&&C.f.aL(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.X(0,$.cL(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.b1m(s,p),$async$SN)
case 11:r=h
if(d.e!=null){p=r.a
B.ac(d).af("/chat/"+p,r,y.X)}x=1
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
return B.d(B.rb(d,e,p,null,null,null),$async$SN)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.X(0,$.dLb().gbS(),y.e),$async$SN)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.e2N(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.abY||l==null?18:19
break
case 18:x=20
return B.d(B.bB(null,new A.d5g(f,l),!1,d,!0,!1,null,y.N),$async$SN)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.Gu(f.a),$async$SN)
case 24:if(d.e!=null)d.S(y.q).f.a2(B.c3(null,null,null,null,null,C.y,null,B.f('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.W,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dAw(d,l,m)
case 22:x=1
break
case 19:if(q===C.abX)j.Zc(f.a)
A.dAw(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$SN,w)},
deu:function deu(){},
d5g:function d5g(d,e){this.a=d
this.b=e},
d5d:function d5d(d){this.a=d},
d5e:function d5e(d){this.a=d},
d5f:function d5f(d){this.a=d},
b1m(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$b1m=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.O().b
p===$&&B.b()
x=3
return B.d(p.R("proposals").aj(0,"partner_id, partner_profiles(business_name, cover_photo_url)").T("id",e).e5(0),$async$b1m)
case 3:u=g
p=J.a7(u)
t=B.a0(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.oN(d,t),$async$b1m)
case 4:r=g
p=s==null
q=B.y(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eO(r,q,t,B.y(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.ir)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$b1m,w)}},D
J=c[1]
B=c[0]
C=c[2]
G=c[181]
K=c[282]
L=c[196]
E=c[174]
F=c[199]
H=c[180]
M=c[384]
N=c[136]
O=c[126]
P=c[297]
Q=c[155]
I=c[93]
R=c[270]
A=a.updateHolder(c[54],A)
D=c[465]
A.aWU.prototype={
J(){return"_TasksTab."+this.b}}
A.adB.prototype={
P(){return new A.aWT(D.BP)}}
A.aWT.prototype={
ac(){this.an()
B.jF(new A.cT7(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gN().E($.vR(),y.z),e=B.W(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a3<1>")
C.e.n(e,new B.a3(d,new A.cSW(),a1))
C.e.c9(e,new A.cSX())
x=f.b
w=x.length+new B.a3(d,new A.cSY(),a1).gA(0)
v=w+e.length
u=new A.cT6()
t=y.p
s=B.a([new B.uw(new A.cSZ(h,a2),"Nova tarefa",g)],t)
r=h.w
r=F.Gh(B.a([new F.iq("Por fazer",r===D.BP,w,new A.cT_(h),g),new F.iq("Feito",r===D.afD,e.length,new A.cT0(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.qo(s,g),D.aKZ,r,B.Wc(g,g,"O vosso plano",C.n5,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.BP){e=B.a([D.cx9,D.aKB],t)
if(x.length===0)e.push(D.aKr)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.G)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.abZ?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.C(C.e.gI(C.f.eK(k,B.aW("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.Z(k,", ")
i=n.ax?g:D.aKN
s.push(new B.kq(D.aKp,n.e,k,i,!0,new A.cT1(h,n),!1,g))}e.push(B.hr(s,0))}e.push(D.aKA)
e.push(D.bP6)
x=B.a([],t)
if(!new B.a3(d,new A.cT2(),a1).gU(0).p())x.push(D.aKs)
else for(d=C.e.gU(d),a0=new B.eQ(d,new A.cT3(),a0.i("eQ<1>"));a0.p();){a1=d.gB(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.o(u.$1(s))
x.push(new B.kq(new I.MD(!1,!1,new A.cT4(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.hr(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aKx)
else for(o=0;o<e.length;e.length===a0||(0,B.G)(e),++o){n=e[o]
d.push(new B.kq(R.S6,n.e,new A.cT5(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aKz,B.hr(d,0)],t))}return B.cx(g,C.cI,B.jI(D.c0u,40,q,g,!0,!1),!0,g)},
Nd(d,e){return this.bsa(d,e)},
bsa(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$Nd=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bB(null,new A.cST(),!1,d,!0,!0,null,y.g),$async$Nd)
case 3:q=g
if(q==null){x=1
break}u=e.X(0,$.vR().gaZ(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.OE(q.d,s,r,t),$async$Nd)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Nd,w)}}
A.aPR.prototype={}
A.Rn.prototype={
P(){var x=$.ae()
return new A.aPS(new B.aO(C.aw,x),new B.aO(C.aw,x))}}
A.aPS.prototype={
q(){var x=this.d,w=$.ae()
x.a_$=w
x.W$=0
x=this.e
x.a_$=w
x.W$=0
this.a8()},
t(d){var x=this,w=null,v=B.aK(d,w,y.w).w
return B.e8(B.x(B.a([B.f("Nova tarefa",w,w,w,w,B.aG(d).ok.r,w,w),C.Z,H.AW(x.d,x.w,"T\xedtulo"),C.R,H.AW(x.e,w,"Descri\xe7\xe3o (opcional)"),C.R,N.dqC("Prazo (opcional)",new A.coI(x),x.f),C.aB,new O.a4z(x.r,new A.coJ(x),w),C.Z,new B.fO("Adicionar",new A.coK(x,d),!1,w)],y.p),C.C,C.h,C.I),C.y,w,w,new B.Z(20,20,20,v.f.d+20),w,C.ax)}}
A.ak5.prototype={
Nq(d,e,f,g){return this.biN(0,e,f,g)},
biN(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$Nq=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)G.deM(g.a)
x=3
return B.d(f.X(0,$.rj().$1(g.a).gbS(),y.B),$async$Nq)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(L.X8(e,u,!1),$async$Nq)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Nq,w)},
b8(d,e){var x,w,v,u,t,s=null,r=y.T,q=e.E(B.cG($.cL(),new A.cyo(),y.v,r),r)
r=e.E($.dfN().$1(new B.a0T(s,4,q)),y.F)
x=r.gu(r)
if(x==null||J.dr(x))return C.ad
r=B.a([],y.G)
for(w=J.bO(x),v=w.gU(x),u=y.D;v.p();){t=v.gB(v)
t=e.E($.rj().$1(t.a),u)
t=t.gu(t)
if(t!=null)r.push(t)}v=B.aM(y.N)
for(w=w.gU(x);w.p();){u=w.gB(w)
if(u.f)v.D(0,u.a)}return new B.I(C.Ee,B.x(B.a([D.bOA,D.bOB,G.dix(K.z8,s,v,s,new A.cyp(this,d,e,x),r,C.v)],y.p),C.C,C.h,C.i),s)}}
var z=a.updateTypes(["Rn(N)","C(oe)"])
A.d0G.prototype={
$1(d){return d.a===this.a},
$S:101}
A.d0H.prototype={
$1(d){return d.b},
$S:1630}
A.cT7.prototype={
$0(){return this.a.gN().X(0,$.vR().gaZ(),y.I).mj()},
$S:1}
A.cSW.prototype={
$1(d){return d.x===C.Kh},
$S:115}
A.cSX.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bn(0,x==null?d.ch:x)},
$S:472}
A.cSY.prototype={
$1(d){return d.x===C.m1},
$S:115}
A.cT6.prototype={
$1(d){return C.f.aJ(C.k.k(B.au(d)),2,"0")+"/"+C.f.aJ(C.k.k(B.aj(d)),2,"0")},
$S:136}
A.cSZ.prototype={
$0(){var x=this.a
return x.Nd(this.b,x.gN())},
$S:0}
A.cT_.prototype={
$0(){var x=this.a
return x.m(new A.cSV(x))},
$S:0}
A.cSV.prototype={
$0(){return this.a.w=D.BP},
$S:0}
A.cT0.prototype={
$0(){var x=this.a
return x.m(new A.cSU(x))},
$S:0}
A.cSU.prototype={
$0(){return this.a.w=D.afD},
$S:0}
A.cT1.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.SN(w,x.gN(),this.b)},
$S:0}
A.cT2.prototype={
$1(d){return d.x===C.m1},
$S:115}
A.cT3.prototype={
$1(d){return d.x===C.m1},
$S:115}
A.cT4.prototype={
$0(){return this.a.gN().X(0,$.vR().gaZ(),y.I).Gu(this.b.a)},
$S:0}
A.cT5.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.o(this.b.$1(v))},
$S:18}
A.cST.prototype={
$1(d){return D.cwV},
$S:z+0}
A.coI.prototype={
$1(d){var x=this.a
return x.m(new A.coH(x,d))},
$S:499}
A.coH.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.coJ.prototype={
$1(d){var x=this.a
return x.m(new A.coG(x,d))},
$S:96}
A.coG.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.coK.prototype={
$0(){var x,w,v,u=this.a
u.m(new A.coF(u))
if(u.w!=null)return
x=B.ag(this.b,!1)
w=C.f.C(u.d.a.a)
v=C.f.C(u.e.a.a)
if(v.length===0)v=null
x.ag(new A.aPR(w,v,u.f,u.r))},
$S:0}
A.coF.prototype={
$0(){var x=this.a
x.w=C.f.C(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cyo.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:47}
A.cyp.prototype={
$1(d){var x=this
return x.a.Nq(0,x.b,x.c,J.dgh(x.d,new A.cyn(d)))},
$S:291}
A.cyn.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
A.deu.prototype={
$1(d){return this.aNg(d)},
aNg(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&B.b()
x=7
return B.d(p.R("task_templates").cj(0),$async$$1)
case 7:s=f
r=B.J(y.N,y.c)
for(p=J.ab(s),o=y.P;p.p();){q=p.gB(p)
J.b6(r,B.a0(J.i(o.a(q),"id")),B.dXB(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bKI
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
A.d5g.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.f(w.e,x,x,x,x,C.ad1,x,x)],v)
w=w.f
if(C.f.C(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.O,B.f(C.f.C(w),x,x,x,x,D.ccb,x,x)],v))}u.push(C.bs)
u.push(new B.aq(B.FD(D.aGX,D.coU,new A.d5d(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.O,new B.aq(B.fG(M.adt,new A.d5e(d),x),x)],v))
u.push(C.am)
u.push(new B.aq(B.d2(C.nK,x,x,new A.d5f(d),x,x),x))
return B.bN(!0,new B.I(C.PO,B.x(u,C.C,C.h,C.I),x),x,C.a4,!0)},
$S:31}
A.d5d.prototype={
$0(){return B.ag(this.a,!1).ag("done")},
$S:0}
A.d5e.prototype={
$0(){return B.ag(this.a,!1).ag("open")},
$S:0}
A.d5f.prototype={
$0(){return B.ag(this.a,!1).bf()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bs,[A.d0G,A.d0H,A.cSW,A.cSY,A.cT6,A.cT2,A.cT3,A.cST,A.coI,A.coJ,A.cyo,A.cyp,A.cyn,A.deu,A.d5g])
w(A.aWU,B.fe)
w(A.adB,B.dG)
w(A.aWT,B.dA)
x(B.bM,[A.cT7,A.cSZ,A.cT_,A.cSV,A.cT0,A.cSU,A.cT1,A.cT4,A.cT5,A.coH,A.coG,A.coK,A.coF,A.d5d,A.d5e,A.d5f])
w(A.cSX,B.ci)
w(A.aPR,B.P)
w(A.Rn,B.K)
w(A.aPS,B.a1)
w(A.ak5,B.ev)})()
B.bt(b.typeUniverse,JSON.parse('{"adB":{"K":[],"e":[],"h":[]},"Rn":{"K":[],"e":[],"h":[]},"aWT":{"a1":["adB"]},"aPS":{"a1":["Rn"]},"ak5":{"K":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=B.B
return{F:x("ar<q<oe>?>"),D:x("ar<dy?>"),R:x("eO"),v:x("eU"),Z:x("qb"),e:x("E<a2<c,De>>"),B:x("E<dy?>"),E:x("p<iq>"),G:x("p<dy>"),s:x("p<c>"),p:x("p<e>"),r:x("a2<c,De>"),P:x("a2<c,@>"),U:x("eA<+(c,c),c>"),w:x("dw"),N:x("c"),I:x("qM"),z:x("Dd"),c:x("De"),A:x("a3<+(c,c)>"),g:x("aPR"),q:x("dh"),h:x("a2<c,@>?"),X:x("P?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aGX=new B.b0(C.cz,null,null,null,null,null)
D.aKp=new I.MD(!1,!1,null,null)
D.aKw=new B.kq(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bhb=x([D.aKw],y.p)
D.aKr=new B.Wb(D.bhb,0,null)
D.aKs=new B.kq(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aKx=new B.kq(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aKz=new E.Gi("Feito",null)
D.aKA=new E.Gi("As vossas tarefas",null)
D.aKB=new E.Gi("Pr\xf3ximas tarefas",null)
D.aKN=new B.eX("Nova",C.eq,null)
D.aKZ=new B.k6("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bKI=new B.cc(C.cL,[],B.B("cc<c,De>"))
D.bOA=new B.I(C.bt,C.add,null)
D.awj=new B.Z(20,2,20,10)
D.cf_=new B.A("Com base no que tens procurado.",null,C.G,null,null,null,null,null,null,null)
D.bOB=new B.I(D.awj,D.cf_,null)
D.cjE=new B.A("Criadas por voc\xeas, sem limite.",null,C.G,null,null,null,null,null,null,null)
D.bP6=new B.I(C.kf,D.cjE,null)
D.csw=B.ch("ak5")
D.c0u=new B.fE([D.csw],B.B("fE<l3>"))
D.ccb=new B.Q(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.coU=new B.A("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cwV=new A.Rn(null)
D.cx9=new A.ak5(null)
D.BP=new A.aWU(0,"todo")
D.afD=new A.aWU(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eqt","dLb",()=>B.dW(new A.deu(),null,!1,null,null,y.r))})()};
(a=>{a["MOBrv1DpmdqYtM0j/BsWSkP+51g="]=a.current})($__dart_deferred_initializers__);