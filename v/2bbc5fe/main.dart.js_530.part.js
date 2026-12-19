((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,E,K,G,L,M,N,H,O,A={
dK6(d){var x=B.eU(new B.ey(new B.a7(Q.WD,new A.cI2(d),y.A),new A.cI3(),y.U))
return x},
cI2:function cI2(d){this.a=d},
cI3:function cI3(){},
dzA(){return new A.aa6(null)},
aQJ:function aQJ(d,e){this.a=d
this.b=e},
aa6:function aa6(d){this.a=d},
aQI:function aQI(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
czT:function czT(d){this.a=d},
czH:function czH(){},
czI:function czI(){},
czJ:function czJ(){},
czS:function czS(){},
czK:function czK(d,e){this.a=d
this.b=e},
czL:function czL(d){this.a=d},
czG:function czG(d){this.a=d},
czM:function czM(d){this.a=d},
czF:function czF(d){this.a=d},
czN:function czN(d,e){this.a=d
this.b=e},
czO:function czO(){},
czP:function czP(){},
czQ:function czQ(d,e){this.a=d
this.b=e},
czR:function czR(d,e){this.a=d
this.b=e},
czE:function czE(){},
aK2:function aK2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
P8:function P8(d){this.a=d},
aK3:function aK3(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cby:function cby(d){this.a=d},
cbx:function cbx(d,e){this.a=d
this.b=e},
cbz:function cbz(d){this.a=d},
cbw:function cbw(d,e){this.a=d
this.b=e},
cbA:function cbA(d,e){this.a=d
this.b=e},
cbv:function cbv(d){this.a=d},
afV:function afV(d){this.a=d},
cjG:function cjG(){},
cjH:function cjH(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cjF:function cjF(d){this.a=d},
dFy(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dK6(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
ddH(d,e,f){var x,w=B.du(e,0,null)
if(w.gda(w)==="/partners"){x=w.gej().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ad(d).ac("/partners",new N.LA(x,!1),y.X)
return}B.ad(d).ac(e,null,y.X)},
Qp(d,e,f){return A.dN0(d,e,f)},
dN0(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Qp=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a_(0,$.wD().gb2(),y.I)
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
return B.d(A.aVP(s,p),$async$Qp)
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
return B.d(B.rB(d,e,p,null,null,null),$async$Qp)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a_(0,$.dnz().gdL(),y.e),$async$Qp)
case 17:n=h
p=f.c
m=p==null?null:J.h(n,p)
l=m==null?null:m.x
if(l==null)l=A.dFy(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a97||l==null?18:19
break
case 18:x=20
return B.d(B.bO(null,new A.cM1(f,l),!1,d,!0,!1,null,y.N),$async$Qp)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.EO(f.a),$async$Qp)
case 24:if(d.e!=null)d.O(y.q).f.a4(B.c6(null,null,null,null,null,C.x,null,B.i('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.ddH(d,l,m)
case 22:x=1
break
case 19:if(q===C.a96)j.Wd(f.a)
A.ddH(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$Qp,w)},
cTW:function cTW(){},
cM1:function cM1(d,e){this.a=d
this.b=e},
cLZ:function cLZ(d){this.a=d},
cM_:function cM_(d){this.a=d},
cM0:function cM0(d){this.a=d},
aVP(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aVP=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.O().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").aj(0,"partner_id, partner_profiles(business_name, cover_photo_url)").V("id",e).e6(0),$async$aVP)
case 3:u=g
p=J.a6(u)
t=B.X(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.p5(d,t),$async$aVP)
case 4:r=g
p=s==null
q=B.w(p?null:J.h(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eA(r,q,t,B.w(p?null:J.h(s,"cover_photo_url")),d,t,null,null,0,null,null,C.io)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aVP,w)}},D,P,Q
J=c[1]
B=c[0]
C=c[2]
F=c[138]
I=c[163]
E=c[147]
K=c[180]
G=c[157]
L=c[332]
M=c[122]
N=c[134]
H=c[84]
O=c[238]
A=a.updateHolder(c[52],A)
D=c[404]
P=c[77]
Q=c[405]
A.aQJ.prototype={
I(){return"_TasksTab."+this.b}}
A.aa6.prototype={
P(){return new A.aQI(D.An)}}
A.aQI.prototype={
ag(){this.au()
B.jI(new A.czT(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gR().G($.wD(),y.z),e=B.V(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a7<1>")
C.e.n(e,new B.a7(d,new A.czH(),a1))
C.e.cl(e,new A.czI())
x=f.b
w=x.length+new B.a7(d,new A.czJ(),a1).gA(0)
v=w+e.length
u=new A.czS()
t=y.p
s=B.a([new B.qL(new A.czK(h,a2),"Nova tarefa",g)],t)
r=h.w
r=B.a([new B.eE("Por fazer",r===D.An,w,new A.czL(h),g),new B.eE("Feito",r===D.acK,e.length,new A.czM(h),g)],y.E)
q=e.length
p=v===0?0:q/v
q=B.a([new B.oo(s,g),D.aHc,new K.n2(r,16,!1,g),B.xK(g,g,"O vosso plano",C.ip,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.An){e=B.a([D.cnA,D.aGN],t)
if(x.length===0)e.push(D.aGD)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.H)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.a98?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gJ(C.f.ew(k,B.aT("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a2(k,", ")
i=n.ax?g:D.aH0
s.push(new B.im(D.aGB,n.e,k,i,!0,new A.czN(h,n),!1,g))}e.push(B.eV(s,0))}e.push(D.aGM)
e.push(D.bKg)
x=B.a([],t)
if(!new B.a7(d,new A.czO(),a1).gW(0).q())x.push(D.aGE)
else for(d=C.e.gW(d),a0=new B.ff(d,new A.czP(),a0.i("ff<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.im(new H.KC(!1,!1,new A.czQ(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.eV(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aGJ)
else for(o=0;o<e.length;e.length===a0||(0,B.H)(e),++o){n=e[o]
d.push(new B.im(O.PC,n.e,new A.czR(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aGL,B.eV(d,0)],t))}return B.cO(g,C.cO,B.nO(D.bVs,40,q,g,!0,!1),!0,g)},
KX(d,e){return this.biK(d,e)},
biK(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$KX=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bO(null,new A.czE(),!1,d,!0,!0,null,y.g),$async$KX)
case 3:q=g
if(q==null){x=1
break}u=e.a_(0,$.wD().gb2(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.Mi(q.d,s,r,t),$async$KX)
case 4:case 1:return B.l(v,w)}})
return B.m($async$KX,w)}}
A.aK2.prototype={}
A.P8.prototype={
P(){var x=$.ab()
return new A.aK3(new B.aL(C.at,x),new B.aL(C.at,x))}}
A.aK3.prototype={
m(){var x=this.d,w=$.ab()
x.a0$=w
x.X$=0
x=this.e
x.a0$=w
x.X$=0
this.a9()},
t(d){var x=this,w=null,v=B.aR(d,w,y.w).w
return B.e_(B.x(B.a([B.i("Nova tarefa",w,w,w,w,B.aG(d).ok.r,w,w),C.a_,G.zs(x.d,x.w,"T\xedtulo"),C.V,G.zs(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,M.d49("Prazo (opcional)",new A.cby(x),x.f),C.aE,new P.a1t(x.r,new A.cbz(x),w),C.a_,new B.fX("Adicionar",new A.cbA(x,d),!1,w)],y.p),C.E,C.h,C.J),C.x,w,new B.Z(20,20,20,v.f.d+20),w,C.av)}}
A.afV.prototype={
L7(d,e,f,g){return this.b9P(0,e,f,g)},
b9P(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$L7=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cUc(g.a)
x=3
return B.d(f.a_(0,$.wA().$1(g.a).gdL(),y.B),$async$L7)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(I.Uw(e,u,!1),$async$L7)
case 4:case 1:return B.l(v,w)}})
return B.m($async$L7,w)},
b8(d,e){var x,w,v,u,t,s=y.T,r=e.G(B.cy($.cq(),new A.cjG(),y.v,s),s)
s=e.G($.cV6().$1(new B.Z3(null,4,r)),y.F)
x=s.gv(s)
if(x==null||J.dE(x))return C.a9
s=B.a([],y.G)
for(w=J.c7(x),v=w.gW(x),u=y.D;v.q();){t=v.gD(v)
t=e.G($.wA().$1(t.a),u)
t=t.gv(t)
if(t!=null)s.push(t)}v=B.aO(y.N)
for(w=w.gW(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.Q(C.CH,B.x(B.a([D.bJR,D.bJS,new F.Lw(s,new A.cjH(this,d,e,x),v,null)],y.p),C.E,C.h,C.k),null)}}
var z=a.updateTypes(["P8(N)","~(dH)","C(nF)"])
A.cI2.prototype={
$1(d){return d.a===this.a},
$S:269}
A.cI3.prototype={
$1(d){return d.b},
$S:1526}
A.czT.prototype={
$0(){return this.a.gR().a_(0,$.wD().gb2(),y.I).mG()},
$S:1}
A.czH.prototype={
$1(d){return d.x===C.I2},
$S:99}
A.czI.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bz(0,x==null?d.ch:x)},
$S:309}
A.czJ.prototype={
$1(d){return d.x===C.l3},
$S:99}
A.czS.prototype={
$1(d){return C.f.aP(C.j.k(B.av(d)),2,"0")+"/"+C.f.aP(C.j.k(B.ao(d)),2,"0")},
$S:156}
A.czK.prototype={
$0(){var x=this.a
return x.KX(this.b,x.gR())},
$S:0}
A.czL.prototype={
$0(){var x=this.a
return x.p(new A.czG(x))},
$S:0}
A.czG.prototype={
$0(){return this.a.w=D.An},
$S:0}
A.czM.prototype={
$0(){var x=this.a
return x.p(new A.czF(x))},
$S:0}
A.czF.prototype={
$0(){return this.a.w=D.acK},
$S:0}
A.czN.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.Qp(w,x.gR(),this.b)},
$S:0}
A.czO.prototype={
$1(d){return d.x===C.l3},
$S:99}
A.czP.prototype={
$1(d){return d.x===C.l3},
$S:99}
A.czQ.prototype={
$0(){return this.a.gR().a_(0,$.wD().gb2(),y.I).EO(this.b.a)},
$S:0}
A.czR.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.czE.prototype={
$1(d){return D.cnl},
$S:z+0}
A.cby.prototype={
$1(d){var x=this.a
return x.p(new A.cbx(x,d))},
$S:518}
A.cbx.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cbz.prototype={
$1(d){var x=this.a
return x.p(new A.cbw(x,d))},
$S:125}
A.cbw.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cbA.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.cbv(u))
if(u.w!=null)return
x=B.ap(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.ap(new A.aK2(w,v,u.f,u.r))},
$S:0}
A.cbv.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cjG.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:37}
A.cjH.prototype={
$1(d){var x=this
return x.a.L7(0,x.b,x.c,J.cVy(x.d,new A.cjF(d)))},
$S:z+1}
A.cjF.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.cTW.prototype={
$1(d){return this.aGX(d)},
aGX(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&B.b()
x=7
return B.d(p.S("task_templates").cs(0),$async$$1)
case 7:s=f
r=B.E(y.N,y.c)
for(p=J.al(s),o=y.P;p.q();){q=p.gD(p)
J.b5(r,B.X(J.h(o.a(q),"id")),B.dzz(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bG9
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
A.cM1.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.i(w.e,x,x,x,x,C.aah,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.i(C.f.B(w),x,x,x,x,D.c52,x,x)],v))}u.push(C.bT)
u.push(new B.an(B.zZ(D.aDq,D.cfZ,new A.cLZ(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.an(B.hv(L.aaJ,new A.cM_(d),x),x)],v))
u.push(C.aw)
u.push(new B.an(B.cT(C.mJ,x,x,new A.cM0(d),x,x),x))
return B.bE(!0,new B.Q(C.Ng,B.x(u,C.E,C.h,C.J),x),x,C.Y,!0)},
$S:29}
A.cLZ.prototype={
$0(){return B.ap(this.a,!1).ap("done")},
$S:0}
A.cM_.prototype={
$0(){return B.ap(this.a,!1).ap("open")},
$S:0}
A.cM0.prototype={
$0(){return B.ap(this.a,!1).by()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bx,[A.cI2,A.cI3,A.czH,A.czJ,A.czS,A.czO,A.czP,A.czE,A.cby,A.cbz,A.cjG,A.cjH,A.cjF,A.cTW,A.cM1])
w(A.aQJ,B.fh)
w(A.aa6,B.dF)
w(A.aQI,B.dB)
x(B.bS,[A.czT,A.czK,A.czL,A.czG,A.czM,A.czF,A.czN,A.czQ,A.czR,A.cbx,A.cbw,A.cbA,A.cbv,A.cLZ,A.cM_,A.cM0])
w(A.czI,B.cI)
w(A.aK2,B.M)
w(A.P8,B.I)
w(A.aK3,B.a2)
w(A.afV,B.eS)})()
B.bG(b.typeUniverse,JSON.parse('{"aa6":{"I":[],"e":[],"f":[]},"P8":{"I":[],"e":[],"f":[]},"aQI":{"a2":["aa6"]},"aK3":{"a2":["P8"]},"afV":{"I":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.B
return{F:x("ax<t<nF>?>"),D:x("ax<dH?>"),R:x("eA"),v:x("ew"),Z:x("pl"),e:x("D<a4<c,BC>>"),B:x("D<dH?>"),E:x("r<eE>"),G:x("r<dH>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,BC>"),P:x("a4<c,@>"),U:x("ey<+(c,c),c>"),w:x("dP"),N:x("c"),I:x("rh"),z:x("BB"),c:x("BC"),A:x("a7<+(c,c)>"),g:x("aK2"),q:x("df"),h:x("a4<c,@>?"),X:x("M?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aDq=new B.b2(C.cR,null,null,null,null,null)
D.aGB=new H.KC(!1,!1,null,null)
D.aGI=new B.im(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bd9=x([D.aGI],y.p)
D.aGD=new B.TH(D.bd9,0,null)
D.aGE=new B.im(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aGJ=new B.im(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aGL=new E.Ez("Feito",null)
D.aGM=new E.Ez("As vossas tarefas",null)
D.aGN=new E.Ez("Pr\xf3ximas tarefas",null)
D.aH0=new B.dY("Nova",C.cS,null)
D.aHc=new B.le("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bG9=new B.c8(C.cE,[],B.B("c8<c,BC>"))
D.bJR=new B.Q(C.bx,C.aar,null)
D.asV=new B.Z(20,2,20,10)
D.c7I=new B.F("Com base no que tens procurado.",null,C.L,null,null,null,null,null,null,null)
D.bJS=new B.Q(D.asV,D.c7I,null)
D.cbB=new B.F("Criadas por voc\xeas, sem limite.",null,C.L,null,null,null,null,null,null,null)
D.bKg=new B.Q(C.kA,D.cbB,null)
D.cjl=B.c9("afV")
D.bVs=new B.fa([D.cjl],B.B("fa<ln>"))
D.c52=new B.P(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cfZ=new B.F("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cnl=new A.P8(null)
D.cnA=new A.afV(null)
D.An=new A.aQJ(0,"todo")
D.acK=new A.aQJ(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e0C","dnz",()=>B.et(new A.cTW(),null,!1,null,null,y.r))})()};
(a=>{a["mGAgqR/YSiSLP3zzGVeaqMvwdDo="]=a.current})($__dart_deferred_initializers__);