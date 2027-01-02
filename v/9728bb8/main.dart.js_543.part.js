((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,K,L,E,F,H,M,N,O,P,Q,I,R,A={
dYp(d){var x=B.et(new B.eH(new B.a5(P.Yv,new A.cTB(d),y.A),new A.cTC(),y.U))
return x},
cTB:function cTB(d){this.a=d},
cTC:function cTC(){},
dNz(){return new A.acq(null)},
aUR:function aUR(d,e){this.a=d
this.b=e},
acq:function acq(d){this.a=d},
aUQ:function aUQ(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cL9:function cL9(d){this.a=d},
cKY:function cKY(){},
cKZ:function cKZ(){},
cL_:function cL_(){},
cL8:function cL8(){},
cL0:function cL0(d,e){this.a=d
this.b=e},
cL1:function cL1(d){this.a=d},
cKX:function cKX(d){this.a=d},
cL2:function cL2(d){this.a=d},
cKW:function cKW(d){this.a=d},
cL3:function cL3(d,e){this.a=d
this.b=e},
cL4:function cL4(){},
cL5:function cL5(){},
cL6:function cL6(d,e){this.a=d
this.b=e},
cL7:function cL7(d,e){this.a=d
this.b=e},
cKV:function cKV(){},
aNV:function aNV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Qy:function Qy(d){this.a=d},
aNW:function aNW(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cjx:function cjx(d){this.a=d},
cjw:function cjw(d,e){this.a=d
this.b=e},
cjy:function cjy(d){this.a=d},
cjv:function cjv(d,e){this.a=d
this.b=e},
cjz:function cjz(d,e){this.a=d
this.b=e},
cju:function cju(d){this.a=d},
aiP:function aiP(d){this.a=d},
ct0:function ct0(){},
ct1:function ct1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ct_:function ct_(d){this.a=d},
dTE(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dYp(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dqV(d,e,f){var x,w=B.dp(e,0,null)
if(w.gdq(w)==="/partners"){x=w.ge9().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ad(d).ah("/partners",new Q.BR(x,!1),y.X)
return}B.ad(d).ah(e,null,y.X)},
RV(d,e,f){return A.e0y(d,e,f)},
e0y(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$RV=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a1(0,$.vo().gb0(),y.I)
if(!f.ax)j.P0(f.a)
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
return B.d(A.b_c(s,p),$async$RV)
case 11:r=h
if(d.e!=null){p=r.a
B.ad(d).ah("/chat/"+p,r,y.X)}x=1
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
return B.d(B.vf(d,e,p,null,null,null),$async$RV)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a1(0,$.dBg().gd5(),y.e),$async$RV)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dTE(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.ab5||l==null?18:19
break
case 18:x=20
return B.d(B.bN(null,new A.cXS(f,l),!1,d,!0,!1,null,y.N),$async$RV)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.FV(f.a),$async$RV)
case 24:if(d.e!=null)d.R(y.q).f.a3(B.c5(null,null,null,null,null,C.x,null,B.f('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.W,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dqV(d,l,m)
case 22:x=1
break
case 19:if(q===C.ab4)j.XV(f.a)
A.dqV(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$RV,w)},
d5m:function d5m(){},
cXS:function cXS(d,e){this.a=d
this.b=e},
cXP:function cXP(d){this.a=d},
cXQ:function cXQ(d){this.a=d},
cXR:function cXR(d){this.a=d},
b_c(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$b_c=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.R().b
p===$&&B.b()
x=3
return B.d(p.S("proposals").an(0,"partner_id, partner_profiles(business_name, cover_photo_url)").U("id",e).ew(0),$async$b_c)
case 3:u=g
p=J.a7(u)
t=B.a1(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.py(d,t),$async$b_c)
case 4:r=g
p=s==null
q=B.y(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eO(r,q,t,B.y(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.iG)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$b_c,w)}},D
J=c[1]
B=c[0]
C=c[2]
G=c[150]
K=c[258]
L=c[182]
E=c[161]
F=c[185]
H=c[167]
M=c[351]
N=c[124]
O=c[116]
P=c[274]
Q=c[142]
I=c[85]
R=c[246]
A=a.updateHolder(c[53],A)
D=c[425]
A.aUR.prototype={
J(){return"_TasksTab."+this.b}}
A.acq.prototype={
O(){return new A.aUQ(D.Bj)}}
A.aUQ.prototype={
af(){this.aq()
B.ke(new A.cL9(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gP().F($.vo(),y.z),e=B.W(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a5<1>")
C.e.n(e,new B.a5(d,new A.cKY(),a1))
C.e.c5(e,new A.cKZ())
x=f.b
w=x.length+new B.a5(d,new A.cL_(),a1).gA(0)
v=w+e.length
u=new A.cL8()
t=y.p
s=B.a([new B.u_(new A.cL0(h,a2),"Nova tarefa",g)],t)
r=h.w
r=F.FK(B.a([new F.ik("Por fazer",r===D.Bj,w,new A.cL1(h),g),new F.ik("Feito",r===D.aeG,e.length,new A.cL2(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.q2(s,g),D.aJC,r,B.LY(g,g,"O vosso plano",C.lo,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.Bj){e=B.a([D.ctr,D.aJd],t)
if(x.length===0)e.push(D.aJ3)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.K)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.ab6?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gI(C.f.eG(k,B.aX("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a_(k,", ")
i=n.ax?g:D.aJq
s.push(new B.ki(D.aJ1,n.e,k,i,!0,new A.cL3(h,n),!1,g))}e.push(B.hg(s,0))}e.push(D.aJc)
e.push(D.bNd)
x=B.a([],t)
if(!new B.a5(d,new A.cL4(),a1).gW(0).q())x.push(D.aJ4)
else for(d=C.e.gW(d),a0=new B.eC(d,new A.cL5(),a0.i("eC<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.ki(new I.LX(!1,!1,new A.cL6(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.hg(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aJ9)
else for(o=0;o<e.length;e.length===a0||(0,B.K)(e),++o){n=e[o]
d.push(new B.ki(R.Rp,n.e,new A.cL7(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aJb,B.hg(d,0)],t))}return B.cv(g,C.cD,B.jX(D.bZf,40,q,g,!0,!1),!0,g)},
Mq(d,e){return this.box(d,e)},
box(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$Mq=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bN(null,new A.cKV(),!1,d,!0,!0,null,y.g),$async$Mq)
case 3:q=g
if(q==null){x=1
break}u=e.a1(0,$.vo().gb0(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.NQ(q.d,s,r,t),$async$Mq)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Mq,w)}}
A.aNV.prototype={}
A.Qy.prototype={
O(){var x=$.ab()
return new A.aNW(new B.aL(C.at,x),new B.aL(C.at,x))}}
A.aNW.prototype={
m(){var x=this.d,w=$.ab()
x.a0$=w
x.X$=0
x=this.e
x.a0$=w
x.X$=0
this.a8()},
t(d){var x=this,w=null,v=B.aN(d,w,y.w).w
return B.e2(B.w(B.a([B.f("Nova tarefa",w,w,w,w,B.aG(d).ok.r,w,w),C.a0,H.At(x.d,x.w,"T\xedtulo"),C.V,H.At(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,N.dhb("Prazo (opcional)",new A.cjx(x),x.f),C.aE,new O.a3x(x.r,new A.cjy(x),w),C.a0,new B.hi("Adicionar",new A.cjz(x,d),!1,w)],y.p),C.B,C.h,C.I),C.x,w,new B.Z(20,20,20,v.f.d+20),w,C.ax)}}
A.aiP.prototype={
MD(d,e,f,g){return this.bfj(0,e,f,g)},
bfj(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$MD=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)G.d5E(g.a)
x=3
return B.d(f.a1(0,$.vl().$1(g.a).gd5(),y.B),$async$MD)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(L.MU(e,u,!1),$async$MD)
case 4:case 1:return B.l(v,w)}})
return B.m($async$MD,w)},
bb(d,e){var x,w,v,u,t,s=null,r=y.T,q=e.F(B.cF($.cG(),new A.ct0(),y.v,r),r)
r=e.F($.d6G().$1(new B.a_V(s,4,q)),y.F)
x=r.gu(r)
if(x==null||J.dM(x))return C.aa
r=B.a([],y.G)
for(w=J.c3(x),v=w.gW(x),u=y.D;v.q();){t=v.gD(v)
t=e.F($.vl().$1(t.a),u)
t=t.gu(t)
if(t!=null)r.push(t)}v=B.aO(y.N)
for(w=w.gW(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.M(C.DF,B.w(B.a([D.bMO,D.bMP,G.d9n(K.yD,s,v,s,new A.ct1(this,d,e,x),r,C.v)],y.p),C.B,C.h,C.i),s)}}
var z=a.updateTypes(["Qy(L)","A(o0)"])
A.cTB.prototype={
$1(d){return d.a===this.a},
$S:91}
A.cTC.prototype={
$1(d){return d.b},
$S:1596}
A.cL9.prototype={
$0(){return this.a.gP().a1(0,$.vo().gb0(),y.I).ma()},
$S:1}
A.cKY.prototype={
$1(d){return d.x===C.JF},
$S:99}
A.cKZ.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bp(0,x==null?d.ch:x)},
$S:320}
A.cL_.prototype={
$1(d){return d.x===C.lG},
$S:99}
A.cL8.prototype={
$1(d){return C.f.aQ(C.l.k(B.aw(d)),2,"0")+"/"+C.f.aQ(C.l.k(B.aj(d)),2,"0")},
$S:203}
A.cL0.prototype={
$0(){var x=this.a
return x.Mq(this.b,x.gP())},
$S:0}
A.cL1.prototype={
$0(){var x=this.a
return x.p(new A.cKX(x))},
$S:0}
A.cKX.prototype={
$0(){return this.a.w=D.Bj},
$S:0}
A.cL2.prototype={
$0(){var x=this.a
return x.p(new A.cKW(x))},
$S:0}
A.cKW.prototype={
$0(){return this.a.w=D.aeG},
$S:0}
A.cL3.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.RV(w,x.gP(),this.b)},
$S:0}
A.cL4.prototype={
$1(d){return d.x===C.lG},
$S:99}
A.cL5.prototype={
$1(d){return d.x===C.lG},
$S:99}
A.cL6.prototype={
$0(){return this.a.gP().a1(0,$.vo().gb0(),y.I).FV(this.b.a)},
$S:0}
A.cL7.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.cKV.prototype={
$1(d){return D.ctc},
$S:z+0}
A.cjx.prototype={
$1(d){var x=this.a
return x.p(new A.cjw(x,d))},
$S:510}
A.cjw.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cjy.prototype={
$1(d){var x=this.a
return x.p(new A.cjv(x,d))},
$S:85}
A.cjv.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cjz.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.cju(u))
if(u.w!=null)return
x=B.ak(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.al(new A.aNV(w,v,u.f,u.r))},
$S:0}
A.cju.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.ct0.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:44}
A.ct1.prototype={
$1(d){var x=this
return x.a.MD(0,x.b,x.c,J.d77(x.d,new A.ct_(d)))},
$S:277}
A.ct_.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
A.d5m.prototype={
$1(d){return this.aKM(d)},
aKM(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.R().b
p===$&&B.b()
x=7
return B.d(p.S("task_templates").cG(0),$async$$1)
case 7:s=f
r=B.H(y.N,y.c)
for(p=J.ah(s),o=y.P;p.q();){q=p.gD(p)
J.b4(r,B.a1(J.i(o.a(q),"id")),B.dNy(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bJ9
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
A.cXS.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.f(w.e,x,x,x,x,C.aca,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.N,B.f(C.f.B(w),x,x,x,x,D.c9C,x,x)],v))}u.push(C.br)
u.push(new B.ap(B.F5(D.aFL,D.clf,new A.cXP(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.N,new B.ap(B.hu(M.acA,new A.cXQ(d),x),x)],v))
u.push(C.ao)
u.push(new B.ap(B.d_(C.np,x,x,new A.cXR(d),x,x),x))
return B.bK(!0,new B.M(C.P9,B.w(u,C.B,C.h,C.I),x),x,C.a4,!0)},
$S:29}
A.cXP.prototype={
$0(){return B.ak(this.a,!1).al("done")},
$S:0}
A.cXQ.prototype={
$0(){return B.ak(this.a,!1).al("open")},
$S:0}
A.cXR.prototype={
$0(){return B.ak(this.a,!1).bq()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bA,[A.cTB,A.cTC,A.cKY,A.cL_,A.cL8,A.cL4,A.cL5,A.cKV,A.cjx,A.cjy,A.ct0,A.ct1,A.ct_,A.d5m,A.cXS])
w(A.aUR,B.fi)
w(A.acq,B.dD)
w(A.aUQ,B.dx)
x(B.bQ,[A.cL9,A.cL0,A.cL1,A.cKX,A.cL2,A.cKW,A.cL3,A.cL6,A.cL7,A.cjw,A.cjv,A.cjz,A.cju,A.cXP,A.cXQ,A.cXR])
w(A.cKZ,B.cs)
w(A.aNV,B.O)
w(A.Qy,B.I)
w(A.aNW,B.Y)
w(A.aiP,B.eF)})()
B.bz(b.typeUniverse,JSON.parse('{"acq":{"I":[],"e":[],"h":[]},"Qy":{"I":[],"e":[],"h":[]},"aUQ":{"Y":["acq"]},"aNW":{"Y":["Qy"]},"aiP":{"I":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=B.B
return{F:x("av<t<o0>?>"),D:x("av<dz?>"),R:x("eO"),v:x("eQ"),Z:x("pP"),e:x("F<a3<c,CI>>"),B:x("F<dz?>"),E:x("r<ik>"),G:x("r<dz>"),s:x("r<c>"),p:x("r<e>"),r:x("a3<c,CI>"),P:x("a3<c,@>"),U:x("eH<+(c,c),c>"),w:x("dI"),N:x("c"),I:x("qr"),z:x("CH"),c:x("CI"),A:x("a5<+(c,c)>"),g:x("aNV"),q:x("dm"),h:x("a3<c,@>?"),X:x("O?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aFL=new B.b_(C.cw,null,null,null,null,null)
D.aJ1=new I.LX(!1,!1,null,null)
D.aJ8=new B.ki(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bfQ=x([D.aJ8],y.p)
D.aJ3=new B.Vh(D.bfQ,0,null)
D.aJ4=new B.ki(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aJ9=new B.ki(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aJb=new E.FL("Feito",null)
D.aJc=new E.FL("As vossas tarefas",null)
D.aJd=new E.FL("Pr\xf3ximas tarefas",null)
D.aJq=new B.eL("Nova",C.e1,null)
D.aJC=new B.jy("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bJ9=new B.c8(C.cz,[],B.B("c8<c,CI>"))
D.bMO=new B.M(C.bL,C.ack,null)
D.avf=new B.Z(20,2,20,10)
D.cco=new B.D("Com base no que tens procurado.",null,C.K,null,null,null,null,null,null,null)
D.bMP=new B.M(D.avf,D.cco,null)
D.cgC=new B.D("Criadas por voc\xeas, sem limite.",null,C.K,null,null,null,null,null,null,null)
D.bNd=new B.M(C.kY,D.cgC,null)
D.coK=B.cf("aiP")
D.bZf=new B.fm([D.coK],B.B("fm<lj>"))
D.c9C=new B.P(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.clf=new B.D("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.ctc=new A.Qy(null)
D.ctr=new A.aiP(null)
D.Bj=new A.aUR(0,"todo")
D.aeG=new A.aUR(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"efO","dBg",()=>B.es(new A.d5m(),null,!1,null,null,y.r))})()};
(a=>{a["rgIsX3DImGPqj/TDOueWhThBoKY="]=a.current})($__dart_deferred_initializers__);