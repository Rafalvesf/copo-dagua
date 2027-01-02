((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
dtY(d){return new B.a48(d,null)},
cZL(d){var x,w=C.j.aL(new A.aa(Date.now(),0,!1).c6(d).a,864e8)
if(w<=0)x="pediu hoje"
else x=w===1?"pediu ontem":"pediu h\xe1 "+w+" dias"
return x},
a48:function a48(d,e){this.d=d
this.a=e},
aIJ:function aIJ(d){var _=this
_.w=$
_.x=d
_.y=null
_.z=!1
_.d=$
_.c=_.a=null},
c84:function c84(d,e){this.a=d
this.b=e},
c85:function c85(d,e){this.a=d
this.b=e},
c86:function c86(d){this.a=d},
c89:function c89(d){this.a=d},
c8a:function c8a(d){this.a=d},
c8b:function c8b(d){this.a=d},
c8c:function c8c(d){this.a=d},
c88:function c88(d,e){this.a=d
this.b=e},
c8d:function c8d(d,e,f){this.a=d
this.b=e
this.c=f},
c8e:function c8e(d,e){this.a=d
this.b=e},
c87:function c87(d,e){this.a=d
this.b=e},
aLk:function aLk(d,e,f){this.e=d
this.f=e
this.a=f},
aO9:function aO9(d,e,f,g,h,i){var _=this
_.e=d
_.f=e
_.r=f
_.w=g
_.x=h
_.a=i},
csY:function csY(){},
csR:function csR(){},
csS:function csS(d,e){this.a=d
this.b=e},
csT:function csT(d,e){this.a=d
this.b=e},
csU:function csU(){},
csV:function csV(d){this.a=d},
csW:function csW(){},
csX:function csX(d){this.a=d},
aVS(d,e,f){var x=0,w=A.n(y.H),v,u,t,s
var $async$aVS=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:t=$.P()
s=t.b
s===$&&A.b()
v=y.z
x=2
return A.d(s.aE("review_join_request",A.S(["p_request",d,"p_approve",e],y.N,v),v),$async$aVS)
case 2:u=h
x=e&&f!=null&&typeof u=="string"?3:4
break
case 3:x=5
return A.d(t.b.S("guests").bg(0,A.S(["group_label",f],v,v)).V("id",u),$async$aVS)
case 5:case 4:return A.l(null,w)}})
return A.m($async$aVS,w)}},D
J=c[1]
A=c[0]
C=c[2]
E=c[246]
B=a.updateHolder(c[48],B)
D=c[321]
B.a48.prototype={
P(){return new B.aIJ(A.aO(y.N))}}
B.aIJ.prototype={
KB(d,e,f){return this.bfZ(d,e,f)},
bfZ(d,e,f){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m
var $async$KB=A.j(function(g,h){if(g===1){u.push(h)
x=v}for(;;)switch(x){case 0:p=s.c.O(y.q).f
o=s.gR()
n=o.a_(0,$.jg().gb2(),y.E)
s.p(new B.c84(s,d))
r=e?s.y:null
s.y=null
v=3
x=6
return A.d(B.aVS(d.a,e,r),$async$KB)
case 6:o.ak($.a_R().$1(f))
x=e?7:8
break
case 7:x=9
return A.d(J.do7(n,f),$async$KB)
case 9:case 8:o=d.c
p.a4(A.c6(null,null,null,null,null,C.x,null,A.i(e?o+" est\xe1 na lista de convidados.":"Pedido de "+o+" recusado.",null,null,null,null,null,null,null),null,C.T,null,null,null,null,null,null,null,null,null,null))
t.push(5)
x=4
break
case 3:v=2
m=u.pop()
if(s.c!=null)s.p(new B.c85(s,d))
p.a4(C.e2)
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new B.c86(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$KB,w)},
t(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gR(),f=g.G($.cq(),y.v).b,e=f==null,d=e?h:f.a
if(d==null)x=E.oh
else{g=g.G($.a_R().$1(d),y.b)
g=g.gv(g)
x=g==null?E.oh:g}g=J.dN(x,new B.c89(i))
w=A.W(g,g.$ti.i("z.E"))
v=A.eU(new A.a7(w,new B.c8a(i),A.a8(w).i("a7<1>")))
if(v==null)v=A.eU(w)
g=A.a([],y.S)
for(u=w.length,t=v==null,s=0;s<w.length;w.length===u||(0,A.H)(w),++s){r=w[s]
q=t?h:v.a
if(r.a!==q)g.push(r)}p=e?"":A.iz(f.gcF())
e=w.length
if(e===0)e=p
else{u=e===1?"pessoa quer":"pessoas querem"
u=""+e+" "+u+" entrar no "+p
e=u}u=y.p
e=A.a([C.he,A.EB("Pedidos para entrar",e)],u)
if(t)e.push(new A.c5("Pedidos",h,A.a([A.xt(A.a([new A.fF("Ver convidados",new B.c8b(a0),!0,h)],u),C.h3,"Respondeste a todos os pedidos. Os novos aparecem aqui.","Est\xe1 tudo tratado")],u),16,h))
else{t=v.a
t=A.a([new B.aO9(v,i.y,i.z,new B.c8c(i),new B.c8d(i,v,d),new A.de(t,y.O))],u)
q=g.length
if(q!==0){o=A.a([],u)
for(n=g.length,m=y.s,s=0;s<g.length;g.length===n||(0,A.H)(g),++s){r=g[s]
l=r.f
k=C.j.aL(0-l.b+1000*(Date.now()-l.a),864e8)
if(k<=0)l="pediu hoje"
else l=k===1?"pediu ontem":"pediu h\xe1 "+k+" dias"
l=A.a([l],m)
j=r.gAi()
if((j==null?0:j)>0)l.push("traz "+A.p(r.gAi()))
o.push(new A.im(new B.aLk(r,44,h),r.c,C.e.a2(l,", "),new A.m5("Ver",new B.c8e(i,r),!1,h),!1,h,!1,h))}t.push(new A.c5("Outros pedidos ("+q+")",h,A.a([A.eV(o,0)],u),16,h))}C.e.n(e,t)}return A.cO(h,C.cO,A.nO(C.f5,40,e,h,!0,!1),!0,h)}}
B.aLk.prototype={
b8(d,e){var x,w=this.e,v=w.b
if(v==null)x=null
else{v=e.G($.nu().$1(v),y.m)
x=v.gv(v)}v=x==null?null:x.d
return new A.cm(w.c,this.f,v,!1,!0,null)}}
B.aO9.prototype={
b8(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.e,a0=d.b,a1=a0==null
if(a1)x=e
else{a0=a3.G($.nu().$1(a0),y.m)
x=a0.gv(a0)}a0=x==null
w=a0?e:x.ga9X()
if(w==null){v=d.d
if(v==null)v=d.e
w=v==null?"":v}u=new B.csY()
t=d.gAi()
v=A.a5(22)
s=A.aV(C.bf,1)
r=d.c
q=y.p
r=A.a([A.bY(new A.cm(r,76,a0?e:x.d,!1,!0,e),e,e),C.M,A.i(r,e,e,e,e,C.ca,C.a4,e)],q)
if(w.length!==0)r.push(A.i(w,e,e,e,e,C.L,C.a4,e))
if(!a0||t!=null){p=A.a([],q)
o=!a0
if(o){n=x.as
m=n===1?"evento":"eventos"
C.e.n(p,A.a([u.$2(""+n,m),D.a8i],q))}if(o)C.e.n(p,A.a([u.$2(""+x.ch,"em comum"),D.a8i],q))
if(t!=null){o=t===0
n=o?"S\xf3":"+"+A.p(t)
p.push(u.$2(n,o?"vem sozinho":"traz"))}C.e.n(r,A.a([C.ac,A.K(p,C.u,C.bR,C.k,0,e)],q))}if(!a0&&x.ay.length!==0){a0=x.ay
p=y.r
o=A.a8(a0)
n=o.c
m=A.dl(a0,0,A.ek(3,"count",p),n).gA(0)
l=A.a([],q)
o=o.i("bm<1>")
k=0
for(;;){j=new A.bm(a0,0,3,o)
j.ce(a0,0,3,n)
if(!(k<j.gA(0)))break
i=new A.ba(C.t,2,C.af,-1)
j=a0[k]
l.push(new A.eK(k*22,e,e,e,e,e,A.y(e,new A.cm(j.b,28,j.c,!1,!0,e),C.r,e,e,new A.R(e,e,new A.dA(i,i,i,i),e,e,e,C.aq),e,e,e,e,e,e,e),e));++k}o=A.aB(A.bH(C.au,l,C.x,C.ay,e),32,32+(m-1)*22)
n=A.dl(a0,0,A.ek(2,"count",p),n)
n=new A.am(n,new B.csR(),n.$ti.i("am<aY.E,c>")).a2(0,", ")
a0=x.ch
a0=a0>2?" e mais "+(a0-2):""
C.e.n(r,A.a([C.V,C.h1,C.ac,A.K(A.a([o,C.ab,A.a1(A.i("Em comum: "+n+a0,2,e,e,e,C.L,e,e),1)],q),C.u,C.h,C.k,0,e)],q))}a0=d.f
if(d.gauO()!=null){p=d.gauO()
p.toString
r.push(new A.fI(p+", "+B.cZL(a0),10,e))}else r.push(new A.fI(B.cZL(a0)[0].toUpperCase()+C.f.bB(B.cZL(a0),1),10,e))
r.push(C.V)
r.push(D.cbf)
r.push(C.M)
a0=A.a([],q)
for(p=f.f,h=0;h<6;++h){g=D.bBm[h]
o=p===g
n=o?$.ay:C.al
o=o?C.t:C.y
a0.push(new A.i0(A.f8(C.H,A.i(g,e,e,e,e,new A.O(!0,o,e,e,e,e,14,C.F,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e),e,C.aP,new A.dC(n,e,e,e,C.ad),C.fz,e,38,e,C.cC,e),new B.csS(f,g),g,e))}r.push(A.es(C.bl,a0,C.r,C.br,8,8))
if(!a1)r.push(new A.fF("Ver perfil",new B.csT(a2,d),!0,e))
r.push(C.ac)
a0=f.r
a1=A.a1(new A.fF("Recusar",a0?new B.csU():new B.csV(f),!0,e),1)
r.push(A.K(A.a([a1,C.ab,A.a1(new A.fF("Aceitar",a0?new B.csW():new B.csX(f),!1,e),1)],q),C.u,C.h,C.k,0,e))
return A.y(e,A.x(r,C.E,C.h,C.k),C.r,e,e,new A.R(C.t,e,s,v,e,e,C.z),e,e,C.lE,C.ch,e,e,e)}}
var z=a.updateTypes(["C(pr)"])
B.c84.prototype={
$0(){var x=this.a
x.z=!0
x.x.C(0,this.b.a)
x.w=null},
$S:0}
B.c85.prototype={
$0(){return this.a.x.K(0,this.b.a)},
$S:0}
B.c86.prototype={
$0(){return this.a.z=!1},
$S:0}
B.c89.prototype={
$1(d){return!this.a.x.u(0,d.a)},
$S:z+0}
B.c8a.prototype={
$1(d){var x=this.a,w=x.w
if(w===$)w=x.w=x.a.d
return d.a===w},
$S:z+0}
B.c8b.prototype={
$0(){return A.i2(this.a,!0)},
$S:0}
B.c8c.prototype={
$1(d){var x=this.a
return x.p(new B.c88(x,d))},
$S:3}
B.c88.prototype={
$0(){var x=this.a,w=this.b
return x.y=x.y===w?null:w},
$S:0}
B.c8d.prototype={
$1(d){var x=this.c
x.toString
return this.a.KB(this.b,d,x)},
$S:10}
B.c8e.prototype={
$0(){var x=this.a
return x.p(new B.c87(x,this.b))},
$S:0}
B.c87.prototype={
$0(){var x=this.a
x.w=this.b.a
x.y=null},
$S:0}
B.csY.prototype={
$2(d,e){var x=null
return A.x(A.a([A.i(d,x,x,x,x,C.a5,x,x),A.i(e,x,x,x,x,C.bo,x,x)],y.p),C.u,C.h,C.k)},
$S:121}
B.csR.prototype={
$1(d){return C.e.gJ(d.b.split(" "))},
$S:491}
B.csS.prototype={
$0(){return this.a.w.$1(this.b)},
$S:0}
B.csT.prototype={
$0(){return A.ad(this.a).ac("/u/"+A.p(this.b.b),null,y.X)},
$S:0}
B.csU.prototype={
$0(){},
$S:0}
B.csV.prototype={
$0(){return this.a.x.$1(!1)},
$S:0}
B.csW.prototype={
$0(){},
$S:0}
B.csX.prototype={
$0(){return this.a.x.$1(!0)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.a48,A.dF)
x(B.aIJ,A.dB)
w(A.bS,[B.c84,B.c85,B.c86,B.c8b,B.c88,B.c8e,B.c87,B.csS,B.csT,B.csU,B.csV,B.csW,B.csX])
w(A.bx,[B.c89,B.c8a,B.c8c,B.c8d,B.csR])
w(A.eS,[B.aLk,B.aO9])
x(B.csY,A.cI)})()
A.bF(b.typeUniverse,JSON.parse('{"a48":{"I":[],"e":[],"f":[]},"aIJ":{"a2":["a48"]},"aLk":{"I":[],"e":[],"f":[]},"aO9":{"I":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.B
return{b:x("ax<t<pr>>"),m:x("ax<tJ?>"),v:x("ew"),E:x("qF"),S:x("r<pr>"),s:x("r<c>"),p:x("r<e>"),N:x("c"),O:x("de<c>"),q:x("df"),z:x("@"),r:x("v"),X:x("M?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bBm=x(["Fam\xedlia","Amigos","Trabalho","Vizinhos","Escola / Faculdade","Outro"],y.s)
D.a8i=new A.bR(22,null,null,null)
D.cbf=new A.F("Quem \xe9 para voc\xeas?",null,C.L,null,null,null,null,null,null,null)})()};
(a=>{a["lAwfoxKTBssNE7kMw7Yl8Avk1yw="]=a.current})($__dart_deferred_initializers__);