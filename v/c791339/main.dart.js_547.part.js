((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,K,L,E,F,H,M,N,O,P,Q,I,R,A={
dZ4(d){var x=B.et(new B.eH(new B.a4(P.YD,new A.cU9(d),y.A),new A.cUa(),y.U))
return x},
cU9:function cU9(d){this.a=d},
cUa:function cUa(){},
dOc(){return new A.acr(null)},
aV1:function aV1(d,e){this.a=d
this.b=e},
acr:function acr(d){this.a=d},
aV0:function aV0(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cLH:function cLH(d){this.a=d},
cLv:function cLv(){},
cLw:function cLw(){},
cLx:function cLx(){},
cLG:function cLG(){},
cLy:function cLy(d,e){this.a=d
this.b=e},
cLz:function cLz(d){this.a=d},
cLu:function cLu(d){this.a=d},
cLA:function cLA(d){this.a=d},
cLt:function cLt(d){this.a=d},
cLB:function cLB(d,e){this.a=d
this.b=e},
cLC:function cLC(){},
cLD:function cLD(){},
cLE:function cLE(d,e){this.a=d
this.b=e},
cLF:function cLF(d,e){this.a=d
this.b=e},
cLs:function cLs(){},
aO5:function aO5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Qz:function Qz(d){this.a=d},
aO6:function aO6(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cjH:function cjH(d){this.a=d},
cjG:function cjG(d,e){this.a=d
this.b=e},
cjI:function cjI(d){this.a=d},
cjF:function cjF(d,e){this.a=d
this.b=e},
cjJ:function cjJ(d,e){this.a=d
this.b=e},
cjE:function cjE(d){this.a=d},
aiS:function aiS(d){this.a=d},
cth:function cth(){},
cti:function cti(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ctg:function ctg(d){this.a=d},
dUi(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dZ4(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
drx(d,e,f){var x,w=B.dq(e,0,null)
if(w.gdq(w)==="/partners"){x=w.gdT().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ad(d).ai("/partners",new Q.BS(x,!1),y.X)
return}B.ad(d).ai(e,null,y.X)},
RY(d,e,f){return A.e1d(d,e,f)},
e1d(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$RY=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a1(0,$.vs().gb0(),y.I)
if(!f.ax)j.P3(f.a)
q=f.r
x=q==="parceiros"&&C.f.aZ(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.a1(0,$.cG(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.b_o(s,p),$async$RY)
case 11:r=h
if(d.e!=null){p=r.a
B.ad(d).ai("/chat/"+p,r,y.X)}x=1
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
return B.d(B.vj(d,e,p,null,null,null),$async$RY)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a1(0,$.dBT().gd6(),y.e),$async$RY)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dUi(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.abb||l==null?18:19
break
case 18:x=20
return B.d(B.bN(null,new A.cYu(f,l),!1,d,!0,!1,null,y.N),$async$RY)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.FZ(f.a),$async$RY)
case 24:if(d.e!=null)d.R(y.q).f.a2(B.c5(null,null,null,null,null,C.x,null,B.f('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.W,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.drx(d,l,m)
case 22:x=1
break
case 19:if(q===C.aba)j.XZ(f.a)
A.drx(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$RY,w)},
d6_:function d6_(){},
cYu:function cYu(d,e){this.a=d
this.b=e},
cYr:function cYr(d){this.a=d},
cYs:function cYs(d){this.a=d},
cYt:function cYt(d){this.a=d},
b_o(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$b_o=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.R().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").am(0,"partner_id, partner_profiles(business_name, cover_photo_url)").U("id",e).ew(0),$async$b_o)
case 3:u=g
p=J.a7(u)
t=B.a1(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.pB(d,t),$async$b_o)
case 4:r=g
p=s==null
q=B.y(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eO(r,q,t,B.y(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.iI)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$b_o,w)}},D
J=c[1]
B=c[0]
C=c[2]
G=c[167]
K=c[260]
L=c[182]
E=c[160]
F=c[185]
H=c[166]
M=c[353]
N=c[123]
O=c[115]
P=c[276]
Q=c[142]
I=c[86]
R=c[248]
A=a.updateHolder(c[53],A)
D=c[430]
A.aV1.prototype={
J(){return"_TasksTab."+this.b}}
A.acr.prototype={
O(){return new A.aV0(D.Bm)}}
A.aV0.prototype={
ad(){this.aq()
B.kf(new A.cLH(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gP().F($.vs(),y.z),e=B.W(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a4<1>")
C.e.n(e,new B.a4(d,new A.cLv(),a1))
C.e.c5(e,new A.cLw())
x=f.b
w=x.length+new B.a4(d,new A.cLx(),a1).gA(0)
v=w+e.length
u=new A.cLG()
t=y.p
s=B.a([new B.u2(new A.cLy(h,a2),"Nova tarefa",g)],t)
r=h.w
r=F.FM(B.a([new F.ik("Por fazer",r===D.Bm,w,new A.cLz(h),g),new F.ik("Feito",r===D.aeM,e.length,new A.cLA(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.q4(s,g),D.aJI,r,B.M_(g,g,"O vosso plano",C.lp,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.Bm){e=B.a([D.ctG,D.aJj],t)
if(x.length===0)e.push(D.aJ9)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.K)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.abc?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gI(C.f.eH(k,B.aX("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.Y(k,", ")
i=n.ax?g:D.aJw
s.push(new B.kj(D.aJ7,n.e,k,i,!0,new A.cLB(h,n),!1,g))}e.push(B.hi(s,0))}e.push(D.aJi)
e.push(D.bNk)
x=B.a([],t)
if(!new B.a4(d,new A.cLC(),a1).gW(0).q())x.push(D.aJa)
else for(d=C.e.gW(d),a0=new B.eD(d,new A.cLD(),a0.i("eD<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.o(u.$1(s))
x.push(new B.kj(new I.LZ(!1,!1,new A.cLE(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.hi(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aJf)
else for(o=0;o<e.length;e.length===a0||(0,B.K)(e),++o){n=e[o]
d.push(new B.kj(R.Rx,n.e,new A.cLF(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aJh,B.hi(d,0)],t))}return B.cw(g,C.cF,B.jY(D.bZn,40,q,g,!0,!1),!0,g)},
Mt(d,e){return this.boI(d,e)},
boI(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$Mt=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bN(null,new A.cLs(),!1,d,!0,!0,null,y.g),$async$Mt)
case 3:q=g
if(q==null){x=1
break}u=e.a1(0,$.vs().gb0(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.NT(q.d,s,r,t),$async$Mt)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Mt,w)}}
A.aO5.prototype={}
A.Qz.prototype={
O(){var x=$.ab()
return new A.aO6(new B.aK(C.at,x),new B.aK(C.at,x))}}
A.aO6.prototype={
m(){var x=this.d,w=$.ab()
x.a0$=w
x.X$=0
x=this.e
x.a0$=w
x.X$=0
this.a8()},
t(d){var x=this,w=null,v=B.aN(d,w,y.w).w
return B.e6(B.x(B.a([B.f("Nova tarefa",w,w,w,w,B.aG(d).ok.r,w,w),C.a1,H.At(x.d,x.w,"T\xedtulo"),C.V,H.At(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,N.dhO("Prazo (opcional)",new A.cjH(x),x.f),C.aE,new O.a3B(x.r,new A.cjI(x),w),C.a1,new B.hk("Adicionar",new A.cjJ(x,d),!1,w)],y.p),C.B,C.h,C.I),C.x,w,new B.a_(20,20,20,v.f.d+20),w,C.ay)}}
A.aiS.prototype={
MG(d,e,f,g){return this.bfq(0,e,f,g)},
bfq(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$MG=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)G.d6h(g.a)
x=3
return B.d(f.a1(0,$.tp().$1(g.a).gd6(),y.B),$async$MG)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(L.Wj(e,u,!1),$async$MG)
case 4:case 1:return B.l(v,w)}})
return B.m($async$MG,w)},
ba(d,e){var x,w,v,u,t,s=null,r=y.T,q=e.F(B.cF($.cG(),new A.cth(),y.v,r),r)
r=e.F($.d7i().$1(new B.a_Z(s,4,q)),y.F)
x=r.gu(r)
if(x==null||J.dN(x))return C.aa
r=B.a([],y.G)
for(w=J.c4(x),v=w.gW(x),u=y.D;v.q();){t=v.gD(v)
t=e.F($.tp().$1(t.a),u)
t=t.gu(t)
if(t!=null)r.push(t)}v=B.aP(y.N)
for(w=w.gW(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.M(C.DI,B.x(B.a([D.bMV,D.bMW,G.da0(K.yG,s,v,s,new A.cti(this,d,e,x),r,C.v)],y.p),C.B,C.h,C.i),s)}}
var z=a.updateTypes(["Qz(L)","B(o0)"])
A.cU9.prototype={
$1(d){return d.a===this.a},
$S:97}
A.cUa.prototype={
$1(d){return d.b},
$S:1596}
A.cLH.prototype={
$0(){return this.a.gP().a1(0,$.vs().gb0(),y.I).mb()},
$S:1}
A.cLv.prototype={
$1(d){return d.x===C.JM},
$S:110}
A.cLw.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bk(0,x==null?d.ch:x)},
$S:425}
A.cLx.prototype={
$1(d){return d.x===C.lI},
$S:110}
A.cLG.prototype={
$1(d){return C.f.aQ(C.l.k(B.aw(d)),2,"0")+"/"+C.f.aQ(C.l.k(B.ai(d)),2,"0")},
$S:206}
A.cLy.prototype={
$0(){var x=this.a
return x.Mt(this.b,x.gP())},
$S:0}
A.cLz.prototype={
$0(){var x=this.a
return x.p(new A.cLu(x))},
$S:0}
A.cLu.prototype={
$0(){return this.a.w=D.Bm},
$S:0}
A.cLA.prototype={
$0(){var x=this.a
return x.p(new A.cLt(x))},
$S:0}
A.cLt.prototype={
$0(){return this.a.w=D.aeM},
$S:0}
A.cLB.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.RY(w,x.gP(),this.b)},
$S:0}
A.cLC.prototype={
$1(d){return d.x===C.lI},
$S:110}
A.cLD.prototype={
$1(d){return d.x===C.lI},
$S:110}
A.cLE.prototype={
$0(){return this.a.gP().a1(0,$.vs().gb0(),y.I).FZ(this.b.a)},
$S:0}
A.cLF.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.o(this.b.$1(v))},
$S:18}
A.cLs.prototype={
$1(d){return D.ctr},
$S:z+0}
A.cjH.prototype={
$1(d){var x=this.a
return x.p(new A.cjG(x,d))},
$S:494}
A.cjG.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cjI.prototype={
$1(d){var x=this.a
return x.p(new A.cjF(x,d))},
$S:82}
A.cjF.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cjJ.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.cjE(u))
if(u.w!=null)return
x=B.ak(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.al(new A.aO5(w,v,u.f,u.r))},
$S:0}
A.cjE.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cth.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:44}
A.cti.prototype={
$1(d){var x=this
return x.a.MG(0,x.b,x.c,J.d7L(x.d,new A.ctg(d)))},
$S:285}
A.ctg.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
A.d6_.prototype={
$1(d){return this.aKQ(d)},
aKQ(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.R().b
p===$&&B.b()
x=7
return B.d(p.S("task_templates").cA(0),$async$$1)
case 7:s=f
r=B.H(y.N,y.c)
for(p=J.ag(s),o=y.P;p.q();){q=p.gD(p)
J.b4(r,B.a1(J.i(o.a(q),"id")),B.dOb(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bJh
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1597}
A.cYu.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.f(w.e,x,x,x,x,C.acf,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.N,B.f(C.f.B(w),x,x,x,x,D.c9M,x,x)],v))}u.push(C.br)
u.push(new B.ap(B.F7(D.aFQ,D.clu,new A.cYr(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.N,new B.ap(B.hj(M.acG,new A.cYs(d),x),x)],v))
u.push(C.ao)
u.push(new B.ap(B.d0(C.nt,x,x,new A.cYt(d),x,x),x))
return B.bL(!0,new B.M(C.Ph,B.x(u,C.B,C.h,C.I),x),x,C.a4,!0)},
$S:32}
A.cYr.prototype={
$0(){return B.ak(this.a,!1).al("done")},
$S:0}
A.cYs.prototype={
$0(){return B.ak(this.a,!1).al("open")},
$S:0}
A.cYt.prototype={
$0(){return B.ak(this.a,!1).bl()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bz,[A.cU9,A.cUa,A.cLv,A.cLx,A.cLG,A.cLC,A.cLD,A.cLs,A.cjH,A.cjI,A.cth,A.cti,A.ctg,A.d6_,A.cYu])
w(A.aV1,B.fi)
w(A.acr,B.dD)
w(A.aV0,B.dy)
x(B.bP,[A.cLH,A.cLy,A.cLz,A.cLu,A.cLA,A.cLt,A.cLB,A.cLE,A.cLF,A.cjG,A.cjF,A.cjJ,A.cjE,A.cYr,A.cYs,A.cYt])
w(A.cLw,B.cr)
w(A.aO5,B.O)
w(A.Qz,B.I)
w(A.aO6,B.Y)
w(A.aiS,B.eF)})()
B.bx(b.typeUniverse,JSON.parse('{"acr":{"I":[],"e":[],"h":[]},"Qz":{"I":[],"e":[],"h":[]},"aV0":{"Y":["acr"]},"aO6":{"Y":["Qz"]},"aiS":{"I":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=B.A
return{F:x("au<t<o0>?>"),D:x("au<dt?>"),R:x("eO"),v:x("eQ"),Z:x("pS"),e:x("G<a3<c,CK>>"),B:x("G<dt?>"),E:x("r<ik>"),G:x("r<dt>"),s:x("r<c>"),p:x("r<e>"),r:x("a3<c,CK>"),P:x("a3<c,@>"),U:x("eH<+(c,c),c>"),w:x("dJ"),N:x("c"),I:x("qs"),z:x("CJ"),c:x("CK"),A:x("a4<+(c,c)>"),g:x("aO5"),q:x("dm"),h:x("a3<c,@>?"),X:x("O?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aFQ=new B.aZ(C.cy,null,null,null,null,null)
D.aJ7=new I.LZ(!1,!1,null,null)
D.aJe=new B.kj(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bfW=x([D.aJe],y.p)
D.aJ9=new B.Vj(D.bfW,0,null)
D.aJa=new B.kj(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aJf=new B.kj(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aJh=new E.FN("Feito",null)
D.aJi=new E.FN("As vossas tarefas",null)
D.aJj=new E.FN("Pr\xf3ximas tarefas",null)
D.aJw=new B.eL("Nova",C.e4,null)
D.aJI=new B.jy("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bJh=new B.c8(C.cB,[],B.A("c8<c,CK>"))
D.bMV=new B.M(C.bH,C.acq,null)
D.avg=new B.a_(20,2,20,10)
D.ccy=new B.C("Com base no que tens procurado.",null,C.J,null,null,null,null,null,null,null)
D.bMW=new B.M(D.avg,D.ccy,null)
D.cgP=new B.C("Criadas por voc\xeas, sem limite.",null,C.J,null,null,null,null,null,null,null)
D.bNk=new B.M(C.kY,D.cgP,null)
D.coZ=B.cf("aiS")
D.bZn=new B.fm([D.coZ],B.A("fm<ll>"))
D.c9M=new B.Q(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.clu=new B.C("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.ctr=new A.Qz(null)
D.ctG=new A.aiS(null)
D.Bm=new A.aV1(0,"todo")
D.aeM=new A.aV1(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"egu","dBT",()=>B.es(new A.d6_(),null,!1,null,null,y.r))})()};
(a=>{a["wF/1cE1gRjrLhOPkUj5jsGH5X3o="]=a.current})($__dart_deferred_initializers__);