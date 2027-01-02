((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
b0I(d){return B.e7L(d)},
e7L(d){var x=0,w=A.n(y.l),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$b0I=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.P().b
r===$&&A.b()
x=7
return A.d(r.P("chat_groups").aj(0,"*").T("id",d).c5(),$async$b0I)
case 7:s=f
if(s==null){v=null
x=1
break}r=A.a1(J.i(s,"id"))
q=A.y(J.i(s,"wedding_id"))
if(q==null)q=""
p=A.a1(J.i(s,"name"))
o=A.y(J.i(s,"last_message"))
n=J.i(s,"last_message_at")==null?null:A.dm(A.a1(J.i(s,"last_message_at")))
m=A.y(J.i(s,"created_by"))
l=J.q(J.i(s,"is_direct"),!0)
k=J.q(J.i(s,"is_event_all"),!0)
j=A.y(J.i(s,"photo_url"))
i=A.y(J.i(s,"description"))
v=new A.hH(r,q,p,o,n,!1,m,l,k,j,i)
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
return A.m($async$b0I,w)},
hb:function hb(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d3O:function d3O(){},
d3N:function d3N(d,e){this.a=d
this.b=e},
d1w:function d1w(){},
d2v:function d2v(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[89],B)
D=c[241]
B.hb.prototype={
gaw(d){return this.b}}
var z=a.updateTypes(["E<r<hb>>(al,c)","E<a2<c,hb>>(al,c)"])
B.d3O.prototype={
$1(d){return this.aLx(d)},
aLx(d){var x=0,w=A.n(y.W),v,u,t,s,r,q,p,o,n,m,l
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:A.zS(d)
u=$.P()
t=u.b
t===$&&A.b()
s=t.gbk().e.a
if((s==null?null:s.r)==null){v=D.th
x=1
break}x=3
return A.d(t.P("chat_groups").aj(0,"*").a0F(0,"last_message_at",!1,!1),$async$$1)
case 3:r=f
t=u.b.P("chat_group_members").aj(0,"group_id, last_read_at")
u=u.b.gbk().e.a
s=A.J(y.N,y.X)
m=q=y.P
l=J
x=4
return A.d(t.T("profile_id",(u==null?null:u.r).a),$async$$1)
case 4:m,u=l.bj(f,q),t=A.w(u),u=new A.ae(u,u.gA(u),t.i("ae<Y.E>")),t=t.i("Y.E")
case 5:if(!u.p()){x=6
break}p=u.d
if(p==null)p=t.a(p)
o=J.a7(p)
n=A.a1(o.h(p,"group_id"))
s.j(0,n,o.h(p,"last_read_at")==null?null:A.dm(A.a1(o.h(p,"last_read_at"))))
x=5
break
case 6:u=A.a([],y.R)
for(t=J.bj(r,q),q=A.w(t),t=new A.ae(t,t.gA(t),q.i("ae<Y.E>")),q=q.i("Y.E");t.p();){p=t.d
if(p==null)p=q.a(p)
if(s.aB(0,J.i(p,"id")))u.push(new B.d3N(p,s).$0())}v=u
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1419}
B.d3N.prototype={
$0(){var x,w,v,u="last_message_at",t=this.a,s=J.a7(t),r=s.h(t,u)==null?A.dm(A.a1(s.h(t,"created_at"))):A.dm(A.a1(s.h(t,u))),q=this.b.h(0,s.h(t,"id")),p=A.a1(s.h(t,"id")),o=A.y(s.h(t,"wedding_id"))
if(o==null)o=""
x=A.a1(s.h(t,"name"))
w=A.y(s.h(t,"last_message"))
if(s.h(t,u)!=null)v=q==null||r.fh(q)
else v=!1
return new A.hH(p,o,x,w,r,v,A.y(s.h(t,"created_by")),J.q(s.h(t,"is_direct"),!0),J.q(s.h(t,"is_event_all"),!0),A.y(s.h(t,"photo_url")),A.y(s.h(t,"description")))},
$S:491}
B.d1w.prototype={
$2(d,e){return this.aL2(d,e)},
aL2(d,e){var x=0,w=A.n(y.v),v,u,t,s,r,q,p,o
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:p=$.P().b
p===$&&A.b()
u=y.z
o=y.j
x=3
return A.d(p.aF("event_chat_people",A.U(["p_wedding_id",e],y.N,u),u),$async$$2)
case 3:t=o.a(g)
u=A.a([],y.b)
for(p=J.bj(t,y.P),s=A.w(p),p=new A.ae(p,p.gA(p),s.i("ae<Y.E>")),s=s.i("Y.E");p.p();){r=p.d
if(r==null)r=s.a(r)
q=J.a7(r)
u.push(new B.hb(A.a1(q.h(r,"profile_id")),A.a1(q.h(r,"full_name")),A.y(q.h(r,"avatar_url")),A.a1(q.h(r,"role"))))}v=u
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+0}
B.d2v.prototype={
$2(d,e){return this.aLj(d,e)},
aLj(d,e){var x=0,w=A.n(y.Y),v,u,t,s,r,q,p,o
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:q=$.P().b
q===$&&A.b()
u=y.N
t=y.z
s=A.J(u,y.w)
p=J
o=y.j
x=3
return A.d(q.aF("chat_group_people",A.U(["p_group_id",e],u,t),t),$async$$2)
case 3:q=p.bj(o.a(g),y.P),u=A.w(q),q=new A.ae(q,q.gA(q),u.i("ae<Y.E>")),u=u.i("Y.E")
case 4:if(!q.p()){x=5
break}t=q.d
if(t==null)t=u.a(t)
r=J.a7(t)
s.j(0,A.a1(r.h(t,"profile_id")),new B.hb(A.a1(r.h(t,"profile_id")),A.a1(r.h(t,"full_name")),A.y(r.h(t,"avatar_url")),""))
x=4
break
case 5:v=s
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+1};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.hb,A.O)
x(B.d3O,A.bu)
x(B.d3N,A.bN)
w(A.cj,[B.d1w,B.d2v])})()
var y=(function rtii(){var x=A.B
return{w:x("hb"),R:x("p<hH>"),b:x("p<hb>"),W:x("r<hH>"),v:x("r<hb>"),j:x("r<@>"),Y:x("a2<c,hb>"),P:x("a2<c,@>"),N:x("c"),z:x("@"),l:x("hH?"),X:x("a9?")}})();(function constants(){var x=a.makeConstList
D.th=x([],y.R)
D.H0=x([],y.b)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"enq","T2",()=>C.bl.$1$2$retry(new B.d3O(),A.b0R(),y.W))
x($,"emC","deY",()=>C.bl.Pa(0,new B.d1w(),A.b0R(),y.v,y.N))
x($,"emZ","T0",()=>C.bl.Pa(0,new B.d2v(),A.b0R(),y.Y,y.N))})()};
(a=>{a["JvzZ8gmPxTQ+ahDMzWVyXY+aNwQ="]=a.current})($__dart_deferred_initializers__);