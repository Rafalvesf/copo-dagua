((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
dm_(d){var x,w,v,u="due_date",t="partner_category",s=J.a7(d),r=A.a1(s.h(d,"id")),q=A.a1(s.h(d,"wedding_id")),p=A.a1(s.h(d,"title")),o=A.y(s.h(d,"category"))
if(o==null)o="Geral"
x=A.dN(s.h(d,"done"))
w=s.h(d,u)==null?null:A.ds(A.a1(s.h(d,u)))
v=A.y(s.h(d,t))==null?null:A.rE(F.XN,A.a1(s.h(d,t)))
return new B.hM(r,q,p,o,x===!0,w,v,A.y(s.h(d,"selected_partner_id")),A.dO(s.h(d,"progress_percent")),C.ae)},
dNV(){return new B.yj()},
w9:function w9(d,e){this.a=d
this.b=e},
b7e:function b7e(){},
yj:function yj(){this.b=this.x=null},
b79:function b79(){},
b7a:function b7a(d,e){this.a=d
this.b=e},
b7d:function b7d(d){this.a=d},
b7b:function b7b(d){this.a=d},
b7c:function b7c(d){this.a=d},
F4:function F4(d,e){this.a=d
this.b=e},
hM:function hM(d,e,f,g,h,i,j,k,l,m){var _=this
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
dCz(d){return A.bB(null,new B.d08(),!1,d,!0,!0,null,y.f)},
aID:function aID(d,e,f){this.a=d
this.b=e
this.c=f},
d08:function d08(){},
Qd:function Qd(d){this.a=d},
aIE:function aIE(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.r=_.f=null},
bRT:function bRT(d){this.a=d},
bRS:function bRS(d,e){this.a=d
this.b=e},
bRU:function bRU(d,e){this.a=d
this.b=e},
bRR:function bRR(d){this.a=d}},D,G,F
J=c[1]
A=c[0]
C=c[2]
E=c[180]
B=a.updateHolder(c[92],B)
D=c[268]
G=c[136]
F=c[275]
B.w9.prototype={
gadl(){var x=this.b
return new A.a3(x,new B.b7e(),A.a8(x).i("a3<1>")).gA(0)},
aCk(d,e){var x=e==null?this.a:e
return new B.w9(x,d==null?this.b:d)},
iy(d){return this.aCk(null,d)},
Ou(d){return this.aCk(d,null)}}
B.yj.prototype={
d4(){var x=y.w,w=this.x=A.fa(this).E(A.cE($.cN(),new B.b79(),y.e,x),x)
if(w!=null)A.jI(new B.b7a(this,w),y.v)
return D.amR},
c4(d,e){return this.bI5(0,e)},
bI5(d,e){var x=0,w=A.n(y.v),v=this,u,t,s,r
var $async$c4=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:v.sa3(0,v.ga3(0).iy(!0))
u=$.O().b
u===$&&A.b()
t=B
s=!1
r=J
x=2
return A.d(u.R("checklist_items").ck(0).T("wedding_id",e).cs(0,"created_at",!0),$async$c4)
case 2:v.sa3(0,new t.w9(s,r.dc(g,B.e8d(),y.u).bq(0)))
return A.l(null,w)}})
return A.m($async$c4,w)},
NX(d){return this.bxF(d)},
bxF(d){var x=0,w=A.n(y.v),v=this,u,t,s,r
var $async$NX=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:r=$.O().b
r===$&&A.b()
r=r.R("checklist_items")
u=d.f
u=u==null?null:C.e.gI(u.cV().split("T"))
t=d.r
t=t==null?null:t.b
x=2
return A.d(r.cN(0,A.U(["wedding_id",d.b,"title",d.c,"category",d.d,"due_date",u,"partner_category",t],y.y,y.w)).ck(0).e8(0),$async$NX)
case 2:s=f
t=v.ga3(0)
r=A.X(v.ga3(0).b,y.u)
r.push(B.dm_(s))
v.sa3(0,t.Ou(r))
return A.l(null,w)}})
return A.m($async$NX,w)},
a1U(d){return this.bNS(d)},
bNS(d){var x=0,w=A.n(y.v),v=this,u
var $async$a1U=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=C.e.mQ(v.ga3(0).b,new B.b7d(d))
x=2
return A.d(v.JS(0,u.bAp(!u.e)),$async$a1U)
case 2:return A.l(null,w)}})
return A.m($async$a1U,w)},
a1B(d,e){return this.bME(0,e)},
bME(d,e){var x=0,w=A.n(y.v),v=this,u,t,s
var $async$a1B=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:s=$.O().b
s===$&&A.b()
x=2
return A.d(s.R("checklist_items").iB(0).T("id",e),$async$a1B)
case 2:s=v.ga3(0)
u=v.ga3(0).b
t=A.a8(u).i("a3<1>")
u=A.X(new A.a3(u,new B.b7b(e),t),t.i("D.E"))
v.sa3(0,s.Ou(u))
return A.l(null,w)}})
return A.m($async$a1B,w)},
Rz(d,e){return this.aP1(d,e)},
aP1(d,e){var x=0,w=A.n(y.v),v=this
var $async$Rz=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:x=2
return A.d(v.JS(0,C.e.mQ(v.ga3(0).b,new B.b7c(d)).aCi(!0,e)),$async$Rz)
case 2:return A.l(null,w)}})
return A.m($async$Rz,w)},
JS(d,e){return this.bvb(0,e)},
bvb(d,e){var x=0,w=A.n(y.v),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$JS=A.j(function(f,a0){if(f===1){u.push(a0)
x=v}for(;;)switch(x){case 0:k=t.ga3(0).b
j=t.ga3(0)
i=y.D
h=A.a([],i)
for(r=t.ga3(0).b,q=r.length,p=e.a,o=0;o<r.length;r.length===q||(0,A.G)(r),++o){n=r[o]
if(n.a===p)h.push(e)
else h.push(n)}t.sa3(0,j.Ou(h))
s=null
v=3
j=$.O().b
j===$&&A.b()
j=j.R("checklist_items")
h=e.f
h=h==null?null:C.e.gI(h.cV().split("T"))
r=e.r
r=r==null?null:r.b
q=y.b
x=6
return A.d(j.bg(0,A.U(["title",e.c,"category",e.d,"done",e.e,"due_date",h,"partner_category",r,"selected_partner_id",e.w,"progress_percent",e.x,"updated_at",new A.a9(Date.now(),0,!1).cV()],q,q)).T("id",p).ck(0).e8(0),$async$JS)
case 6:s=a0
v=1
x=5
break
case 3:v=2
g=u.pop()
t.sa3(0,t.ga3(0).Ou(k))
throw g
x=5
break
case 2:x=1
break
case 5:l=B.dm_(s)
j=t.ga3(0)
i=A.a([],i)
for(h=t.ga3(0).b,r=h.length,q=l.a,o=0;o<h.length;h.length===r||(0,A.G)(h),++o){n=h[o]
if(n.a===q)i.push(l)
else i.push(n)}t.sa3(0,j.Ou(i))
return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$JS,w)}}
B.F4.prototype={
J(){return"ChecklistStatus."+this.b}}
B.hM.prototype={
gbr(d){var x
if(this.e)return D.r7
x=this.x
if(x!=null&&x>0&&x<100)return D.on
return D.r6},
aCi(d,e){var x=this,w=e===C.Nr?x.w:A.y(e)
return new B.hM(x.a,x.b,x.c,x.d,d,x.f,x.r,w,x.x,x.y)},
bAp(d){return this.aCi(d,C.Nr)}}
B.aID.prototype={}
B.Qd.prototype={
P(){var x=$.ae()
return new B.aIE(new A.aO(C.ax,x),new A.aO(new A.bQ("Geral",C.aL,C.aE),x))}}
B.aIE.prototype={
t(d){var x=this,w=null,v=A.aF(d,w,y.x).w
return A.e8(A.w(A.a([A.f("Adicionar tarefa",w,w,w,w,w,A.aI(d).ok.r,w,w),C.Z,E.AW(x.d,x.r,"Tarefa"),C.R,E.AW(x.e,w,"Categoria"),C.R,G.drt("Prazo (opcional)",new B.bRT(x),x.f),C.Z,new A.fQ("Guardar",new B.bRU(x,d),!1,w)],y.l),C.B,w,C.h,C.I),C.x,w,w,new A.Z(20,20,20,v.f.d+20),w,C.aw)}}
var z=a.updateTypes(["C(hM)","w9()","Qd(N)","hM(a2<c,@>)","yj()"])
B.b7e.prototype={
$1(d){return d.e},
$S:z+0}
B.b79.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:49}
B.b7a.prototype={
$0(){return this.a.c4(0,this.b)},
$S:1}
B.b7d.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.b7b.prototype={
$1(d){return d.a!==this.a},
$S:z+0}
B.b7c.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.d08.prototype={
$1(d){return D.ctX},
$S:z+2}
B.bRT.prototype={
$1(d){var x=this.a
return x.m(new B.bRS(x,d))},
$S:499}
B.bRS.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.bRU.prototype={
$0(){var x,w,v=this.a,u=C.f.C(v.d.a.a)
if(u.length===0){v.m(new B.bRR(v))
return}x=A.ah(this.b,!1)
w=C.f.C(v.e.a.a)
if(w.length===0)w="Geral"
x.ag(new B.aID(u,w,v.f))},
$S:0}
B.bRR.prototype={
$0(){return this.a.r="A tarefa precisa de um t\xedtulo"},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._static_0,v=a._instance_0u
x(B,"e8d","dm_",3)
w(B,"e8c","dNV",4)
v(B.yj.prototype,"gik","d4",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.P,[B.w9,B.hM,B.aID])
x(A.bt,[B.b7e,B.b79,B.b7d,B.b7b,B.b7c,B.d08,B.bRT])
w(B.yj,A.fu)
x(A.bO,[B.b7a,B.bRS,B.bRU,B.bRR])
w(B.F4,A.ff)
w(B.Qd,A.K)
w(B.aIE,A.a0)})()
A.bu(b.typeUniverse,JSON.parse('{"yj":{"fu":["w9"]},"Qd":{"K":[],"e":[],"h":[]},"aIE":{"a0":["Qd"]}}'))
var y=(function rtii(){var x=A.B
return{u:x("hM"),e:x("eX"),D:x("p<hM>"),l:x("p<e>"),x:x("dx"),y:x("c"),f:x("aID"),b:x("@"),w:x("c?"),v:x("~")}})();(function constants(){D.amR=new B.w9(!1,F.YN)
D.r6=new B.F4(0,"todo")
D.on=new B.F4(1,"inProgress")
D.r7=new B.F4(2,"done")
D.ctX=new B.Qd(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"enY","T9",()=>A.ms(B.e8c(),null,!1,null,null,A.B("yj"),A.B("w9")))})()};
(a=>{a["ksXr84vVZ6dNdC8379hN5QYJJ1o="]=a.current})($__dart_deferred_initializers__);