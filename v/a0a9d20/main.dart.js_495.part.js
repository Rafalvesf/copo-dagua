((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
dcN(d){var x,w,v,u="due_date",t="partner_category",s=J.a7(d),r=A.a1(s.h(d,"id")),q=A.a1(s.h(d,"wedding_id")),p=A.a1(s.h(d,"title")),o=A.y(s.h(d,"category"))
if(o==null)o="Geral"
x=A.dU(s.h(d,"done"))
w=s.h(d,u)==null?null:A.dg(A.a1(s.h(d,u)))
v=A.y(s.h(d,t))==null?null:A.rf(F.X4,A.a1(s.h(d,t)))
return new B.hG(r,q,p,o,x===!0,w,v,A.y(s.h(d,"selected_partner_id")),A.e1(s.h(d,"progress_percent")),C.a9)},
dDS(){return new B.xY()},
vM:function vM(d,e){this.a=d
this.b=e},
b4T:function b4T(){},
xY:function xY(){this.b=this.x=null},
b4O:function b4O(){},
b4P:function b4P(d,e){this.a=d
this.b=e},
b4S:function b4S(d){this.a=d},
b4Q:function b4Q(d){this.a=d},
b4R:function b4R(d){this.a=d},
Ev:function Ev(d,e){this.a=d
this.b=e},
hG:function hG(d,e,f,g,h,i,j,k,l,m){var _=this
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
dsO(d){return A.bN(null,new B.cSY(),!1,d,!0,!0,null,y.f)},
aGP:function aGP(d,e,f){this.a=d
this.b=e
this.c=f},
cSY:function cSY(){},
Pt:function Pt(d){this.a=d},
aGQ:function aGQ(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.r=_.f=null},
bOF:function bOF(d){this.a=d},
bOE:function bOE(d,e){this.a=d
this.b=e},
bOG:function bOG(d,e){this.a=d
this.b=e},
bOD:function bOD(d){this.a=d}},D,G,F
J=c[1]
A=c[0]
C=c[2]
E=c[166]
B=a.updateHolder(c[85],B)
D=c[245]
G=c[123]
F=c[252]
B.vM.prototype={
gabG(){var x=this.b
return new A.a4(x,new B.b4T(),A.a8(x).i("a4<1>")).gA(0)},
aA8(d,e){var x=e==null?this.a:e
return new B.vM(x,d==null?this.b:d)},
iv(d){return this.aA8(null,d)},
NG(d){return this.aA8(d,null)}}
B.xY.prototype={
cZ(){var x=y.w,w=this.x=A.f3(this).F(A.cF($.cG(),new B.b4O(),y.e,x),x)
if(w!=null)A.kf(new B.b4P(this,w),y.v)
return D.alK},
c2(d,e){return this.bDT(0,e)},
bDT(d,e){var x=0,w=A.n(y.v),v=this,u,t,s,r
var $async$c2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:v.sa3(0,v.ga3(0).iv(!0))
u=$.R().b
u===$&&A.b()
t=B
s=!1
r=J
x=2
return A.d(u.S("checklist_items").cA(0).U("wedding_id",e).cL(0,"created_at",!0),$async$c2)
case 2:v.sa3(0,new t.vM(s,r.dC(g,B.dYY(),y.u).bB(0)))
return A.l(null,w)}})
return A.m($async$c2,w)},
N9(d){return this.btB(d)},
btB(d){var x=0,w=A.n(y.v),v=this,u,t,s,r
var $async$N9=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:r=$.R().b
r===$&&A.b()
r=r.S("checklist_items")
u=d.f
u=u==null?null:C.e.gI(u.d4().split("T"))
t=d.r
t=t==null?null:t.b
x=2
return A.d(r.de(0,A.S(["wedding_id",d.b,"title",d.c,"category",d.d,"due_date",u,"partner_category",t],y.y,y.w)).cA(0).ew(0),$async$N9)
case 2:s=f
t=v.ga3(0)
r=A.W(v.ga3(0).b,y.u)
r.push(B.dcN(s))
v.sa3(0,t.NG(r))
return A.l(null,w)}})
return A.m($async$N9,w)},
a0B(d){return this.bJE(d)},
bJE(d){var x=0,w=A.n(y.v),v=this,u
var $async$a0B=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=C.e.mL(v.ga3(0).b,new B.b4S(d))
x=2
return A.d(v.MO(0,u.bwk(!u.e)),$async$a0B)
case 2:return A.l(null,w)}})
return A.m($async$a0B,w)},
a0h(d,e){return this.bIr(0,e)},
bIr(d,e){var x=0,w=A.n(y.v),v=this,u,t,s
var $async$a0h=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:s=$.R().b
s===$&&A.b()
x=2
return A.d(s.S("checklist_items").jX(0).U("id",e),$async$a0h)
case 2:s=v.ga3(0)
u=v.ga3(0).b
t=A.a8(u).i("a4<1>")
u=A.W(new A.a4(u,new B.b4Q(e),t),t.i("z.E"))
v.sa3(0,s.NG(u))
return A.l(null,w)}})
return A.m($async$a0h,w)},
QI(d,e){return this.aMr(d,e)},
aMr(d,e){var x=0,w=A.n(y.v),v=this
var $async$QI=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:x=2
return A.d(v.MO(0,C.e.mL(v.ga3(0).b,new B.b4R(d)).aA6(!0,e)),$async$QI)
case 2:return A.l(null,w)}})
return A.m($async$QI,w)},
MO(d,e){return this.brc(0,e)},
brc(d,e){var x=0,w=A.n(y.v),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$MO=A.j(function(f,a0){if(f===1){u.push(a0)
x=v}for(;;)switch(x){case 0:k=t.ga3(0).b
j=t.ga3(0)
i=y.D
h=A.a([],i)
for(r=t.ga3(0).b,q=r.length,p=e.a,o=0;o<r.length;r.length===q||(0,A.K)(r),++o){n=r[o]
if(n.a===p)h.push(e)
else h.push(n)}t.sa3(0,j.NG(h))
s=null
v=3
j=$.R().b
j===$&&A.b()
j=j.S("checklist_items")
h=e.f
h=h==null?null:C.e.gI(h.d4().split("T"))
r=e.r
r=r==null?null:r.b
q=y.b
x=6
return A.d(j.bh(0,A.S(["title",e.c,"category",e.d,"done",e.e,"due_date",h,"partner_category",r,"selected_partner_id",e.w,"progress_percent",e.x,"updated_at",new A.aa(Date.now(),0,!1).d4()],q,q)).U("id",p).cA(0).ew(0),$async$MO)
case 6:s=a0
v=1
x=5
break
case 3:v=2
g=u.pop()
t.sa3(0,t.ga3(0).NG(k))
throw g
x=5
break
case 2:x=1
break
case 5:l=B.dcN(s)
j=t.ga3(0)
i=A.a([],i)
for(h=t.ga3(0).b,r=h.length,q=l.a,o=0;o<h.length;h.length===r||(0,A.K)(h),++o){n=h[o]
if(n.a===q)i.push(l)
else i.push(n)}t.sa3(0,j.NG(i))
return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$MO,w)}}
B.Ev.prototype={
J(){return"ChecklistStatus."+this.b}}
B.hG.prototype={
gbr(d){var x
if(this.e)return D.qF
x=this.x
if(x!=null&&x>0&&x<100)return D.o2
return D.qE},
aA6(d,e){var x=this,w=e===C.MN?x.w:A.y(e)
return new B.hG(x.a,x.b,x.c,x.d,d,x.f,x.r,w,x.x,x.y)},
bwk(d){return this.aA6(d,C.MN)}}
B.aGP.prototype={}
B.Pt.prototype={
O(){var x=$.ab()
return new B.aGQ(new A.aK(C.at,x),new A.aK(new A.bM("Geral",C.aI,C.aC),x))}}
B.aGQ.prototype={
t(d){var x=this,w=null,v=A.aN(d,w,y.x).w
return A.e7(A.x(A.a([A.f("Adicionar tarefa",w,w,w,w,A.aG(d).ok.r,w,w),C.a1,E.At(x.d,x.r,"Tarefa"),C.V,E.At(x.e,w,"Categoria"),C.V,G.dhT("Prazo (opcional)",new B.bOF(x),x.f),C.a1,new A.hk("Guardar",new B.bOG(x,d),!1,w)],y.l),C.B,C.h,C.I),C.x,w,new A.a_(20,20,20,v.f.d+20),w,C.ay)}}
var z=a.updateTypes(["B(hG)","vM()","Pt(L)","hG(a3<c,@>)","xY()"])
B.b4T.prototype={
$1(d){return d.e},
$S:z+0}
B.b4O.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:45}
B.b4P.prototype={
$0(){return this.a.c2(0,this.b)},
$S:1}
B.b4S.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.b4Q.prototype={
$1(d){return d.a!==this.a},
$S:z+0}
B.b4R.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.cSY.prototype={
$1(d){return D.cq6},
$S:z+2}
B.bOF.prototype={
$1(d){var x=this.a
return x.p(new B.bOE(x,d))},
$S:510}
B.bOE.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.bOG.prototype={
$0(){var x,w,v=this.a,u=C.f.B(v.d.a.a)
if(u.length===0){v.p(new B.bOD(v))
return}x=A.ak(this.b,!1)
w=C.f.B(v.e.a.a)
if(w.length===0)w="Geral"
x.al(new B.aGP(u,w,v.f))},
$S:0}
B.bOD.prototype={
$0(){return this.a.r="A tarefa precisa de um t\xedtulo"},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._static_0,v=a._instance_0u
x(B,"dYY","dcN",3)
w(B,"dYX","dDS",4)
v(B.xY.prototype,"gii","cZ",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.O,[B.vM,B.hG,B.aGP])
x(A.by,[B.b4T,B.b4O,B.b4S,B.b4Q,B.b4R,B.cSY,B.bOF])
w(B.xY,A.fo)
x(A.bP,[B.b4P,B.bOE,B.bOG,B.bOD])
w(B.Ev,A.fi)
w(B.Pt,A.I)
w(B.aGQ,A.Z)})()
A.bA(b.typeUniverse,JSON.parse('{"xY":{"fo":["vM"]},"Pt":{"I":[],"e":[],"h":[]},"aGQ":{"Z":["Pt"]}}'))
var y=(function rtii(){var x=A.A
return{u:x("hG"),e:x("eQ"),D:x("r<hG>"),l:x("r<e>"),x:x("dF"),y:x("c"),f:x("aGP"),b:x("@"),w:x("c?"),v:x("~")}})();(function constants(){D.alK=new B.vM(!1,F.XY)
D.qE=new B.Ev(0,"todo")
D.o2=new B.Ev(1,"inProgress")
D.qF=new B.Ev(2,"done")
D.cq6=new B.Pt(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"edv","Sd",()=>A.mf(B.dYX(),null,!1,null,null,A.A("xY"),A.A("vM")))})()};
(a=>{a["Zg0B/5UyQWkAnzrQH51mbwdDSjA="]=a.current})($__dart_deferred_initializers__);