((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,K,L,E,F,H,M,N,O,P,Q,I,R,A={
e7z(d){var x=B.dB(new B.eB(new B.a3(P.Zj,new A.d0I(d),y.A),new A.d0J(),y.U))
return x},
d0I:function d0I(d){this.a=d},
d0J:function d0J(){},
dXD(){return new A.adB(null)},
aWV:function aWV(d,e){this.a=d
this.b=e},
adB:function adB(d){this.a=d},
aWU:function aWU(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cT9:function cT9(d){this.a=d},
cSY:function cSY(){},
cSZ:function cSZ(){},
cT_:function cT_(){},
cT8:function cT8(){},
cT0:function cT0(d,e){this.a=d
this.b=e},
cT1:function cT1(d){this.a=d},
cSX:function cSX(d){this.a=d},
cT2:function cT2(d){this.a=d},
cSW:function cSW(d){this.a=d},
cT3:function cT3(d,e){this.a=d
this.b=e},
cT4:function cT4(){},
cT5:function cT5(){},
cT6:function cT6(d,e){this.a=d
this.b=e},
cT7:function cT7(d,e){this.a=d
this.b=e},
cSV:function cSV(){},
aPS:function aPS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Ro:function Ro(d){this.a=d},
aPT:function aPT(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
coK:function coK(d){this.a=d},
coJ:function coJ(d,e){this.a=d
this.b=e},
coL:function coL(d){this.a=d},
coI:function coI(d,e){this.a=d
this.b=e},
coM:function coM(d,e){this.a=d
this.b=e},
coH:function coH(d){this.a=d},
ak5:function ak5(d){this.a=d},
cyq:function cyq(){},
cyr:function cyr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cyp:function cyp(d){this.a=d},
e2O(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.e7z(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dAx(d,e,f){var x,w=B.de(e,0,null)
if(w.gdq(w)==="/partners"){x=w.gdN().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ac(d).af("/partners",new Q.Cm(x,!1),y.X)
return}B.ac(d).af(e,null,y.X)},
SO(d,e,f){return A.eaJ(d,e,f)},
eaJ(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$SO=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.W(0,$.vR().gaZ(),y.I)
if(!f.ax)j.PS(f.a)
q=f.r
x=q==="parceiros"&&C.f.aL(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.W(0,$.cL(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.b1n(s,p),$async$SO)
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
return B.d(B.rc(d,e,p,null,null,null),$async$SO)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.W(0,$.dLc().gbS(),y.e),$async$SO)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.e2O(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.abZ||l==null?18:19
break
case 18:x=20
return B.d(B.bB(null,new A.d5i(f,l),!1,d,!0,!1,null,y.N),$async$SO)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.Gu(f.a),$async$SO)
case 24:if(d.e!=null)d.S(y.q).f.a2(B.c3(null,null,null,null,null,C.y,null,B.f('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.W,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dAx(d,l,m)
case 22:x=1
break
case 19:if(q===C.abY)j.Zc(f.a)
A.dAx(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$SO,w)},
dew:function dew(){},
d5i:function d5i(d,e){this.a=d
this.b=e},
d5f:function d5f(d){this.a=d},
d5g:function d5g(d){this.a=d},
d5h:function d5h(d){this.a=d},
b1n(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$b1n=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.O().b
p===$&&B.b()
x=3
return B.d(p.R("proposals").aj(0,"partner_id, partner_profiles(business_name, cover_photo_url)").T("id",e).e5(0),$async$b1n)
case 3:u=g
p=J.a7(u)
t=B.a0(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.oM(d,t),$async$b1n)
case 4:r=g
p=s==null
q=B.y(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eO(r,q,t,B.y(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.ir)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$b1n,w)}},D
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
D=c[466]
A.aWV.prototype={
J(){return"_TasksTab."+this.b}}
A.adB.prototype={
P(){return new A.aWU(D.BO)}}
A.aWU.prototype={
ac(){this.an()
B.jF(new A.cT9(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gN().E($.vR(),y.z),e=B.X(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a3<1>")
C.e.n(e,new B.a3(d,new A.cSY(),a1))
C.e.c9(e,new A.cSZ())
x=f.b
w=x.length+new B.a3(d,new A.cT_(),a1).gA(0)
v=w+e.length
u=new A.cT8()
t=y.p
s=B.a([new B.ux(new A.cT0(h,a2),"Nova tarefa",g)],t)
r=h.w
r=F.Gh(B.a([new F.iq("Por fazer",r===D.BO,w,new A.cT1(h),g),new F.iq("Feito",r===D.afE,e.length,new A.cT2(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.qn(s,g),D.aKW,r,B.Wd(g,g,"O vosso plano",C.n4,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.BO){e=B.a([D.cx5,D.aKy],t)
if(x.length===0)e.push(D.aKo)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.G)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.ac_?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.C(C.e.gI(C.f.eK(k,B.aW("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.Z(k,", ")
i=n.ax?g:D.aKK
s.push(new B.kq(D.aKm,n.e,k,i,!0,new A.cT3(h,n),!1,g))}e.push(B.hr(s,0))}e.push(D.aKx)
e.push(D.bP3)
x=B.a([],t)
if(!new B.a3(d,new A.cT4(),a1).gU(0).p())x.push(D.aKp)
else for(d=C.e.gU(d),a0=new B.eQ(d,new A.cT5(),a0.i("eQ<1>"));a0.p();){a1=d.gB(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.o(u.$1(s))
x.push(new B.kq(new I.MD(!1,!1,new A.cT6(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.hr(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aKu)
else for(o=0;o<e.length;e.length===a0||(0,B.G)(e),++o){n=e[o]
d.push(new B.kq(R.S7,n.e,new A.cT7(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aKw,B.hr(d,0)],t))}return B.cx(g,C.cI,B.jI(D.c0r,40,q,g,!0,!1),!0,g)},
Nd(d,e){return this.bsa(d,e)},
bsa(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$Nd=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bB(null,new A.cSV(),!1,d,!0,!0,null,y.g),$async$Nd)
case 3:q=g
if(q==null){x=1
break}u=e.W(0,$.vR().gaZ(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.OE(q.d,s,r,t),$async$Nd)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Nd,w)}}
A.aPS.prototype={}
A.Ro.prototype={
P(){var x=$.ae()
return new A.aPT(new B.aO(C.aw,x),new B.aO(C.aw,x))}}
A.aPT.prototype={
q(){var x=this.d,w=$.ae()
x.a_$=w
x.X$=0
x=this.e
x.a_$=w
x.X$=0
this.a8()},
t(d){var x=this,w=null,v=B.aK(d,w,y.w).w
return B.e8(B.x(B.a([B.f("Nova tarefa",w,w,w,w,B.aG(d).ok.r,w,w),C.Z,H.AW(x.d,x.w,"T\xedtulo"),C.R,H.AW(x.e,w,"Descri\xe7\xe3o (opcional)"),C.R,N.dqD("Prazo (opcional)",new A.coK(x),x.f),C.aB,new O.a4z(x.r,new A.coL(x),w),C.Z,new B.fO("Adicionar",new A.coM(x,d),!1,w)],y.p),C.C,C.h,C.I),C.y,w,w,new B.Z(20,20,20,v.f.d+20),w,C.ax)}}
A.ak5.prototype={
Nq(d,e,f,g){return this.biN(0,e,f,g)},
biN(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$Nq=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)G.deO(g.a)
x=3
return B.d(f.W(0,$.rk().$1(g.a).gbS(),y.B),$async$Nq)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(L.X9(e,u,!1),$async$Nq)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Nq,w)},
b8(d,e){var x,w,v,u,t,s=null,r=y.T,q=e.E(B.cE($.cL(),new A.cyq(),y.v,r),r)
r=e.E($.dfP().$1(new B.a0T(s,4,q)),y.F)
x=r.gu(r)
if(x==null||J.dr(x))return C.ad
r=B.a([],y.G)
for(w=J.bO(x),v=w.gU(x),u=y.D;v.p();){t=v.gB(v)
t=e.E($.rk().$1(t.a),u)
t=t.gu(t)
if(t!=null)r.push(t)}v=B.aM(y.N)
for(w=w.gU(x);w.p();){u=w.gB(w)
if(u.f)v.D(0,u.a)}return new B.I(C.Ed,B.x(B.a([D.bOx,D.bOy,G.diy(K.z7,s,v,s,new A.cyr(this,d,e,x),r,C.v)],y.p),C.C,C.h,C.i),s)}}
var z=a.updateTypes(["Ro(N)","C(oe)"])
A.d0I.prototype={
$1(d){return d.a===this.a},
$S:101}
A.d0J.prototype={
$1(d){return d.b},
$S:1631}
A.cT9.prototype={
$0(){return this.a.gN().W(0,$.vR().gaZ(),y.I).mj()},
$S:1}
A.cSY.prototype={
$1(d){return d.x===C.Kg},
$S:115}
A.cSZ.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bn(0,x==null?d.ch:x)},
$S:472}
A.cT_.prototype={
$1(d){return d.x===C.m0},
$S:115}
A.cT8.prototype={
$1(d){return C.f.aJ(C.k.k(B.au(d)),2,"0")+"/"+C.f.aJ(C.k.k(B.aj(d)),2,"0")},
$S:136}
A.cT0.prototype={
$0(){var x=this.a
return x.Nd(this.b,x.gN())},
$S:0}
A.cT1.prototype={
$0(){var x=this.a
return x.m(new A.cSX(x))},
$S:0}
A.cSX.prototype={
$0(){return this.a.w=D.BO},
$S:0}
A.cT2.prototype={
$0(){var x=this.a
return x.m(new A.cSW(x))},
$S:0}
A.cSW.prototype={
$0(){return this.a.w=D.afE},
$S:0}
A.cT3.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.SO(w,x.gN(),this.b)},
$S:0}
A.cT4.prototype={
$1(d){return d.x===C.m0},
$S:115}
A.cT5.prototype={
$1(d){return d.x===C.m0},
$S:115}
A.cT6.prototype={
$0(){return this.a.gN().W(0,$.vR().gaZ(),y.I).Gu(this.b.a)},
$S:0}
A.cT7.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.o(this.b.$1(v))},
$S:18}
A.cSV.prototype={
$1(d){return D.cwR},
$S:z+0}
A.coK.prototype={
$1(d){var x=this.a
return x.m(new A.coJ(x,d))},
$S:499}
A.coJ.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.coL.prototype={
$1(d){var x=this.a
return x.m(new A.coI(x,d))},
$S:96}
A.coI.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.coM.prototype={
$0(){var x,w,v,u=this.a
u.m(new A.coH(u))
if(u.w!=null)return
x=B.ag(this.b,!1)
w=C.f.C(u.d.a.a)
v=C.f.C(u.e.a.a)
if(v.length===0)v=null
x.ag(new A.aPS(w,v,u.f,u.r))},
$S:0}
A.coH.prototype={
$0(){var x=this.a
x.w=C.f.C(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cyq.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:47}
A.cyr.prototype={
$1(d){var x=this
return x.a.Nq(0,x.b,x.c,J.dgi(x.d,new A.cyp(d)))},
$S:291}
A.cyp.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
A.dew.prototype={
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
J.b6(r,B.a0(J.i(o.a(q),"id")),B.dXC(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bKF
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1632}
A.d5i.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.f(w.e,x,x,x,x,C.ad2,x,x)],v)
w=w.f
if(C.f.C(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.O,B.f(C.f.C(w),x,x,x,x,D.cc7,x,x)],v))}u.push(C.bs)
u.push(new B.aq(B.FD(D.aGU,D.coQ,new A.d5f(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.O,new B.aq(B.fG(M.adu,new A.d5g(d),x),x)],v))
u.push(C.am)
u.push(new B.aq(B.d2(C.nJ,x,x,new A.d5h(d),x,x),x))
return B.bN(!0,new B.I(C.PN,B.x(u,C.C,C.h,C.I),x),x,C.a4,!0)},
$S:31}
A.d5f.prototype={
$0(){return B.ag(this.a,!1).ag("done")},
$S:0}
A.d5g.prototype={
$0(){return B.ag(this.a,!1).ag("open")},
$S:0}
A.d5h.prototype={
$0(){return B.ag(this.a,!1).bf()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bs,[A.d0I,A.d0J,A.cSY,A.cT_,A.cT8,A.cT4,A.cT5,A.cSV,A.coK,A.coL,A.cyq,A.cyr,A.cyp,A.dew,A.d5i])
w(A.aWV,B.fe)
w(A.adB,B.dG)
w(A.aWU,B.dA)
x(B.bM,[A.cT9,A.cT0,A.cT1,A.cSX,A.cT2,A.cSW,A.cT3,A.cT6,A.cT7,A.coJ,A.coI,A.coM,A.coH,A.d5f,A.d5g,A.d5h])
w(A.cSZ,B.ci)
w(A.aPS,B.P)
w(A.Ro,B.K)
w(A.aPT,B.a1)
w(A.ak5,B.ev)})()
B.bt(b.typeUniverse,JSON.parse('{"adB":{"K":[],"e":[],"h":[]},"Ro":{"K":[],"e":[],"h":[]},"aWU":{"a1":["adB"]},"aPT":{"a1":["Ro"]},"ak5":{"K":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=B.B
return{F:x("ar<q<oe>?>"),D:x("ar<dy?>"),R:x("eO"),v:x("eU"),Z:x("qa"),e:x("E<a2<c,De>>"),B:x("E<dy?>"),E:x("p<iq>"),G:x("p<dy>"),s:x("p<c>"),p:x("p<e>"),r:x("a2<c,De>"),P:x("a2<c,@>"),U:x("eB<+(c,c),c>"),w:x("dw"),N:x("c"),I:x("qN"),z:x("Dd"),c:x("De"),A:x("a3<+(c,c)>"),g:x("aPS"),q:x("dh"),h:x("a2<c,@>?"),X:x("P?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aGU=new B.b0(C.cz,null,null,null,null,null)
D.aKm=new I.MD(!1,!1,null,null)
D.aKt=new B.kq(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bh8=x([D.aKt],y.p)
D.aKo=new B.Wc(D.bh8,0,null)
D.aKp=new B.kq(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aKu=new B.kq(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aKw=new E.Gi("Feito",null)
D.aKx=new E.Gi("As vossas tarefas",null)
D.aKy=new E.Gi("Pr\xf3ximas tarefas",null)
D.aKK=new B.eX("Nova",C.es,null)
D.aKW=new B.k6("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bKF=new B.cc(C.cL,[],B.B("cc<c,De>"))
D.bOx=new B.I(C.bt,C.ade,null)
D.awj=new B.Z(20,2,20,10)
D.ceW=new B.A("Com base no que tens procurado.",null,C.G,null,null,null,null,null,null,null)
D.bOy=new B.I(D.awj,D.ceW,null)
D.cjA=new B.A("Criadas por voc\xeas, sem limite.",null,C.G,null,null,null,null,null,null,null)
D.bP3=new B.I(C.kg,D.cjA,null)
D.css=B.ch("ak5")
D.c0r=new B.fE([D.css],B.B("fE<l3>"))
D.cc7=new B.Q(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.coQ=new B.A("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cwR=new A.Ro(null)
D.cx5=new A.ak5(null)
D.BO=new A.aWV(0,"todo")
D.afE=new A.aWV(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"equ","dLc",()=>B.dW(new A.dew(),null,!1,null,null,y.r))})()};
(a=>{a["0ZYAXOEee1lj4bm23I1ROTEAcOI="]=a.current})($__dart_deferred_initializers__);