((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,K,L,E,F,H,M,N,O,P,Q,I,R,A={
e8f(d){var x=B.dC(new B.eC(new B.a3(P.Zo,new A.d1h(d),y.A),new A.d1i(),y.U))
return x},
d1h:function d1h(d){this.a=d},
d1i:function d1i(){},
dYj(){return new A.adC(null)},
aX2:function aX2(d,e){this.a=d
this.b=e},
adC:function adC(d){this.a=d},
aX1:function aX1(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cTJ:function cTJ(d){this.a=d},
cTx:function cTx(){},
cTy:function cTy(){},
cTz:function cTz(){},
cTI:function cTI(){},
cTA:function cTA(d,e){this.a=d
this.b=e},
cTB:function cTB(d){this.a=d},
cTw:function cTw(d){this.a=d},
cTC:function cTC(d){this.a=d},
cTv:function cTv(d){this.a=d},
cTD:function cTD(d,e){this.a=d
this.b=e},
cTE:function cTE(){},
cTF:function cTF(){},
cTG:function cTG(d,e){this.a=d
this.b=e},
cTH:function cTH(d,e){this.a=d
this.b=e},
cTu:function cTu(){},
aQ_:function aQ_(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Ro:function Ro(d){this.a=d},
aQ0:function aQ0(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cp1:function cp1(d){this.a=d},
cp0:function cp0(d,e){this.a=d
this.b=e},
cp2:function cp2(d){this.a=d},
cp_:function cp_(d,e){this.a=d
this.b=e},
cp3:function cp3(d,e){this.a=d
this.b=e},
coZ:function coZ(d){this.a=d},
ak8:function ak8(d){this.a=d},
cyS:function cyS(){},
cyT:function cyT(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cyR:function cyR(d){this.a=d},
e3u(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.e8f(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dBe(d,e,f){var x,w=B.df(e,0,null)
if(w.gdq(w)==="/partners"){x=w.gdN().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ac(d).ah("/partners",new Q.Co(x,!1),y.X)
return}B.ac(d).ah(e,null,y.X)},
SO(d,e,f){return A.ebp(d,e,f)},
ebp(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$SO=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.X(0,$.vU().gaZ(),y.I)
if(!f.ax)j.PV(f.a)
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
return B.d(A.b1v(s,p),$async$SO)
case 11:r=h
if(d.e!=null){p=r.a
B.ac(d).ah("/chat/"+p,r,y.X)}x=1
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
return B.d(B.re(d,e,p,null,null,null),$async$SO)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.X(0,$.dLU().gbS(),y.e),$async$SO)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.e3u(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.ac3||l==null?18:19
break
case 18:x=20
return B.d(B.bA(null,new A.d5S(f,l),!1,d,!0,!1,null,y.N),$async$SO)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.Gx(f.a),$async$SO)
case 24:if(d.e!=null)d.S(y.q).f.a2(B.c4(null,null,null,null,null,C.y,null,B.f('"'+f.e+'" feita.',null,null,null,null,null,null,null,null),null,C.W,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dBe(d,l,m)
case 22:x=1
break
case 19:if(q===C.ac2)j.Zg(f.a)
A.dBe(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$SO,w)},
df5:function df5(){},
d5S:function d5S(d,e){this.a=d
this.b=e},
d5P:function d5P(d){this.a=d},
d5Q:function d5Q(d){this.a=d},
d5R:function d5R(d){this.a=d},
b1v(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$b1v=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.O().b
p===$&&B.b()
x=3
return B.d(p.R("proposals").ak(0,"partner_id, partner_profiles(business_name, cover_photo_url)").T("id",e).e6(0),$async$b1v)
case 3:u=g
p=J.a7(u)
t=B.a1(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.oM(d,t),$async$b1v)
case 4:r=g
p=s==null
q=B.y(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eS(r,q,t,B.y(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.is)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$b1v,w)}},D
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
D=c[467]
A.aX2.prototype={
J(){return"_TasksTab."+this.b}}
A.adC.prototype={
P(){return new A.aX1(D.BS)}}
A.aX1.prototype={
ac(){this.an()
B.jH(new A.cTJ(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gN().E($.vU(),y.z),e=B.X(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a3<1>")
C.e.n(e,new B.a3(d,new A.cTx(),a1))
C.e.c9(e,new A.cTy())
x=f.b
w=x.length+new B.a3(d,new A.cTz(),a1).gA(0)
v=w+e.length
u=new A.cTI()
t=y.p
s=B.a([new B.uy(new A.cTA(h,a2),"Nova tarefa",g)],t)
r=h.w
r=F.Gi(B.a([new F.iq("Por fazer",r===D.BS,w,new A.cTB(h),g),new F.iq("Feito",r===D.afK,e.length,new A.cTC(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.qp(s,g),D.aLa,r,B.Wd(g,g,"O vosso plano",C.n5,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.BS){e=B.a([D.cxl,D.aKN],t)
if(x.length===0)e.push(D.aKD)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.G)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.ac4?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.C(C.e.gI(C.f.eK(k,B.aW("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.Z(k,", ")
i=n.ax?g:D.aKZ
s.push(new B.kq(D.aKB,n.e,k,i,!0,new A.cTD(h,n),!1,g))}e.push(B.hs(s,0))}e.push(D.aKM)
e.push(D.bPk)
x=B.a([],t)
if(!new B.a3(d,new A.cTE(),a1).gU(0).p())x.push(D.aKE)
else for(d=C.e.gU(d),a0=new B.eU(d,new A.cTF(),a0.i("eU<1>"));a0.p();){a1=d.gB(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.o(u.$1(s))
x.push(new B.kq(new I.MF(!1,!1,new A.cTG(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.hs(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aKJ)
else for(o=0;o<e.length;e.length===a0||(0,B.G)(e),++o){n=e[o]
d.push(new B.kq(R.Sc,n.e,new A.cTH(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aKL,B.hs(d,0)],t))}return B.cx(g,C.cI,B.jJ(D.c0G,40,q,g,!0,!1),!0,g)},
Nf(d,e){return this.bsz(d,e)},
bsz(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$Nf=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bA(null,new A.cTu(),!1,d,!0,!0,null,y.g),$async$Nf)
case 3:q=g
if(q==null){x=1
break}u=e.X(0,$.vU().gaZ(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.OH(q.d,s,r,t),$async$Nf)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Nf,w)}}
A.aQ_.prototype={}
A.Ro.prototype={
P(){var x=$.ae()
return new A.aQ0(new B.aO(C.ax,x),new B.aO(C.ax,x))}}
A.aQ0.prototype={
q(){var x=this.d,w=$.ae()
x.a0$=w
x.W$=0
x=this.e
x.a0$=w
x.W$=0
this.a8()},
t(d){var x=this,w=null,v=B.aE(d,w,y.w).w
return B.e8(B.x(B.a([B.f("Nova tarefa",w,w,w,w,w,B.aI(d).ok.r,w,w),C.Y,H.AX(x.d,x.w,"T\xedtulo"),C.R,H.AX(x.e,w,"Descri\xe7\xe3o (opcional)"),C.R,N.drk("Prazo (opcional)",new A.cp1(x),x.f),C.aB,new O.a4A(x.r,new A.cp2(x),w),C.Y,new B.fQ("Adicionar",new A.cp3(x,d),!1,w)],y.p),C.B,w,C.h,C.I),C.y,w,w,new B.Z(20,20,20,v.f.d+20),w,C.aw)}}
A.ak8.prototype={
Nt(d,e,f,g){return this.bjb(0,e,f,g)},
bjb(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$Nt=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)G.dfn(g.a)
x=3
return B.d(f.X(0,$.rm().$1(g.a).gbS(),y.B),$async$Nt)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(L.X9(e,u,!1),$async$Nt)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Nt,w)},
b8(d,e){var x,w,v,u,t,s=null,r=y.T,q=e.E(B.cF($.cN(),new A.cyS(),y.v,r),r)
r=e.E($.dgo().$1(new B.a0U(s,4,q)),y.F)
x=r.gu(r)
if(x==null||J.di(x))return C.ac
r=B.a([],y.G)
for(w=J.bP(x),v=w.gU(x),u=y.D;v.p();){t=v.gB(v)
t=e.E($.rm().$1(t.a),u)
t=t.gu(t)
if(t!=null)r.push(t)}v=B.aM(y.N)
for(w=w.gU(x);w.p();){u=w.gB(w)
if(u.f)v.D(0,u.a)}return new B.I(C.Ef,B.x(B.a([D.bOQ,D.bOR,G.dj7(K.zc,s,v,s,new A.cyT(this,d,e,x),r,C.v)],y.p),C.B,s,C.h,C.i),s)}}
var z=a.updateTypes(["Ro(N)","C(oe)"])
A.d1h.prototype={
$1(d){return d.a===this.a},
$S:101}
A.d1i.prototype={
$1(d){return d.b},
$S:1635}
A.cTJ.prototype={
$0(){return this.a.gN().X(0,$.vU().gaZ(),y.I).mj()},
$S:1}
A.cTx.prototype={
$1(d){return d.x===C.Kk},
$S:114}
A.cTy.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bn(0,x==null?d.ch:x)},
$S:442}
A.cTz.prototype={
$1(d){return d.x===C.m2},
$S:114}
A.cTI.prototype={
$1(d){return C.f.aJ(C.k.k(B.au(d)),2,"0")+"/"+C.f.aJ(C.k.k(B.aj(d)),2,"0")},
$S:123}
A.cTA.prototype={
$0(){var x=this.a
return x.Nf(this.b,x.gN())},
$S:0}
A.cTB.prototype={
$0(){var x=this.a
return x.m(new A.cTw(x))},
$S:0}
A.cTw.prototype={
$0(){return this.a.w=D.BS},
$S:0}
A.cTC.prototype={
$0(){var x=this.a
return x.m(new A.cTv(x))},
$S:0}
A.cTv.prototype={
$0(){return this.a.w=D.afK},
$S:0}
A.cTD.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.SO(w,x.gN(),this.b)},
$S:0}
A.cTE.prototype={
$1(d){return d.x===C.m2},
$S:114}
A.cTF.prototype={
$1(d){return d.x===C.m2},
$S:114}
A.cTG.prototype={
$0(){return this.a.gN().X(0,$.vU().gaZ(),y.I).Gx(this.b.a)},
$S:0}
A.cTH.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.o(this.b.$1(v))},
$S:18}
A.cTu.prototype={
$1(d){return D.cx6},
$S:z+0}
A.cp1.prototype={
$1(d){var x=this.a
return x.m(new A.cp0(x,d))},
$S:500}
A.cp0.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cp2.prototype={
$1(d){var x=this.a
return x.m(new A.cp_(x,d))},
$S:92}
A.cp_.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cp3.prototype={
$0(){var x,w,v,u=this.a
u.m(new A.coZ(u))
if(u.w!=null)return
x=B.ah(this.b,!1)
w=C.f.C(u.d.a.a)
v=C.f.C(u.e.a.a)
if(v.length===0)v=null
x.ag(new A.aQ_(w,v,u.f,u.r))},
$S:0}
A.coZ.prototype={
$0(){var x=this.a
x.w=C.f.C(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cyS.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:46}
A.cyT.prototype={
$1(d){var x=this
return x.a.Nt(0,x.b,x.c,J.dgS(x.d,new A.cyR(d)))},
$S:256}
A.cyR.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
A.df5.prototype={
$1(d){return this.aNq(d)},
aNq(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.O().b
p===$&&B.b()
x=7
return B.d(p.R("task_templates").cj(0),$async$$1)
case 7:s=f
r=B.J(y.N,y.c)
for(p=J.ab(s),o=y.P;p.p();){q=p.gB(p)
J.b7(r,B.a1(J.i(o.a(q),"id")),B.dYi(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bKY
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1636}
A.d5S.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.f(w.e,x,x,x,x,x,C.ad8,x,x)],v)
w=w.f
if(C.f.C(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.O,B.f(C.f.C(w),x,x,x,x,x,D.ccm,x,x)],v))}u.push(C.br)
u.push(new B.aq(B.FE(D.aH6,D.cp5,new A.d5P(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.O,new B.aq(B.fv(M.adA,new A.d5Q(d),x),x)],v))
u.push(C.ak)
u.push(new B.aq(B.d2(C.nK,x,x,new A.d5R(d),x,x),x))
return B.bN(!0,new B.I(C.PT,B.x(u,C.B,x,C.h,C.I),x),x,C.a5,!0)},
$S:27}
A.d5P.prototype={
$0(){return B.ah(this.a,!1).ag("done")},
$S:0}
A.d5Q.prototype={
$0(){return B.ah(this.a,!1).ag("open")},
$S:0}
A.d5R.prototype={
$0(){return B.ah(this.a,!1).bd()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bs,[A.d1h,A.d1i,A.cTx,A.cTz,A.cTI,A.cTE,A.cTF,A.cTu,A.cp1,A.cp2,A.cyS,A.cyT,A.cyR,A.df5,A.d5S])
w(A.aX2,B.ff)
w(A.adC,B.dH)
w(A.aX1,B.dB)
x(B.bO,[A.cTJ,A.cTA,A.cTB,A.cTw,A.cTC,A.cTv,A.cTD,A.cTG,A.cTH,A.cp0,A.cp_,A.cp3,A.coZ,A.d5P,A.d5Q,A.d5R])
w(A.cTy,B.ck)
w(A.aQ_,B.P)
w(A.Ro,B.K)
w(A.aQ0,B.a0)
w(A.ak8,B.ex)})()
B.bt(b.typeUniverse,JSON.parse('{"adC":{"K":[],"e":[],"h":[]},"Ro":{"K":[],"e":[],"h":[]},"aX1":{"a0":["adC"]},"aQ0":{"a0":["Ro"]},"ak8":{"K":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=B.B
return{F:x("as<q<oe>?>"),D:x("as<dz?>"),R:x("eS"),v:x("eX"),Z:x("qc"),e:x("E<a2<c,Dg>>"),B:x("E<dz?>"),E:x("p<iq>"),G:x("p<dz>"),s:x("p<c>"),p:x("p<e>"),r:x("a2<c,Dg>"),P:x("a2<c,@>"),U:x("eC<+(c,c),c>"),w:x("dx"),N:x("c"),I:x("qO"),z:x("Df"),c:x("Dg"),A:x("a3<+(c,c)>"),g:x("aQ_"),q:x("dh"),h:x("a2<c,@>?"),X:x("P?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aH6=new B.b0(C.cA,null,null,null,null,null)
D.aKB=new I.MF(!1,!1,null,null)
D.aKI=new B.kq(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bhn=x([D.aKI],y.p)
D.aKD=new B.Wc(D.bhn,0,null)
D.aKE=new B.kq(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aKJ=new B.kq(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aKL=new E.Gj("Feito",null)
D.aKM=new E.Gj("As vossas tarefas",null)
D.aKN=new E.Gj("Pr\xf3ximas tarefas",null)
D.aKZ=new B.f_("Nova",C.et,null)
D.aLa=new B.k6("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bKY=new B.cd(C.cM,[],B.B("cd<c,Dg>"))
D.bOQ=new B.I(C.bt,C.adk,null)
D.awt=new B.Z(20,2,20,10)
D.cfa=new B.A("Com base no que tens procurado.",null,C.G,null,null,null,null,null,null,null)
D.bOR=new B.I(D.awt,D.cfa,null)
D.cjP=new B.A("Criadas por voc\xeas, sem limite.",null,C.G,null,null,null,null,null,null,null)
D.bPk=new B.I(C.kj,D.cjP,null)
D.csI=B.cj("ak8")
D.c0G=new B.fF([D.csI],B.B("fF<l4>"))
D.ccm=new B.R(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cp5=new B.A("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cx6=new A.Ro(null)
D.cxl=new A.ak8(null)
D.BS=new A.aX2(0,"todo")
D.afK=new A.aX2(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"era","dLU",()=>B.dY(new A.df5(),null,!1,null,null,y.r))})()};
(a=>{a["kPFvMhCOa7CfKWWVvzXFMvhfwpE="]=a.current})($__dart_deferred_initializers__);