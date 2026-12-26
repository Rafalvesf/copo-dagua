((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,E,K,G,L,M,N,H,O,A={
dLh(d){var x=B.f2(new B.ez(new B.a7(Q.WW,new A.cJ2(d),y.A),new A.cJ3(),y.U))
return x},
cJ2:function cJ2(d){this.a=d},
cJ3:function cJ3(){},
dAN(){return new A.aaq(null)},
aRg:function aRg(d,e){this.a=d
this.b=e},
aaq:function aaq(d){this.a=d},
aRf:function aRf(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cAU:function cAU(d){this.a=d},
cAI:function cAI(){},
cAJ:function cAJ(){},
cAK:function cAK(){},
cAT:function cAT(){},
cAL:function cAL(d,e){this.a=d
this.b=e},
cAM:function cAM(d){this.a=d},
cAH:function cAH(d){this.a=d},
cAN:function cAN(d){this.a=d},
cAG:function cAG(d){this.a=d},
cAO:function cAO(d,e){this.a=d
this.b=e},
cAP:function cAP(){},
cAQ:function cAQ(){},
cAR:function cAR(d,e){this.a=d
this.b=e},
cAS:function cAS(d,e){this.a=d
this.b=e},
cAF:function cAF(){},
aKw:function aKw(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Pj:function Pj(d){this.a=d},
aKx:function aKx(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
ccE:function ccE(d){this.a=d},
ccD:function ccD(d,e){this.a=d
this.b=e},
ccF:function ccF(d){this.a=d},
ccC:function ccC(d,e){this.a=d
this.b=e},
ccG:function ccG(d,e){this.a=d
this.b=e},
ccB:function ccB(d){this.a=d},
agi:function agi(d){this.a=d},
ckJ:function ckJ(){},
ckK:function ckK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ckI:function ckI(d){this.a=d},
dGJ(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dLh(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
deT(d,e,f){var x,w=B.dz(e,0,null)
if(w.gde(w)==="/partners"){x=w.gem().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ae(d).af("/partners",new N.LJ(x,!1),y.X)
return}B.ae(d).af(e,null,y.X)},
QB(d,e,f){return A.dO9(d,e,f)},
dO9(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$QB=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a_(0,$.wK().gb2(),y.I)
if(!f.ax)j.NC(f.a)
q=f.r
x=q==="parceiros"&&C.f.b1(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.a_(0,$.cs(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.aWm(s,p),$async$QB)
case 11:r=h
if(d.e!=null){p=r.a
B.ae(d).af("/chat/"+p,r,y.X)}x=1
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
return B.d(B.rF(d,e,p,null,null,null),$async$QB)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a_(0,$.doK().gdP(),y.e),$async$QB)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dGJ(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a9w||l==null?18:19
break
case 18:x=20
return B.d(B.bP(null,new A.cN3(f,l),!1,d,!0,!1,null,y.N),$async$QB)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.ES(f.a),$async$QB)
case 24:if(d.e!=null)d.O(y.q).f.a3(B.c8(null,null,null,null,null,C.x,null,B.h('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.deT(d,l,m)
case 22:x=1
break
case 19:if(q===C.a9v)j.Wn(f.a)
A.deT(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$QB,w)},
cUY:function cUY(){},
cN3:function cN3(d,e){this.a=d
this.b=e},
cN0:function cN0(d){this.a=d},
cN1:function cN1(d){this.a=d},
cN2:function cN2(d){this.a=d},
aWm(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aWm=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.O().b
p===$&&B.b()
x=3
return B.d(p.R("proposals").aj(0,"partner_id, partner_profiles(business_name, cover_photo_url)").V("id",e).e8(0),$async$aWm)
case 3:u=g
p=J.a6(u)
t=B.X(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.qe(d,t),$async$aWm)
case 4:r=g
p=s==null
q=B.w(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eC(r,q,t,B.w(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.j9)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aWm,w)}},D,P,Q
J=c[1]
B=c[0]
C=c[2]
F=c[139]
I=c[164]
E=c[148]
K=c[181]
G=c[157]
L=c[338]
M=c[123]
N=c[135]
H=c[85]
O=c[244]
A=a.updateHolder(c[52],A)
D=c[408]
P=c[78]
Q=c[409]
A.aRg.prototype={
I(){return"_TasksTab."+this.b}}
A.aaq.prototype={
P(){return new A.aRf(D.Ap)}}
A.aRf.prototype={
ae(){this.ar()
B.jI(new A.cAU(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gS().F($.wK(),y.z),e=B.V(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a7<1>")
C.e.n(e,new B.a7(d,new A.cAI(),a1))
C.e.cu(e,new A.cAJ())
x=f.b
w=x.length+new B.a7(d,new A.cAK(),a1).gA(0)
v=w+e.length
u=new A.cAT()
t=y.p
s=B.a([new B.qP(new A.cAL(h,a2),"Nova tarefa",g)],t)
r=h.w
r=B.a([new B.eB("Por fazer",r===D.Ap,w,new A.cAM(h),g),new B.eB("Feito",r===D.ad8,e.length,new A.cAN(h),g)],y.E)
q=e.length
p=v===0?0:q/v
q=B.a([new B.pv(s,g),D.aI0,new K.n2(r,16,!1,g),B.xP(g,g,"O vosso plano",C.io,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.Ap){e=B.a([D.coM,D.aHB],t)
if(x.length===0)e.push(D.aHr)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.I)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.a9x?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gJ(C.f.ew(k,B.aU("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a2(k,", ")
i=n.ax?g:D.aHP
s.push(new B.iq(D.aHp,n.e,k,i,!0,new A.cAO(h,n),!1,g))}e.push(B.eR(s,0))}e.push(D.aHA)
e.push(D.bLj)
x=B.a([],t)
if(!new B.a7(d,new A.cAP(),a1).gW(0).q())x.push(D.aHs)
else for(d=C.e.gW(d),a0=new B.fl(d,new A.cAQ(),a0.i("fl<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.iq(new H.KL(!1,!1,new A.cAR(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.eR(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aHx)
else for(o=0;o<e.length;e.length===a0||(0,B.I)(e),++o){n=e[o]
d.push(new B.iq(O.PX,n.e,new A.cAS(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aHz,B.eR(d,0)],t))}return B.cN(g,C.cQ,B.nR(D.bWv,40,q,g,!0,!1),!0,g)},
L1(d,e){return this.bj5(d,e)},
bj5(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$L1=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bP(null,new A.cAF(),!1,d,!0,!0,null,y.g),$async$L1)
case 3:q=g
if(q==null){x=1
break}u=e.a_(0,$.wK().gb2(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.Mn(q.d,s,r,t),$async$L1)
case 4:case 1:return B.l(v,w)}})
return B.m($async$L1,w)}}
A.aKw.prototype={}
A.Pj.prototype={
P(){var x=$.ab()
return new A.aKx(new B.aJ(C.aq,x),new B.aJ(C.aq,x))}}
A.aKx.prototype={
m(){var x=this.d,w=$.ab()
x.a0$=w
x.X$=0
x=this.e
x.a0$=w
x.X$=0
this.a7()},
t(d){var x=this,w=null,v=B.aS(d,w,y.w).w
return B.dX(B.x(B.a([B.h("Nova tarefa",w,w,w,w,B.aB(d).ok.r,w,w),C.a_,G.zx(x.d,x.w,"T\xedtulo"),C.S,G.zx(x.e,w,"Descri\xe7\xe3o (opcional)"),C.S,M.d5h("Prazo (opcional)",new A.ccE(x),x.f),C.aE,new P.a1S(x.r,new A.ccF(x),w),C.a_,new B.fZ("Adicionar",new A.ccG(x,d),!1,w)],y.p),C.E,C.h,C.J),C.x,w,new B.a0(20,20,20,v.f.d+20),w,C.av)}}
A.agi.prototype={
Ld(d,e,f,g){return this.ba8(0,e,f,g)},
ba8(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$Ld=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cVe(g.a)
x=3
return B.d(f.a_(0,$.wH().$1(g.a).gdP(),y.B),$async$Ld)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(I.UL(e,u,!1),$async$Ld)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Ld,w)},
b7(d,e){var x,w,v,u,t,s=y.T,r=e.F(B.cB($.cs(),new A.ckJ(),y.v,s),s)
s=e.F($.cW8().$1(new B.Zq(null,4,r)),y.F)
x=s.gv(s)
if(x==null||J.dG(x))return C.a7
s=B.a([],y.G)
for(w=J.c5(x),v=w.gW(x),u=y.D;v.q();){t=v.gD(v)
t=e.F($.wH().$1(t.a),u)
t=t.gv(t)
if(t!=null)s.push(t)}v=B.aN(y.N)
for(w=w.gW(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.Q(C.CQ,B.x(B.a([D.bKU,D.bKV,new F.LF(s,new A.ckK(this,d,e,x),v,null)],y.p),C.E,C.h,C.k),null)}}
var z=a.updateTypes(["Pj(M)","~(dK)","B(nH)"])
A.cJ2.prototype={
$1(d){return d.a===this.a},
$S:459}
A.cJ3.prototype={
$1(d){return d.b},
$S:1533}
A.cAU.prototype={
$0(){return this.a.gS().a_(0,$.wK().gb2(),y.I).mM()},
$S:1}
A.cAI.prototype={
$1(d){return d.x===C.Im},
$S:96}
A.cAJ.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.by(0,x==null?d.ch:x)},
$S:421}
A.cAK.prototype={
$1(d){return d.x===C.l4},
$S:96}
A.cAT.prototype={
$1(d){return C.f.aP(C.j.k(B.av(d)),2,"0")+"/"+C.f.aP(C.j.k(B.ao(d)),2,"0")},
$S:150}
A.cAL.prototype={
$0(){var x=this.a
return x.L1(this.b,x.gS())},
$S:0}
A.cAM.prototype={
$0(){var x=this.a
return x.p(new A.cAH(x))},
$S:0}
A.cAH.prototype={
$0(){return this.a.w=D.Ap},
$S:0}
A.cAN.prototype={
$0(){var x=this.a
return x.p(new A.cAG(x))},
$S:0}
A.cAG.prototype={
$0(){return this.a.w=D.ad8},
$S:0}
A.cAO.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.QB(w,x.gS(),this.b)},
$S:0}
A.cAP.prototype={
$1(d){return d.x===C.l4},
$S:96}
A.cAQ.prototype={
$1(d){return d.x===C.l4},
$S:96}
A.cAR.prototype={
$0(){return this.a.gS().a_(0,$.wK().gb2(),y.I).ES(this.b.a)},
$S:0}
A.cAS.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.cAF.prototype={
$1(d){return D.cow},
$S:z+0}
A.ccE.prototype={
$1(d){var x=this.a
return x.p(new A.ccD(x,d))},
$S:511}
A.ccD.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.ccF.prototype={
$1(d){var x=this.a
return x.p(new A.ccC(x,d))},
$S:97}
A.ccC.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.ccG.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.ccB(u))
if(u.w!=null)return
x=B.ap(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.ap(new A.aKw(w,v,u.f,u.r))},
$S:0}
A.ccB.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.ckJ.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:38}
A.ckK.prototype={
$1(d){var x=this
return x.a.Ld(0,x.b,x.c,J.cWA(x.d,new A.ckI(d)))},
$S:z+1}
A.ckI.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.cUY.prototype={
$1(d){return this.aHg(d)},
aHg(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&B.b()
x=7
return B.d(p.R("task_templates").ct(0),$async$$1)
case 7:s=f
r=B.F(y.N,y.c)
for(p=J.am(s),o=y.P;p.q();){q=p.gD(p)
J.b6(r,B.X(J.i(o.a(q),"id")),B.dAM(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bHd
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1534}
A.cN3.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.h(w.e,x,x,x,x,C.aaH,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.h(C.f.B(w),x,x,x,x,D.c68,x,x)],v))}u.push(C.bU)
u.push(new B.an(B.A3(D.aEg,D.ch8,new A.cN0(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.an(B.hu(L.ab7,new A.cN1(d),x),x)],v))
u.push(C.aw)
u.push(new B.an(B.cT(C.mI,x,x,new A.cN2(d),x,x),x))
return B.bG(!0,new B.Q(C.NB,B.x(u,C.E,C.h,C.J),x),x,C.Z,!0)},
$S:33}
A.cN0.prototype={
$0(){return B.ap(this.a,!1).ap("done")},
$S:0}
A.cN1.prototype={
$0(){return B.ap(this.a,!1).ap("open")},
$S:0}
A.cN2.prototype={
$0(){return B.ap(this.a,!1).bz()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.by,[A.cJ2,A.cJ3,A.cAI,A.cAK,A.cAT,A.cAP,A.cAQ,A.cAF,A.ccE,A.ccF,A.ckJ,A.ckK,A.ckI,A.cUY,A.cN3])
w(A.aRg,B.fm)
w(A.aaq,B.dH)
w(A.aRf,B.dB)
x(B.bR,[A.cAU,A.cAL,A.cAM,A.cAH,A.cAN,A.cAG,A.cAO,A.cAR,A.cAS,A.ccD,A.ccC,A.ccG,A.ccB,A.cN0,A.cN1,A.cN2])
w(A.cAJ,B.cJ)
w(A.aKw,B.N)
w(A.Pj,B.H)
w(A.aKx,B.a_)
w(A.agi,B.eQ)})()
B.bE(b.typeUniverse,JSON.parse('{"aaq":{"H":[],"e":[],"f":[]},"Pj":{"H":[],"e":[],"f":[]},"aRf":{"a_":["aaq"]},"aKx":{"a_":["Pj"]},"agi":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.C
return{F:x("ax<t<nH>?>"),D:x("ax<dK?>"),R:x("eC"),v:x("ey"),Z:x("pl"),e:x("D<a4<c,BH>>"),B:x("D<dK?>"),E:x("r<eB>"),G:x("r<dK>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,BH>"),P:x("a4<c,@>"),U:x("ez<+(c,c),c>"),w:x("dU"),N:x("c"),I:x("u3"),z:x("BG"),c:x("BH"),A:x("a7<+(c,c)>"),g:x("aKw"),q:x("dj"),h:x("a4<c,@>?"),X:x("N?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aEg=new B.b2(C.cN,null,null,null,null,null)
D.aHp=new H.KL(!1,!1,null,null)
D.aHw=new B.iq(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.be1=x([D.aHw],y.p)
D.aHr=new B.TT(D.be1,0,null)
D.aHs=new B.iq(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aHx=new B.iq(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aHz=new E.EH("Feito",null)
D.aHA=new E.EH("As vossas tarefas",null)
D.aHB=new E.EH("Pr\xf3ximas tarefas",null)
D.aHP=new B.e_("Nova",C.cT,null)
D.aI0=new B.lh("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bHd=new B.ca(C.cI,[],B.C("ca<c,BH>"))
D.bKU=new B.Q(C.bx,C.aaQ,null)
D.atH=new B.a0(20,2,20,10)
D.c8P=new B.E("Com base no que tens procurado.",null,C.L,null,null,null,null,null,null,null)
D.bKV=new B.Q(D.atH,D.c8P,null)
D.ccJ=new B.E("Criadas por voc\xeas, sem limite.",null,C.L,null,null,null,null,null,null,null)
D.bLj=new B.Q(C.kD,D.ccJ,null)
D.ckv=B.cb("agi")
D.bWv=new B.ff([D.ckv],B.C("ff<kY>"))
D.c68=new B.P(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ch8=new B.E("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cow=new A.Pj(null)
D.coM=new A.agi(null)
D.Ap=new A.aRg(0,"todo")
D.ad8=new A.aRg(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e1O","doK",()=>B.ev(new A.cUY(),null,!1,null,null,y.r))})()};
(a=>{a["eE4G+kF296AEtejk12IxEpdMeGk="]=a.current})($__dart_deferred_initializers__);