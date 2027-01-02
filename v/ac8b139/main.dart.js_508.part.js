((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
dyh(d){return new B.a4M(d,null)},
d2L(d){var x,w=C.j.aM(new A.aa(Date.now(),0,!1).c9(d).a,864e8)
if(w<=0)x="pediu hoje"
else x=w===1?"pediu ontem":"pediu h\xe1 "+w+" dias"
return x},
a4M:function a4M(d,e){this.d=d
this.a=e},
aJI:function aJI(d){var _=this
_.w=$
_.x=d
_.y=null
_.z=!1
_.d=$
_.c=_.a=null},
ca1:function ca1(d,e){this.a=d
this.b=e},
ca2:function ca2(d,e){this.a=d
this.b=e},
ca3:function ca3(d){this.a=d},
ca6:function ca6(d){this.a=d},
ca7:function ca7(d){this.a=d},
ca8:function ca8(d){this.a=d},
ca9:function ca9(d){this.a=d},
ca5:function ca5(d,e){this.a=d
this.b=e},
caa:function caa(d,e,f){this.a=d
this.b=e
this.c=f},
cab:function cab(d,e){this.a=d
this.b=e},
ca4:function ca4(d,e){this.a=d
this.b=e},
aMh:function aMh(d,e,f){this.e=d
this.f=e
this.a=f},
aP9:function aP9(d,e,f,g,h,i){var _=this
_.e=d
_.f=e
_.r=f
_.w=g
_.x=h
_.a=i},
cw5:function cw5(){},
cvZ:function cvZ(){},
cw_:function cw_(d,e){this.a=d
this.b=e},
cw0:function cw0(d,e){this.a=d
this.b=e},
cw1:function cw1(){},
cw2:function cw2(d){this.a=d},
cw3:function cw3(){},
cw4:function cw4(d){this.a=d},
aX0(d,e,f){var x=0,w=A.n(y.H),v,u,t,s
var $async$aX0=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:t=$.Q()
s=t.b
s===$&&A.b()
v=y.z
x=2
return A.d(s.aG("review_join_request",A.R(["p_request",d,"p_approve",e],y.N,v),v),$async$aX0)
case 2:u=h
x=e&&f!=null&&typeof u=="string"?3:4
break
case 3:x=5
return A.d(t.b.S("guests").bi(0,A.R(["group_label",f],v,v)).W("id",u),$async$aX0)
case 5:case 4:return A.l(null,w)}})
return A.m($async$aX0,w)}},D
J=c[1]
A=c[0]
C=c[2]
E=c[241]
B=a.updateHolder(c[48],B)
D=c[317]
B.a4M.prototype={
P(){return new B.aJI(A.aN(y.N))}}
B.aJI.prototype={
Lh(d,e,f){return this.bhG(d,e,f)},
bhG(d,e,f){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m
var $async$Lh=A.j(function(g,h){if(g===1){u.push(h)
x=v}for(;;)switch(x){case 0:p=s.c.O(y.q).f
o=s.gR()
n=o.Z(0,$.hS().gb0(),y.E)
s.p(new B.ca1(s,d))
r=e?s.y:null
s.y=null
v=3
x=6
return A.d(B.aX0(d.a,e,r),$async$Lh)
case 6:o.aj($.QU().$1(f))
x=e?7:8
break
case 7:x=9
return A.d(J.dsq(n,f),$async$Lh)
case 9:case 8:o=d.c
p.a3(A.c0(null,null,null,null,null,C.x,null,A.h(e?o+" est\xe1 na lista de convidados.":"Pedido de "+o+" recusado.",null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
t.push(5)
x=4
break
case 3:v=2
m=u.pop()
if(s.c!=null)s.p(new B.ca2(s,d))
p.a3(C.dV)
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new B.ca3(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Lh,w)},
t(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gR(),f=g.F($.cB(),y.v).b,e=f==null,d=e?h:f.a
if(d==null)x=E.l6
else{g=g.F($.QU().$1(d),y.b)
g=g.gv(g)
x=g==null?E.l6:g}g=J.dX(x,new B.ca6(i))
w=A.W(g,g.$ti.i("z.E"))
v=A.eI(new A.a6(w,new B.ca7(i),A.a8(w).i("a6<1>")))
if(v==null)v=A.eI(w)
g=A.a([],y.S)
for(u=w.length,t=v==null,s=0;s<w.length;w.length===u||(0,A.I)(w),++s){r=w[s]
q=t?h:v.a
if(r.a!==q)g.push(r)}p=e?"":A.i4(f.gco())
e=w.length
if(e===0)e=p
else{u=e===1?"pessoa quer":"pessoas querem"
u=""+e+" "+u+" entrar no "+p
e=u}u=y.p
e=A.a([C.fN,A.AF("Pedidos para entrar",e)],u)
if(t)e.push(new A.c3("Pedidos",h,A.a([A.T6(A.a([new A.ff("Ver convidados",new B.ca8(a0),!0,h)],u),C.fJ,"Respondeste a todos os pedidos. Os novos aparecem aqui.","Est\xe1 tudo tratado")],u),16,h))
else{t=v.a
t=A.a([new B.aP9(v,i.y,i.z,new B.ca9(i),new B.caa(i,v,d),new A.dl(t,y.O))],u)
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
o.push(new A.iY(new B.aMh(r,44,h),r.c,C.e.a0(l,", "),new A.nJ("Ver",new B.cab(i,r),!1,h),!1,h,!1,h))}t.push(new A.c3("Outros pedidos ("+q+")",h,A.a([A.fh(o,0)],u),16,h))}C.e.n(e,t)}return A.cS(h,C.d7,A.nQ(C.f9,40,e,h,!0,!1),!0,h)}}
B.aMh.prototype={
ba(d,e){var x,w=this.e,v=w.b
if(v==null)x=null
else{v=e.F($.pb().$1(v),y.m)
x=v.gv(v)}v=x==null?null:x.d
return new A.cf(w.c,this.f,v,!1,!0,null)}}
B.aP9.prototype={
ba(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.e,a0=d.b,a1=a0==null
if(a1)x=e
else{a0=a3.F($.pb().$1(a0),y.m)
x=a0.gv(a0)}a0=x==null
w=a0?e:x.gaaT()
if(w==null){v=d.d
if(v==null)v=d.e
w=v==null?"":v}u=new B.cw5()
t=d.gAz()
v=A.a5(22)
s=A.b_(C.be,1)
r=d.c
q=y.p
r=A.a([A.cc(new A.cf(r,76,a0?e:x.d,!1,!0,e),e,e),C.M,A.h(r,e,e,e,e,C.c6,C.a4,e)],q)
if(w.length!==0)r.push(A.h(w,e,e,e,e,C.K,C.a4,e))
if(!a0||t!=null){p=A.a([],q)
o=!a0
if(o){n=x.as
m=n===1?"evento":"eventos"
C.e.n(p,A.a([u.$2(""+n,m),D.a91],q))}if(o)C.e.n(p,A.a([u.$2(""+x.ch,"em comum"),D.a91],q))
if(t!=null){o=t===0
n=o?"S\xf3":"+"+A.p(t)
p.push(u.$2(n,o?"vem sozinho":"traz"))}C.e.n(r,A.a([C.ad,A.H(p,C.u,C.bI,C.k,0,e)],q))}if(!a0&&x.ay.length!==0){a0=x.ay
p=y.r
o=A.a8(a0)
n=o.c
m=A.cY(a0,0,A.dy(3,"count",p),n).gA(0)
l=A.a([],q)
o=o.i("bn<1>")
k=0
for(;;){j=new A.bn(a0,0,3,o)
j.cf(a0,0,3,n)
if(!(k<j.gA(0)))break
i=new A.bd(C.t,2,C.ah,-1)
j=a0[k]
l.push(new A.ez(k*22,e,e,e,e,e,A.y(e,new A.cf(j.b,28,j.c,!1,!0,e),C.q,e,e,new A.S(e,e,new A.dE(i,i,i,i),e,e,e,C.aq),e,e,e,e,e,e,e),e));++k}o=A.aA(A.bH(C.ar,l,C.x,C.ay,e),32,32+(m-1)*22)
n=A.cY(a0,0,A.dy(2,"count",p),n)
n=new A.am(n,new B.cvZ(),n.$ti.i("am<aS.E,c>")).a0(0,", ")
a0=x.ch
a0=a0>2?" e mais "+(a0-2):""
C.e.n(r,A.a([C.V,C.eD,C.ad,A.H(A.a([o,C.aa,A.Z(A.h("Em comum: "+n+a0,2,e,e,e,C.K,e,e),1)],q),C.u,C.h,C.k,0,e)],q))}a0=d.f
if(d.gavX()!=null){p=d.gavX()
p.toString
r.push(new A.hy(p+", "+B.d2L(a0),10,e))}else r.push(new A.hy(B.d2L(a0)[0].toUpperCase()+C.f.bE(B.d2L(a0),1),10,e))
r.push(C.V)
r.push(D.cdC)
r.push(C.M)
a0=A.a([],q)
for(p=f.f,h=0;h<6;++h){g=D.bCH[h]
o=p===g
n=o?$.aC:C.ak
o=o?C.t:C.y
a0.push(new A.hs(A.eY(C.H,A.h(g,e,e,e,e,new A.O(!0,o,e,e,e,e,14,C.F,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e),e,C.aK,new A.cw(n,e,e,e,C.af),C.fF,e,38,e,C.co,e),new B.cw_(f,g),g,e))}r.push(A.ep(C.bm,a0,C.q,C.bu,8,8))
if(!a1)r.push(new A.ff("Ver perfil",new B.cw0(a2,d),!0,e))
r.push(C.ad)
a0=f.r
a1=A.Z(new A.ff("Recusar",a0?new B.cw1():new B.cw2(f),!0,e),1)
r.push(A.H(A.a([a1,C.aa,A.Z(new A.ff("Aceitar",a0?new B.cw3():new B.cw4(f),!1,e),1)],q),C.u,C.h,C.k,0,e))
return A.y(e,A.w(r,C.E,C.h,C.k),C.q,e,e,new A.S(C.t,e,s,v,e,e,C.z),e,e,C.m1,C.cp,e,e,e)}}
var z=a.updateTypes(["B(pA)"])
B.ca1.prototype={
$0(){var x=this.a
x.z=!0
x.x.C(0,this.b.a)
x.w=null},
$S:0}
B.ca2.prototype={
$0(){return this.a.x.M(0,this.b.a)},
$S:0}
B.ca3.prototype={
$0(){return this.a.z=!1},
$S:0}
B.ca6.prototype={
$1(d){return!this.a.x.u(0,d.a)},
$S:z+0}
B.ca7.prototype={
$1(d){var x=this.a,w=x.w
if(w===$)w=x.w=x.a.d
return d.a===w},
$S:z+0}
B.ca8.prototype={
$0(){return A.i5(this.a,!0)},
$S:0}
B.ca9.prototype={
$1(d){var x=this.a
return x.p(new B.ca5(x,d))},
$S:3}
B.ca5.prototype={
$0(){var x=this.a,w=this.b
return x.y=x.y===w?null:w},
$S:0}
B.caa.prototype={
$1(d){var x=this.c
x.toString
return this.a.Lh(this.b,d,x)},
$S:10}
B.cab.prototype={
$0(){var x=this.a
return x.p(new B.ca4(x,this.b))},
$S:0}
B.ca4.prototype={
$0(){var x=this.a
x.w=this.b.a
x.y=null},
$S:0}
B.cw5.prototype={
$2(d,e){var x=null
return A.w(A.a([A.h(d,x,x,x,x,C.a3,x,x),A.h(e,x,x,x,x,C.bp,x,x)],y.p),C.u,C.h,C.k)},
$S:124}
B.cvZ.prototype={
$1(d){return C.e.gI(d.b.split(" "))},
$S:502}
B.cw_.prototype={
$0(){return this.a.w.$1(this.b)},
$S:0}
B.cw0.prototype={
$0(){return A.ac(this.a).ad("/u/"+A.p(this.b.b),null,y.X)},
$S:0}
B.cw1.prototype={
$0(){},
$S:0}
B.cw2.prototype={
$0(){return this.a.x.$1(!1)},
$S:0}
B.cw3.prototype={
$0(){},
$S:0}
B.cw4.prototype={
$0(){return this.a.x.$1(!0)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.a4M,A.dK)
x(B.aJI,A.dF)
w(A.bU,[B.ca1,B.ca2,B.ca3,B.ca8,B.ca5,B.cab,B.ca4,B.cw_,B.cw0,B.cw1,B.cw2,B.cw3,B.cw4])
w(A.bF,[B.ca6,B.ca7,B.ca9,B.caa,B.cvZ])
w(A.eT,[B.aMh,B.aP9])
x(B.cw5,A.cN)})()
A.bI(b.typeUniverse,JSON.parse('{"a4M":{"J":[],"e":[],"f":[]},"aJI":{"a1":["a4M"]},"aMh":{"J":[],"e":[],"f":[]},"aP9":{"J":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{b:x("av<t<pA>>"),m:x("av<tS?>"),v:x("eG"),E:x("px"),S:x("r<pA>"),s:x("r<c>"),p:x("r<e>"),N:x("c"),O:x("dl<c>"),q:x("dm"),z:x("@"),r:x("v"),X:x("P?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bCH=x(["Fam\xedlia","Amigos","Trabalho","Vizinhos","Escola / Faculdade","Outro"],y.s)
D.a91=new A.bK(22,null,null,null)
D.cdC=new A.D("Quem \xe9 para voc\xeas?",null,C.K,null,null,null,null,null,null,null)})()};
(a=>{a["rPnhBXCRGlYhxS4p3eYnJT4OU7w="]=a.current})($__dart_deferred_initializers__);