((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
dep(d){var x,w,v,u="due_date",t="partner_category",s=J.a6(d),r=A.a0(s.h(d,"id")),q=A.a0(s.h(d,"wedding_id")),p=A.a0(s.h(d,"title")),o=A.x(s.h(d,"category"))
if(o==null)o="Geral"
x=A.dG(s.h(d,"done"))
w=s.h(d,u)==null?null:A.dm(A.a0(s.h(d,u)))
v=A.x(s.h(d,t))==null?null:A.rd(F.Xa,A.a0(s.h(d,t)))
return new B.hA(r,q,p,o,x===!0,w,v,A.x(s.h(d,"selected_partner_id")),A.dH(s.h(d,"progress_percent")),C.ae)},
dER(){return new B.xM()},
vH:function vH(d,e){this.a=d
this.b=e},
b3H:function b3H(){},
xM:function xM(){this.b=this.x=null},
b3C:function b3C(){},
b3D:function b3D(d,e){this.a=d
this.b=e},
b3G:function b3G(d){this.a=d},
b3E:function b3E(d){this.a=d},
b3F:function b3F(d){this.a=d},
El:function El(d,e){this.a=d
this.b=e},
hA:function hA(d,e,f,g,h,i,j,k,l,m){var _=this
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
duc(d){return A.bx(null,new B.cU8(),!1,d,!0,!0,null,y.f)},
aFl:function aFl(d,e,f){this.a=d
this.b=e
this.c=f},
cU8:function cU8(){},
OZ:function OZ(d){this.a=d},
aFm:function aFm(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.r=_.f=null},
bLd:function bLd(d){this.a=d},
bLc:function bLc(d,e){this.a=d
this.b=e},
bLe:function bLe(d,e){this.a=d
this.b=e},
bLb:function bLb(d){this.a=d}},D,G,F
J=c[1]
A=c[0]
C=c[2]
E=c[180]
B=a.updateHolder(c[92],B)
D=c[268]
G=c[136]
F=c[275]
B.vH.prototype={
gabH(){var x=this.b
return new A.a2(x,new B.b3H(),A.a7(x).i("a2<1>")).gA(0)},
aA7(d,e){var x=e==null?this.a:e
return new B.vH(x,d==null?this.b:d)},
im(d){return this.aA7(null,d)},
Ns(d){return this.aA7(d,null)}}
B.xM.prototype={
cU(){var x=y.w,w=this.x=A.f3(this).E(A.cA($.cI(),new B.b3C(),y.e,x),x)
if(w!=null)A.ju(new B.b3D(this,w),y.v)
return D.alY},
c_(d,e){return this.bDS(0,e)},
bDS(d,e){var x=0,w=A.m(y.v),v=this,u,t,s,r
var $async$c_=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:v.sa3(0,v.ga3(0).im(!0))
u=$.M().b
u===$&&A.b()
t=B
s=!1
r=J
x=2
return A.d(u.S("checklist_items").cd(0).V("wedding_id",e).ck(0,"created_at",!0),$async$c_)
case 2:v.sa3(0,new t.vH(s,r.db(g,B.dZb(),y.u).bk(0)))
return A.k(null,w)}})
return A.l($async$c_,w)},
MY(d){return this.btW(d)},
btW(d){var x=0,w=A.m(y.v),v=this,u,t,s,r
var $async$MY=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:r=$.M().b
r===$&&A.b()
r=r.S("checklist_items")
u=d.f
u=u==null?null:C.e.gI(u.d5().split("T"))
t=d.r
t=t==null?null:t.b
x=2
return A.d(r.cG(0,A.U(["wedding_id",d.b,"title",d.c,"category",d.d,"due_date",u,"partner_category",t],y.y,y.w)).cd(0).e3(0),$async$MY)
case 2:s=f
t=v.ga3(0)
r=A.Z(v.ga3(0).b,y.u)
r.push(B.dep(s))
v.sa3(0,t.Ns(r))
return A.k(null,w)}})
return A.l($async$MY,w)},
a0B(d){return this.bJv(d)},
bJv(d){var x=0,w=A.m(y.v),v=this,u
var $async$a0B=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:u=C.e.mw(v.ga3(0).b,new B.b3G(d))
x=2
return A.d(v.IW(0,u.bwj(!u.e)),$async$a0B)
case 2:return A.k(null,w)}})
return A.l($async$a0B,w)},
a0i(d,e){return this.bIp(0,e)},
bIp(d,e){var x=0,w=A.m(y.v),v=this,u,t,s
var $async$a0i=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:s=$.M().b
s===$&&A.b()
x=2
return A.d(s.S("checklist_items").iq(0).V("id",e),$async$a0i)
case 2:s=v.ga3(0)
u=v.ga3(0).b
t=A.a7(u).i("a2<1>")
u=A.Z(new A.a2(u,new B.b3E(e),t),t.i("D.E"))
v.sa3(0,s.Ns(u))
return A.k(null,w)}})
return A.l($async$a0i,w)},
Qx(d,e){return this.aMs(d,e)},
aMs(d,e){var x=0,w=A.m(y.v),v=this
var $async$Qx=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:x=2
return A.d(v.IW(0,C.e.mw(v.ga3(0).b,new B.b3F(d)).aA5(!0,e)),$async$Qx)
case 2:return A.k(null,w)}})
return A.l($async$Qx,w)},
IW(d,e){return this.bru(0,e)},
bru(d,e){var x=0,w=A.m(y.v),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$IW=A.i(function(f,a0){if(f===1){u.push(a0)
x=v}for(;;)switch(x){case 0:k=t.ga3(0).b
j=t.ga3(0)
i=y.D
h=A.a([],i)
for(r=t.ga3(0).b,q=r.length,p=e.a,o=0;o<r.length;r.length===q||(0,A.G)(r),++o){n=r[o]
if(n.a===p)h.push(e)
else h.push(n)}t.sa3(0,j.Ns(h))
s=null
v=3
j=$.M().b
j===$&&A.b()
j=j.S("checklist_items")
h=e.f
h=h==null?null:C.e.gI(h.d5().split("T"))
r=e.r
r=r==null?null:r.b
q=y.b
x=6
return A.d(j.bd(0,A.U(["title",e.c,"category",e.d,"done",e.e,"due_date",h,"partner_category",r,"selected_partner_id",e.w,"progress_percent",e.x,"updated_at",new A.a8(Date.now(),0,!1).d5()],q,q)).V("id",p).cd(0).e3(0),$async$IW)
case 6:s=a0
v=1
x=5
break
case 3:v=2
g=u.pop()
t.sa3(0,t.ga3(0).Ns(k))
throw g
x=5
break
case 2:x=1
break
case 5:l=B.dep(s)
j=t.ga3(0)
i=A.a([],i)
for(h=t.ga3(0).b,r=h.length,q=l.a,o=0;o<h.length;h.length===r||(0,A.G)(h),++o){n=h[o]
if(n.a===q)i.push(l)
else i.push(n)}t.sa3(0,j.Ns(i))
return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$IW,w)}}
B.El.prototype={
J(){return"ChecklistStatus."+this.b}}
B.hA.prototype={
gbn(d){var x
if(this.e)return D.qV
x=this.x
if(x!=null&&x>0&&x<100)return D.ob
return D.qU},
aA5(d,e){var x=this,w=e===C.MT?x.w:A.x(e)
return new B.hA(x.a,x.b,x.c,x.d,d,x.f,x.r,w,x.x,x.y)},
bwj(d){return this.aA5(d,C.MT)}}
B.aFl.prototype={}
B.OZ.prototype={
R(){var x=$.ac()
return new B.aFm(new A.aK(C.ax,x),new A.aK(new A.bO("Geral",C.aL,C.aE),x))}}
B.aFm.prototype={
t(d){var x=this,w=null,v=A.aE(d,w,y.x).w
return A.dW(A.u(A.a([A.f("Adicionar tarefa",w,w,w,w,w,A.aG(d).ok.r,w,w),C.Y,E.Ak(x.d,x.r,"Tarefa"),C.R,E.Ak(x.e,w,"Categoria"),C.R,G.djK("Prazo (opcional)",new B.bLd(x),x.f),C.Y,new A.fI("Guardar",new B.bLe(x,d),!1,w)],y.l),C.B,w,C.h,C.I),C.x,w,w,new A.Y(20,20,20,v.f.d+20),w,C.aw)}}
var z=a.updateTypes(["B(hA)","vH()","OZ(L)","hA(a4<c,@>)","xM()"])
B.b3H.prototype={
$1(d){return d.e},
$S:z+0}
B.b3C.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:47}
B.b3D.prototype={
$0(){return this.a.c_(0,this.b)},
$S:1}
B.b3G.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.b3E.prototype={
$1(d){return d.a!==this.a},
$S:z+0}
B.b3F.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.cU8.prototype={
$1(d){return D.csM},
$S:z+2}
B.bLd.prototype={
$1(d){var x=this.a
return x.m(new B.bLc(x,d))},
$S:489}
B.bLc.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.bLe.prototype={
$0(){var x,w,v=this.a,u=C.f.C(v.d.a.a)
if(u.length===0){v.m(new B.bLb(v))
return}x=A.ag(this.b,!1)
w=C.f.C(v.e.a.a)
if(w.length===0)w="Geral"
x.ad(new B.aFl(u,w,v.f))},
$S:0}
B.bLb.prototype={
$0(){return this.a.r="A tarefa precisa de um t\xedtulo"},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._static_0,v=a._instance_0u
x(B,"dZb","dep",3)
w(B,"dZa","dER",4)
v(B.xM.prototype,"gi6","cU",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.R,[B.vH,B.hA,B.aFl])
x(A.bo,[B.b3H,B.b3C,B.b3G,B.b3E,B.b3F,B.cU8,B.bLd])
w(B.xM,A.fo)
x(A.bN,[B.b3D,B.bLc,B.bLe,B.bLb])
w(B.El,A.f9)
w(B.OZ,A.I)
w(B.aFm,A.a_)})()
A.bp(b.typeUniverse,JSON.parse('{"xM":{"fo":["vH"]},"OZ":{"I":[],"e":[]},"aFm":{"a_":["OZ"]}}'))
var y=(function rtii(){var x=A.A
return{u:x("hA"),e:x("eQ"),D:x("o<hA>"),l:x("o<e>"),x:x("dr"),y:x("c"),f:x("aFl"),b:x("@"),w:x("c?"),v:x("~")}})();(function constants(){D.alY=new B.vH(!1,F.Y9)
D.qU=new B.El(0,"todo")
D.ob=new B.El(1,"inProgress")
D.qV=new B.El(2,"done")
D.csM=new B.OZ(null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"ed_","RX",()=>A.m8(B.dZa(),null,!1,null,null,A.A("xM"),A.A("vH")))})()};
(a=>{a["e04GFpaDcXM95tH7fHV8hyjkl5Q="]=a.current})($__dart_deferred_initializers__);