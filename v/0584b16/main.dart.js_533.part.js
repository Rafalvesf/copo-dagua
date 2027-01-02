((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,E,K,G,L,M,N,H,O,A={
dLy(d){var x=B.eX(new B.ez(new B.a7(Q.WW,new A.cJi(d),y.A),new A.cJj(),y.U))
return x},
cJi:function cJi(d){this.a=d},
cJj:function cJj(){},
dB2(){return new A.aaq(null)},
aRk:function aRk(d,e){this.a=d
this.b=e},
aaq:function aaq(d){this.a=d},
aRj:function aRj(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cB7:function cB7(d){this.a=d},
cAW:function cAW(){},
cAX:function cAX(){},
cAY:function cAY(){},
cB6:function cB6(){},
cAZ:function cAZ(d,e){this.a=d
this.b=e},
cB_:function cB_(d){this.a=d},
cAV:function cAV(d){this.a=d},
cB0:function cB0(d){this.a=d},
cAU:function cAU(d){this.a=d},
cB1:function cB1(d,e){this.a=d
this.b=e},
cB2:function cB2(){},
cB3:function cB3(){},
cB4:function cB4(d,e){this.a=d
this.b=e},
cB5:function cB5(d,e){this.a=d
this.b=e},
cAT:function cAT(){},
aKA:function aKA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Pj:function Pj(d){this.a=d},
aKB:function aKB(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
ccU:function ccU(d){this.a=d},
ccT:function ccT(d,e){this.a=d
this.b=e},
ccV:function ccV(d){this.a=d},
ccS:function ccS(d,e){this.a=d
this.b=e},
ccW:function ccW(d,e){this.a=d
this.b=e},
ccR:function ccR(d){this.a=d},
agi:function agi(d){this.a=d},
ckX:function ckX(){},
ckY:function ckY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ckW:function ckW(d){this.a=d},
dGZ(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dLy(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
df8(d,e,f){var x,w=B.dA(e,0,null)
if(w.gde(w)==="/partners"){x=w.gem().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ae(d).ad("/partners",new N.LJ(x,!1),y.X)
return}B.ae(d).ad(e,null,y.X)},
QB(d,e,f){return A.dOq(d,e,f)},
dOq(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$QB=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a_(0,$.wK().gb2(),y.I)
if(!f.ax)j.NB(f.a)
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
return B.d(A.aWq(s,p),$async$QB)
case 11:r=h
if(d.e!=null){p=r.a
B.ae(d).ad("/chat/"+p,r,y.X)}x=1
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
return B.d(B.rH(d,e,p,null,null,null),$async$QB)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a_(0,$.dp_().gdP(),y.e),$async$QB)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dGZ(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a9w||l==null?18:19
break
case 18:x=20
return B.d(B.bO(null,new A.cNj(f,l),!1,d,!0,!1,null,y.N),$async$QB)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.ES(f.a),$async$QB)
case 24:if(d.e!=null)d.O(y.q).f.a3(B.c8(null,null,null,null,null,C.x,null,B.h('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.df8(d,l,m)
case 22:x=1
break
case 19:if(q===C.a9v)j.Wn(f.a)
A.df8(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$QB,w)},
cVd:function cVd(){},
cNj:function cNj(d,e){this.a=d
this.b=e},
cNg:function cNg(d){this.a=d},
cNh:function cNh(d){this.a=d},
cNi:function cNi(d){this.a=d},
aWq(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aWq=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.O().b
p===$&&B.b()
x=3
return B.d(p.R("proposals").aj(0,"partner_id, partner_profiles(business_name, cover_photo_url)").V("id",e).e8(0),$async$aWq)
case 3:u=g
p=J.a6(u)
t=B.X(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.p8(d,t),$async$aWq)
case 4:r=g
p=s==null
q=B.w(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eB(r,q,t,B.w(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.io)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aWq,w)}},D,P,Q
J=c[1]
B=c[0]
C=c[2]
F=c[139]
I=c[164]
E=c[148]
K=c[181]
G=c[157]
L=c[340]
M=c[123]
N=c[135]
H=c[85]
O=c[247]
A=a.updateHolder(c[52],A)
D=c[410]
P=c[78]
Q=c[411]
A.aRk.prototype={
I(){return"_TasksTab."+this.b}}
A.aaq.prototype={
P(){return new A.aRj(D.At)}}
A.aRj.prototype={
af(){this.ar()
B.jJ(new A.cB7(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gS().F($.wK(),y.z),e=B.V(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a7<1>")
C.e.n(e,new B.a7(d,new A.cAW(),a1))
C.e.cn(e,new A.cAX())
x=f.b
w=x.length+new B.a7(d,new A.cAY(),a1).gA(0)
v=w+e.length
u=new A.cB6()
t=y.p
s=B.a([new B.qQ(new A.cAZ(h,a2),"Nova tarefa",g)],t)
r=h.w
r=B.a([new B.eF("Por fazer",r===D.At,w,new A.cB_(h),g),new B.eF("Feito",r===D.ad9,e.length,new A.cB0(h),g)],y.E)
q=e.length
p=v===0?0:q/v
q=B.a([new B.os(s,g),D.aI3,new K.n2(r,16,!1,g),B.xP(g,g,"O vosso plano",C.ip,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.At){e=B.a([D.coO,D.aHE],t)
if(x.length===0)e.push(D.aHu)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.H)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.a9x?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gJ(C.f.ew(k,B.aU("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a2(k,", ")
i=n.ax?g:D.aHS
s.push(new B.iq(D.aHs,n.e,k,i,!0,new A.cB1(h,n),!1,g))}e.push(B.eQ(s,0))}e.push(D.aHD)
e.push(D.bLl)
x=B.a([],t)
if(!new B.a7(d,new A.cB2(),a1).gW(0).q())x.push(D.aHv)
else for(d=C.e.gW(d),a0=new B.fm(d,new A.cB3(),a0.i("fm<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.iq(new H.KL(!1,!1,new A.cB4(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.eQ(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aHA)
else for(o=0;o<e.length;e.length===a0||(0,B.H)(e),++o){n=e[o]
d.push(new B.iq(O.PX,n.e,new A.cB5(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aHC,B.eQ(d,0)],t))}return B.cN(g,C.cQ,B.nR(D.bWx,40,q,g,!0,!1),!0,g)},
L0(d,e){return this.bj5(d,e)},
bj5(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$L0=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bO(null,new A.cAT(),!1,d,!0,!0,null,y.g),$async$L0)
case 3:q=g
if(q==null){x=1
break}u=e.a_(0,$.wK().gb2(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.Mm(q.d,s,r,t),$async$L0)
case 4:case 1:return B.l(v,w)}})
return B.m($async$L0,w)}}
A.aKA.prototype={}
A.Pj.prototype={
P(){var x=$.ab()
return new A.aKB(new B.aJ(C.aq,x),new B.aJ(C.aq,x))}}
A.aKB.prototype={
m(){var x=this.d,w=$.ab()
x.a0$=w
x.X$=0
x=this.e
x.a0$=w
x.X$=0
this.a7()},
t(d){var x=this,w=null,v=B.aS(d,w,y.w).w
return B.dX(B.x(B.a([B.h("Nova tarefa",w,w,w,w,B.aB(d).ok.r,w,w),C.a_,G.zy(x.d,x.w,"T\xedtulo"),C.S,G.zy(x.e,w,"Descri\xe7\xe3o (opcional)"),C.S,M.d5w("Prazo (opcional)",new A.ccU(x),x.f),C.aE,new P.a1S(x.r,new A.ccV(x),w),C.a_,new B.fZ("Adicionar",new A.ccW(x,d),!1,w)],y.p),C.E,C.h,C.I),C.x,w,new B.a0(20,20,20,v.f.d+20),w,C.av)}}
A.agi.prototype={
Lc(d,e,f,g){return this.ba8(0,e,f,g)},
ba8(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$Lc=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cVu(g.a)
x=3
return B.d(f.a_(0,$.wH().$1(g.a).gdP(),y.B),$async$Lc)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(I.UL(e,u,!1),$async$Lc)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Lc,w)},
b7(d,e){var x,w,v,u,t,s=y.T,r=e.F(B.cB($.cs(),new A.ckX(),y.v,s),s)
s=e.F($.cWo().$1(new B.Zr(null,4,r)),y.F)
x=s.gv(s)
if(x==null||J.dG(x))return C.a7
s=B.a([],y.G)
for(w=J.c7(x),v=w.gW(x),u=y.D;v.q();){t=v.gD(v)
t=e.F($.wH().$1(t.a),u)
t=t.gv(t)
if(t!=null)s.push(t)}v=B.aN(y.N)
for(w=w.gW(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.Q(C.CT,B.x(B.a([D.bKW,D.bKX,new F.LF(s,new A.ckY(this,d,e,x),v,null)],y.p),C.E,C.h,C.k),null)}}
var z=a.updateTypes(["Pj(N)","~(dK)","B(nH)"])
A.cJi.prototype={
$1(d){return d.a===this.a},
$S:244}
A.cJj.prototype={
$1(d){return d.b},
$S:1538}
A.cB7.prototype={
$0(){return this.a.gS().a_(0,$.wK().gb2(),y.I).mM()},
$S:1}
A.cAW.prototype={
$1(d){return d.x===C.Im},
$S:97}
A.cAX.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.by(0,x==null?d.ch:x)},
$S:421}
A.cAY.prototype={
$1(d){return d.x===C.l6},
$S:97}
A.cB6.prototype={
$1(d){return C.f.aP(C.j.k(B.av(d)),2,"0")+"/"+C.f.aP(C.j.k(B.ap(d)),2,"0")},
$S:155}
A.cAZ.prototype={
$0(){var x=this.a
return x.L0(this.b,x.gS())},
$S:0}
A.cB_.prototype={
$0(){var x=this.a
return x.p(new A.cAV(x))},
$S:0}
A.cAV.prototype={
$0(){return this.a.w=D.At},
$S:0}
A.cB0.prototype={
$0(){var x=this.a
return x.p(new A.cAU(x))},
$S:0}
A.cAU.prototype={
$0(){return this.a.w=D.ad9},
$S:0}
A.cB1.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.QB(w,x.gS(),this.b)},
$S:0}
A.cB2.prototype={
$1(d){return d.x===C.l6},
$S:97}
A.cB3.prototype={
$1(d){return d.x===C.l6},
$S:97}
A.cB4.prototype={
$0(){return this.a.gS().a_(0,$.wK().gb2(),y.I).ES(this.b.a)},
$S:0}
A.cB5.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.cAT.prototype={
$1(d){return D.coz},
$S:z+0}
A.ccU.prototype={
$1(d){var x=this.a
return x.p(new A.ccT(x,d))},
$S:514}
A.ccT.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.ccV.prototype={
$1(d){var x=this.a
return x.p(new A.ccS(x,d))},
$S:98}
A.ccS.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.ccW.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.ccR(u))
if(u.w!=null)return
x=B.ao(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.ap(new A.aKA(w,v,u.f,u.r))},
$S:0}
A.ccR.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.ckX.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:38}
A.ckY.prototype={
$1(d){var x=this
return x.a.Lc(0,x.b,x.c,J.cWQ(x.d,new A.ckW(d)))},
$S:z+1}
A.ckW.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.cVd.prototype={
$1(d){return this.aHg(d)},
aHg(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&B.b()
x=7
return B.d(p.R("task_templates").cu(0),$async$$1)
case 7:s=f
r=B.F(y.N,y.c)
for(p=J.am(s),o=y.P;p.q();){q=p.gD(p)
J.b6(r,B.X(J.i(o.a(q),"id")),B.dB1(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bHg
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1539}
A.cNj.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.h(w.e,x,x,x,x,C.aaH,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.h(C.f.B(w),x,x,x,x,D.c6a,x,x)],v))}u.push(C.bU)
u.push(new B.an(B.A4(D.aEh,D.chb,new A.cNg(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.an(B.hv(L.ab7,new A.cNh(d),x),x)],v))
u.push(C.aw)
u.push(new B.an(B.cT(C.mI,x,x,new A.cNi(d),x,x),x))
return B.bF(!0,new B.Q(C.NB,B.x(u,C.E,C.h,C.I),x),x,C.Z,!0)},
$S:30}
A.cNg.prototype={
$0(){return B.ao(this.a,!1).ap("done")},
$S:0}
A.cNh.prototype={
$0(){return B.ao(this.a,!1).ap("open")},
$S:0}
A.cNi.prototype={
$0(){return B.ao(this.a,!1).bz()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bw,[A.cJi,A.cJj,A.cAW,A.cAY,A.cB6,A.cB2,A.cB3,A.cAT,A.ccU,A.ccV,A.ckX,A.ckY,A.ckW,A.cVd,A.cNj])
w(A.aRk,B.fd)
w(A.aaq,B.dH)
w(A.aRj,B.dC)
x(B.bR,[A.cB7,A.cAZ,A.cB_,A.cAV,A.cB0,A.cAU,A.cB1,A.cB4,A.cB5,A.ccT,A.ccS,A.ccW,A.ccR,A.cNg,A.cNh,A.cNi])
w(A.cAX,B.cG)
w(A.aKA,B.M)
w(A.Pj,B.I)
w(A.aKB,B.a_)
w(A.agi,B.eV)})()
B.bG(b.typeUniverse,JSON.parse('{"aaq":{"I":[],"e":[],"f":[]},"Pj":{"I":[],"e":[],"f":[]},"aRj":{"a_":["aaq"]},"aKB":{"a_":["Pj"]},"agi":{"I":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.C
return{F:x("ax<t<nH>?>"),D:x("ax<dK?>"),R:x("eB"),v:x("ey"),Z:x("po"),e:x("D<a4<c,BI>>"),B:x("D<dK?>"),E:x("r<eF>"),G:x("r<dK>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,BI>"),P:x("a4<c,@>"),U:x("ez<+(c,c),c>"),w:x("dU"),N:x("c"),I:x("rm"),z:x("BH"),c:x("BI"),A:x("a7<+(c,c)>"),g:x("aKA"),q:x("di"),h:x("a4<c,@>?"),X:x("M?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aEh=new B.b0(C.cN,null,null,null,null,null)
D.aHs=new H.KL(!1,!1,null,null)
D.aHz=new B.iq(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.be5=x([D.aHz],y.p)
D.aHu=new B.TT(D.be5,0,null)
D.aHv=new B.iq(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aHA=new B.iq(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aHC=new E.EJ("Feito",null)
D.aHD=new E.EJ("As vossas tarefas",null)
D.aHE=new E.EJ("Pr\xf3ximas tarefas",null)
D.aHS=new B.e_("Nova",C.cT,null)
D.aI3=new B.lh("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bHg=new B.ca(C.cI,[],B.C("ca<c,BI>"))
D.bKW=new B.Q(C.bx,C.aaQ,null)
D.atJ=new B.a0(20,2,20,10)
D.c8R=new B.E("Com base no que tens procurado.",null,C.L,null,null,null,null,null,null,null)
D.bKX=new B.Q(D.atJ,D.c8R,null)
D.ccL=new B.E("Criadas por voc\xeas, sem limite.",null,C.L,null,null,null,null,null,null,null)
D.bLl=new B.Q(C.kF,D.ccL,null)
D.cky=B.cb("agi")
D.bWx=new B.fg([D.cky],B.C("fg<kZ>"))
D.c6a=new B.P(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.chb=new B.E("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.coz=new A.Pj(null)
D.coO=new A.agi(null)
D.At=new A.aRk(0,"todo")
D.ad9=new A.aRk(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e24","dp_",()=>B.ev(new A.cVd(),null,!1,null,null,y.r))})()};
(a=>{a["kcm6twfSO/X59nuG4nkL+VXQGc8="]=a.current})($__dart_deferred_initializers__);