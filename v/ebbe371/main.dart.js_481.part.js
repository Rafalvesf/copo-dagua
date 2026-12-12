((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
d0g(d){var x,w,v,u="due_date",t="partner_category",s=J.a6(d),r=A.Y(s.h(d,"id")),q=A.Y(s.h(d,"wedding_id")),p=A.Y(s.h(d,"title")),o=A.w(s.h(d,"category"))
if(o==null)o="Geral"
x=A.dV(s.h(d,"done"))
w=s.h(d,u)==null?null:A.da(A.Y(s.h(d,u)))
v=A.w(s.h(d,t))==null?null:A.qx(E.Vr,A.Y(s.h(d,t)))
return new B.hF(r,q,p,o,x===!0,w,v,A.w(s.h(d,"selected_partner_id")),A.e1(s.h(d,"progress_percent")),D.aa)},
dqv(){return new B.x1()},
rT:function rT(d,e){this.a=d
this.b=e},
b0P:function b0P(){},
x1:function x1(){this.b=this.x=null},
b0K:function b0K(){},
b0L:function b0L(d,e){this.a=d
this.b=e},
b0O:function b0O(d){this.a=d},
b0M:function b0M(d){this.a=d},
b0N:function b0N(d){this.a=d},
Dq:function Dq(d,e){this.a=d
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
_.y=m}},C,E
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[118],B)
C=c[242]
E=c[417]
B.rT.prototype={
ga9t(){var x=this.b
return new A.a7(x,new B.b0P(),A.a8(x).i("a7<1>")).gA(0)},
ax4(d,e){var x=e==null?this.a:e
return new B.rT(x,d==null?this.b:d)},
il(d){return this.ax4(null,d)},
Ma(d){return this.ax4(d,null)}}
B.x1.prototype={
d0(){var x=y.w,w=this.x=A.eV(this).F(A.cB($.cs(),new B.b0K(),y.e,x),x)
if(w!=null)A.jI(new B.b0L(this,w),y.v)
return C.ajQ},
bY(d,e){return this.bxm(0,e)},
bxm(d,e){var x=0,w=A.n(y.v),v=this,u,t,s,r
var $async$bY=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:v.sZ(0,v.gZ(0).il(!0))
u=$.P().b
u===$&&A.b()
t=B
s=!1
r=J
x=2
return A.d(u.R("checklist_items").ct(0).V("wedding_id",e).cG(0,"created_at",!0),$async$bY)
case 2:v.sZ(0,new t.rT(s,r.dn(g,B.dL1(),y.u).bt(0)))
return A.l(null,w)}})
return A.m($async$bY,w)},
LF(d){return this.bnk(d)},
bnk(d){var x=0,w=A.n(y.v),v=this,u,t,s,r
var $async$LF=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:r=$.P().b
r===$&&A.b()
r=r.R("checklist_items")
u=d.f
u=u==null?null:D.e.gJ(u.cQ().split("T"))
t=d.r
t=t==null?null:t.b
x=2
return A.d(r.da(0,A.S(["wedding_id",d.b,"title",d.c,"category",d.d,"due_date",u,"partner_category",t],y.x,y.w)).ct(0).e8(0),$async$LF)
case 2:s=f
t=v.gZ(0)
r=A.V(v.gZ(0).b,y.u)
r.push(B.d0g(s))
v.sZ(0,t.Ma(r))
return A.l(null,w)}})
return A.m($async$LF,w)},
ZW(d){return this.bCR(d)},
bCR(d){var x=0,w=A.n(y.v),v=this,u
var $async$ZW=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=D.e.lb(v.gZ(0).b,new B.b0O(d))
x=2
return A.d(v.Ll(0,u.bq_(!u.e)),$async$ZW)
case 2:return A.l(null,w)}})
return A.m($async$ZW,w)},
ZD(d,e){return this.bBF(0,e)},
bBF(d,e){var x=0,w=A.n(y.v),v=this,u,t,s
var $async$ZD=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:s=$.P().b
s===$&&A.b()
x=2
return A.d(s.R("checklist_items").jI(0).V("id",e),$async$ZD)
case 2:s=v.gZ(0)
u=v.gZ(0).b
t=A.a8(u).i("a7<1>")
u=A.V(new A.a7(u,new B.b0M(e),t),t.i("A.E"))
v.sZ(0,s.Ma(u))
return A.l(null,w)}})
return A.m($async$ZD,w)},
Pd(d,e){return this.aII(d,e)},
aII(d,e){var x=0,w=A.n(y.v),v=this
var $async$Pd=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:x=2
return A.d(v.Ll(0,D.e.lb(v.gZ(0).b,new B.b0N(d)).ax2(!0,e)),$async$Pd)
case 2:return A.l(null,w)}})
return A.m($async$Pd,w)},
Ll(d,e){return this.bl5(0,e)},
bl5(d,e){var x=0,w=A.n(y.v),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Ll=A.j(function(f,a0){if(f===1){u.push(a0)
x=v}for(;;)switch(x){case 0:k=t.gZ(0).b
j=t.gZ(0)
i=y.D
h=A.a([],i)
for(r=t.gZ(0).b,q=r.length,p=e.a,o=0;o<r.length;r.length===q||(0,A.I)(r),++o){n=r[o]
if(n.a===p)h.push(e)
else h.push(n)}t.sZ(0,j.Ma(h))
s=null
v=3
j=$.P().b
j===$&&A.b()
j=j.R("checklist_items")
h=e.f
h=h==null?null:D.e.gJ(h.cQ().split("T"))
r=e.r
r=r==null?null:r.b
q=y.b
x=6
return A.d(j.bg(0,A.S(["title",e.c,"category",e.d,"done",e.e,"due_date",h,"partner_category",r,"selected_partner_id",e.w,"progress_percent",e.x,"updated_at",new A.ab(Date.now(),0,!1).cQ()],q,q)).V("id",p).ct(0).e8(0),$async$Ll)
case 6:s=a0
v=1
x=5
break
case 3:v=2
g=u.pop()
t.sZ(0,t.gZ(0).Ma(k))
throw g
x=5
break
case 2:x=1
break
case 5:l=B.d0g(s)
j=t.gZ(0)
i=A.a([],i)
for(h=t.gZ(0).b,r=h.length,q=l.a,o=0;o<h.length;h.length===r||(0,A.I)(h),++o){n=h[o]
if(n.a===q)i.push(l)
else i.push(n)}t.sZ(0,j.Ma(i))
return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Ll,w)}}
B.Dq.prototype={
I(){return"ChecklistStatus."+this.b}}
B.hF.prototype={
gbw(d){var x
if(this.e)return C.pD
x=this.x
if(x!=null&&x>0&&x<100)return C.nl
return C.pC},
ax2(d,e){var x=this,w=e===D.L8?x.w:A.w(e)
return new B.hF(x.a,x.b,x.c,x.d,d,x.f,x.r,w,x.x,x.y)},
bq_(d){return this.ax2(d,D.L8)}}
var z=a.updateTypes(["B(hF)","rT()","hF(a4<c,@>)","x1()"])
B.b0P.prototype={
$1(d){return d.e},
$S:z+0}
B.b0K.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:38}
B.b0L.prototype={
$0(){return this.a.bY(0,this.b)},
$S:1}
B.b0O.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.b0M.prototype={
$1(d){return d.a!==this.a},
$S:z+0}
B.b0N.prototype={
$1(d){return d.a===this.a},
$S:z+0};(function installTearOffs(){var x=a._static_1,w=a._static_0,v=a._instance_0u
x(B,"dL1","d0g",2)
w(B,"dL0","dqv",3)
v(B.x1.prototype,"giH","d0",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.N,[B.rT,B.hF])
x(A.by,[B.b0P,B.b0K,B.b0O,B.b0M,B.b0N])
w(B.x1,A.fu)
w(B.b0L,A.bR)
w(B.Dq,A.fm)})()
A.bE(b.typeUniverse,JSON.parse('{"x1":{"fu":["rT"]}}'))
var y={u:A.C("hF"),e:A.C("ey"),D:A.C("r<hF>"),x:A.C("c"),b:A.C("@"),w:A.C("c?"),v:A.C("~")};(function constants(){var x=a.makeConstList
C.bzF=x([],y.D)
C.ajQ=new B.rT(!1,C.bzF)
C.pC=new B.Dq(0,"todo")
C.nl=new B.Dq(1,"inProgress")
C.pD=new B.Dq(2,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dZW","Id",()=>A.n3(B.dL0(),null,!1,null,null,A.C("x1"),A.C("rT")))})()};
(a=>{a["oAL6bcW3p8Z5reblzFpFRVnFgDg="]=a.current})($__dart_deferred_initializers__);