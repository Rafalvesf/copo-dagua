((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,E,K,G,L,M,N,H,O,A={
dJK(d){var x=B.f9(new B.eA(new B.a7(Q.WR,new A.cHW(d),y.A),new A.cHX(),y.U))
return x},
cHW:function cHW(d){this.a=d},
cHX:function cHX(){},
dzj(){return new A.aad(null)},
aQT:function aQT(d,e){this.a=d
this.b=e},
aad:function aad(d){this.a=d},
aQS:function aQS(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
czU:function czU(d){this.a=d},
czI:function czI(){},
czJ:function czJ(){},
czK:function czK(){},
czT:function czT(){},
czL:function czL(d,e){this.a=d
this.b=e},
czM:function czM(d){this.a=d},
czH:function czH(d){this.a=d},
czN:function czN(d){this.a=d},
czG:function czG(d){this.a=d},
czO:function czO(d,e){this.a=d
this.b=e},
czP:function czP(){},
czQ:function czQ(){},
czR:function czR(d,e){this.a=d
this.b=e},
czS:function czS(d,e){this.a=d
this.b=e},
czF:function czF(){},
aKe:function aKe(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
P5:function P5(d){this.a=d},
aKf:function aKf(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cc4:function cc4(d){this.a=d},
cc3:function cc3(d,e){this.a=d
this.b=e},
cc5:function cc5(d){this.a=d},
cc2:function cc2(d,e){this.a=d
this.b=e},
cc6:function cc6(d,e){this.a=d
this.b=e},
cc1:function cc1(d){this.a=d},
ag8:function ag8(d){this.a=d},
cjZ:function cjZ(){},
ck_:function ck_(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cjY:function cjY(d){this.a=d},
dFd(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dJK(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
ddv(d,e,f){var x,w=B.dA(e,0,null)
if(w.gdd(w)==="/partners"){x=w.gen().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ae(d).ag("/partners",new N.Lu(x,!1),y.X)
return}B.ae(d).ag(e,null,y.X)},
Qr(d,e,f){return A.dMz(d,e,f)},
dMz(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Qr=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a1(0,$.zj().gb1(),y.I)
if(!f.ax)j.NA(f.a)
q=f.r
x=q==="parceiros"&&C.f.b2(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.a1(0,$.cp(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.aVX(s,p),$async$Qr)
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
return B.d(e.a1(0,$.dnh().gdO(),y.e),$async$Qr)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dFd(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a9o||l==null?18:19
break
case 18:x=20
return B.d(B.bQ(null,new A.cLR(f,l),!1,d,!0,!1,null,y.N),$async$Qr)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.EU(f.a),$async$Qr)
case 24:if(d.e!=null)d.O(y.q).f.a4(B.c7(null,null,null,null,null,C.y,null,B.h('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.ddv(d,l,m)
case 22:x=1
break
case 19:if(q===C.a9n)j.Wh(f.a)
A.ddv(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$Qr,w)},
cTI:function cTI(){},
cLR:function cLR(d,e){this.a=d
this.b=e},
cLO:function cLO(d){this.a=d},
cLP:function cLP(d){this.a=d},
cLQ:function cLQ(d){this.a=d},
aVX(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aVX=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&B.b()
x=3
return B.d(p.R("proposals").al(0,"partner_id, partner_profiles(business_name, cover_photo_url)").V("id",e).e8(0),$async$aVX)
case 3:u=g
p=J.a6(u)
t=B.a0(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.qa(d,t),$async$aVX)
case 4:r=g
p=s==null
q=B.w(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eD(r,q,t,B.w(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.j1)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aVX,w)}},D,P,Q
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
A.aQT.prototype={
I(){return"_TasksTab."+this.b}}
A.aad.prototype={
P(){return new A.aQS(D.Af)}}
A.aQS.prototype={
ac(){this.ap()
B.jJ(new A.czU(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gS().G($.zj(),y.z),e=B.U(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a7<1>")
C.e.n(e,new B.a7(d,new A.czI(),a1))
C.e.cu(e,new A.czJ())
x=f.b
w=x.length+new B.a7(d,new A.czK(),a1).gA(0)
v=w+e.length
u=new A.czT()
t=y.p
s=B.a([new B.qN(new A.czL(h,a2),"Nova tarefa",g)],t)
r=h.w
r=B.a([new B.eq("Por fazer",r===D.Af,w,new A.czM(h),g),new B.eq("Feito",r===D.acX,e.length,new A.czN(h),g)],y.E)
q=e.length
p=v===0?0:q/v
q=B.a([new B.pu(s,g),D.aHk,new K.mf(r,16,!1,g),B.vm(g,g,"O vosso plano",C.hH,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.Af){e=B.a([D.cof,D.aGV],t)
if(x.length===0)e.push(D.aGL)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.I)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.a9p?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.C(C.e.gJ(C.f.eW(k,B.aU("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a0(k," \xb7 ")
i=n.ax?g:D.aH8
s.push(new B.im(D.aGJ,n.e,k,i,!0,new A.czO(h,n),!1,g))}e.push(B.eQ(s,0))}e.push(D.aGU)
e.push(D.bKE)
x=B.a([],t)
if(!new B.a7(d,new A.czP(),a1).gW(0).q())x.push(D.aGM)
else for(d=C.e.gW(d),a0=new B.fE(d,new A.czQ(),a0.i("fE<1>"));a0.q();){a1=d.gE(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.im(new H.Kw(!1,!1,new A.czR(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.eQ(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aGR)
else for(o=0;o<e.length;e.length===a0||(0,B.I)(e),++o){n=e[o]
d.push(new B.im(O.PT,n.e,new A.czS(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aGT,B.eQ(d,0)],t))}return B.cO(g,C.cS,B.nP(D.bVW,40,q,g,!0,!1),!0,g)},
L2(d,e){return this.biU(d,e)},
biU(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$L2=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bQ(null,new A.czF(),!1,d,!0,!0,null,y.g),$async$L2)
case 3:q=g
if(q==null){x=1
break}u=e.a1(0,$.zj().gb1(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.Mn(q.d,s,r,t),$async$L2)
case 4:case 1:return B.l(v,w)}})
return B.m($async$L2,w)}}
A.aKe.prototype={}
A.P5.prototype={
P(){var x=$.ab()
return new A.aKf(new B.aI(C.ap,x),new B.aI(C.ap,x))}}
A.aKf.prototype={
m(){var x=this.d,w=$.ab()
x.a_$=w
x.X$=0
x=this.e
x.a_$=w
x.X$=0
this.a7()},
t(d){var x=this,w=null,v=B.aT(d,w,y.w).w
return B.dU(B.x(B.a([B.h("Nova tarefa",w,w,w,w,B.az(d).ok.r,w,w),C.a_,G.zt(x.d,x.w,"T\xedtulo"),C.T,G.zt(x.e,w,"Descri\xe7\xe3o (opcional)"),C.T,L.d3W("Prazo (opcional)",new A.cc4(x),x.f),C.aA,new P.a1I(x.r,new A.cc5(x),w),C.a_,new B.h_("Adicionar",new A.cc6(x,d),!1,w)],y.p),C.E,C.h,C.I),C.y,w,new B.a3(20,20,20,v.f.d+20),w,C.au)}}
A.ag8.prototype={
Ld(d,e,f,g){return this.b9Y(0,e,f,g)},
b9Y(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$Ld=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cTZ(g.a)
x=3
return B.d(f.a1(0,$.wG().$1(g.a).gdO(),y.B),$async$Ld)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(I.Uy(e,u,!1),$async$Ld)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Ld,w)},
b8(d,e){var x,w,v,u,t,s=y.T,r=e.G(B.cz($.cp(),new A.cjZ(),y.v,s),s)
s=e.G($.cUT().$1(new B.Zj(null,4,r)),y.F)
x=s.gv(s)
if(x==null||J.dF(x))return C.a8
s=B.a([],y.G)
for(w=J.cb(x),v=w.gW(x),u=y.D;v.q();){t=v.gE(v)
t=e.G($.wG().$1(t.a),u)
t=t.gv(t)
if(t!=null)s.push(t)}v=B.aN(y.N)
for(w=w.gW(x);w.q();){u=w.gE(w)
if(u.f)v.B(0,u.a)}return new B.S(C.CK,B.x(B.a([D.bKe,D.bKf,new F.Lq(s,new A.ck_(this,d,e,x),v,null)],y.p),C.E,C.h,C.l),null)}}
var z=a.updateTypes(["P5(M)","~(dq)","C(nF)"])
A.cHW.prototype={
$1(d){return d.a===this.a},
$S:460}
A.cHX.prototype={
$1(d){return d.b},
$S:1535}
A.czU.prototype={
$0(){return this.a.gS().a1(0,$.zj().gb1(),y.I).nA()},
$S:1}
A.czI.prototype={
$1(d){return d.x===C.Id},
$S:105}
A.czJ.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bA(0,x==null?d.ch:x)},
$S:424}
A.czK.prototype={
$1(d){return d.x===C.l2},
$S:105}
A.czT.prototype={
$1(d){return C.f.aO(C.j.k(B.aw(d)),2,"0")+"/"+C.f.aO(C.j.k(B.aq(d)),2,"0")},
$S:147}
A.czL.prototype={
$0(){var x=this.a
return x.L2(this.b,x.gS())},
$S:0}
A.czM.prototype={
$0(){var x=this.a
return x.p(new A.czH(x))},
$S:0}
A.czH.prototype={
$0(){return this.a.w=D.Af},
$S:0}
A.czN.prototype={
$0(){var x=this.a
return x.p(new A.czG(x))},
$S:0}
A.czG.prototype={
$0(){return this.a.w=D.acX},
$S:0}
A.czO.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.Qr(w,x.gS(),this.b)},
$S:0}
A.czP.prototype={
$1(d){return d.x===C.l2},
$S:105}
A.czQ.prototype={
$1(d){return d.x===C.l2},
$S:105}
A.czR.prototype={
$0(){return this.a.gS().a1(0,$.zj().gb1(),y.I).EU(this.b.a)},
$S:0}
A.czS.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.czF.prototype={
$1(d){return D.cnZ},
$S:z+0}
A.cc4.prototype={
$1(d){var x=this.a
return x.p(new A.cc3(x,d))},
$S:510}
A.cc3.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cc5.prototype={
$1(d){var x=this.a
return x.p(new A.cc2(x,d))},
$S:141}
A.cc2.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cc6.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.cc1(u))
if(u.w!=null)return
x=B.ap(this.b,!1)
w=C.f.C(u.d.a.a)
v=C.f.C(u.e.a.a)
if(v.length===0)v=null
x.aq(new A.aKe(w,v,u.f,u.r))},
$S:0}
A.cc1.prototype={
$0(){var x=this.a
x.w=C.f.C(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cjZ.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:37}
A.ck_.prototype={
$1(d){var x=this
return x.a.Ld(0,x.b,x.c,J.cVk(x.d,new A.cjY(d)))},
$S:z+1}
A.cjY.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.cTI.prototype={
$1(d){return this.aH7(d)},
aH7(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.R("task_templates").ct(0),$async$$1)
case 7:s=f
r=B.E(y.N,y.c)
for(p=J.an(s),o=y.P;p.q();){q=p.gE(p)
J.b3(r,B.a0(J.i(o.a(q),"id")),B.dzi(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bGz
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1536}
A.cLR.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.h(w.e,x,x,x,x,C.aax,x,x)],v)
w=w.f
if(C.f.C(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.h(C.f.C(w),x,x,x,x,D.c5y,x,x)],v))}u.push(C.bO)
u.push(new B.am(B.zZ(D.aDF,D.cgv,new A.cLO(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.am(B.ht(M.aaW,new A.cLP(d),x),x)],v))
u.push(C.ao)
u.push(new B.am(B.cR(C.mz,x,x,new A.cLQ(d),x,x),x))
return B.bF(!0,new B.S(C.Nt,B.x(u,C.E,C.h,C.I),x),x,C.Y,!0)},
$S:33}
A.cLO.prototype={
$0(){return B.ap(this.a,!1).aq("done")},
$S:0}
A.cLP.prototype={
$0(){return B.ap(this.a,!1).aq("open")},
$S:0}
A.cLQ.prototype={
$0(){return B.ap(this.a,!1).by()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bv,[A.cHW,A.cHX,A.czI,A.czK,A.czT,A.czP,A.czQ,A.czF,A.cc4,A.cc5,A.cjZ,A.ck_,A.cjY,A.cTI,A.cLR])
w(A.aQT,B.fj)
w(A.aad,B.dB)
w(A.aQS,B.dx)
x(B.bN,[A.czU,A.czL,A.czM,A.czH,A.czN,A.czG,A.czO,A.czR,A.czS,A.cc3,A.cc2,A.cc6,A.cc1,A.cLO,A.cLP,A.cLQ])
w(A.czJ,B.cL)
w(A.aKe,B.L)
w(A.P5,B.G)
w(A.aKf,B.a_)
w(A.ag8,B.ev)})()
B.bq(b.typeUniverse,JSON.parse('{"aad":{"G":[],"e":[],"f":[]},"P5":{"G":[],"e":[],"f":[]},"aQS":{"a_":["aad"]},"aKf":{"a_":["P5"]},"ag8":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.A
return{F:x("ax<t<nF>?>"),D:x("ax<dq?>"),R:x("eD"),v:x("en"),Z:x("pk"),e:x("D<a4<c,By>>"),B:x("D<dq?>"),E:x("r<eq>"),G:x("r<dq>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,By>"),P:x("a4<c,@>"),U:x("eA<+(c,c),c>"),w:x("dC"),N:x("c"),I:x("u1"),z:x("Bx"),c:x("By"),A:x("a7<+(c,c)>"),g:x("aKe"),q:x("dj"),h:x("a4<c,@>?"),X:x("L?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aDF=new B.ba(C.du,null,null,null,null,null)
D.aGJ=new H.Kw(!1,!1,null,null)
D.aGQ=new B.im(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bdr=x([D.aGQ],y.p)
D.aGL=new B.TF(D.bdr,0,null)
D.aGM=new B.im(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aGR=new B.im(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aGT=new E.Ey("Feito",null)
D.aGU=new E.Ey("As vossas tarefas",null)
D.aGV=new E.Ey("Pr\xf3ximas tarefas",null)
D.aH8=new B.dX("Nova",C.cW,null)
D.aHk=new B.li("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bGz=new B.c9(C.cH,[],B.A("c9<c,By>"))
D.cb9=new B.F("Sugest\xf5es para ti",null,C.b3,null,null,null,null,null,null,null)
D.bKe=new B.S(C.by,D.cb9,null)
D.atf=new B.a3(20,2,20,10)
D.c8g=new B.F("Com base no que tens procurado.",null,C.L,null,null,null,null,null,null,null)
D.bKf=new B.S(D.atf,D.c8g,null)
D.cc7=new B.F("Criadas por voc\xeas, sem limite.",null,C.L,null,null,null,null,null,null,null)
D.bKE=new B.S(C.kA,D.cc7,null)
D.cjW=B.cc("ag8")
D.bVW=new B.fe([D.cjW],B.A("fe<l0>"))
D.c5y=new B.P(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cgv=new B.F("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cnZ=new A.P5(null)
D.cof=new A.ag8(null)
D.Af=new A.aQT(0,"todo")
D.acX=new A.aQT(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e06","dnh",()=>B.ez(new A.cTI(),null,!1,null,null,y.r))})()};
(a=>{a["mYaYHwOmE3Shz673vcTy8dSkQC4="]=a.current})($__dart_deferred_initializers__);