((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
dxo(d){return new B.a4z(d,null)},
d20(d){var x,w=C.j.aM(new A.aa(Date.now(),0,!1).c9(d).a,864e8)
if(w<=0)x="pediu hoje"
else x=w===1?"pediu ontem":"pediu h\xe1 "+w+" dias"
return x},
a4z:function a4z(d,e){this.d=d
this.a=e},
aJs:function aJs(d){var _=this
_.w=$
_.x=d
_.y=null
_.z=!1
_.d=$
_.c=_.a=null},
c9y:function c9y(d,e){this.a=d
this.b=e},
c9z:function c9z(d,e){this.a=d
this.b=e},
c9A:function c9A(d){this.a=d},
c9D:function c9D(d){this.a=d},
c9E:function c9E(d){this.a=d},
c9F:function c9F(d){this.a=d},
c9G:function c9G(d){this.a=d},
c9C:function c9C(d,e){this.a=d
this.b=e},
c9H:function c9H(d,e,f){this.a=d
this.b=e
this.c=f},
c9I:function c9I(d,e){this.a=d
this.b=e},
c9B:function c9B(d,e){this.a=d
this.b=e},
aM1:function aM1(d,e,f){this.e=d
this.f=e
this.a=f},
aOU:function aOU(d,e,f,g,h,i){var _=this
_.e=d
_.f=e
_.r=f
_.w=g
_.x=h
_.a=i},
cvw:function cvw(){},
cvp:function cvp(){},
cvq:function cvq(d,e){this.a=d
this.b=e},
cvr:function cvr(d,e){this.a=d
this.b=e},
cvs:function cvs(){},
cvt:function cvt(d){this.a=d},
cvu:function cvu(){},
cvv:function cvv(d){this.a=d},
aWL(d,e,f){var x=0,w=A.n(y.H),v,u,t,s
var $async$aWL=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:t=$.Q()
s=t.b
s===$&&A.b()
v=y.z
x=2
return A.d(s.aF("review_join_request",A.R(["p_request",d,"p_approve",e],y.N,v),v),$async$aWL)
case 2:u=h
x=e&&f!=null&&typeof u=="string"?3:4
break
case 3:x=5
return A.d(t.b.S("guests").bi(0,A.R(["group_label",f],v,v)).W("id",u),$async$aWL)
case 5:case 4:return A.l(null,w)}})
return A.m($async$aWL,w)}},D
J=c[1]
A=c[0]
C=c[2]
E=c[239]
B=a.updateHolder(c[48],B)
D=c[316]
B.a4z.prototype={
P(){return new B.aJs(A.aN(y.N))}}
B.aJs.prototype={
Lg(d,e,f){return this.bhE(d,e,f)},
bhE(d,e,f){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m
var $async$Lg=A.j(function(g,h){if(g===1){u.push(h)
x=v}for(;;)switch(x){case 0:p=s.c.O(y.q).f
o=s.gR()
n=o.a0(0,$.hS().gb2(),y.E)
s.p(new B.c9y(s,d))
r=e?s.y:null
s.y=null
v=3
x=6
return A.d(B.aWL(d.a,e,r),$async$Lg)
case 6:o.aj($.QP().$1(f))
x=e?7:8
break
case 7:x=9
return A.d(J.dry(n,f),$async$Lg)
case 9:case 8:o=d.c
p.a3(A.c0(null,null,null,null,null,C.x,null,A.h(e?o+" est\xe1 na lista de convidados.":"Pedido de "+o+" recusado.",null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
t.push(5)
x=4
break
case 3:v=2
m=u.pop()
if(s.c!=null)s.p(new B.c9z(s,d))
p.a3(C.dW)
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new B.c9A(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Lg,w)},
t(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gR(),f=g.F($.cB(),y.v).b,e=f==null,d=e?h:f.a
if(d==null)x=E.l4
else{g=g.F($.QP().$1(d),y.b)
g=g.gv(g)
x=g==null?E.l4:g}g=J.dW(x,new B.c9D(i))
w=A.V(g,g.$ti.i("z.E"))
v=A.eM(new A.a6(w,new B.c9E(i),A.a8(w).i("a6<1>")))
if(v==null)v=A.eM(w)
g=A.a([],y.S)
for(u=w.length,t=v==null,s=0;s<w.length;w.length===u||(0,A.I)(w),++s){r=w[s]
q=t?h:v.a
if(r.a!==q)g.push(r)}p=e?"":A.i3(f.gco())
e=w.length
if(e===0)e=p
else{u=e===1?"pessoa quer":"pessoas querem"
u=""+e+" "+u+" entrar no "+p
e=u}u=y.p
e=A.a([C.hr,A.EE("Pedidos para entrar",e)],u)
if(t)e.push(new A.c3("Pedidos",h,A.a([A.T1(A.a([new A.fo("Ver convidados",new B.c9F(a0),!0,h)],u),C.he,"Respondeste a todos os pedidos. Os novos aparecem aqui.","Est\xe1 tudo tratado")],u),16,h))
else{t=v.a
t=A.a([new B.aOU(v,i.y,i.z,new B.c9G(i),new B.c9H(i,v,d),new A.dk(t,y.O))],u)
q=g.length
if(q!==0){o=A.a([],u)
for(n=g.length,m=y.s,s=0;s<g.length;g.length===n||(0,A.I)(g),++s){r=g[s]
l=r.f
k=C.j.aM(0-l.b+1000*(Date.now()-l.a),864e8)
if(k<=0)l="pediu hoje"
else l=k===1?"pediu ontem":"pediu h\xe1 "+k+" dias"
l=A.a([l],m)
j=r.gAz()
if((j==null?0:j)>0)l.push("traz "+A.p(r.gAz()))
o.push(new A.iY(new B.aM1(r,44,h),r.c,C.e.a_(l,", "),new A.nH("Ver",new B.c9I(i,r),!1,h),!1,h,!1,h))}t.push(new A.c3("Outros pedidos ("+q+")",h,A.a([A.fg(o,0)],u),16,h))}C.e.n(e,t)}return A.cT(h,C.d7,A.op(C.fw,40,e,h,!0,!1),!0,h)}}
B.aM1.prototype={
ba(d,e){var x,w=this.e,v=w.b
if(v==null)x=null
else{v=e.F($.pa().$1(v),y.m)
x=v.gv(v)}v=x==null?null:x.d
return new A.cd(w.c,this.f,v,!1,!0,null)}}
B.aOU.prototype={
ba(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.e,a0=d.b,a1=a0==null
if(a1)x=e
else{a0=a3.F($.pa().$1(a0),y.m)
x=a0.gv(a0)}a0=x==null
w=a0?e:x.gaaS()
if(w==null){v=d.d
if(v==null)v=d.e
w=v==null?"":v}u=new B.cvw()
t=d.gAz()
v=A.a5(22)
s=A.b0(C.be,1)
r=d.c
q=y.p
r=A.a([A.c9(new A.cd(r,76,a0?e:x.d,!1,!0,e),e,e),C.M,A.h(r,e,e,e,e,C.c6,C.a5,e)],q)
if(w.length!==0)r.push(A.h(w,e,e,e,e,C.K,C.a5,e))
if(!a0||t!=null){p=A.a([],q)
o=!a0
if(o){n=x.as
m=n===1?"evento":"eventos"
C.e.n(p,A.a([u.$2(""+n,m),D.a91],q))}if(o)C.e.n(p,A.a([u.$2(""+x.ch,"em comum"),D.a91],q))
if(t!=null){o=t===0
n=o?"S\xf3":"+"+A.p(t)
p.push(u.$2(n,o?"vem sozinho":"traz"))}C.e.n(r,A.a([C.ad,A.H(p,C.u,C.bH,C.k,0,e)],q))}if(!a0&&x.ay.length!==0){a0=x.ay
p=y.r
o=A.a8(a0)
n=o.c
m=A.d_(a0,0,A.dP(3,"count",p),n).gA(0)
l=A.a([],q)
o=o.i("bn<1>")
k=0
for(;;){j=new A.bn(a0,0,3,o)
j.cf(a0,0,3,n)
if(!(k<j.gA(0)))break
i=new A.bc(C.t,2,C.ah,-1)
j=a0[k]
l.push(new A.ez(k*22,e,e,e,e,e,A.y(e,new A.cd(j.b,28,j.c,!1,!0,e),C.q,e,e,new A.S(e,e,new A.dD(i,i,i,i),e,e,e,C.aq),e,e,e,e,e,e,e),e));++k}o=A.aA(A.bH(C.ar,l,C.x,C.ay,e),32,32+(m-1)*22)
n=A.d_(a0,0,A.dP(2,"count",p),n)
n=new A.am(n,new B.cvp(),n.$ti.i("am<aR.E,c>")).a_(0,", ")
a0=x.ch
a0=a0>2?" e mais "+(a0-2):""
C.e.n(r,A.a([C.V,C.eC,C.ad,A.H(A.a([o,C.a9,A.Y(A.h("Em comum: "+n+a0,2,e,e,e,C.K,e,e),1)],q),C.u,C.h,C.k,0,e)],q))}a0=d.f
if(d.gavW()!=null){p=d.gavW()
p.toString
r.push(new A.hy(p+", "+B.d20(a0),10,e))}else r.push(new A.hy(B.d20(a0)[0].toUpperCase()+C.f.bE(B.d20(a0),1),10,e))
r.push(C.V)
r.push(D.cdt)
r.push(C.M)
a0=A.a([],q)
for(p=f.f,h=0;h<6;++h){g=D.bCC[h]
o=p===g
n=o?$.aC:C.am
o=o?C.t:C.y
a0.push(new A.hs(A.eY(C.H,A.h(g,e,e,e,e,new A.N(!0,o,e,e,e,e,14,C.F,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e),e,C.aK,new A.cw(n,e,e,e,C.af),C.fF,e,38,e,C.co,e),new B.cvq(f,g),g,e))}r.push(A.ep(C.bl,a0,C.q,C.bt,8,8))
if(!a1)r.push(new A.fo("Ver perfil",new B.cvr(a2,d),!0,e))
r.push(C.ad)
a0=f.r
a1=A.Y(new A.fo("Recusar",a0?new B.cvs():new B.cvt(f),!0,e),1)
r.push(A.H(A.a([a1,C.a9,A.Y(new A.fo("Aceitar",a0?new B.cvu():new B.cvv(f),!1,e),1)],q),C.u,C.h,C.k,0,e))
return A.y(e,A.w(r,C.E,C.h,C.k),C.q,e,e,new A.S(C.t,e,s,v,e,e,C.z),e,e,C.m_,C.cp,e,e,e)}}
var z=a.updateTypes(["B(pz)"])
B.c9y.prototype={
$0(){var x=this.a
x.z=!0
x.x.C(0,this.b.a)
x.w=null},
$S:0}
B.c9z.prototype={
$0(){return this.a.x.M(0,this.b.a)},
$S:0}
B.c9A.prototype={
$0(){return this.a.z=!1},
$S:0}
B.c9D.prototype={
$1(d){return!this.a.x.u(0,d.a)},
$S:z+0}
B.c9E.prototype={
$1(d){var x=this.a,w=x.w
if(w===$)w=x.w=x.a.d
return d.a===w},
$S:z+0}
B.c9F.prototype={
$0(){return A.i4(this.a,!0)},
$S:0}
B.c9G.prototype={
$1(d){var x=this.a
return x.p(new B.c9C(x,d))},
$S:3}
B.c9C.prototype={
$0(){var x=this.a,w=this.b
return x.y=x.y===w?null:w},
$S:0}
B.c9H.prototype={
$1(d){var x=this.c
x.toString
return this.a.Lg(this.b,d,x)},
$S:10}
B.c9I.prototype={
$0(){var x=this.a
return x.p(new B.c9B(x,this.b))},
$S:0}
B.c9B.prototype={
$0(){var x=this.a
x.w=this.b.a
x.y=null},
$S:0}
B.cvw.prototype={
$2(d,e){var x=null
return A.w(A.a([A.h(d,x,x,x,x,C.a3,x,x),A.h(e,x,x,x,x,C.bp,x,x)],y.p),C.u,C.h,C.k)},
$S:127}
B.cvp.prototype={
$1(d){return C.e.gI(d.b.split(" "))},
$S:436}
B.cvq.prototype={
$0(){return this.a.w.$1(this.b)},
$S:0}
B.cvr.prototype={
$0(){return A.ac(this.a).ad("/u/"+A.p(this.b.b),null,y.X)},
$S:0}
B.cvs.prototype={
$0(){},
$S:0}
B.cvt.prototype={
$0(){return this.a.x.$1(!1)},
$S:0}
B.cvu.prototype={
$0(){},
$S:0}
B.cvv.prototype={
$0(){return this.a.x.$1(!0)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.a4z,A.dJ)
x(B.aJs,A.dE)
w(A.bU,[B.c9y,B.c9z,B.c9A,B.c9F,B.c9C,B.c9I,B.c9B,B.cvq,B.cvr,B.cvs,B.cvt,B.cvu,B.cvv])
w(A.bE,[B.c9D,B.c9E,B.c9G,B.c9H,B.cvp])
w(A.eT,[B.aM1,B.aOU])
x(B.cvw,A.cN)})()
A.bI(b.typeUniverse,JSON.parse('{"a4z":{"J":[],"e":[],"f":[]},"aJs":{"a1":["a4z"]},"aM1":{"J":[],"e":[],"f":[]},"aOU":{"J":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{b:x("av<t<pz>>"),m:x("av<tR?>"),v:x("eF"),E:x("pw"),S:x("r<pz>"),s:x("r<c>"),p:x("r<e>"),N:x("c"),O:x("dk<c>"),q:x("dl"),z:x("@"),r:x("v"),X:x("O?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bCC=x(["Fam\xedlia","Amigos","Trabalho","Vizinhos","Escola / Faculdade","Outro"],y.s)
D.a91=new A.bK(22,null,null,null)
D.cdt=new A.D("Quem \xe9 para voc\xeas?",null,C.K,null,null,null,null,null,null,null)})()};
(a=>{a["mOPH1XxlTBZx2aagKjohtMmOPY8="]=a.current})($__dart_deferred_initializers__);