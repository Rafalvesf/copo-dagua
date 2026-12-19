((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,E,K,G,L,M,N,H,O,A={
dKA(d){var x=B.eV(new B.ez(new B.a7(Q.WL,new A.cIp(d),y.A),new A.cIq(),y.U))
return x},
cIp:function cIp(d){this.a=d},
cIq:function cIq(){},
dA3(){return new A.aa9(null)},
aQS:function aQS(d,e){this.a=d
this.b=e},
aa9:function aa9(d){this.a=d},
aQR:function aQR(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cAg:function cAg(d){this.a=d},
cA4:function cA4(){},
cA5:function cA5(){},
cA6:function cA6(){},
cAf:function cAf(){},
cA7:function cA7(d,e){this.a=d
this.b=e},
cA8:function cA8(d){this.a=d},
cA3:function cA3(d){this.a=d},
cA9:function cA9(d){this.a=d},
cA2:function cA2(d){this.a=d},
cAa:function cAa(d,e){this.a=d
this.b=e},
cAb:function cAb(){},
cAc:function cAc(){},
cAd:function cAd(d,e){this.a=d
this.b=e},
cAe:function cAe(d,e){this.a=d
this.b=e},
cA1:function cA1(){},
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
cbW:function cbW(d){this.a=d},
cbV:function cbV(d,e){this.a=d
this.b=e},
cbX:function cbX(d){this.a=d},
cbU:function cbU(d,e){this.a=d
this.b=e},
cbY:function cbY(d,e){this.a=d
this.b=e},
cbT:function cbT(d){this.a=d},
afZ:function afZ(d){this.a=d},
ck3:function ck3(){},
ck4:function ck4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ck2:function ck2(d){this.a=d},
dG1(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dKA(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
de5(d,e,f){var x,w=B.dn(e,0,null)
if(w.gdc(w)==="/partners"){x=w.gej().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ae(d).ag("/partners",new N.LB(x,!1),y.X)
return}B.ae(d).ag(e,null,y.X)},
Qr(d,e,f){return A.dNu(d,e,f)},
dNu(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Qr=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a_(0,$.wG().gb0(),y.I)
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
return B.d(B.rG(d,e,p,null,null,null),$async$Qr)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a_(0,$.do0().gdL(),y.e),$async$Qr)
case 17:n=h
p=f.c
m=p==null?null:J.h(n,p)
l=m==null?null:m.x
if(l==null)l=A.dG1(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a9f||l==null?18:19
break
case 18:x=20
return B.d(B.bO(null,new A.cMp(f,l),!1,d,!0,!1,null,y.N),$async$Qr)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.EP(f.a),$async$Qr)
case 24:if(d.e!=null)d.O(y.q).f.a3(B.c6(null,null,null,null,null,C.x,null,B.i('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.de5(d,l,m)
case 22:x=1
break
case 19:if(q===C.a9e)j.Wj(f.a)
A.de5(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$Qr,w)},
cUl:function cUl(){},
cMp:function cMp(d,e){this.a=d
this.b=e},
cMm:function cMm(d){this.a=d},
cMn:function cMn(d){this.a=d},
cMo:function cMo(d){this.a=d},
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
return B.d(B.p6(d,t),$async$aVY)
case 4:r=g
p=s==null
q=B.x(p?null:J.h(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eB(r,q,t,B.x(p?null:J.h(s,"cover_photo_url")),d,t,null,null,0,null,null,C.ip)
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
K=c[181]
G=c[157]
L=c[331]
M=c[122]
N=c[134]
H=c[84]
O=c[239]
A=a.updateHolder(c[52],A)
D=c[402]
P=c[77]
Q=c[403]
A.aQS.prototype={
I(){return"_TasksTab."+this.b}}
A.aa9.prototype={
P(){return new A.aQR(D.Al)}}
A.aQR.prototype={
af(){this.au()
B.jI(new A.cAg(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gR().G($.wG(),y.z),e=B.W(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a7<1>")
C.e.n(e,new B.a7(d,new A.cA4(),a1))
C.e.cj(e,new A.cA5())
x=f.b
w=x.length+new B.a7(d,new A.cA6(),a1).gA(0)
v=w+e.length
u=new A.cAf()
t=y.p
s=B.a([new B.qO(new A.cA7(h,a2),"Nova tarefa",g)],t)
r=h.w
r=B.a([new B.eF("Por fazer",r===D.Al,w,new A.cA8(h),g),new B.eF("Feito",r===D.acS,e.length,new A.cA9(h),g)],y.E)
q=e.length
p=v===0?0:q/v
q=B.a([new B.op(s,g),D.aHj,new K.n4(r,16,!1,g),B.xL(g,g,"O vosso plano",C.iq,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.Al){e=B.a([D.cnV,D.aGU],t)
if(x.length===0)e.push(D.aGK)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.H)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.a9g?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gJ(C.f.ew(k,B.aT("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a2(k,", ")
i=n.ax?g:D.aH7
s.push(new B.im(D.aGI,n.e,k,i,!0,new A.cAa(h,n),!1,g))}e.push(B.eW(s,0))}e.push(D.aGT)
e.push(D.bKp)
x=B.a([],t)
if(!new B.a7(d,new A.cAb(),a1).gW(0).q())x.push(D.aGL)
else for(d=C.e.gW(d),a0=new B.fg(d,new A.cAc(),a0.i("fg<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.im(new H.KD(!1,!1,new A.cAd(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.eW(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aGQ)
else for(o=0;o<e.length;e.length===a0||(0,B.H)(e),++o){n=e[o]
d.push(new B.im(O.PJ,n.e,new A.cAe(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aGS,B.eW(d,0)],t))}return B.cO(g,C.cP,B.nP(D.bVF,40,q,g,!0,!1),!0,g)},
KZ(d,e){return this.biV(d,e)},
biV(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$KZ=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bO(null,new A.cA1(),!1,d,!0,!0,null,y.g),$async$KZ)
case 3:q=g
if(q==null){x=1
break}u=e.a_(0,$.wG().gb0(),y.I)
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
return B.e_(B.w(B.a([B.i("Nova tarefa",w,w,w,w,B.aG(d).ok.r,w,w),C.a_,G.zt(x.d,x.w,"T\xedtulo"),C.V,G.zt(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,M.d4y("Prazo (opcional)",new A.cbW(x),x.f),C.aC,new P.a1x(x.r,new A.cbX(x),w),C.a_,new B.fY("Adicionar",new A.cbY(x,d),!1,w)],y.p),C.E,C.h,C.I),C.x,w,new B.Z(20,20,20,v.f.d+20),w,C.av)}}
A.afZ.prototype={
L9(d,e,f,g){return this.b9Z(0,e,f,g)},
b9Z(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$L9=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cUC(g.a)
x=3
return B.d(f.a_(0,$.wD().$1(g.a).gdL(),y.B),$async$L9)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(I.UB(e,u,!1),$async$L9)
case 4:case 1:return B.l(v,w)}})
return B.m($async$L9,w)},
b8(d,e){var x,w,v,u,t,s=y.T,r=e.G(B.cy($.cp(),new A.ck3(),y.v,s),s)
s=e.G($.cVw().$1(new B.Z8(null,4,r)),y.F)
x=s.gv(s)
if(x==null||J.dE(x))return C.a9
s=B.a([],y.G)
for(w=J.c7(x),v=w.gW(x),u=y.D;v.q();){t=v.gD(v)
t=e.G($.wD().$1(t.a),u)
t=t.gv(t)
if(t!=null)s.push(t)}v=B.aO(y.N)
for(w=w.gW(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.Q(C.CH,B.w(B.a([D.bK_,D.bK0,new F.Lx(s,new A.ck4(this,d,e,x),v,null)],y.p),C.E,C.h,C.k),null)}}
var z=a.updateTypes(["P9(M)","~(dH)","B(nG)"])
A.cIp.prototype={
$1(d){return d.a===this.a},
$S:269}
A.cIq.prototype={
$1(d){return d.b},
$S:1532}
A.cAg.prototype={
$0(){return this.a.gR().a_(0,$.wG().gb0(),y.I).mG()},
$S:1}
A.cA4.prototype={
$1(d){return d.x===C.I6},
$S:99}
A.cA5.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.by(0,x==null?d.ch:x)},
$S:308}
A.cA6.prototype={
$1(d){return d.x===C.l6},
$S:99}
A.cAf.prototype={
$1(d){return C.f.aP(C.j.k(B.aw(d)),2,"0")+"/"+C.f.aP(C.j.k(B.ap(d)),2,"0")},
$S:143}
A.cA7.prototype={
$0(){var x=this.a
return x.KZ(this.b,x.gR())},
$S:0}
A.cA8.prototype={
$0(){var x=this.a
return x.p(new A.cA3(x))},
$S:0}
A.cA3.prototype={
$0(){return this.a.w=D.Al},
$S:0}
A.cA9.prototype={
$0(){var x=this.a
return x.p(new A.cA2(x))},
$S:0}
A.cA2.prototype={
$0(){return this.a.w=D.acS},
$S:0}
A.cAa.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.Qr(w,x.gR(),this.b)},
$S:0}
A.cAb.prototype={
$1(d){return d.x===C.l6},
$S:99}
A.cAc.prototype={
$1(d){return d.x===C.l6},
$S:99}
A.cAd.prototype={
$0(){return this.a.gR().a_(0,$.wG().gb0(),y.I).EP(this.b.a)},
$S:0}
A.cAe.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.cA1.prototype={
$1(d){return D.cnG},
$S:z+0}
A.cbW.prototype={
$1(d){var x=this.a
return x.p(new A.cbV(x,d))},
$S:518}
A.cbV.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cbX.prototype={
$1(d){var x=this.a
return x.p(new A.cbU(x,d))},
$S:125}
A.cbU.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cbY.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.cbT(u))
if(u.w!=null)return
x=B.ao(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.ap(new A.aKb(w,v,u.f,u.r))},
$S:0}
A.cbT.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.ck3.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:37}
A.ck4.prototype={
$1(d){var x=this
return x.a.L9(0,x.b,x.c,J.cVY(x.d,new A.ck2(d)))},
$S:z+1}
A.ck2.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.cUl.prototype={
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
J.b5(r,B.X(J.h(o.a(q),"id")),B.dA2(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bGh
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1533}
A.cMp.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.i(w.e,x,x,x,x,C.aaq,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.i(C.f.B(w),x,x,x,x,D.c5j,x,x)],v))}u.push(C.bS)
u.push(new B.an(B.A_(D.aDv,D.cgi,new A.cMm(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.an(B.hw(L.aaR,new A.cMn(d),x),x)],v))
u.push(C.aw)
u.push(new B.an(B.cT(C.mJ,x,x,new A.cMo(d),x,x),x))
return B.bF(!0,new B.Q(C.Nn,B.w(u,C.E,C.h,C.I),x),x,C.Y,!0)},
$S:29}
A.cMm.prototype={
$0(){return B.ao(this.a,!1).ap("done")},
$S:0}
A.cMn.prototype={
$0(){return B.ao(this.a,!1).ap("open")},
$S:0}
A.cMo.prototype={
$0(){return B.ao(this.a,!1).bu()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bx,[A.cIp,A.cIq,A.cA4,A.cA6,A.cAf,A.cAb,A.cAc,A.cA1,A.cbW,A.cbX,A.ck3,A.ck4,A.ck2,A.cUl,A.cMp])
w(A.aQS,B.fi)
w(A.aa9,B.dF)
w(A.aQR,B.dC)
x(B.bS,[A.cAg,A.cA7,A.cA8,A.cA3,A.cA9,A.cA2,A.cAa,A.cAd,A.cAe,A.cbV,A.cbU,A.cbY,A.cbT,A.cMm,A.cMn,A.cMo])
w(A.cA5,B.cI)
w(A.aKb,B.N)
w(A.P9,B.I)
w(A.aKc,B.a2)
w(A.afZ,B.eT)})()
B.bG(b.typeUniverse,JSON.parse('{"aa9":{"I":[],"e":[],"f":[]},"P9":{"I":[],"e":[],"f":[]},"aQR":{"a2":["aa9"]},"aKc":{"a2":["P9"]},"afZ":{"I":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.C
return{F:x("ax<t<nG>?>"),D:x("ax<dH?>"),R:x("eB"),v:x("ex"),Z:x("pm"),e:x("D<a4<c,BD>>"),B:x("D<dH?>"),E:x("r<eF>"),G:x("r<dH>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,BD>"),P:x("a4<c,@>"),U:x("ez<+(c,c),c>"),w:x("dQ"),N:x("c"),I:x("rl"),z:x("BC"),c:x("BD"),A:x("a7<+(c,c)>"),g:x("aKb"),q:x("dh"),h:x("a4<c,@>?"),X:x("N?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aDv=new B.b2(C.cD,null,null,null,null,null)
D.aGI=new H.KD(!1,!1,null,null)
D.aGP=new B.im(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bdg=x([D.aGP],y.p)
D.aGK=new B.TM(D.bdg,0,null)
D.aGL=new B.im(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aGQ=new B.im(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aGS=new E.ED("Feito",null)
D.aGT=new E.ED("As vossas tarefas",null)
D.aGU=new E.ED("Pr\xf3ximas tarefas",null)
D.aH7=new B.dY("Nova",C.cS,null)
D.aHj=new B.le("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bGh=new B.c8(C.cF,[],B.C("c8<c,BD>"))
D.bK_=new B.Q(C.bx,C.aaz,null)
D.at4=new B.Z(20,2,20,10)
D.c81=new B.F("Com base no que tens procurado.",null,C.L,null,null,null,null,null,null,null)
D.bK0=new B.Q(D.at4,D.c81,null)
D.cbW=new B.F("Criadas por voc\xeas, sem limite.",null,C.L,null,null,null,null,null,null,null)
D.bKp=new B.Q(C.kC,D.cbW,null)
D.cjG=B.c9("afZ")
D.bVF=new B.fb([D.cjG],B.C("fb<lo>"))
D.c5j=new B.O(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cgi=new B.F("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cnG=new A.P9(null)
D.cnV=new A.afZ(null)
D.Al=new A.aQS(0,"todo")
D.acS=new A.aQS(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e15","do0",()=>B.et(new A.cUl(),null,!1,null,null,y.r))})()};
(a=>{a["NcJANVWYOSIZrDjiEBIibIfZEqo="]=a.current})($__dart_deferred_initializers__);