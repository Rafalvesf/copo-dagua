((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
duO(d){return new B.a4d(d,null)},
d_w(d){var x,w=C.j.aJ(new A.aa(Date.now(),0,!1).c0(d).a,864e8)
if(w<=0)x="pediu hoje"
else x=w===1?"pediu ontem":"pediu h\xe1 "+w+" dias"
return x},
a4d:function a4d(d,e){this.d=d
this.a=e},
aIS:function aIS(d){var _=this
_.w=$
_.x=d
_.y=null
_.z=!1
_.d=$
_.c=_.a=null},
c8v:function c8v(d,e){this.a=d
this.b=e},
c8w:function c8w(d,e){this.a=d
this.b=e},
c8x:function c8x(d){this.a=d},
c8A:function c8A(d){this.a=d},
c8B:function c8B(d){this.a=d},
c8C:function c8C(d){this.a=d},
c8D:function c8D(d){this.a=d},
c8z:function c8z(d,e){this.a=d
this.b=e},
c8E:function c8E(d,e,f){this.a=d
this.b=e
this.c=f},
c8F:function c8F(d,e){this.a=d
this.b=e},
c8y:function c8y(d,e){this.a=d
this.b=e},
aLt:function aLt(d,e,f){this.e=d
this.f=e
this.a=f},
aOi:function aOi(d,e,f,g,h,i){var _=this
_.e=d
_.f=e
_.r=f
_.w=g
_.x=h
_.a=i},
ctG:function ctG(){},
ctz:function ctz(){},
ctA:function ctA(d,e){this.a=d
this.b=e},
ctB:function ctB(d,e){this.a=d
this.b=e},
ctC:function ctC(){},
ctD:function ctD(d){this.a=d},
ctE:function ctE(){},
ctF:function ctF(d){this.a=d},
aW0(d,e,f){var x=0,w=A.n(y.H),v,u,t,s
var $async$aW0=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:t=$.Q()
s=t.b
s===$&&A.b()
v=y.z
x=2
return A.d(s.aE("review_join_request",A.R(["p_request",d,"p_approve",e],y.N,v),v),$async$aW0)
case 2:u=h
x=e&&f!=null&&typeof u=="string"?3:4
break
case 3:x=5
return A.d(t.b.S("guests").bg(0,A.R(["group_label",f],v,v)).V("id",u),$async$aW0)
case 5:case 4:return A.l(null,w)}})
return A.m($async$aW0,w)}},D
J=c[1]
A=c[0]
C=c[2]
E=c[246]
B=a.updateHolder(c[48],B)
D=c[320]
B.a4d.prototype={
R(){return new B.aIS(A.aO(y.N))}}
B.aIS.prototype={
KD(d,e,f){return this.bgb(d,e,f)},
bgb(d,e,f){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m
var $async$KD=A.j(function(g,h){if(g===1){u.push(h)
x=v}for(;;)switch(x){case 0:p=s.c.O(y.q).f
o=s.gP()
n=o.a_(0,$.iP().gb0(),y.E)
s.p(new B.c8v(s,d))
r=e?s.y:null
s.y=null
v=3
x=6
return A.d(B.aW0(d.a,e,r),$async$KD)
case 6:o.ak($.QK().$1(f))
x=e?7:8
break
case 7:x=9
return A.d(J.doY(n,f),$async$KD)
case 9:case 8:o=d.c
p.a3(A.c6(null,null,null,null,null,C.x,null,A.h(e?o+" est\xe1 na lista de convidados.":"Pedido de "+o+" recusado.",null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
t.push(5)
x=4
break
case 3:v=2
m=u.pop()
if(s.c!=null)s.p(new B.c8w(s,d))
p.a3(C.e1)
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new B.c8x(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$KD,w)},
t(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gP(),f=g.F($.co(),y.v).b,e=f==null,d=e?h:f.a
if(d==null)x=E.ma
else{g=g.F($.QK().$1(d),y.b)
g=g.gv(g)
x=g==null?E.ma:g}g=J.dN(x,new B.c8A(i))
w=A.V(g,g.$ti.i("z.E"))
v=A.eV(new A.a7(w,new B.c8B(i),A.a8(w).i("a7<1>")))
if(v==null)v=A.eV(w)
g=A.a([],y.S)
for(u=w.length,t=v==null,s=0;s<w.length;w.length===u||(0,A.H)(w),++s){r=w[s]
q=t?h:v.a
if(r.a!==q)g.push(r)}p=e?"":A.iy(f.gcu())
e=w.length
if(e===0)e=p
else{u=e===1?"pessoa quer":"pessoas querem"
u=""+e+" "+u+" entrar no "+p
e=u}u=y.p
e=A.a([C.hh,A.EG("Pedidos para entrar",e)],u)
if(t)e.push(new A.c_("Pedidos",h,A.a([A.E5(A.a([new A.fm("Ver convidados",new B.c8C(a0),!0,h)],u),C.h5,"Respondeste a todos os pedidos. Os novos aparecem aqui.","Est\xe1 tudo tratado")],u),16,h))
else{t=v.a
t=A.a([new B.aOi(v,i.y,i.z,new B.c8D(i),new B.c8E(i,v,d),new A.di(t,y.O))],u)
q=g.length
if(q!==0){o=A.a([],u)
for(n=g.length,m=y.s,s=0;s<g.length;g.length===n||(0,A.H)(g),++s){r=g[s]
l=r.f
k=C.j.aJ(0-l.b+1000*(Date.now()-l.a),864e8)
if(k<=0)l="pediu hoje"
else l=k===1?"pediu ontem":"pediu h\xe1 "+k+" dias"
l=A.a([l],m)
j=r.guO()
if((j==null?0:j)>0)l.push("traz "+A.p(r.guO()))
o.push(new A.iG(new B.aLt(r,44,h),r.c,C.e.a2(l,", "),new A.m6("Ver",new B.c8F(i,r),!1,h),!1,h,!1,h))}t.push(new A.c_("Outros pedidos ("+q+")",h,A.a([A.f2(o,0)],u),16,h))}C.e.n(e,t)}return A.cO(h,C.cP,A.nP(C.f7,40,e,h,!0,!1),!0,h)}}
B.aLt.prototype={
b8(d,e){var x,w=this.e,v=w.b
if(v==null)x=null
else{v=e.F($.nv().$1(v),y.m)
x=v.gv(v)}v=x==null?null:x.d
return new A.cj(w.c,this.f,v,!1,!0,null)}}
B.aOi.prototype={
b8(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.e,a0=d.b,a1=a0==null
if(a1)x=e
else{a0=a3.F($.nv().$1(a0),y.m)
x=a0.gv(a0)}a0=x==null
w=a0?e:x.gaa4()
if(w==null){v=d.d
if(v==null)v=d.e
w=v==null?"":v}u=new B.ctG()
t=d.guO()
v=A.a5(22)
s=A.aY(C.bg,1)
r=d.c
q=y.p
r=A.a([A.bV(new A.cj(r,76,a0?e:x.d,!1,!0,e),e,e),C.M,A.h(r,e,e,e,e,C.cb,C.a4,e)],q)
if(w.length!==0)r.push(A.h(w,e,e,e,e,C.L,C.a4,e))
if(!a0||t!=null){p=A.a([],q)
o=!a0
if(o){n=x.as
m=n===1?"evento":"eventos"
C.e.n(p,A.a([u.$2(""+n,m),D.a8r],q))}if(o)C.e.n(p,A.a([u.$2(""+x.ch,"em comum"),D.a8r],q))
if(t!=null){o=t===0
n=o?"S\xf3":"+"+A.p(t)
p.push(u.$2(n,o?"vem sozinho":"traz"))}C.e.n(r,A.a([C.ad,A.J(p,C.u,C.bH,C.k,0,e)],q))}if(!a0&&x.ay.length!==0){a0=x.ay
p=y.r
o=A.a8(a0)
n=o.c
m=A.da(a0,0,A.e6(3,"count",p),n).gA(0)
l=A.a([],q)
o=o.i("bn<1>")
k=0
for(;;){j=new A.bn(a0,0,3,o)
j.ce(a0,0,3,n)
if(!(k<j.gA(0)))break
i=new A.ba(C.t,2,C.ah,-1)
j=a0[k]
l.push(new A.eM(k*22,e,e,e,e,e,A.y(e,new A.cj(j.b,28,j.c,!1,!0,e),C.r,e,e,new A.S(e,e,new A.dB(i,i,i,i),e,e,e,C.aq),e,e,e,e,e,e,e),e));++k}o=A.aB(A.bH(C.au,l,C.x,C.ay,e),32,32+(m-1)*22)
n=A.da(a0,0,A.e6(2,"count",p),n)
n=new A.am(n,new B.ctz(),n.$ti.i("am<aV.E,c>")).a2(0,", ")
a0=x.ch
a0=a0>2?" e mais "+(a0-2):""
C.e.n(r,A.a([C.V,C.fA,C.ad,A.J(A.a([o,C.ac,A.a_(A.h("Em comum: "+n+a0,2,e,e,e,C.L,e,e),1)],q),C.u,C.h,C.k,0,e)],q))}a0=d.f
if(d.gauX()!=null){p=d.gauX()
p.toString
r.push(new A.fI(p+", "+B.d_w(a0),10,e))}else r.push(new A.fI(B.d_w(a0)[0].toUpperCase()+C.f.bB(B.d_w(a0),1),10,e))
r.push(C.V)
r.push(D.cbH)
r.push(C.M)
a0=A.a([],q)
for(p=f.f,h=0;h<6;++h){g=D.bBz[h]
o=p===g
n=o?$.ay:C.al
o=o?C.t:C.y
a0.push(new A.hO(A.eY(C.H,A.h(g,e,e,e,e,new A.O(!0,o,e,e,e,e,14,C.F,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e),e,C.aJ,new A.cV(n,e,e,e,C.af),C.fB,e,38,e,C.cw,e),new B.ctA(f,g),g,e))}r.push(A.eo(C.bk,a0,C.r,C.br,8,8))
if(!a1)r.push(new A.fm("Ver perfil",new B.ctB(a2,d),!0,e))
r.push(C.ad)
a0=f.r
a1=A.a_(new A.fm("Recusar",a0?new B.ctC():new B.ctD(f),!0,e),1)
r.push(A.J(A.a([a1,C.ac,A.a_(new A.fm("Aceitar",a0?new B.ctE():new B.ctF(f),!1,e),1)],q),C.u,C.h,C.k,0,e))
return A.y(e,A.w(r,C.E,C.h,C.k),C.r,e,e,new A.S(C.t,e,s,v,e,e,C.z),e,e,C.ny,C.cn,e,e,e)}}
var z=a.updateTypes(["B(pt)"])
B.c8v.prototype={
$0(){var x=this.a
x.z=!0
x.x.C(0,this.b.a)
x.w=null},
$S:0}
B.c8w.prototype={
$0(){return this.a.x.K(0,this.b.a)},
$S:0}
B.c8x.prototype={
$0(){return this.a.z=!1},
$S:0}
B.c8A.prototype={
$1(d){return!this.a.x.u(0,d.a)},
$S:z+0}
B.c8B.prototype={
$1(d){var x=this.a,w=x.w
if(w===$)w=x.w=x.a.d
return d.a===w},
$S:z+0}
B.c8C.prototype={
$0(){return A.i2(this.a,!0)},
$S:0}
B.c8D.prototype={
$1(d){var x=this.a
return x.p(new B.c8z(x,d))},
$S:3}
B.c8z.prototype={
$0(){var x=this.a,w=this.b
return x.y=x.y===w?null:w},
$S:0}
B.c8E.prototype={
$1(d){var x=this.c
x.toString
return this.a.KD(this.b,d,x)},
$S:10}
B.c8F.prototype={
$0(){var x=this.a
return x.p(new B.c8y(x,this.b))},
$S:0}
B.c8y.prototype={
$0(){var x=this.a
x.w=this.b.a
x.y=null},
$S:0}
B.ctG.prototype={
$2(d,e){var x=null
return A.w(A.a([A.h(d,x,x,x,x,C.a5,x,x),A.h(e,x,x,x,x,C.bp,x,x)],y.p),C.u,C.h,C.k)},
$S:121}
B.ctz.prototype={
$1(d){return C.e.gJ(d.b.split(" "))},
$S:490}
B.ctA.prototype={
$0(){return this.a.w.$1(this.b)},
$S:0}
B.ctB.prototype={
$0(){return A.ae(this.a).ad("/u/"+A.p(this.b.b),null,y.X)},
$S:0}
B.ctC.prototype={
$0(){},
$S:0}
B.ctD.prototype={
$0(){return this.a.x.$1(!1)},
$S:0}
B.ctE.prototype={
$0(){},
$S:0}
B.ctF.prototype={
$0(){return this.a.x.$1(!0)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.a4d,A.dF)
x(B.aIS,A.dC)
w(A.bS,[B.c8v,B.c8w,B.c8x,B.c8C,B.c8z,B.c8F,B.c8y,B.ctA,B.ctB,B.ctC,B.ctD,B.ctE,B.ctF])
w(A.bx,[B.c8A,B.c8B,B.c8D,B.c8E,B.ctz])
w(A.eT,[B.aLt,B.aOi])
x(B.ctG,A.cI)})()
A.bG(b.typeUniverse,JSON.parse('{"a4d":{"I":[],"e":[],"f":[]},"aIS":{"a2":["a4d"]},"aLt":{"I":[],"e":[],"f":[]},"aOi":{"I":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{b:x("ax<t<pt>>"),m:x("ax<tN?>"),v:x("ex"),E:x("qG"),S:x("r<pt>"),s:x("r<c>"),p:x("r<e>"),N:x("c"),O:x("di<c>"),q:x("dj"),z:x("@"),r:x("v"),X:x("N?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bBz=x(["Fam\xedlia","Amigos","Trabalho","Vizinhos","Escola / Faculdade","Outro"],y.s)
D.a8r=new A.bQ(22,null,null,null)
D.cbH=new A.E("Quem \xe9 para voc\xeas?",null,C.L,null,null,null,null,null,null,null)})()};
(a=>{a["9KpY/nhvV8afk+COPmW4rUQM6hc="]=a.current})($__dart_deferred_initializers__);