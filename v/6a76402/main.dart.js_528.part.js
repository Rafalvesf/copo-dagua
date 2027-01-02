((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,E,K,G,L,M,N,H,O,A={
dKd(d){var x=B.eU(new B.ey(new B.a7(Q.WJ,new A.cI6(d),y.A),new A.cI7(),y.U))
return x},
cI6:function cI6(d){this.a=d},
cI7:function cI7(){},
dzH(){return new A.aa5(null)},
aQN:function aQN(d,e){this.a=d
this.b=e},
aa5:function aa5(d){this.a=d},
aQM:function aQM(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
czY:function czY(d){this.a=d},
czM:function czM(){},
czN:function czN(){},
czO:function czO(){},
czX:function czX(){},
czP:function czP(d,e){this.a=d
this.b=e},
czQ:function czQ(d){this.a=d},
czL:function czL(d){this.a=d},
czR:function czR(d){this.a=d},
czK:function czK(d){this.a=d},
czS:function czS(d,e){this.a=d
this.b=e},
czT:function czT(){},
czU:function czU(){},
czV:function czV(d,e){this.a=d
this.b=e},
czW:function czW(d,e){this.a=d
this.b=e},
czJ:function czJ(){},
aK6:function aK6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
P7:function P7(d){this.a=d},
aK7:function aK7(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cbD:function cbD(d){this.a=d},
cbC:function cbC(d,e){this.a=d
this.b=e},
cbE:function cbE(d){this.a=d},
cbB:function cbB(d,e){this.a=d
this.b=e},
cbF:function cbF(d,e){this.a=d
this.b=e},
cbA:function cbA(d){this.a=d},
afU:function afU(d){this.a=d},
cjL:function cjL(){},
cjM:function cjM(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cjK:function cjK(d){this.a=d},
dFF(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dKd(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
ddK(d,e,f){var x,w=B.du(e,0,null)
if(w.gdc(w)==="/partners"){x=w.gej().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ad(d).ac("/partners",new N.Lz(x,!1),y.X)
return}B.ad(d).ac(e,null,y.X)},
Qo(d,e,f){return A.dN7(d,e,f)},
dN7(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Qo=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a_(0,$.wF().gb2(),y.I)
if(!f.ax)j.Nu(f.a)
q=f.r
x=q==="parceiros"&&C.f.b1(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.a_(0,$.cq(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.aVT(s,p),$async$Qo)
case 11:r=h
if(d.e!=null){p=r.a
B.ad(d).ac("/chat/"+p,r,y.X)}x=1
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
return B.d(B.rC(d,e,p,null,null,null),$async$Qo)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a_(0,$.dnE().gdL(),y.e),$async$Qo)
case 17:n=h
p=f.c
m=p==null?null:J.h(n,p)
l=m==null?null:m.x
if(l==null)l=A.dFF(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a9e||l==null?18:19
break
case 18:x=20
return B.d(B.bO(null,new A.cM5(f,l),!1,d,!0,!1,null,y.N),$async$Qo)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.EO(f.a),$async$Qo)
case 24:if(d.e!=null)d.O(y.q).f.a4(B.c6(null,null,null,null,null,C.x,null,B.i('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.ddK(d,l,m)
case 22:x=1
break
case 19:if(q===C.a9d)j.Wd(f.a)
A.ddK(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$Qo,w)},
cU_:function cU_(){},
cM5:function cM5(d,e){this.a=d
this.b=e},
cM2:function cM2(d){this.a=d},
cM3:function cM3(d){this.a=d},
cM4:function cM4(d){this.a=d},
aVT(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aVT=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.P().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").aj(0,"partner_id, partner_profiles(business_name, cover_photo_url)").V("id",e).e6(0),$async$aVT)
case 3:u=g
p=J.a6(u)
t=B.Y(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.p4(d,t),$async$aVT)
case 4:r=g
p=s==null
q=B.x(p?null:J.h(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eA(r,q,t,B.x(p?null:J.h(s,"cover_photo_url")),d,t,null,null,0,null,null,C.ip)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aVT,w)}},D,P,Q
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
D=c[403]
P=c[77]
Q=c[404]
A.aQN.prototype={
I(){return"_TasksTab."+this.b}}
A.aa5.prototype={
P(){return new A.aQM(D.Am)}}
A.aQM.prototype={
ag(){this.au()
B.jI(new A.czY(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gR().G($.wF(),y.z),e=B.W(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a7<1>")
C.e.n(e,new B.a7(d,new A.czM(),a1))
C.e.cl(e,new A.czN())
x=f.b
w=x.length+new B.a7(d,new A.czO(),a1).gA(0)
v=w+e.length
u=new A.czX()
t=y.p
s=B.a([new B.qM(new A.czP(h,a2),"Nova tarefa",g)],t)
r=h.w
r=B.a([new B.eE("Por fazer",r===D.Am,w,new A.czQ(h),g),new B.eE("Feito",r===D.acS,e.length,new A.czR(h),g)],y.E)
q=e.length
p=v===0?0:q/v
q=B.a([new B.on(s,g),D.aHh,new K.n2(r,16,!1,g),B.xK(g,g,"O vosso plano",C.iq,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.Am){e=B.a([D.cnN,D.aGS],t)
if(x.length===0)e.push(D.aGI)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.H)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.a9f?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gJ(C.f.ew(k,B.aT("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a2(k,", ")
i=n.ax?g:D.aH5
s.push(new B.im(D.aGG,n.e,k,i,!0,new A.czS(h,n),!1,g))}e.push(B.eV(s,0))}e.push(D.aGR)
e.push(D.bKm)
x=B.a([],t)
if(!new B.a7(d,new A.czT(),a1).gW(0).q())x.push(D.aGJ)
else for(d=C.e.gW(d),a0=new B.fg(d,new A.czU(),a0.i("fg<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.im(new H.KB(!1,!1,new A.czV(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.eV(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aGO)
else for(o=0;o<e.length;e.length===a0||(0,B.H)(e),++o){n=e[o]
d.push(new B.im(O.PH,n.e,new A.czW(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aGQ,B.eV(d,0)],t))}return B.cO(g,C.cO,B.nO(D.bVC,40,q,g,!0,!1),!0,g)},
KX(d,e){return this.biK(d,e)},
biK(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$KX=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bO(null,new A.czJ(),!1,d,!0,!0,null,y.g),$async$KX)
case 3:q=g
if(q==null){x=1
break}u=e.a_(0,$.wF().gb2(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.Mi(q.d,s,r,t),$async$KX)
case 4:case 1:return B.l(v,w)}})
return B.m($async$KX,w)}}
A.aK6.prototype={}
A.P7.prototype={
P(){var x=$.ab()
return new A.aK7(new B.aL(C.at,x),new B.aL(C.at,x))}}
A.aK7.prototype={
m(){var x=this.d,w=$.ab()
x.a0$=w
x.X$=0
x=this.e
x.a0$=w
x.X$=0
this.a9()},
t(d){var x=this,w=null,v=B.aR(d,w,y.w).w
return B.e_(B.w(B.a([B.i("Nova tarefa",w,w,w,w,B.aG(d).ok.r,w,w),C.a_,G.zs(x.d,x.w,"T\xedtulo"),C.V,G.zs(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,M.d4c("Prazo (opcional)",new A.cbD(x),x.f),C.aD,new P.a1u(x.r,new A.cbE(x),w),C.a_,new B.fX("Adicionar",new A.cbF(x,d),!1,w)],y.p),C.E,C.h,C.I),C.x,w,new B.Z(20,20,20,v.f.d+20),w,C.av)}}
A.afU.prototype={
L7(d,e,f,g){return this.b9P(0,e,f,g)},
b9P(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$L7=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cUg(g.a)
x=3
return B.d(f.a_(0,$.wC().$1(g.a).gdL(),y.B),$async$L7)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(I.Ux(e,u,!1),$async$L7)
case 4:case 1:return B.l(v,w)}})
return B.m($async$L7,w)},
b8(d,e){var x,w,v,u,t,s=y.T,r=e.G(B.cy($.cq(),new A.cjL(),y.v,s),s)
s=e.G($.cVa().$1(new B.Z4(null,4,r)),y.F)
x=s.gv(s)
if(x==null||J.dE(x))return C.a9
s=B.a([],y.G)
for(w=J.c7(x),v=w.gW(x),u=y.D;v.q();){t=v.gD(v)
t=e.G($.wC().$1(t.a),u)
t=t.gv(t)
if(t!=null)s.push(t)}v=B.aO(y.N)
for(w=w.gW(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.Q(C.CI,B.w(B.a([D.bJX,D.bJY,new F.Lv(s,new A.cjM(this,d,e,x),v,null)],y.p),C.E,C.h,C.k),null)}}
var z=a.updateTypes(["P7(N)","~(dH)","C(nF)"])
A.cI6.prototype={
$1(d){return d.a===this.a},
$S:269}
A.cI7.prototype={
$1(d){return d.b},
$S:1526}
A.czY.prototype={
$0(){return this.a.gR().a_(0,$.wF().gb2(),y.I).mG()},
$S:1}
A.czM.prototype={
$1(d){return d.x===C.I4},
$S:99}
A.czN.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bz(0,x==null?d.ch:x)},
$S:309}
A.czO.prototype={
$1(d){return d.x===C.l3},
$S:99}
A.czX.prototype={
$1(d){return C.f.aP(C.j.k(B.aw(d)),2,"0")+"/"+C.f.aP(C.j.k(B.ap(d)),2,"0")},
$S:156}
A.czP.prototype={
$0(){var x=this.a
return x.KX(this.b,x.gR())},
$S:0}
A.czQ.prototype={
$0(){var x=this.a
return x.p(new A.czL(x))},
$S:0}
A.czL.prototype={
$0(){return this.a.w=D.Am},
$S:0}
A.czR.prototype={
$0(){var x=this.a
return x.p(new A.czK(x))},
$S:0}
A.czK.prototype={
$0(){return this.a.w=D.acS},
$S:0}
A.czS.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.Qo(w,x.gR(),this.b)},
$S:0}
A.czT.prototype={
$1(d){return d.x===C.l3},
$S:99}
A.czU.prototype={
$1(d){return d.x===C.l3},
$S:99}
A.czV.prototype={
$0(){return this.a.gR().a_(0,$.wF().gb2(),y.I).EO(this.b.a)},
$S:0}
A.czW.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.czJ.prototype={
$1(d){return D.cny},
$S:z+0}
A.cbD.prototype={
$1(d){var x=this.a
return x.p(new A.cbC(x,d))},
$S:518}
A.cbC.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cbE.prototype={
$1(d){var x=this.a
return x.p(new A.cbB(x,d))},
$S:125}
A.cbB.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cbF.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.cbA(u))
if(u.w!=null)return
x=B.ao(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.ap(new A.aK6(w,v,u.f,u.r))},
$S:0}
A.cbA.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cjL.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:37}
A.cjM.prototype={
$1(d){var x=this
return x.a.L7(0,x.b,x.c,J.cVC(x.d,new A.cjK(d)))},
$S:z+1}
A.cjK.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.cU_.prototype={
$1(d){return this.aGX(d)},
aGX(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&B.b()
x=7
return B.d(p.S("task_templates").cs(0),$async$$1)
case 7:s=f
r=B.E(y.N,y.c)
for(p=J.al(s),o=y.P;p.q();){q=p.gD(p)
J.b5(r,B.Y(J.h(o.a(q),"id")),B.dzG(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bGe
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
A.cM5.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.i(w.e,x,x,x,x,C.aap,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.i(C.f.B(w),x,x,x,x,D.c5f,x,x)],v))}u.push(C.bS)
u.push(new B.an(B.zZ(D.aDu,D.cga,new A.cM2(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.an(B.hv(L.aaR,new A.cM3(d),x),x)],v))
u.push(C.aw)
u.push(new B.an(B.cT(C.mI,x,x,new A.cM4(d),x,x),x))
return B.bE(!0,new B.Q(C.Nj,B.w(u,C.E,C.h,C.I),x),x,C.Y,!0)},
$S:29}
A.cM2.prototype={
$0(){return B.ao(this.a,!1).ap("done")},
$S:0}
A.cM3.prototype={
$0(){return B.ao(this.a,!1).ap("open")},
$S:0}
A.cM4.prototype={
$0(){return B.ao(this.a,!1).by()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bx,[A.cI6,A.cI7,A.czM,A.czO,A.czX,A.czT,A.czU,A.czJ,A.cbD,A.cbE,A.cjL,A.cjM,A.cjK,A.cU_,A.cM5])
w(A.aQN,B.fi)
w(A.aa5,B.dF)
w(A.aQM,B.dB)
x(B.bS,[A.czY,A.czP,A.czQ,A.czL,A.czR,A.czK,A.czS,A.czV,A.czW,A.cbC,A.cbB,A.cbF,A.cbA,A.cM2,A.cM3,A.cM4])
w(A.czN,B.cI)
w(A.aK6,B.M)
w(A.P7,B.I)
w(A.aK7,B.a2)
w(A.afU,B.eS)})()
B.bF(b.typeUniverse,JSON.parse('{"aa5":{"I":[],"e":[],"f":[]},"P7":{"I":[],"e":[],"f":[]},"aQM":{"a2":["aa5"]},"aK7":{"a2":["P7"]},"afU":{"I":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.B
return{F:x("ax<t<nF>?>"),D:x("ax<dH?>"),R:x("eA"),v:x("ew"),Z:x("pk"),e:x("D<a4<c,BC>>"),B:x("D<dH?>"),E:x("r<eE>"),G:x("r<dH>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,BC>"),P:x("a4<c,@>"),U:x("ey<+(c,c),c>"),w:x("dP"),N:x("c"),I:x("ri"),z:x("BB"),c:x("BC"),A:x("a7<+(c,c)>"),g:x("aK6"),q:x("df"),h:x("a4<c,@>?"),X:x("M?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aDu=new B.b2(C.cR,null,null,null,null,null)
D.aGG=new H.KB(!1,!1,null,null)
D.aGN=new B.im(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bde=x([D.aGN],y.p)
D.aGI=new B.TI(D.bde,0,null)
D.aGJ=new B.im(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aGO=new B.im(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aGQ=new E.EB("Feito",null)
D.aGR=new E.EB("As vossas tarefas",null)
D.aGS=new E.EB("Pr\xf3ximas tarefas",null)
D.aH5=new B.dY("Nova",C.cS,null)
D.aHh=new B.le("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bGe=new B.c8(C.cE,[],B.B("c8<c,BC>"))
D.bJX=new B.Q(C.bx,C.aaz,null)
D.at4=new B.Z(20,2,20,10)
D.c7X=new B.F("Com base no que tens procurado.",null,C.L,null,null,null,null,null,null,null)
D.bJY=new B.Q(D.at4,D.c7X,null)
D.cbP=new B.F("Criadas por voc\xeas, sem limite.",null,C.L,null,null,null,null,null,null,null)
D.bKm=new B.Q(C.kA,D.cbP,null)
D.cjy=B.c9("afU")
D.bVC=new B.fb([D.cjy],B.B("fb<ln>"))
D.c5f=new B.O(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cga=new B.F("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cny=new A.P7(null)
D.cnN=new A.afU(null)
D.Am=new A.aQN(0,"todo")
D.acS=new A.aQN(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e0J","dnE",()=>B.et(new A.cU_(),null,!1,null,null,y.r))})()};
(a=>{a["/AEWZpaIIzqNElYXh1iz4jHigfI="]=a.current})($__dart_deferred_initializers__);