((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
b0Y(d){return B.e8Y(d)},
e8Y(d){var x=0,w=A.n(y.l),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$b0Y=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.O().b
r===$&&A.b()
x=7
return A.d(r.R("chat_groups").aj(0,"*").T("id",d).c5(),$async$b0Y)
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
v=new A.hI(r,q,p,o,n,!1,m,l,k,j,i)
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
return A.m($async$b0Y,w)},
hd:function hd(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d4H:function d4H(){},
d4G:function d4G(d,e){this.a=d
this.b=e},
d2o:function d2o(){},
d3o:function d3o(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[90],B)
D=c[244]
B.hd.prototype={
gau(d){return this.b}}
var z=a.updateTypes(["E<r<hd>>(al,c)","E<a2<c,hd>>(al,c)"])
B.d4H.prototype={
$1(d){return this.aLO(d)},
aLO(d){var x=0,w=A.n(y.W),v,u,t,s,r,q,p,o,n,m,l
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:A.zT(d)
u=$.O()
t=u.b
t===$&&A.b()
s=t.gbh().e.a
if((s==null?null:s.r)==null){v=D.th
x=1
break}x=3
return A.d(t.R("chat_groups").aj(0,"*").a0Q(0,"last_message_at",!1,!1),$async$$1)
case 3:r=f
t=u.b.R("chat_group_members").aj(0,"group_id, last_read_at")
u=u.b.gbh().e.a
s=A.J(y.N,y.X)
m=q=y.P
l=J
x=4
return A.d(t.T("profile_id",(u==null?null:u.r).a),$async$$1)
case 4:m,u=l.bd(f,q),t=A.w(u),u=new A.ad(u,u.gA(u),t.i("ad<Y.E>")),t=t.i("Y.E")
case 5:if(!u.p()){x=6
break}p=u.d
if(p==null)p=t.a(p)
o=J.a7(p)
n=A.a1(o.h(p,"group_id"))
s.j(0,n,o.h(p,"last_read_at")==null?null:A.dm(A.a1(o.h(p,"last_read_at"))))
x=5
break
case 6:u=A.a([],y.R)
for(t=J.bd(r,q),q=A.w(t),t=new A.ad(t,t.gA(t),q.i("ad<Y.E>")),q=q.i("Y.E");t.p();){p=t.d
if(p==null)p=q.a(p)
if(s.aB(0,J.i(p,"id")))u.push(new B.d4G(p,s).$0())}v=u
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1420}
B.d4G.prototype={
$0(){var x,w,v,u="last_message_at",t=this.a,s=J.a7(t),r=s.h(t,u)==null?A.dm(A.a1(s.h(t,"created_at"))):A.dm(A.a1(s.h(t,u))),q=this.b.h(0,s.h(t,"id")),p=A.a1(s.h(t,"id")),o=A.y(s.h(t,"wedding_id"))
if(o==null)o=""
x=A.a1(s.h(t,"name"))
w=A.y(s.h(t,"last_message"))
if(s.h(t,u)!=null)v=q==null||r.fh(q)
else v=!1
return new A.hI(p,o,x,w,r,v,A.y(s.h(t,"created_by")),J.q(s.h(t,"is_direct"),!0),J.q(s.h(t,"is_event_all"),!0),A.y(s.h(t,"photo_url")),A.y(s.h(t,"description")))},
$S:495}
B.d2o.prototype={
$2(d,e){return this.aLj(d,e)},
aLj(d,e){var x=0,w=A.n(y.v),v,u,t,s,r,q,p,o
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:p=$.O().b
p===$&&A.b()
u=y.z
o=y.j
x=3
return A.d(p.aD("event_chat_people",A.U(["p_wedding_id",e],y.N,u),u),$async$$2)
case 3:t=o.a(g)
u=A.a([],y.b)
for(p=J.bd(t,y.P),s=A.w(p),p=new A.ad(p,p.gA(p),s.i("ad<Y.E>")),s=s.i("Y.E");p.p();){r=p.d
if(r==null)r=s.a(r)
q=J.a7(r)
u.push(new B.hd(A.a1(q.h(r,"profile_id")),A.a1(q.h(r,"full_name")),A.y(q.h(r,"avatar_url")),A.a1(q.h(r,"role"))))}v=u
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+0}
B.d3o.prototype={
$2(d,e){return this.aLA(d,e)},
aLA(d,e){var x=0,w=A.n(y.Y),v,u,t,s,r,q,p,o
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
case 3:q=p.bd(o.a(g),y.P),u=A.w(q),q=new A.ad(q,q.gA(q),u.i("ad<Y.E>")),u=u.i("Y.E")
case 4:if(!q.p()){x=5
break}t=q.d
if(t==null)t=u.a(t)
r=J.a7(t)
s.j(0,A.a1(r.h(t,"profile_id")),new B.hd(A.a1(r.h(t,"profile_id")),A.a1(r.h(t,"full_name")),A.y(r.h(t,"avatar_url")),""))
x=4
break
case 5:v=s
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+1};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.hd,A.P)
x(B.d4H,A.bs)
x(B.d4G,A.bN)
w(A.ci,[B.d2o,B.d3o])})()
var y=(function rtii(){var x=A.B
return{w:x("hd"),R:x("p<hI>"),b:x("p<hd>"),W:x("r<hI>"),v:x("r<hd>"),j:x("r<@>"),Y:x("a2<c,hd>"),P:x("a2<c,@>"),N:x("c"),z:x("@"),l:x("hI?"),X:x("a9?")}})();(function constants(){var x=a.makeConstList
D.th=x([],y.R)
D.H2=x([],y.b)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eoG","T7",()=>C.bk.$1$2$retry(new B.d4H(),A.b16(),y.W))
x($,"enS","dg4",()=>C.bk.Ph(0,new B.d2o(),A.b16(),y.v,y.N))
x($,"eoe","T5",()=>C.bk.Ph(0,new B.d3o(),A.b16(),y.Y,y.N))})()};
(a=>{a["bNjC4OlXpuraZL/Cts7Af/BA70g="]=a.current})($__dart_deferred_initializers__);