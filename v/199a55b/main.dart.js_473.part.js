((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
d6w(d){var x,w,v,u="due_date",t="partner_category",s=J.a7(d),r=A.a_(s.h(d,"id")),q=A.a_(s.h(d,"wedding_id")),p=A.a_(s.h(d,"title")),o=A.y(s.h(d,"category"))
if(o==null)o="Geral"
x=A.dQ(s.h(d,"done"))
w=s.h(d,u)==null?null:A.d6(A.a_(s.h(d,u)))
v=A.y(s.h(d,t))==null?null:A.qO(F.W0,A.a_(s.h(d,t)))
return new B.hw(r,q,p,o,x===!0,w,v,A.y(s.h(d,"selected_partner_id")),A.e1(s.h(d,"progress_percent")),C.a7)},
dx2(){return new B.xj()},
v7:function v7(d,e){this.a=d
this.b=e},
b2A:function b2A(){},
xj:function xj(){this.b=this.x=null},
b2v:function b2v(){},
b2w:function b2w(d,e){this.a=d
this.b=e},
b2z:function b2z(d){this.a=d},
b2x:function b2x(d){this.a=d},
b2y:function b2y(d){this.a=d},
DS:function DS(d,e){this.a=d
this.b=e},
hw:function hw(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m},
dm8(d){return A.bK(null,new B.cN7(),!1,d,!0,!0,null,y.f)},
aEH:function aEH(d,e,f){this.a=d
this.b=e
this.c=f},
cN7:function cN7(){},
OD:function OD(d){this.a=d},
aEI:function aEI(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.r=_.f=null},
bKC:function bKC(d){this.a=d},
bKB:function bKB(d,e){this.a=d
this.b=e},
bKD:function bKD(d,e){this.a=d
this.b=e},
bKA:function bKA(d){this.a=d}},D,G,F
J=c[1]
A=c[0]
C=c[2]
E=c[159]
B=a.updateHolder(c[82],B)
D=c[233]
G=c[120]
F=c[240]
B.v7.prototype={
gaas(){var x=this.b
return new A.a6(x,new B.b2A(),A.a8(x).i("a6<1>")).gA(0)},
ayg(d,e){var x=e==null?this.a:e
return new B.v7(x,d==null?this.b:d)},
io(d){return this.ayg(null,d)},
N_(d){return this.ayg(d,null)}}
B.xj.prototype={
cT(){var x=y.w,w=this.x=A.eX(this).F(A.cD($.cE(),new B.b2v(),y.e,x),x)
if(w!=null)A.k0(new B.b2w(this,w),y.v)
return D.akt},
c1(d,e){return this.bzH(0,e)},
bzH(d,e){var x=0,w=A.n(y.v),v=this,u,t,s,r
var $async$c1=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:v.sa2(0,v.ga2(0).io(!0))
u=$.Q().b
u===$&&A.b()
t=B
s=!1
r=J
x=2
return A.d(u.S("checklist_items").cD(0).U("wedding_id",e).cJ(0,"created_at",!0),$async$c1)
case 2:v.sa2(0,new t.v7(s,r.dx(g,B.dRP(),y.u).bz(0)))
return A.l(null,w)}})
return A.m($async$c1,w)},
Mv(d){return this.bpx(d)},
bpx(d){var x=0,w=A.n(y.v),v=this,u,t,s,r
var $async$Mv=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:r=$.Q().b
r===$&&A.b()
r=r.S("checklist_items")
u=d.f
u=u==null?null:C.e.gI(u.cX().split("T"))
t=d.r
t=t==null?null:t.b
x=2
return A.d(r.d8(0,A.S(["wedding_id",d.b,"title",d.c,"category",d.d,"due_date",u,"partner_category",t],y.y,y.w)).cD(0).eh(0),$async$Mv)
case 2:s=f
t=v.ga2(0)
r=A.W(v.ga2(0).b,y.u)
r.push(B.d6w(s))
v.sa2(0,t.N_(r))
return A.l(null,w)}})
return A.m($async$Mv,w)},
a_J(d){return this.bFh(d)},
bFh(d){var x=0,w=A.n(y.v),v=this,u
var $async$a_J=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=C.e.mC(v.ga2(0).b,new B.b2z(d))
x=2
return A.d(v.M9(0,u.bse(!u.e)),$async$a_J)
case 2:return A.l(null,w)}})
return A.m($async$a_J,w)},
a_p(d,e){return this.bE6(0,e)},
bE6(d,e){var x=0,w=A.n(y.v),v=this,u,t,s
var $async$a_p=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:s=$.Q().b
s===$&&A.b()
x=2
return A.d(s.S("checklist_items").jJ(0).U("id",e),$async$a_p)
case 2:s=v.ga2(0)
u=v.ga2(0).b
t=A.a8(u).i("a6<1>")
u=A.W(new A.a6(u,new B.b2x(e),t),t.i("z.E"))
v.sa2(0,s.N_(u))
return A.l(null,w)}})
return A.m($async$a_p,w)},
Q_(d,e){return this.aKb(d,e)},
aKb(d,e){var x=0,w=A.n(y.v),v=this
var $async$Q_=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:x=2
return A.d(v.M9(0,C.e.mC(v.ga2(0).b,new B.b2y(d)).aye(!0,e)),$async$Q_)
case 2:return A.l(null,w)}})
return A.m($async$Q_,w)},
M9(d,e){return this.bng(0,e)},
bng(d,e){var x=0,w=A.n(y.v),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$M9=A.j(function(f,a0){if(f===1){u.push(a0)
x=v}for(;;)switch(x){case 0:k=t.ga2(0).b
j=t.ga2(0)
i=y.D
h=A.a([],i)
for(r=t.ga2(0).b,q=r.length,p=e.a,o=0;o<r.length;r.length===q||(0,A.J)(r),++o){n=r[o]
if(n.a===p)h.push(e)
else h.push(n)}t.sa2(0,j.N_(h))
s=null
v=3
j=$.Q().b
j===$&&A.b()
j=j.S("checklist_items")
h=e.f
h=h==null?null:C.e.gI(h.cX().split("T"))
r=e.r
r=r==null?null:r.b
q=y.b
x=6
return A.d(j.bi(0,A.S(["title",e.c,"category",e.d,"done",e.e,"due_date",h,"partner_category",r,"selected_partner_id",e.w,"progress_percent",e.x,"updated_at",new A.aa(Date.now(),0,!1).cX()],q,q)).U("id",p).cD(0).eh(0),$async$M9)
case 6:s=a0
v=1
x=5
break
case 3:v=2
g=u.pop()
t.sa2(0,t.ga2(0).N_(k))
throw g
x=5
break
case 2:x=1
break
case 5:l=B.d6w(s)
j=t.ga2(0)
i=A.a([],i)
for(h=t.ga2(0).b,r=h.length,q=l.a,o=0;o<h.length;h.length===r||(0,A.J)(h),++o){n=h[o]
if(n.a===q)i.push(l)
else i.push(n)}t.sa2(0,j.N_(i))
return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$M9,w)}}
B.DS.prototype={
J(){return"ChecklistStatus."+this.b}}
B.hw.prototype={
gbu(d){var x
if(this.e)return D.qa
x=this.x
if(x!=null&&x>0&&x<100)return D.nK
return D.q9},
aye(d,e){var x=this,w=e===C.LP?x.w:A.y(e)
return new B.hw(x.a,x.b,x.c,x.d,d,x.f,x.r,w,x.x,x.y)},
bse(d){return this.aye(d,C.LP)}}
B.aEH.prototype={}
B.OD.prototype={
R(){var x=$.ac()
return new B.aEI(new A.aJ(C.at,x),new A.aJ(new A.bM("Geral",C.aG,C.aC),x))}}
B.aEI.prototype={
t(d){var x=this,w=null,v=A.aO(d,w,y.x).w
return A.dX(A.w(A.a([A.f("Adicionar tarefa",w,w,w,w,A.aG(d).ok.r,w,w),C.a_,E.zR(x.d,x.r,"Tarefa"),C.V,E.zR(x.e,w,"Categoria"),C.V,G.dbp("Prazo (opcional)",new B.bKC(x),x.f),C.a_,new A.hb("Guardar",new B.bKD(x,d),!1,w)],y.l),C.B,C.h,C.I),C.x,w,new A.Y(20,20,20,v.f.d+20),w,C.av)}}
var z=a.updateTypes(["B(hw)","v7()","OD(K)","hw(a5<c,@>)","xj()"])
B.b2A.prototype={
$1(d){return d.e},
$S:z+0}
B.b2v.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:45}
B.b2w.prototype={
$0(){return this.a.c1(0,this.b)},
$S:1}
B.b2z.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.b2x.prototype={
$1(d){return d.a!==this.a},
$S:z+0}
B.b2y.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.cN7.prototype={
$1(d){return D.cos},
$S:z+2}
B.bKC.prototype={
$1(d){var x=this.a
return x.p(new B.bKB(x,d))},
$S:506}
B.bKB.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.bKD.prototype={
$0(){var x,w,v=this.a,u=C.f.B(v.d.a.a)
if(u.length===0){v.p(new B.bKA(v))
return}x=A.ao(this.b,!1)
w=C.f.B(v.e.a.a)
if(w.length===0)w="Geral"
x.an(new B.aEH(u,w,v.f))},
$S:0}
B.bKA.prototype={
$0(){return this.a.r="A tarefa precisa de um t\xedtulo"},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._static_0,v=a._instance_0u
x(B,"dRP","d6w",3)
w(B,"dRO","dx2",4)
v(B.xj.prototype,"gia","cT",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.P,[B.v7,B.hw,B.aEH])
x(A.bA,[B.b2A,B.b2v,B.b2z,B.b2x,B.b2y,B.cN7,B.bKC])
w(B.xj,A.fh)
x(A.bQ,[B.b2w,B.bKB,B.bKD,B.bKA])
w(B.DS,A.fs)
w(B.OD,A.I)
w(B.aEI,A.Z)})()
A.bC(b.typeUniverse,JSON.parse('{"xj":{"fh":["v7"]},"OD":{"I":[],"e":[],"h":[]},"aEI":{"Z":["OD"]}}'))
var y=(function rtii(){var x=A.D
return{u:x("hw"),e:x("eJ"),D:x("r<hw>"),l:x("r<e>"),x:x("dE"),y:x("c"),f:x("aEH"),b:x("@"),w:x("c?"),v:x("~")}})();(function constants(){D.akt=new B.v7(!1,F.WV)
D.q9=new B.DS(0,"todo")
D.nK=new B.DS(1,"inProgress")
D.qa=new B.DS(2,"done")
D.cos=new B.OD(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e63","Rn",()=>A.lZ(B.dRO(),null,!1,null,null,A.D("xj"),A.D("v7")))})()};
(a=>{a["eKBmtue4SQid40D+ypwBybZmN94="]=a.current})($__dart_deferred_initializers__);