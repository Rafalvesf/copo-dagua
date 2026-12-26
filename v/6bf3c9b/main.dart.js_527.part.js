((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,E,K,G,L,M,N,H,O,A={
dJU(d){var x=B.f7(new B.ez(new B.a7(Q.WQ,new A.cI2(d),y.A),new A.cI3(),y.U))
return x},
cI2:function cI2(d){this.a=d},
cI3:function cI3(){},
dzt(){return new A.aad(null)},
aQS:function aQS(d,e){this.a=d
this.b=e},
aad:function aad(d){this.a=d},
aQR:function aQR(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cA0:function cA0(d){this.a=d},
czP:function czP(){},
czQ:function czQ(){},
czR:function czR(){},
cA_:function cA_(){},
czS:function czS(d,e){this.a=d
this.b=e},
czT:function czT(d){this.a=d},
czO:function czO(d){this.a=d},
czU:function czU(d){this.a=d},
czN:function czN(d){this.a=d},
czV:function czV(d,e){this.a=d
this.b=e},
czW:function czW(){},
czX:function czX(){},
czY:function czY(d,e){this.a=d
this.b=e},
czZ:function czZ(d,e){this.a=d
this.b=e},
czM:function czM(){},
aKd:function aKd(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
P8:function P8(d){this.a=d},
aKe:function aKe(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cc8:function cc8(d){this.a=d},
cc7:function cc7(d,e){this.a=d
this.b=e},
cc9:function cc9(d){this.a=d},
cc6:function cc6(d,e){this.a=d
this.b=e},
cca:function cca(d,e){this.a=d
this.b=e},
cc5:function cc5(d){this.a=d},
ag6:function ag6(d){this.a=d},
ck2:function ck2(){},
ck3:function ck3(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ck1:function ck1(d){this.a=d},
dFm(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dJU(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
ddF(d,e,f){var x,w=B.dy(e,0,null)
if(w.gdd(w)==="/partners"){x=w.gem().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ae(d).ag("/partners",new N.Lx(x,!1),y.X)
return}B.ae(d).ag(e,null,y.X)},
Qs(d,e,f){return A.dMJ(d,e,f)},
dMJ(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Qs=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a0(0,$.zi().gb1(),y.I)
if(!f.ax)j.NA(f.a)
q=f.r
x=q==="parceiros"&&C.f.b2(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.a0(0,$.cq(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.aVW(s,p),$async$Qs)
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
return B.d(B.rC(d,e,p,null,null,null),$async$Qs)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a0(0,$.dns().gdO(),y.e),$async$Qs)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dFm(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a9p||l==null?18:19
break
case 18:x=20
return B.d(B.bO(null,new A.cLX(f,l),!1,d,!0,!1,null,y.N),$async$Qs)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.EV(f.a),$async$Qs)
case 24:if(d.e!=null)d.O(y.q).f.a4(B.c7(null,null,null,null,null,C.y,null,B.h('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.ddF(d,l,m)
case 22:x=1
break
case 19:if(q===C.a9o)j.Wi(f.a)
A.ddF(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$Qs,w)},
cTN:function cTN(){},
cLX:function cLX(d,e){this.a=d
this.b=e},
cLU:function cLU(d){this.a=d},
cLV:function cLV(d){this.a=d},
cLW:function cLW(d){this.a=d},
aVW(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aVW=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.P().b
p===$&&B.b()
x=3
return B.d(p.R("proposals").al(0,"partner_id, partner_profiles(business_name, cover_photo_url)").V("id",e).e7(0),$async$aVW)
case 3:u=g
p=J.a6(u)
t=B.Z(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.qc(d,t),$async$aVW)
case 4:r=g
p=s==null
q=B.w(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eC(r,q,t,B.w(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.j4)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aVW,w)}},D,P,Q
J=c[1]
B=c[0]
C=c[2]
F=c[139]
I=c[163]
E=c[148]
K=c[182]
G=c[157]
L=c[339]
M=c[123]
N=c[135]
H=c[85]
O=c[247]
A=a.updateHolder(c[52],A)
D=c[409]
P=c[78]
Q=c[410]
A.aQS.prototype={
I(){return"_TasksTab."+this.b}}
A.aad.prototype={
P(){return new A.aQR(D.Ag)}}
A.aQR.prototype={
ae(){this.aq()
B.jJ(new A.cA0(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gS().G($.zi(),y.z),e=B.U(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a7<1>")
C.e.n(e,new B.a7(d,new A.czP(),a1))
C.e.cI(e,new A.czQ())
x=f.b
w=x.length+new B.a7(d,new A.czR(),a1).gA(0)
v=w+e.length
u=new A.cA_()
t=y.p
s=B.a([new B.qN(new A.czS(h,a2),"Nova tarefa",g)],t)
r=h.w
r=B.a([new B.ep("Por fazer",r===D.Ag,w,new A.czT(h),g),new B.ep("Feito",r===D.acW,e.length,new A.czU(h),g)],y.E)
q=e.length
p=v===0?0:q/v
q=B.a([new B.pw(s,g),D.aHg,new K.me(r,16,!1,g),B.vk(g,g,"O vosso plano",C.hL,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.Ag){e=B.a([D.cnu,D.aGR],t)
if(x.length===0)e.push(D.aGH)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.I)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.a9q?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.C(C.e.gJ(C.f.eV(k,B.aU("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a1(k,", ")
i=n.ax?g:D.aH4
s.push(new B.io(D.aGF,n.e,k,i,!0,new A.czV(h,n),!1,g))}e.push(B.eR(s,0))}e.push(D.aGQ)
e.push(D.bKf)
x=B.a([],t)
if(!new B.a7(d,new A.czW(),a1).gW(0).q())x.push(D.aGI)
else for(d=C.e.gW(d),a0=new B.fE(d,new A.czX(),a0.i("fE<1>"));a0.q();){a1=d.gE(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.io(new H.Ky(!1,!1,new A.czY(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.eR(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aGN)
else for(o=0;o<e.length;e.length===a0||(0,B.I)(e),++o){n=e[o]
d.push(new B.io(O.PT,n.e,new A.czZ(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aGP,B.eR(d,0)],t))}return B.cO(g,C.cS,B.nR(D.bVi,40,q,g,!0,!1),!0,g)},
L1(d,e){return this.biV(d,e)},
biV(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$L1=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bO(null,new A.czM(),!1,d,!0,!0,null,y.g),$async$L1)
case 3:q=g
if(q==null){x=1
break}u=e.a0(0,$.zi().gb1(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.Mn(q.d,s,r,t),$async$L1)
case 4:case 1:return B.l(v,w)}})
return B.m($async$L1,w)}}
A.aKd.prototype={}
A.P8.prototype={
P(){var x=$.aa()
return new A.aKe(new B.aI(C.an,x),new B.aI(C.an,x))}}
A.aKe.prototype={
m(){var x=this.d,w=$.aa()
x.a_$=w
x.X$=0
x=this.e
x.a_$=w
x.X$=0
this.a7()},
t(d){var x=this,w=null,v=B.aS(d,w,y.w).w
return B.dT(B.x(B.a([B.h("Nova tarefa",w,w,w,w,B.az(d).ok.r,w,w),C.a0,G.zs(x.d,x.w,"T\xedtulo"),C.S,G.zs(x.e,w,"Descri\xe7\xe3o (opcional)"),C.S,M.d43("Prazo (opcional)",new A.cc8(x),x.f),C.aA,new P.a1G(x.r,new A.cc9(x),w),C.a0,new B.h_("Adicionar",new A.cca(x,d),!1,w)],y.p),C.E,C.h,C.I),C.y,w,new B.a2(20,20,20,v.f.d+20),w,C.au)}}
A.ag6.prototype={
Lc(d,e,f,g){return this.b9Y(0,e,f,g)},
b9Y(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$Lc=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cU3(g.a)
x=3
return B.d(f.a0(0,$.wF().$1(g.a).gdO(),y.B),$async$Lc)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(I.Uy(e,u,!1),$async$Lc)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Lc,w)},
b8(d,e){var x,w,v,u,t,s=y.T,r=e.G(B.cB($.cq(),new A.ck2(),y.v,s),s)
s=e.G($.cUY().$1(new B.Zh(null,4,r)),y.F)
x=s.gv(s)
if(x==null||J.dD(x))return C.a9
s=B.a([],y.G)
for(w=J.c9(x),v=w.gW(x),u=y.D;v.q();){t=v.gE(v)
t=e.G($.wF().$1(t.a),u)
t=t.gv(t)
if(t!=null)s.push(t)}v=B.aN(y.N)
for(w=w.gW(x);w.q();){u=w.gE(w)
if(u.f)v.B(0,u.a)}return new B.S(C.CF,B.x(B.a([D.bJR,D.bJS,new F.Lt(s,new A.ck3(this,d,e,x),v,null)],y.p),C.E,C.h,C.l),null)}}
var z=a.updateTypes(["P8(N)","~(dH)","C(nI)"])
A.cI2.prototype={
$1(d){return d.a===this.a},
$S:310}
A.cI3.prototype={
$1(d){return d.b},
$S:1526}
A.cA0.prototype={
$0(){return this.a.gS().a0(0,$.zi().gb1(),y.I).nA()},
$S:1}
A.czP.prototype={
$1(d){return d.x===C.Ib},
$S:106}
A.czQ.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bD(0,x==null?d.ch:x)},
$S:392}
A.czR.prototype={
$1(d){return d.x===C.l2},
$S:106}
A.cA_.prototype={
$1(d){return C.f.aO(C.j.k(B.aw(d)),2,"0")+"/"+C.f.aO(C.j.k(B.aq(d)),2,"0")},
$S:137}
A.czS.prototype={
$0(){var x=this.a
return x.L1(this.b,x.gS())},
$S:0}
A.czT.prototype={
$0(){var x=this.a
return x.p(new A.czO(x))},
$S:0}
A.czO.prototype={
$0(){return this.a.w=D.Ag},
$S:0}
A.czU.prototype={
$0(){var x=this.a
return x.p(new A.czN(x))},
$S:0}
A.czN.prototype={
$0(){return this.a.w=D.acW},
$S:0}
A.czV.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.Qs(w,x.gS(),this.b)},
$S:0}
A.czW.prototype={
$1(d){return d.x===C.l2},
$S:106}
A.czX.prototype={
$1(d){return d.x===C.l2},
$S:106}
A.czY.prototype={
$0(){return this.a.gS().a0(0,$.zi().gb1(),y.I).EV(this.b.a)},
$S:0}
A.czZ.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.czM.prototype={
$1(d){return D.cne},
$S:z+0}
A.cc8.prototype={
$1(d){var x=this.a
return x.p(new A.cc7(x,d))},
$S:372}
A.cc7.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cc9.prototype={
$1(d){var x=this.a
return x.p(new A.cc6(x,d))},
$S:89}
A.cc6.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cca.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.cc5(u))
if(u.w!=null)return
x=B.an(this.b,!1)
w=C.f.C(u.d.a.a)
v=C.f.C(u.e.a.a)
if(v.length===0)v=null
x.ao(new A.aKd(w,v,u.f,u.r))},
$S:0}
A.cc5.prototype={
$0(){var x=this.a
x.w=C.f.C(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.ck2.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:37}
A.ck3.prototype={
$1(d){var x=this
return x.a.Lc(0,x.b,x.c,J.cVp(x.d,new A.ck1(d)))},
$S:z+1}
A.ck1.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.cTN.prototype={
$1(d){return this.aH8(d)},
aH8(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&B.b()
x=7
return B.d(p.R("task_templates").ct(0),$async$$1)
case 7:s=f
r=B.E(y.N,y.c)
for(p=J.ao(s),o=y.P;p.q();){q=p.gE(p)
J.b5(r,B.Z(J.i(o.a(q),"id")),B.dzs(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bGc
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1527}
A.cLX.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.h(w.e,x,x,x,x,C.aaw,x,x)],v)
w=w.f
if(C.f.C(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.h(C.f.C(w),x,x,x,x,D.c4R,x,x)],v))}u.push(C.bO)
u.push(new B.am(B.zY(D.aDy,D.cfO,new A.cLU(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.am(B.ht(L.aaV,new A.cLV(d),x),x)],v))
u.push(C.ar)
u.push(new B.am(B.cR(C.mx,x,x,new A.cLW(d),x,x),x))
return B.bF(!0,new B.S(C.NA,B.x(u,C.E,C.h,C.I),x),x,C.Y,!0)},
$S:33}
A.cLU.prototype={
$0(){return B.an(this.a,!1).ao("done")},
$S:0}
A.cLV.prototype={
$0(){return B.an(this.a,!1).ao("open")},
$S:0}
A.cLW.prototype={
$0(){return B.an(this.a,!1).by()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bt,[A.cI2,A.cI3,A.czP,A.czR,A.cA_,A.czW,A.czX,A.czM,A.cc8,A.cc9,A.ck2,A.ck3,A.ck1,A.cTN,A.cLX])
w(A.aQS,B.fj)
w(A.aad,B.dE)
w(A.aQR,B.dA)
x(B.bT,[A.cA0,A.czS,A.czT,A.czO,A.czU,A.czN,A.czV,A.czY,A.czZ,A.cc7,A.cc6,A.cca,A.cc5,A.cLU,A.cLV,A.cLW])
w(A.czQ,B.cJ)
w(A.aKd,B.L)
w(A.P8,B.H)
w(A.aKe,B.a0)
w(A.ag6,B.eK)})()
B.bD(b.typeUniverse,JSON.parse('{"aad":{"H":[],"e":[],"f":[]},"P8":{"H":[],"e":[],"f":[]},"aQR":{"a0":["aad"]},"aKe":{"a0":["P8"]},"ag6":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.B
return{F:x("ax<t<nI>?>"),D:x("ax<dH?>"),R:x("eC"),v:x("ex"),Z:x("pm"),e:x("D<a3<c,Bz>>"),B:x("D<dH?>"),E:x("r<ep>"),G:x("r<dH>"),s:x("r<c>"),p:x("r<e>"),r:x("a3<c,Bz>"),P:x("a3<c,@>"),U:x("ez<+(c,c),c>"),w:x("dS"),N:x("c"),I:x("u1"),z:x("By"),c:x("Bz"),A:x("a7<+(c,c)>"),g:x("aKd"),q:x("dj"),h:x("a3<c,@>?"),X:x("L?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aDy=new B.b8(C.cP,null,null,null,null,null)
D.aGF=new H.Ky(!1,!1,null,null)
D.aGM=new B.io(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bdb=x([D.aGM],y.p)
D.aGH=new B.TF(D.bdb,0,null)
D.aGI=new B.io(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aGN=new B.io(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aGP=new E.EA("Feito",null)
D.aGQ=new E.EA("As vossas tarefas",null)
D.aGR=new E.EA("Pr\xf3ximas tarefas",null)
D.aH4=new B.dY("Nova",C.cV,null)
D.aHg=new B.li("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bGc=new B.ca(C.cJ,[],B.B("ca<c,Bz>"))
D.cau=new B.F("Sugest\xf5es para ti",null,C.b4,null,null,null,null,null,null,null)
D.bJR=new B.S(C.bC,D.cau,null)
D.atb=new B.a2(20,2,20,10)
D.c7A=new B.F("Com base no que tens procurado.",null,C.L,null,null,null,null,null,null,null)
D.bJS=new B.S(D.atb,D.c7A,null)
D.cbt=new B.F("Criadas por voc\xeas, sem limite.",null,C.L,null,null,null,null,null,null,null)
D.bKf=new B.S(C.kA,D.cbt,null)
D.cjc=B.cc("ag6")
D.bVi=new B.fd([D.cjc],B.B("fd<l_>"))
D.c4R=new B.O(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cfO=new B.F("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cne=new A.P8(null)
D.cnu=new A.ag6(null)
D.Ag=new A.aQS(0,"todo")
D.acW=new A.aQS(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e0h","dns",()=>B.ey(new A.cTN(),null,!1,null,null,y.r))})()};
(a=>{a["G/xGVzt3Ji5h8WGnIB8e6Qu49Z8="]=a.current})($__dart_deferred_initializers__);