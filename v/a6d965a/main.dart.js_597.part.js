((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,K,L,E,F,H,M,N,O,P,Q,I,R,A={
e7I(d){var x=B.dB(new B.eC(new B.a3(P.Zk,new A.d0R(d),y.A),new A.d0S(),y.U))
return x},
d0R:function d0R(d){this.a=d},
d0S:function d0S(){},
dXM(){return new A.adB(null)},
aWV:function aWV(d,e){this.a=d
this.b=e},
adB:function adB(d){this.a=d},
aWU:function aWU(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cTi:function cTi(d){this.a=d},
cT6:function cT6(){},
cT7:function cT7(){},
cT8:function cT8(){},
cTh:function cTh(){},
cT9:function cT9(d,e){this.a=d
this.b=e},
cTa:function cTa(d){this.a=d},
cT5:function cT5(d){this.a=d},
cTb:function cTb(d){this.a=d},
cT4:function cT4(d){this.a=d},
cTc:function cTc(d,e){this.a=d
this.b=e},
cTd:function cTd(){},
cTe:function cTe(){},
cTf:function cTf(d,e){this.a=d
this.b=e},
cTg:function cTg(d,e){this.a=d
this.b=e},
cT3:function cT3(){},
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
coM:function coM(d){this.a=d},
coL:function coL(d,e){this.a=d
this.b=e},
coN:function coN(d){this.a=d},
coK:function coK(d,e){this.a=d
this.b=e},
coO:function coO(d,e){this.a=d
this.b=e},
coJ:function coJ(d){this.a=d},
ak5:function ak5(d){this.a=d},
cyz:function cyz(){},
cyA:function cyA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cyy:function cyy(d){this.a=d},
e2X(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.e7I(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dAF(d,e,f){var x,w=B.de(e,0,null)
if(w.gdq(w)==="/partners"){x=w.gdN().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ac(d).ag("/partners",new Q.Cm(x,!1),y.X)
return}B.ac(d).ag(e,null,y.X)},
SO(d,e,f){return A.eaS(d,e,f)},
eaS(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$SO=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.X(0,$.vS().gaZ(),y.I)
if(!f.ax)j.PS(f.a)
q=f.r
x=q==="parceiros"&&C.f.aM(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.X(0,$.cN(),y.v).b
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
return B.d(B.rc(d,e,p,null,null,null),$async$SO)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.X(0,$.dLl().gbS(),y.e),$async$SO)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.e2X(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.ac_||l==null?18:19
break
case 18:x=20
return B.d(B.bB(null,new A.d5r(f,l),!1,d,!0,!1,null,y.N),$async$SO)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.Gu(f.a),$async$SO)
case 24:if(d.e!=null)d.S(y.q).f.a2(B.c3(null,null,null,null,null,C.y,null,B.f('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.W,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dAF(d,l,m)
case 22:x=1
break
case 19:if(q===C.abZ)j.Zc(f.a)
A.dAF(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$SO,w)},
deF:function deF(){},
d5r:function d5r(d,e){this.a=d
this.b=e},
d5o:function d5o(d){this.a=d},
d5p:function d5p(d){this.a=d},
d5q:function d5q(d){this.a=d},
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
v=new B.eP(r,q,t,B.y(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.ir)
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
F=c[200]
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
B.jG(new A.cTi(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gN().E($.vS(),y.z),e=B.W(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a3<1>")
C.e.n(e,new B.a3(d,new A.cT6(),a1))
C.e.c9(e,new A.cT7())
x=f.b
w=x.length+new B.a3(d,new A.cT8(),a1).gA(0)
v=w+e.length
u=new A.cTh()
t=y.p
s=B.a([new B.ux(new A.cT9(h,a2),"Nova tarefa",g)],t)
r=h.w
r=F.Gh(B.a([new F.iq("Por fazer",r===D.BO,w,new A.cTa(h),g),new F.iq("Feito",r===D.afF,e.length,new A.cTb(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.qn(s,g),D.aKW,r,B.Wd(g,g,"O vosso plano",C.n4,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.BO){e=B.a([D.cx4,D.aKy],t)
if(x.length===0)e.push(D.aKo)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.G)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.ac0?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.C(C.e.gI(C.f.eK(k,B.aW("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.Z(k,", ")
i=n.ax?g:D.aKK
s.push(new B.kq(D.aKm,n.e,k,i,!0,new A.cTc(h,n),!1,g))}e.push(B.hr(s,0))}e.push(D.aKx)
e.push(D.bP3)
x=B.a([],t)
if(!new B.a3(d,new A.cTd(),a1).gU(0).p())x.push(D.aKp)
else for(d=C.e.gU(d),a0=new B.eS(d,new A.cTe(),a0.i("eS<1>"));a0.p();){a1=d.gB(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.o(u.$1(s))
x.push(new B.kq(new I.ME(!1,!1,new A.cTf(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.hr(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aKu)
else for(o=0;o<e.length;e.length===a0||(0,B.G)(e),++o){n=e[o]
d.push(new B.kq(R.S8,n.e,new A.cTg(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aKw,B.hr(d,0)],t))}return B.cx(g,C.cI,B.jI(D.c0r,40,q,g,!0,!1),!0,g)},
Nd(d,e){return this.bsh(d,e)},
bsh(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$Nd=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bB(null,new A.cT3(),!1,d,!0,!0,null,y.g),$async$Nd)
case 3:q=g
if(q==null){x=1
break}u=e.X(0,$.vS().gaZ(),y.I)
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
x.W$=0
x=this.e
x.a_$=w
x.W$=0
this.a8()},
t(d){var x=this,w=null,v=B.aJ(d,w,y.w).w
return B.e9(B.x(B.a([B.f("Nova tarefa",w,w,w,w,B.aH(d).ok.r,w,w),C.Z,H.AW(x.d,x.w,"T\xedtulo"),C.R,H.AW(x.e,w,"Descri\xe7\xe3o (opcional)"),C.R,N.dqM("Prazo (opcional)",new A.coM(x),x.f),C.aB,new O.a4z(x.r,new A.coN(x),w),C.Z,new B.fP("Adicionar",new A.coO(x,d),!1,w)],y.p),C.C,w,C.h,C.I),C.y,w,w,new B.Z(20,20,20,v.f.d+20),w,C.ax)}}
A.ak5.prototype={
Nq(d,e,f,g){return this.biU(0,e,f,g)},
biU(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$Nq=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)G.deX(g.a)
x=3
return B.d(f.X(0,$.rk().$1(g.a).gbS(),y.B),$async$Nq)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(L.X9(e,u,!1),$async$Nq)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Nq,w)},
b8(d,e){var x,w,v,u,t,s=null,r=y.T,q=e.E(B.cE($.cN(),new A.cyz(),y.v,r),r)
r=e.E($.dfY().$1(new B.a0T(s,4,q)),y.F)
x=r.gu(r)
if(x==null||J.ds(x))return C.ac
r=B.a([],y.G)
for(w=J.bP(x),v=w.gU(x),u=y.D;v.p();){t=v.gB(v)
t=e.E($.rk().$1(t.a),u)
t=t.gu(t)
if(t!=null)r.push(t)}v=B.aM(y.N)
for(w=w.gU(x);w.p();){u=w.gB(w)
if(u.f)v.D(0,u.a)}return new B.I(C.Ed,B.x(B.a([D.bOx,D.bOy,G.diG(K.z7,s,v,s,new A.cyA(this,d,e,x),r,C.v)],y.p),C.C,s,C.h,C.i),s)}}
var z=a.updateTypes(["Ro(N)","C(oe)"])
A.d0R.prototype={
$1(d){return d.a===this.a},
$S:103}
A.d0S.prototype={
$1(d){return d.b},
$S:1632}
A.cTi.prototype={
$0(){return this.a.gN().X(0,$.vS().gaZ(),y.I).mj()},
$S:1}
A.cT6.prototype={
$1(d){return d.x===C.Kg},
$S:114}
A.cT7.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bn(0,x==null?d.ch:x)},
$S:472}
A.cT8.prototype={
$1(d){return d.x===C.m0},
$S:114}
A.cTh.prototype={
$1(d){return C.f.aJ(C.k.k(B.au(d)),2,"0")+"/"+C.f.aJ(C.k.k(B.aj(d)),2,"0")},
$S:131}
A.cT9.prototype={
$0(){var x=this.a
return x.Nd(this.b,x.gN())},
$S:0}
A.cTa.prototype={
$0(){var x=this.a
return x.m(new A.cT5(x))},
$S:0}
A.cT5.prototype={
$0(){return this.a.w=D.BO},
$S:0}
A.cTb.prototype={
$0(){var x=this.a
return x.m(new A.cT4(x))},
$S:0}
A.cT4.prototype={
$0(){return this.a.w=D.afF},
$S:0}
A.cTc.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.SO(w,x.gN(),this.b)},
$S:0}
A.cTd.prototype={
$1(d){return d.x===C.m0},
$S:114}
A.cTe.prototype={
$1(d){return d.x===C.m0},
$S:114}
A.cTf.prototype={
$0(){return this.a.gN().X(0,$.vS().gaZ(),y.I).Gu(this.b.a)},
$S:0}
A.cTg.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.o(this.b.$1(v))},
$S:18}
A.cT3.prototype={
$1(d){return D.cwQ},
$S:z+0}
A.coM.prototype={
$1(d){var x=this.a
return x.m(new A.coL(x,d))},
$S:499}
A.coL.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.coN.prototype={
$1(d){var x=this.a
return x.m(new A.coK(x,d))},
$S:100}
A.coK.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.coO.prototype={
$0(){var x,w,v,u=this.a
u.m(new A.coJ(u))
if(u.w!=null)return
x=B.ah(this.b,!1)
w=C.f.C(u.d.a.a)
v=C.f.C(u.e.a.a)
if(v.length===0)v=null
x.ah(new A.aPS(w,v,u.f,u.r))},
$S:0}
A.coJ.prototype={
$0(){var x=this.a
x.w=C.f.C(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cyz.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:51}
A.cyA.prototype={
$1(d){var x=this
return x.a.Nq(0,x.b,x.c,J.dgr(x.d,new A.cyy(d)))},
$S:291}
A.cyy.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
A.deF.prototype={
$1(d){return this.aNk(d)},
aNk(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&B.b()
x=7
return B.d(p.R("task_templates").cj(0),$async$$1)
case 7:s=f
r=B.J(y.N,y.c)
for(p=J.ab(s),o=y.P;p.p();){q=p.gB(p)
J.b6(r,B.a0(J.i(o.a(q),"id")),B.dXL(q))}v=r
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
$S:1633}
A.d5r.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.f(w.e,x,x,x,x,C.ad3,x,x)],v)
w=w.f
if(C.f.C(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.O,B.f(C.f.C(w),x,x,x,x,D.cc6,x,x)],v))}u.push(C.bs)
u.push(new B.aq(B.FD(D.aGU,D.coP,new A.d5o(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.O,new B.aq(B.fG(M.adv,new A.d5p(d),x),x)],v))
u.push(C.am)
u.push(new B.aq(B.d2(C.nJ,x,x,new A.d5q(d),x,x),x))
return B.bN(!0,new B.I(C.PN,B.x(u,C.C,x,C.h,C.I),x),x,C.a4,!0)},
$S:31}
A.d5o.prototype={
$0(){return B.ah(this.a,!1).ah("done")},
$S:0}
A.d5p.prototype={
$0(){return B.ah(this.a,!1).ah("open")},
$S:0}
A.d5q.prototype={
$0(){return B.ah(this.a,!1).bf()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bs,[A.d0R,A.d0S,A.cT6,A.cT8,A.cTh,A.cTd,A.cTe,A.cT3,A.coM,A.coN,A.cyz,A.cyA,A.cyy,A.deF,A.d5r])
w(A.aWV,B.ff)
w(A.adB,B.dG)
w(A.aWU,B.dA)
x(B.bM,[A.cTi,A.cT9,A.cTa,A.cT5,A.cTb,A.cT4,A.cTc,A.cTf,A.cTg,A.coL,A.coK,A.coO,A.coJ,A.d5o,A.d5p,A.d5q])
w(A.cT7,B.cj)
w(A.aPS,B.P)
w(A.Ro,B.K)
w(A.aPT,B.a1)
w(A.ak5,B.ex)})()
B.bt(b.typeUniverse,JSON.parse('{"adB":{"K":[],"e":[],"h":[]},"Ro":{"K":[],"e":[],"h":[]},"aWU":{"a1":["adB"]},"aPT":{"a1":["Ro"]},"ak5":{"K":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=B.B
return{F:x("ar<q<oe>?>"),D:x("ar<dy?>"),R:x("eP"),v:x("eV"),Z:x("qa"),e:x("E<a2<c,De>>"),B:x("E<dy?>"),E:x("p<iq>"),G:x("p<dy>"),s:x("p<c>"),p:x("p<e>"),r:x("a2<c,De>"),P:x("a2<c,@>"),U:x("eC<+(c,c),c>"),w:x("dw"),N:x("c"),I:x("qN"),z:x("Dd"),c:x("De"),A:x("a3<+(c,c)>"),g:x("aPS"),q:x("dh"),h:x("a2<c,@>?"),X:x("P?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aGU=new B.b0(C.cz,null,null,null,null,null)
D.aKm=new I.ME(!1,!1,null,null)
D.aKt=new B.kq(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bh8=x([D.aKt],y.p)
D.aKo=new B.Wc(D.bh8,0,null)
D.aKp=new B.kq(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aKu=new B.kq(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aKw=new E.Gi("Feito",null)
D.aKx=new E.Gi("As vossas tarefas",null)
D.aKy=new E.Gi("Pr\xf3ximas tarefas",null)
D.aKK=new B.eY("Nova",C.es,null)
D.aKW=new B.k6("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bKF=new B.cc(C.cL,[],B.B("cc<c,De>"))
D.bOx=new B.I(C.bt,C.adf,null)
D.awk=new B.Z(20,2,20,10)
D.ceV=new B.A("Com base no que tens procurado.",null,C.G,null,null,null,null,null,null,null)
D.bOy=new B.I(D.awk,D.ceV,null)
D.cjz=new B.A("Criadas por voc\xeas, sem limite.",null,C.G,null,null,null,null,null,null,null)
D.bP3=new B.I(C.kg,D.cjz,null)
D.csr=B.ci("ak5")
D.c0r=new B.fE([D.csr],B.B("fE<l3>"))
D.cc6=new B.R(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.coP=new B.A("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cwQ=new A.Ro(null)
D.cx4=new A.ak5(null)
D.BO=new A.aWV(0,"todo")
D.afF=new A.aWV(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eqD","dLl",()=>B.dW(new A.deF(),null,!1,null,null,y.r))})()};
(a=>{a["dI13qC7fLENXj80aKVAIs7uktEU="]=a.current})($__dart_deferred_initializers__);