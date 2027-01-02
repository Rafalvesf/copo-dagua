((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
dc6(d){var x,w,v,u="due_date",t="partner_category",s=J.a7(d),r=A.a1(s.h(d,"id")),q=A.a1(s.h(d,"wedding_id")),p=A.a1(s.h(d,"title")),o=A.y(s.h(d,"category"))
if(o==null)o="Geral"
x=A.dU(s.h(d,"done"))
w=s.h(d,u)==null?null:A.dg(A.a1(s.h(d,u)))
v=A.y(s.h(d,t))==null?null:A.re(F.WW,A.a1(s.h(d,t)))
return new B.hF(r,q,p,o,x===!0,w,v,A.y(s.h(d,"selected_partner_id")),A.e4(s.h(d,"progress_percent")),C.a9)},
dDb(){return new B.xT()},
vF:function vF(d,e){this.a=d
this.b=e},
b4G:function b4G(){},
xT:function xT(){this.b=this.x=null},
b4B:function b4B(){},
b4C:function b4C(d,e){this.a=d
this.b=e},
b4F:function b4F(d){this.a=d},
b4D:function b4D(d){this.a=d},
b4E:function b4E(d){this.a=d},
Eu:function Eu(d,e){this.a=d
this.b=e},
hF:function hF(d,e,f,g,h,i,j,k,l,m){var _=this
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
ds6(d){return A.bN(null,new B.cSm(),!1,d,!0,!0,null,y.f)},
aGG:function aGG(d,e,f){this.a=d
this.b=e
this.c=f},
cSm:function cSm(){},
Pr:function Pr(d){this.a=d},
aGH:function aGH(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.r=_.f=null},
bOB:function bOB(d){this.a=d},
bOA:function bOA(d,e){this.a=d
this.b=e},
bOC:function bOC(d,e){this.a=d
this.b=e},
bOz:function bOz(d){this.a=d}},D,G,F
J=c[1]
A=c[0]
C=c[2]
E=c[167]
B=a.updateHolder(c[84],B)
D=c[244]
G=c[124]
F=c[251]
B.vF.prototype={
gabE(){var x=this.b
return new A.a5(x,new B.b4G(),A.a8(x).i("a5<1>")).gA(0)},
aA4(d,e){var x=e==null?this.a:e
return new B.vF(x,d==null?this.b:d)},
iu(d){return this.aA4(null,d)},
ND(d){return this.aA4(d,null)}}
B.xT.prototype={
cY(){var x=y.w,w=this.x=A.f2(this).F(A.cF($.cG(),new B.b4B(),y.e,x),x)
if(w!=null)A.ke(new B.b4C(this,w),y.v)
return D.aly},
c2(d,e){return this.bDH(0,e)},
bDH(d,e){var x=0,w=A.n(y.v),v=this,u,t,s,r
var $async$c2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:v.sa2(0,v.ga2(0).iu(!0))
u=$.R().b
u===$&&A.b()
t=B
s=!1
r=J
x=2
return A.d(u.S("checklist_items").cG(0).U("wedding_id",e).cP(0,"created_at",!0),$async$c2)
case 2:v.sa2(0,new t.vF(s,r.dC(g,B.dYe(),y.u).bB(0)))
return A.l(null,w)}})
return A.m($async$c2,w)},
N6(d){return this.btq(d)},
btq(d){var x=0,w=A.n(y.v),v=this,u,t,s,r
var $async$N6=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:r=$.R().b
r===$&&A.b()
r=r.S("checklist_items")
u=d.f
u=u==null?null:C.e.gI(u.d4().split("T"))
t=d.r
t=t==null?null:t.b
x=2
return A.d(r.de(0,A.S(["wedding_id",d.b,"title",d.c,"category",d.d,"due_date",u,"partner_category",t],y.y,y.w)).cG(0).ew(0),$async$N6)
case 2:s=f
t=v.ga2(0)
r=A.W(v.ga2(0).b,y.u)
r.push(B.dc6(s))
v.sa2(0,t.ND(r))
return A.l(null,w)}})
return A.m($async$N6,w)},
a0y(d){return this.bJq(d)},
bJq(d){var x=0,w=A.n(y.v),v=this,u
var $async$a0y=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=C.e.mL(v.ga2(0).b,new B.b4F(d))
x=2
return A.d(v.ML(0,u.bw9(!u.e)),$async$a0y)
case 2:return A.l(null,w)}})
return A.m($async$a0y,w)},
a0e(d,e){return this.bId(0,e)},
bId(d,e){var x=0,w=A.n(y.v),v=this,u,t,s
var $async$a0e=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:s=$.R().b
s===$&&A.b()
x=2
return A.d(s.S("checklist_items").jW(0).U("id",e),$async$a0e)
case 2:s=v.ga2(0)
u=v.ga2(0).b
t=A.a8(u).i("a5<1>")
u=A.W(new A.a5(u,new B.b4D(e),t),t.i("z.E"))
v.sa2(0,s.ND(u))
return A.l(null,w)}})
return A.m($async$a0e,w)},
QF(d,e){return this.aMn(d,e)},
aMn(d,e){var x=0,w=A.n(y.v),v=this
var $async$QF=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:x=2
return A.d(v.ML(0,C.e.mL(v.ga2(0).b,new B.b4E(d)).aA2(!0,e)),$async$QF)
case 2:return A.l(null,w)}})
return A.m($async$QF,w)},
ML(d,e){return this.br1(0,e)},
br1(d,e){var x=0,w=A.n(y.v),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$ML=A.j(function(f,a0){if(f===1){u.push(a0)
x=v}for(;;)switch(x){case 0:k=t.ga2(0).b
j=t.ga2(0)
i=y.D
h=A.a([],i)
for(r=t.ga2(0).b,q=r.length,p=e.a,o=0;o<r.length;r.length===q||(0,A.K)(r),++o){n=r[o]
if(n.a===p)h.push(e)
else h.push(n)}t.sa2(0,j.ND(h))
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
return A.d(j.bh(0,A.S(["title",e.c,"category",e.d,"done",e.e,"due_date",h,"partner_category",r,"selected_partner_id",e.w,"progress_percent",e.x,"updated_at",new A.aa(Date.now(),0,!1).d4()],q,q)).U("id",p).cG(0).ew(0),$async$ML)
case 6:s=a0
v=1
x=5
break
case 3:v=2
g=u.pop()
t.sa2(0,t.ga2(0).ND(k))
throw g
x=5
break
case 2:x=1
break
case 5:l=B.dc6(s)
j=t.ga2(0)
i=A.a([],i)
for(h=t.ga2(0).b,r=h.length,q=l.a,o=0;o<h.length;h.length===r||(0,A.K)(h),++o){n=h[o]
if(n.a===q)i.push(l)
else i.push(n)}t.sa2(0,j.ND(i))
return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$ML,w)}}
B.Eu.prototype={
J(){return"ChecklistStatus."+this.b}}
B.hF.prototype={
gbo(d){var x
if(this.e)return D.qy
x=this.x
if(x!=null&&x>0&&x<100)return D.nZ
return D.qx},
aA2(d,e){var x=this,w=e===C.MF?x.w:A.y(e)
return new B.hF(x.a,x.b,x.c,x.d,d,x.f,x.r,w,x.x,x.y)},
bw9(d){return this.aA2(d,C.MF)}}
B.aGG.prototype={}
B.Pr.prototype={
O(){var x=$.ab()
return new B.aGH(new A.aL(C.at,x),new A.aL(new A.bM("Geral",C.aH,C.aC),x))}}
B.aGH.prototype={
t(d){var x=this,w=null,v=A.aN(d,w,y.x).w
return A.e2(A.w(A.a([A.f("Adicionar tarefa",w,w,w,w,A.aG(d).ok.r,w,w),C.a0,E.At(x.d,x.r,"Tarefa"),C.V,E.At(x.e,w,"Categoria"),C.V,G.dhb("Prazo (opcional)",new B.bOB(x),x.f),C.a0,new A.hi("Guardar",new B.bOC(x,d),!1,w)],y.l),C.B,C.h,C.I),C.x,w,new A.Z(20,20,20,v.f.d+20),w,C.ax)}}
var z=a.updateTypes(["A(hF)","vF()","Pr(L)","hF(a3<c,@>)","xT()"])
B.b4G.prototype={
$1(d){return d.e},
$S:z+0}
B.b4B.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:44}
B.b4C.prototype={
$0(){return this.a.c2(0,this.b)},
$S:1}
B.b4F.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.b4D.prototype={
$1(d){return d.a!==this.a},
$S:z+0}
B.b4E.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.cSm.prototype={
$1(d){return D.cpR},
$S:z+2}
B.bOB.prototype={
$1(d){var x=this.a
return x.p(new B.bOA(x,d))},
$S:510}
B.bOA.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.bOC.prototype={
$0(){var x,w,v=this.a,u=C.f.B(v.d.a.a)
if(u.length===0){v.p(new B.bOz(v))
return}x=A.ak(this.b,!1)
w=C.f.B(v.e.a.a)
if(w.length===0)w="Geral"
x.al(new B.aGG(u,w,v.f))},
$S:0}
B.bOz.prototype={
$0(){return this.a.r="A tarefa precisa de um t\xedtulo"},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._static_0,v=a._instance_0u
x(B,"dYe","dc6",3)
w(B,"dYd","dDb",4)
v(B.xT.prototype,"gii","cY",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.O,[B.vF,B.hF,B.aGG])
x(A.bA,[B.b4G,B.b4B,B.b4F,B.b4D,B.b4E,B.cSm,B.bOB])
w(B.xT,A.fo)
x(A.bQ,[B.b4C,B.bOA,B.bOC,B.bOz])
w(B.Eu,A.fi)
w(B.Pr,A.I)
w(B.aGH,A.Y)})()
A.bz(b.typeUniverse,JSON.parse('{"xT":{"fo":["vF"]},"Pr":{"I":[],"e":[],"h":[]},"aGH":{"Y":["Pr"]}}'))
var y=(function rtii(){var x=A.B
return{u:x("hF"),e:x("eQ"),D:x("r<hF>"),l:x("r<e>"),x:x("dI"),y:x("c"),f:x("aGG"),b:x("@"),w:x("c?"),v:x("~")}})();(function constants(){D.aly=new B.vF(!1,F.XO)
D.qx=new B.Eu(0,"todo")
D.nZ=new B.Eu(1,"inProgress")
D.qy=new B.Eu(2,"done")
D.cpR=new B.Pr(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"ecM","Sa",()=>A.me(B.dYd(),null,!1,null,null,A.B("xT"),A.B("vF")))})()};
(a=>{a["+OpwlAHlq4fQv8D2TJW+Uxnyzgg="]=a.current})($__dart_deferred_initializers__);