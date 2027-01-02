((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,E,K,G,L,M,N,H,O,A={
dKw(d){var x=B.eU(new B.ey(new B.a7(Q.WL,new A.cIl(d),y.A),new A.cIm(),y.U))
return x},
cIl:function cIl(d){this.a=d},
cIm:function cIm(){},
dA_(){return new A.aa9(null)},
aQS:function aQS(d,e){this.a=d
this.b=e},
aa9:function aa9(d){this.a=d},
aQR:function aQR(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cAc:function cAc(d){this.a=d},
cA0:function cA0(){},
cA1:function cA1(){},
cA2:function cA2(){},
cAb:function cAb(){},
cA3:function cA3(d,e){this.a=d
this.b=e},
cA4:function cA4(d){this.a=d},
cA_:function cA_(d){this.a=d},
cA5:function cA5(d){this.a=d},
czZ:function czZ(d){this.a=d},
cA6:function cA6(d,e){this.a=d
this.b=e},
cA7:function cA7(){},
cA8:function cA8(){},
cA9:function cA9(d,e){this.a=d
this.b=e},
cAa:function cAa(d,e){this.a=d
this.b=e},
czY:function czY(){},
aKb:function aKb(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
P9:function P9(d){this.a=d},
aKc:function aKc(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cbS:function cbS(d){this.a=d},
cbR:function cbR(d,e){this.a=d
this.b=e},
cbT:function cbT(d){this.a=d},
cbQ:function cbQ(d,e){this.a=d
this.b=e},
cbU:function cbU(d,e){this.a=d
this.b=e},
cbP:function cbP(d){this.a=d},
afZ:function afZ(d){this.a=d},
ck_:function ck_(){},
ck0:function ck0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cjZ:function cjZ(d){this.a=d},
dFY(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dKw(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
de1(d,e,f){var x,w=B.dm(e,0,null)
if(w.gdc(w)==="/partners"){x=w.gej().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ae(d).ag("/partners",new N.LB(x,!1),y.X)
return}B.ae(d).ag(e,null,y.X)},
Qr(d,e,f){return A.dNq(d,e,f)},
dNq(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Qr=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a_(0,$.wF().gb0(),y.I)
if(!f.ax)j.Nw(f.a)
q=f.r
x=q==="parceiros"&&C.f.b2(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.a_(0,$.cp(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.aVY(s,p),$async$Qr)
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
return B.d(B.rF(d,e,p,null,null,null),$async$Qr)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a_(0,$.dnX().gdL(),y.e),$async$Qr)
case 17:n=h
p=f.c
m=p==null?null:J.h(n,p)
l=m==null?null:m.x
if(l==null)l=A.dFY(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a9g||l==null?18:19
break
case 18:x=20
return B.d(B.bO(null,new A.cMl(f,l),!1,d,!0,!1,null,y.N),$async$Qr)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.EO(f.a),$async$Qr)
case 24:if(d.e!=null)d.O(y.q).f.a3(B.c6(null,null,null,null,null,C.x,null,B.i('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.de1(d,l,m)
case 22:x=1
break
case 19:if(q===C.a9f)j.Wj(f.a)
A.de1(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$Qr,w)},
cUh:function cUh(){},
cMl:function cMl(d,e){this.a=d
this.b=e},
cMi:function cMi(d){this.a=d},
cMj:function cMj(d){this.a=d},
cMk:function cMk(d){this.a=d},
aVY(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aVY=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.P().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").aj(0,"partner_id, partner_profiles(business_name, cover_photo_url)").V("id",e).e6(0),$async$aVY)
case 3:u=g
p=J.a6(u)
t=B.X(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.p4(d,t),$async$aVY)
case 4:r=g
p=s==null
q=B.x(p?null:J.h(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eA(r,q,t,B.x(p?null:J.h(s,"cover_photo_url")),d,t,null,null,0,null,null,C.ip)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aVY,w)}},D,P,Q
J=c[1]
B=c[0]
C=c[2]
F=c[138]
I=c[163]
E=c[147]
K=c[180]
G=c[157]
L=c[330]
M=c[122]
N=c[134]
H=c[84]
O=c[238]
A=a.updateHolder(c[52],A)
D=c[402]
P=c[77]
Q=c[403]
A.aQS.prototype={
I(){return"_TasksTab."+this.b}}
A.aa9.prototype={
P(){return new A.aQR(D.Am)}}
A.aQR.prototype={
af(){this.au()
B.jI(new A.cAc(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gR().G($.wF(),y.z),e=B.W(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a7<1>")
C.e.n(e,new B.a7(d,new A.cA0(),a1))
C.e.cl(e,new A.cA1())
x=f.b
w=x.length+new B.a7(d,new A.cA2(),a1).gA(0)
v=w+e.length
u=new A.cAb()
t=y.p
s=B.a([new B.qN(new A.cA3(h,a2),"Nova tarefa",g)],t)
r=h.w
r=B.a([new B.eE("Por fazer",r===D.Am,w,new A.cA4(h),g),new B.eE("Feito",r===D.acT,e.length,new A.cA5(h),g)],y.E)
q=e.length
p=v===0?0:q/v
q=B.a([new B.on(s,g),D.aHl,new K.n3(r,16,!1,g),B.xK(g,g,"O vosso plano",C.iq,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.Am){e=B.a([D.cnX,D.aGW],t)
if(x.length===0)e.push(D.aGM)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.H)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.a9h?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gJ(C.f.ew(k,B.aT("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a2(k,", ")
i=n.ax?g:D.aH9
s.push(new B.im(D.aGK,n.e,k,i,!0,new A.cA6(h,n),!1,g))}e.push(B.eV(s,0))}e.push(D.aGV)
e.push(D.bKr)
x=B.a([],t)
if(!new B.a7(d,new A.cA7(),a1).gW(0).q())x.push(D.aGN)
else for(d=C.e.gW(d),a0=new B.fg(d,new A.cA8(),a0.i("fg<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.im(new H.KD(!1,!1,new A.cA9(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.eV(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aGS)
else for(o=0;o<e.length;e.length===a0||(0,B.H)(e),++o){n=e[o]
d.push(new B.im(O.PJ,n.e,new A.cAa(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aGU,B.eV(d,0)],t))}return B.cO(g,C.cP,B.nO(D.bVH,40,q,g,!0,!1),!0,g)},
KZ(d,e){return this.biV(d,e)},
biV(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$KZ=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bO(null,new A.czY(),!1,d,!0,!0,null,y.g),$async$KZ)
case 3:q=g
if(q==null){x=1
break}u=e.a_(0,$.wF().gb0(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.Mk(q.d,s,r,t),$async$KZ)
case 4:case 1:return B.l(v,w)}})
return B.m($async$KZ,w)}}
A.aKb.prototype={}
A.P9.prototype={
P(){var x=$.ab()
return new A.aKc(new B.aL(C.at,x),new B.aL(C.at,x))}}
A.aKc.prototype={
m(){var x=this.d,w=$.ab()
x.a0$=w
x.X$=0
x=this.e
x.a0$=w
x.X$=0
this.a9()},
t(d){var x=this,w=null,v=B.aR(d,w,y.w).w
return B.e_(B.w(B.a([B.i("Nova tarefa",w,w,w,w,B.aG(d).ok.r,w,w),C.a_,G.zu(x.d,x.w,"T\xedtulo"),C.V,G.zu(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,M.d4u("Prazo (opcional)",new A.cbS(x),x.f),C.aD,new P.a1y(x.r,new A.cbT(x),w),C.a_,new B.fX("Adicionar",new A.cbU(x,d),!1,w)],y.p),C.E,C.h,C.I),C.x,w,new B.Z(20,20,20,v.f.d+20),w,C.av)}}
A.afZ.prototype={
L9(d,e,f,g){return this.b9Z(0,e,f,g)},
b9Z(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$L9=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cUy(g.a)
x=3
return B.d(f.a_(0,$.wC().$1(g.a).gdL(),y.B),$async$L9)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(I.UA(e,u,!1),$async$L9)
case 4:case 1:return B.l(v,w)}})
return B.m($async$L9,w)},
b8(d,e){var x,w,v,u,t,s=y.T,r=e.G(B.cy($.cp(),new A.ck_(),y.v,s),s)
s=e.G($.cVs().$1(new B.Z7(null,4,r)),y.F)
x=s.gv(s)
if(x==null||J.dE(x))return C.a9
s=B.a([],y.G)
for(w=J.c7(x),v=w.gW(x),u=y.D;v.q();){t=v.gD(v)
t=e.G($.wC().$1(t.a),u)
t=t.gv(t)
if(t!=null)s.push(t)}v=B.aO(y.N)
for(w=w.gW(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.Q(C.CI,B.w(B.a([D.bK1,D.bK2,new F.Lx(s,new A.ck0(this,d,e,x),v,null)],y.p),C.E,C.h,C.k),null)}}
var z=a.updateTypes(["P9(M)","~(dH)","B(nF)"])
A.cIl.prototype={
$1(d){return d.a===this.a},
$S:270}
A.cIm.prototype={
$1(d){return d.b},
$S:1529}
A.cAc.prototype={
$0(){return this.a.gR().a_(0,$.wF().gb0(),y.I).mG()},
$S:1}
A.cA0.prototype={
$1(d){return d.x===C.I5},
$S:95}
A.cA1.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.by(0,x==null?d.ch:x)},
$S:309}
A.cA2.prototype={
$1(d){return d.x===C.l5},
$S:95}
A.cAb.prototype={
$1(d){return C.f.aP(C.j.k(B.aw(d)),2,"0")+"/"+C.f.aP(C.j.k(B.ap(d)),2,"0")},
$S:128}
A.cA3.prototype={
$0(){var x=this.a
return x.KZ(this.b,x.gR())},
$S:0}
A.cA4.prototype={
$0(){var x=this.a
return x.p(new A.cA_(x))},
$S:0}
A.cA_.prototype={
$0(){return this.a.w=D.Am},
$S:0}
A.cA5.prototype={
$0(){var x=this.a
return x.p(new A.czZ(x))},
$S:0}
A.czZ.prototype={
$0(){return this.a.w=D.acT},
$S:0}
A.cA6.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.Qr(w,x.gR(),this.b)},
$S:0}
A.cA7.prototype={
$1(d){return d.x===C.l5},
$S:95}
A.cA8.prototype={
$1(d){return d.x===C.l5},
$S:95}
A.cA9.prototype={
$0(){return this.a.gR().a_(0,$.wF().gb0(),y.I).EO(this.b.a)},
$S:0}
A.cAa.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.czY.prototype={
$1(d){return D.cnI},
$S:z+0}
A.cbS.prototype={
$1(d){var x=this.a
return x.p(new A.cbR(x,d))},
$S:518}
A.cbR.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cbT.prototype={
$1(d){var x=this.a
return x.p(new A.cbQ(x,d))},
$S:121}
A.cbQ.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cbU.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.cbP(u))
if(u.w!=null)return
x=B.ao(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.ap(new A.aKb(w,v,u.f,u.r))},
$S:0}
A.cbP.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.ck_.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:37}
A.ck0.prototype={
$1(d){var x=this
return x.a.L9(0,x.b,x.c,J.cVU(x.d,new A.cjZ(d)))},
$S:z+1}
A.cjZ.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.cUh.prototype={
$1(d){return this.aH2(d)},
aH2(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&B.b()
x=7
return B.d(p.S("task_templates").cs(0),$async$$1)
case 7:s=f
r=B.E(y.N,y.c)
for(p=J.al(s),o=y.P;p.q();){q=p.gD(p)
J.b5(r,B.X(J.h(o.a(q),"id")),B.dzZ(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bGj
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1530}
A.cMl.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.i(w.e,x,x,x,x,C.aar,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.i(C.f.B(w),x,x,x,x,D.c5l,x,x)],v))}u.push(C.bS)
u.push(new B.an(B.A0(D.aDx,D.cgk,new A.cMi(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.an(B.hv(L.aaS,new A.cMj(d),x),x)],v))
u.push(C.aw)
u.push(new B.an(B.cT(C.mI,x,x,new A.cMk(d),x,x),x))
return B.bE(!0,new B.Q(C.Nm,B.w(u,C.E,C.h,C.I),x),x,C.Y,!0)},
$S:29}
A.cMi.prototype={
$0(){return B.ao(this.a,!1).ap("done")},
$S:0}
A.cMj.prototype={
$0(){return B.ao(this.a,!1).ap("open")},
$S:0}
A.cMk.prototype={
$0(){return B.ao(this.a,!1).bu()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bx,[A.cIl,A.cIm,A.cA0,A.cA2,A.cAb,A.cA7,A.cA8,A.czY,A.cbS,A.cbT,A.ck_,A.ck0,A.cjZ,A.cUh,A.cMl])
w(A.aQS,B.fi)
w(A.aa9,B.dF)
w(A.aQR,B.dB)
x(B.bS,[A.cAc,A.cA3,A.cA4,A.cA_,A.cA5,A.czZ,A.cA6,A.cA9,A.cAa,A.cbR,A.cbQ,A.cbU,A.cbP,A.cMi,A.cMj,A.cMk])
w(A.cA1,B.cI)
w(A.aKb,B.N)
w(A.P9,B.I)
w(A.aKc,B.a2)
w(A.afZ,B.eS)})()
B.bF(b.typeUniverse,JSON.parse('{"aa9":{"I":[],"e":[],"f":[]},"P9":{"I":[],"e":[],"f":[]},"aQR":{"a2":["aa9"]},"aKc":{"a2":["P9"]},"afZ":{"I":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.C
return{F:x("ax<t<nF>?>"),D:x("ax<dH?>"),R:x("eA"),v:x("ew"),Z:x("pk"),e:x("D<a4<c,BD>>"),B:x("D<dH?>"),E:x("r<eE>"),G:x("r<dH>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,BD>"),P:x("a4<c,@>"),U:x("ey<+(c,c),c>"),w:x("dQ"),N:x("c"),I:x("rk"),z:x("BC"),c:x("BD"),A:x("a7<+(c,c)>"),g:x("aKb"),q:x("df"),h:x("a4<c,@>?"),X:x("N?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aDx=new B.b2(C.cD,null,null,null,null,null)
D.aGK=new H.KD(!1,!1,null,null)
D.aGR=new B.im(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bdi=x([D.aGR],y.p)
D.aGM=new B.TL(D.bdi,0,null)
D.aGN=new B.im(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aGS=new B.im(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aGU=new E.ED("Feito",null)
D.aGV=new E.ED("As vossas tarefas",null)
D.aGW=new E.ED("Pr\xf3ximas tarefas",null)
D.aH9=new B.dY("Nova",C.cS,null)
D.aHl=new B.le("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bGj=new B.c8(C.cF,[],B.C("c8<c,BD>"))
D.bK1=new B.Q(C.bx,C.aaA,null)
D.at6=new B.Z(20,2,20,10)
D.c83=new B.F("Com base no que tens procurado.",null,C.L,null,null,null,null,null,null,null)
D.bK2=new B.Q(D.at6,D.c83,null)
D.cbY=new B.F("Criadas por voc\xeas, sem limite.",null,C.L,null,null,null,null,null,null,null)
D.bKr=new B.Q(C.kC,D.cbY,null)
D.cjI=B.c9("afZ")
D.bVH=new B.fb([D.cjI],B.C("fb<ln>"))
D.c5l=new B.O(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cgk=new B.F("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cnI=new A.P9(null)
D.cnX=new A.afZ(null)
D.Am=new A.aQS(0,"todo")
D.acT=new A.aQS(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e11","dnX",()=>B.et(new A.cUh(),null,!1,null,null,y.r))})()};
(a=>{a["h4NKYd5OCmn28+4lQNV3FwvIhpY="]=a.current})($__dart_deferred_initializers__);