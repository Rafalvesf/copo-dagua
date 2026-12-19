((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,E,K,G,L,M,N,H,O,A={
dJL(d){var x=B.f9(new B.ez(new B.a7(Q.WR,new A.cHX(d),y.A),new A.cHY(),y.U))
return x},
cHX:function cHX(d){this.a=d},
cHY:function cHY(){},
dzl(){return new A.aaf(null)},
aQW:function aQW(d,e){this.a=d
this.b=e},
aaf:function aaf(d){this.a=d},
aQV:function aQV(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
czW:function czW(d){this.a=d},
czK:function czK(){},
czL:function czL(){},
czM:function czM(){},
czV:function czV(){},
czN:function czN(d,e){this.a=d
this.b=e},
czO:function czO(d){this.a=d},
czJ:function czJ(d){this.a=d},
czP:function czP(d){this.a=d},
czI:function czI(d){this.a=d},
czQ:function czQ(d,e){this.a=d
this.b=e},
czR:function czR(){},
czS:function czS(){},
czT:function czT(d,e){this.a=d
this.b=e},
czU:function czU(d,e){this.a=d
this.b=e},
czH:function czH(){},
aKh:function aKh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
P5:function P5(d){this.a=d},
aKi:function aKi(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cc1:function cc1(d){this.a=d},
cc0:function cc0(d,e){this.a=d
this.b=e},
cc2:function cc2(d){this.a=d},
cc_:function cc_(d,e){this.a=d
this.b=e},
cc3:function cc3(d,e){this.a=d
this.b=e},
cbZ:function cbZ(d){this.a=d},
aga:function aga(d){this.a=d},
cjW:function cjW(){},
cjX:function cjX(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cjV:function cjV(d){this.a=d},
dFf(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dJL(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
ddw(d,e,f){var x,w=B.dA(e,0,null)
if(w.gdd(w)==="/partners"){x=w.gen().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ae(d).ag("/partners",new N.Lu(x,!1),y.X)
return}B.ae(d).ag(e,null,y.X)},
Qr(d,e,f){return A.dMA(d,e,f)},
dMA(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Qr=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a0(0,$.zl().gb1(),y.I)
if(!f.ax)j.NB(f.a)
q=f.r
x=q==="parceiros"&&C.f.b2(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.a0(0,$.cp(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.aVZ(s,p),$async$Qr)
case 11:r=h
if(d.e!=null){p=r.a
B.ae(d).ag("/chat/"+p,r,y.X)}x=1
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
return B.d(B.rG(d,e,p,null,null,null),$async$Qr)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a0(0,$.dnj().gdO(),y.e),$async$Qr)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dFf(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a9p||l==null?18:19
break
case 18:x=20
return B.d(B.bV(null,new A.cLS(f,l),!1,d,!0,!1,null,y.N),$async$Qr)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.EV(f.a),$async$Qr)
case 24:if(d.e!=null)d.O(y.q).f.a4(B.c7(null,null,null,null,null,C.x,null,B.h('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.ddw(d,l,m)
case 22:x=1
break
case 19:if(q===C.a9o)j.Wg(f.a)
A.ddw(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$Qr,w)},
cTI:function cTI(){},
cLS:function cLS(d,e){this.a=d
this.b=e},
cLP:function cLP(d){this.a=d},
cLQ:function cLQ(d){this.a=d},
cLR:function cLR(d){this.a=d},
aVZ(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aVZ=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&B.b()
x=3
return B.d(p.R("proposals").al(0,"partner_id, partner_profiles(business_name, cover_photo_url)").V("id",e).e9(0),$async$aVZ)
case 3:u=g
p=J.a6(u)
t=B.a0(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.qa(d,t),$async$aVZ)
case 4:r=g
p=s==null
q=B.x(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eD(r,q,t,B.x(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.j1)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aVZ,w)}},D,P,Q
J=c[1]
B=c[0]
C=c[2]
F=c[139]
I=c[166]
E=c[149]
K=c[183]
G=c[158]
L=c[124]
M=c[338]
N=c[136]
H=c[85]
O=c[251]
A=a.updateHolder(c[52],A)
D=c[408]
P=c[78]
Q=c[409]
A.aQW.prototype={
I(){return"_TasksTab."+this.b}}
A.aaf.prototype={
P(){return new A.aQV(D.Af)}}
A.aQV.prototype={
ad(){this.ao()
B.jI(new A.czW(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gS().G($.zl(),y.z),e=B.U(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a7<1>")
C.e.n(e,new B.a7(d,new A.czK(),a1))
C.e.cv(e,new A.czL())
x=f.b
w=x.length+new B.a7(d,new A.czM(),a1).gA(0)
v=w+e.length
u=new A.czV()
t=y.p
s=B.a([new B.qM(new A.czN(h,a2),"Nova tarefa",g)],t)
r=h.w
r=B.a([new B.eq("Por fazer",r===D.Af,w,new A.czO(h),g),new B.eq("Feito",r===D.acX,e.length,new A.czP(h),g)],y.E)
q=e.length
p=v===0?0:q/v
q=B.a([new B.pu(s,g),D.aHi,new K.mf(r,16,!1,g),B.vk(g,g,"O vosso plano",C.hH,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.Af){e=B.a([D.coa,D.aGT],t)
if(x.length===0)e.push(D.aGJ)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.I)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.a9q?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.C(C.e.gJ(C.f.eW(k,B.aU("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a1(k," \xb7 ")
i=n.ax?g:D.aH6
s.push(new B.im(D.aGH,n.e,k,i,!0,new A.czQ(h,n),!1,g))}e.push(B.eQ(s,0))}e.push(D.aGS)
e.push(D.bKA)
x=B.a([],t)
if(!new B.a7(d,new A.czR(),a1).gW(0).q())x.push(D.aGK)
else for(d=C.e.gW(d),a0=new B.fD(d,new A.czS(),a0.i("fD<1>"));a0.q();){a1=d.gE(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.im(new H.Kw(!1,!1,new A.czT(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.eQ(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aGP)
else for(o=0;o<e.length;e.length===a0||(0,B.I)(e),++o){n=e[o]
d.push(new B.im(O.PS,n.e,new A.czU(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aGR,B.eQ(d,0)],t))}return B.cO(g,C.cS,B.nP(D.bVQ,40,q,g,!0,!1),!0,g)},
L3(d,e){return this.biV(d,e)},
biV(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$L3=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bV(null,new A.czH(),!1,d,!0,!0,null,y.g),$async$L3)
case 3:q=g
if(q==null){x=1
break}u=e.a0(0,$.zl().gb1(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.Mo(q.d,s,r,t),$async$L3)
case 4:case 1:return B.l(v,w)}})
return B.m($async$L3,w)}}
A.aKh.prototype={}
A.P5.prototype={
P(){var x=$.aa()
return new A.aKi(new B.aH(C.aq,x),new B.aH(C.aq,x))}}
A.aKi.prototype={
m(){var x=this.d,w=$.aa()
x.a_$=w
x.X$=0
x=this.e
x.a_$=w
x.X$=0
this.a6()},
t(d){var x=this,w=null,v=B.aT(d,w,y.w).w
return B.dU(B.w(B.a([B.h("Nova tarefa",w,w,w,w,B.az(d).ok.r,w,w),C.a_,G.zu(x.d,x.w,"T\xedtulo"),C.U,G.zu(x.e,w,"Descri\xe7\xe3o (opcional)"),C.U,L.d3Y("Prazo (opcional)",new A.cc1(x),x.f),C.aB,new P.a1I(x.r,new A.cc2(x),w),C.a_,new B.h_("Adicionar",new A.cc3(x,d),!1,w)],y.p),C.E,C.h,C.I),C.x,w,new B.a3(20,20,20,v.f.d+20),w,C.av)}}
A.aga.prototype={
Le(d,e,f,g){return this.ba2(0,e,f,g)},
ba2(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$Le=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cTZ(g.a)
x=3
return B.d(f.a0(0,$.wH().$1(g.a).gdO(),y.B),$async$Le)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(I.Ux(e,u,!1),$async$Le)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Le,w)},
b8(d,e){var x,w,v,u,t,s=y.T,r=e.G(B.cA($.cp(),new A.cjW(),y.v,s),s)
s=e.G($.cUT().$1(new B.Zj(null,4,r)),y.F)
x=s.gv(s)
if(x==null||J.dG(x))return C.a9
s=B.a([],y.G)
for(w=J.cb(x),v=w.gW(x),u=y.D;v.q();){t=v.gE(v)
t=e.G($.wH().$1(t.a),u)
t=t.gv(t)
if(t!=null)s.push(t)}v=B.aN(y.N)
for(w=w.gW(x);w.q();){u=w.gE(w)
if(u.f)v.B(0,u.a)}return new B.S(C.CK,B.w(B.a([D.bKa,D.bKb,new F.Lq(s,new A.cjX(this,d,e,x),v,null)],y.p),C.E,C.h,C.l),null)}}
var z=a.updateTypes(["P5(M)","~(dp)","C(nF)"])
A.cHX.prototype={
$1(d){return d.a===this.a},
$S:482}
A.cHY.prototype={
$1(d){return d.b},
$S:1536}
A.czW.prototype={
$0(){return this.a.gS().a0(0,$.zl().gb1(),y.I).nA()},
$S:1}
A.czK.prototype={
$1(d){return d.x===C.Ic},
$S:100}
A.czL.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bA(0,x==null?d.ch:x)},
$S:304}
A.czM.prototype={
$1(d){return d.x===C.l1},
$S:100}
A.czV.prototype={
$1(d){return C.f.aP(C.j.k(B.ax(d)),2,"0")+"/"+C.f.aP(C.j.k(B.ap(d)),2,"0")},
$S:157}
A.czN.prototype={
$0(){var x=this.a
return x.L3(this.b,x.gS())},
$S:0}
A.czO.prototype={
$0(){var x=this.a
return x.p(new A.czJ(x))},
$S:0}
A.czJ.prototype={
$0(){return this.a.w=D.Af},
$S:0}
A.czP.prototype={
$0(){var x=this.a
return x.p(new A.czI(x))},
$S:0}
A.czI.prototype={
$0(){return this.a.w=D.acX},
$S:0}
A.czQ.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.Qr(w,x.gS(),this.b)},
$S:0}
A.czR.prototype={
$1(d){return d.x===C.l1},
$S:100}
A.czS.prototype={
$1(d){return d.x===C.l1},
$S:100}
A.czT.prototype={
$0(){return this.a.gS().a0(0,$.zl().gb1(),y.I).EV(this.b.a)},
$S:0}
A.czU.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.czH.prototype={
$1(d){return D.cnU},
$S:z+0}
A.cc1.prototype={
$1(d){var x=this.a
return x.p(new A.cc0(x,d))},
$S:515}
A.cc0.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cc2.prototype={
$1(d){var x=this.a
return x.p(new A.cc_(x,d))},
$S:151}
A.cc_.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cc3.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.cbZ(u))
if(u.w!=null)return
x=B.aq(this.b,!1)
w=C.f.C(u.d.a.a)
v=C.f.C(u.e.a.a)
if(v.length===0)v=null
x.av(new A.aKh(w,v,u.f,u.r))},
$S:0}
A.cbZ.prototype={
$0(){var x=this.a
x.w=C.f.C(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cjW.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:38}
A.cjX.prototype={
$1(d){var x=this
return x.a.Le(0,x.b,x.c,J.cVk(x.d,new A.cjV(d)))},
$S:z+1}
A.cjV.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.cTI.prototype={
$1(d){return this.aHc(d)},
aHc(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.R("task_templates").cu(0),$async$$1)
case 7:s=f
r=B.F(y.N,y.c)
for(p=J.an(s),o=y.P;p.q();){q=p.gE(p)
J.b3(r,B.a0(J.i(o.a(q),"id")),B.dzk(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bGw
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1537}
A.cLS.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.h(w.e,x,x,x,x,C.aay,x,x)],v)
w=w.f
if(C.f.C(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.h(C.f.C(w),x,x,x,x,D.c5r,x,x)],v))}u.push(C.bO)
u.push(new B.am(B.A_(D.aDE,D.cgp,new A.cLP(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.am(B.ht(M.aaX,new A.cLQ(d),x),x)],v))
u.push(C.ap)
u.push(new B.am(B.cR(C.my,x,x,new A.cLR(d),x,x),x))
return B.bF(!0,new B.S(C.Ns,B.w(u,C.E,C.h,C.I),x),x,C.Y,!0)},
$S:32}
A.cLP.prototype={
$0(){return B.aq(this.a,!1).av("done")},
$S:0}
A.cLQ.prototype={
$0(){return B.aq(this.a,!1).av("open")},
$S:0}
A.cLR.prototype={
$0(){return B.aq(this.a,!1).by()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bv,[A.cHX,A.cHY,A.czK,A.czM,A.czV,A.czR,A.czS,A.czH,A.cc1,A.cc2,A.cjW,A.cjX,A.cjV,A.cTI,A.cLS])
w(A.aQW,B.fj)
w(A.aaf,B.dB)
w(A.aQV,B.dx)
x(B.bN,[A.czW,A.czN,A.czO,A.czJ,A.czP,A.czI,A.czQ,A.czT,A.czU,A.cc0,A.cc_,A.cc3,A.cbZ,A.cLP,A.cLQ,A.cLR])
w(A.czL,B.cL)
w(A.aKh,B.L)
w(A.P5,B.G)
w(A.aKi,B.Z)
w(A.aga,B.ev)})()
B.bq(b.typeUniverse,JSON.parse('{"aaf":{"G":[],"e":[],"f":[]},"P5":{"G":[],"e":[],"f":[]},"aQV":{"Z":["aaf"]},"aKi":{"Z":["P5"]},"aga":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.A
return{F:x("aw<t<nF>?>"),D:x("aw<dp?>"),R:x("eD"),v:x("en"),Z:x("pj"),e:x("D<a4<c,Bx>>"),B:x("D<dp?>"),E:x("r<eq>"),G:x("r<dp>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,Bx>"),P:x("a4<c,@>"),U:x("ez<+(c,c),c>"),w:x("dC"),N:x("c"),I:x("u0"),z:x("Bw"),c:x("Bx"),A:x("a7<+(c,c)>"),g:x("aKh"),q:x("dk"),h:x("a4<c,@>?"),X:x("L?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aDE=new B.ba(C.du,null,null,null,null,null)
D.aGH=new H.Kw(!1,!1,null,null)
D.aGO=new B.im(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bdp=x([D.aGO],y.p)
D.aGJ=new B.TE(D.bdp,0,null)
D.aGK=new B.im(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aGP=new B.im(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aGR=new E.Ey("Feito",null)
D.aGS=new E.Ey("As vossas tarefas",null)
D.aGT=new E.Ey("Pr\xf3ximas tarefas",null)
D.aH6=new B.dX("Nova",C.cW,null)
D.aHi=new B.li("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bGw=new B.c9(C.cH,[],B.A("c9<c,Bx>"))
D.cb4=new B.E("Sugest\xf5es para ti",null,C.b4,null,null,null,null,null,null,null)
D.bKa=new B.S(C.bz,D.cb4,null)
D.atd=new B.a3(20,2,20,10)
D.c89=new B.E("Com base no que tens procurado.",null,C.L,null,null,null,null,null,null,null)
D.bKb=new B.S(D.atd,D.c89,null)
D.cc2=new B.E("Criadas por voc\xeas, sem limite.",null,C.L,null,null,null,null,null,null,null)
D.bKA=new B.S(C.ky,D.cc2,null)
D.cjR=B.cc("aga")
D.bVQ=new B.fe([D.cjR],B.A("fe<kH>"))
D.c5r=new B.P(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cgp=new B.E("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cnU=new A.P5(null)
D.coa=new A.aga(null)
D.Af=new A.aQW(0,"todo")
D.acX=new A.aQW(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e04","dnj",()=>B.ey(new A.cTI(),null,!1,null,null,y.r))})()};
(a=>{a["64vAbOOE1/j0OXoCOo4gCWYfQn4="]=a.current})($__dart_deferred_initializers__);