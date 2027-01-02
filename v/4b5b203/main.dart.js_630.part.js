((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
b10(d){return B.e9z(d)},
e9z(d){var x=0,w=A.n(y.l),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$b10=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.O().b
r===$&&A.b()
x=7
return A.d(r.R("chat_groups").ak(0,"*").T("id",d).c5(),$async$b10)
case 7:s=f
if(s==null){v=null
x=1
break}r=A.a1(J.i(s,"id"))
q=A.y(J.i(s,"wedding_id"))
if(q==null)q=""
p=A.a1(J.i(s,"name"))
o=A.y(J.i(s,"last_message"))
n=J.i(s,"last_message_at")==null?null:A.ds(A.a1(J.i(s,"last_message_at")))
m=A.y(J.i(s,"created_by"))
l=J.r(J.i(s,"is_direct"),!0)
k=J.r(J.i(s,"is_event_all"),!0)
j=A.y(J.i(s,"photo_url"))
i=A.y(J.i(s,"description"))
v=new A.hL(r,q,p,o,n,!1,m,l,k,j,i)
x=1
break
u=2
x=6
break
case 4:u=3
g=t.pop()
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$b10,w)},
he:function he(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d54:function d54(){},
d53:function d53(d,e){this.a=d
this.b=e},
d2M:function d2M(){},
d3M:function d3M(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[90],B)
D=c[244]
B.he.prototype={
gau(d){return this.b}}
var z=a.updateTypes(["E<q<he>>(al,c)","E<a2<c,he>>(al,c)"])
B.d54.prototype={
$1(d){return this.aLQ(d)},
aLQ(d){var x=0,w=A.n(y.W),v,u,t,s,r,q,p,o,n,m,l
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:A.zT(d)
u=$.O()
t=u.b
t===$&&A.b()
s=t.gbh().e.a
if((s==null?null:s.r)==null){v=D.th
x=1
break}x=3
return A.d(t.R("chat_groups").ak(0,"*").a0Q(0,"last_message_at",!1,!1),$async$$1)
case 3:r=f
t=u.b.R("chat_group_members").ak(0,"group_id, last_read_at")
u=u.b.gbh().e.a
s=A.J(y.N,y.X)
m=q=y.P
l=J
x=4
return A.d(t.T("profile_id",(u==null?null:u.r).a),$async$$1)
case 4:m,u=l.bc(f,q),t=A.x(u),u=new A.ad(u,u.gA(u),t.i("ad<Y.E>")),t=t.i("Y.E")
case 5:if(!u.p()){x=6
break}p=u.d
if(p==null)p=t.a(p)
o=J.a7(p)
n=A.a1(o.h(p,"group_id"))
s.j(0,n,o.h(p,"last_read_at")==null?null:A.ds(A.a1(o.h(p,"last_read_at"))))
x=5
break
case 6:u=A.a([],y.R)
for(t=J.bc(r,q),q=A.x(t),t=new A.ad(t,t.gA(t),q.i("ad<Y.E>")),q=q.i("Y.E");t.p();){p=t.d
if(p==null)p=q.a(p)
if(s.aA(0,J.i(p,"id")))u.push(new B.d53(p,s).$0())}v=u
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1424}
B.d53.prototype={
$0(){var x,w,v,u="last_message_at",t=this.a,s=J.a7(t),r=s.h(t,u)==null?A.ds(A.a1(s.h(t,"created_at"))):A.ds(A.a1(s.h(t,u))),q=this.b.h(0,s.h(t,"id")),p=A.a1(s.h(t,"id")),o=A.y(s.h(t,"wedding_id"))
if(o==null)o=""
x=A.a1(s.h(t,"name"))
w=A.y(s.h(t,"last_message"))
if(s.h(t,u)!=null)v=q==null||r.fi(q)
else v=!1
return new A.hL(p,o,x,w,r,v,A.y(s.h(t,"created_by")),J.r(s.h(t,"is_direct"),!0),J.r(s.h(t,"is_event_all"),!0),A.y(s.h(t,"photo_url")),A.y(s.h(t,"description")))},
$S:495}
B.d2M.prototype={
$2(d,e){return this.aLl(d,e)},
aLl(d,e){var x=0,w=A.n(y.v),v,u,t,s,r,q,p,o
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:p=$.O().b
p===$&&A.b()
u=y.z
o=y.j
x=3
return A.d(p.aD("event_chat_people",A.U(["p_wedding_id",e],y.N,u),u),$async$$2)
case 3:t=o.a(g)
u=A.a([],y.b)
for(p=J.bc(t,y.P),s=A.x(p),p=new A.ad(p,p.gA(p),s.i("ad<Y.E>")),s=s.i("Y.E");p.p();){r=p.d
if(r==null)r=s.a(r)
q=J.a7(r)
u.push(new B.he(A.a1(q.h(r,"profile_id")),A.a1(q.h(r,"full_name")),A.y(q.h(r,"avatar_url")),A.a1(q.h(r,"role"))))}v=u
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+0}
B.d3M.prototype={
$2(d,e){return this.aLC(d,e)},
aLC(d,e){var x=0,w=A.n(y.Y),v,u,t,s,r,q,p,o
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:q=$.O().b
q===$&&A.b()
u=y.N
t=y.z
s=A.J(u,y.w)
p=J
o=y.j
x=3
return A.d(q.aD("chat_group_people",A.U(["p_group_id",e],u,t),t),$async$$2)
case 3:q=p.bc(o.a(g),y.P),u=A.x(q),q=new A.ad(q,q.gA(q),u.i("ad<Y.E>")),u=u.i("Y.E")
case 4:if(!q.p()){x=5
break}t=q.d
if(t==null)t=u.a(t)
r=J.a7(t)
s.j(0,A.a1(r.h(t,"profile_id")),new B.he(A.a1(r.h(t,"profile_id")),A.a1(r.h(t,"full_name")),A.y(r.h(t,"avatar_url")),""))
x=4
break
case 5:v=s
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+1};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.he,A.P)
x(B.d54,A.bt)
x(B.d53,A.bO)
w(A.ck,[B.d2M,B.d3M])})()
var y=(function rtii(){var x=A.B
return{w:x("he"),R:x("p<hL>"),b:x("p<he>"),W:x("q<hL>"),v:x("q<he>"),j:x("q<@>"),Y:x("a2<c,he>"),P:x("a2<c,@>"),N:x("c"),z:x("@"),l:x("hL?"),X:x("a9?")}})();(function constants(){var x=a.makeConstList
D.th=x([],y.R)
D.H9=x([],y.b)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eph","Tb",()=>C.bi.$1$2$retry(new B.d54(),A.b19(),y.W))
x($,"eot","dgs",()=>C.bi.Pf(0,new B.d2M(),A.b19(),y.v,y.N))
x($,"eoQ","Ta",()=>C.bi.Pf(0,new B.d3M(),A.b19(),y.Y,y.N))})()};
(a=>{a["4lzo0I++j5IdFFZ05/0FEuB3RGE="]=a.current})($__dart_deferred_initializers__);