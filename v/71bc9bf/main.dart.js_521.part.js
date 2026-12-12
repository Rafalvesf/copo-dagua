((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
dtA(d){return new B.a48(d,null)},
cZo(d){var x,w=C.j.aL(new A.aa(Date.now(),0,!1).cb(d).a,864e8)
if(w<=0)x="pediu hoje"
else x=w===1?"pediu ontem":"pediu h\xe1 "+w+" dias"
return x},
a48:function a48(d,e){this.d=d
this.a=e},
aID:function aID(d){var _=this
_.w=$
_.x=d
_.y=null
_.z=!1
_.d=$
_.c=_.a=null},
c7W:function c7W(d,e){this.a=d
this.b=e},
c7X:function c7X(d,e){this.a=d
this.b=e},
c7Y:function c7Y(d){this.a=d},
c80:function c80(d){this.a=d},
c81:function c81(d){this.a=d},
c82:function c82(d){this.a=d},
c83:function c83(d){this.a=d},
c8_:function c8_(d,e){this.a=d
this.b=e},
c84:function c84(d,e,f){this.a=d
this.b=e
this.c=f},
c85:function c85(d,e){this.a=d
this.b=e},
c7Z:function c7Z(d,e){this.a=d
this.b=e},
aLd:function aLd(d,e,f){this.e=d
this.f=e
this.a=f},
aO2:function aO2(d,e,f,g,h,i){var _=this
_.e=d
_.f=e
_.r=f
_.w=g
_.x=h
_.a=i},
csC:function csC(){},
csv:function csv(){},
csw:function csw(d,e){this.a=d
this.b=e},
csx:function csx(d,e){this.a=d
this.b=e},
csy:function csy(){},
csz:function csz(d){this.a=d},
csA:function csA(){},
csB:function csB(d){this.a=d},
aVL(d,e,f){var x=0,w=A.n(y.H),v,u,t,s
var $async$aVL=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:t=$.P()
s=t.b
s===$&&A.b()
v=y.z
x=2
return A.d(s.aE("review_join_request",A.S(["p_request",d,"p_approve",e],y.N,v),v),$async$aVL)
case 2:u=h
x=e&&f!=null&&typeof u=="string"?3:4
break
case 3:x=5
return A.d(t.b.R("guests").bg(0,A.S(["group_label",f],v,v)).V("id",u),$async$aVL)
case 5:case 4:return A.l(null,w)}})
return A.m($async$aVL,w)}},D
J=c[1]
A=c[0]
C=c[2]
E=c[245]
B=a.updateHolder(c[48],B)
D=c[320]
B.a48.prototype={
P(){return new B.aID(A.aO(y.N))}}
B.aID.prototype={
KA(d,e,f){return this.bfQ(d,e,f)},
bfQ(d,e,f){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m
var $async$KA=A.j(function(g,h){if(g===1){u.push(h)
x=v}for(;;)switch(x){case 0:p=s.c.O(y.q).f
o=s.gS()
n=o.a_(0,$.jf().gb2(),y.E)
s.p(new B.c7W(s,d))
r=e?s.y:null
s.y=null
v=3
x=6
return A.d(B.aVL(d.a,e,r),$async$KA)
case 6:o.ak($.a_P().$1(f))
x=e?7:8
break
case 7:x=9
return A.d(J.dnK(n,f),$async$KA)
case 9:case 8:o=d.c
p.a4(A.c6(null,null,null,null,null,C.x,null,A.i(e?o+" est\xe1 na lista de convidados.":"Pedido de "+o+" recusado.",null,null,null,null,null,null,null),null,C.S,null,null,null,null,null,null,null,null,null,null))
t.push(5)
x=4
break
case 3:v=2
m=u.pop()
if(s.c!=null)s.p(new B.c7X(s,d))
p.a4(C.e2)
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new B.c7Y(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$KA,w)},
t(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gS(),f=g.G($.cq(),y.v).b,e=f==null,d=e?h:f.a
if(d==null)x=E.oi
else{g=g.G($.a_P().$1(d),y.b)
g=g.gv(g)
x=g==null?E.oi:g}g=J.dM(x,new B.c80(i))
w=A.V(g,g.$ti.i("A.E"))
v=A.eV(new A.a7(w,new B.c81(i),A.a8(w).i("a7<1>")))
if(v==null)v=A.eV(w)
g=A.a([],y.S)
for(u=w.length,t=v==null,s=0;s<w.length;w.length===u||(0,A.H)(w),++s){r=w[s]
q=t?h:v.a
if(r.a!==q)g.push(r)}p=e?"":A.ix(f.gcM())
e=w.length
if(e===0)e=p
else{u=e===1?"pessoa quer":"pessoas querem"
u=""+e+" "+u+" entrar no "+p
e=u}u=y.p
e=A.a([C.he,A.Ey("Pedidos para entrar",e)],u)
if(t)e.push(new A.c5("Pedidos",h,A.a([A.DZ(A.a([new A.h3("Ver convidados",new B.c82(a0),!0,h)],u),C.h3,"Respondeste a todos os pedidos. Os novos aparecem aqui.","Est\xe1 tudo tratado")],u),16,h))
else{t=v.a
t=A.a([new B.aO2(v,i.y,i.z,new B.c83(i),new B.c84(i,v,d),new A.de(t,y.O))],u)
q=g.length
if(q!==0){o=A.a([],u)
for(n=g.length,m=y.s,s=0;s<g.length;g.length===n||(0,A.H)(g),++s){r=g[s]
l=r.f
k=C.j.aL(0-l.b+1000*(Date.now()-l.a),864e8)
if(k<=0)l="pediu hoje"
else l=k===1?"pediu ontem":"pediu h\xe1 "+k+" dias"
l=A.a([l],m)
j=r.gAf()
if((j==null?0:j)>0)l.push("traz "+A.p(r.gAf()))
o.push(new A.im(new B.aLd(r,44,h),r.c,C.e.a2(l,", "),new A.m5("Ver",new B.c85(i,r),!1,h),!1,h,!1,h))}t.push(new A.c5("Outros pedidos ("+q+")",h,A.a([A.eO(o,0)],u),16,h))}C.e.n(e,t)}return A.cO(h,C.cP,A.nO(C.f3,40,e,h,!0,!1),!0,h)}}
B.aLd.prototype={
b7(d,e){var x,w=this.e,v=w.b
if(v==null)x=null
else{v=e.G($.nt().$1(v),y.m)
x=v.gv(v)}v=x==null?null:x.d
return new A.cj(w.c,this.f,v,!1,!0,null)}}
B.aO2.prototype={
b7(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.e,a0=d.b,a1=a0==null
if(a1)x=e
else{a0=a3.G($.nt().$1(a0),y.m)
x=a0.gv(a0)}a0=x==null
w=a0?e:x.ga9U()
if(w==null){v=d.d
if(v==null)v=d.e
w=v==null?"":v}u=new B.csC()
t=d.gAf()
v=A.a5(22)
s=A.aV(C.bg,1)
r=d.c
q=y.p
r=A.a([A.bY(new A.cj(r,76,a0?e:x.d,!1,!0,e),e,e),C.M,A.i(r,e,e,e,e,C.ca,C.a3,e)],q)
if(w.length!==0)r.push(A.i(w,e,e,e,e,C.L,C.a3,e))
if(!a0||t!=null){p=A.a([],q)
o=!a0
if(o){n=x.as
m=n===1?"evento":"eventos"
C.e.n(p,A.a([u.$2(""+n,m),D.a8f],q))}if(o)C.e.n(p,A.a([u.$2(""+x.ch,"em comum"),D.a8f],q))
if(t!=null){o=t===0
n=o?"S\xf3":"+"+A.p(t)
p.push(u.$2(n,o?"vem sozinho":"traz"))}C.e.n(r,A.a([C.ac,A.K(p,C.u,C.bT,C.l,0,e)],q))}if(!a0&&x.ay.length!==0){a0=x.ay
p=y.r
o=A.a8(a0)
n=o.c
m=A.ds(a0,0,A.en(3,"count",p),n).gA(0)
l=A.a([],q)
o=o.i("bm<1>")
k=0
for(;;){j=new A.bm(a0,0,3,o)
j.ce(a0,0,3,n)
if(!(k<j.gA(0)))break
i=new A.ba(C.t,2,C.af,-1)
j=a0[k]
l.push(new A.eK(k*22,e,e,e,e,e,A.y(e,new A.cj(j.b,28,j.c,!1,!0,e),C.r,e,e,new A.R(e,e,new A.dA(i,i,i,i),e,e,e,C.aq),e,e,e,e,e,e,e),e));++k}o=A.aG(A.bH(C.au,l,C.x,C.az,e),32,32+(m-1)*22)
n=A.ds(a0,0,A.en(2,"count",p),n)
n=new A.am(n,new B.csv(),n.$ti.i("am<b_.E,c>")).a2(0,", ")
a0=x.ch
a0=a0>2?" e mais "+(a0-2):""
C.e.n(r,A.a([C.U,C.iP,C.ac,A.K(A.a([o,C.ab,A.a1(A.i("Em comum: "+n+a0,2,e,e,e,C.L,e,e),1)],q),C.u,C.h,C.l,0,e)],q))}a0=d.f
if(d.gauJ()!=null){p=d.gauJ()
p.toString
r.push(new A.fG(p+", "+B.cZo(a0),10,e))}else r.push(new A.fG(B.cZo(a0)[0].toUpperCase()+C.f.bB(B.cZo(a0),1),10,e))
r.push(C.U)
r.push(D.caS)
r.push(C.M)
a0=A.a([],q)
for(p=f.f,h=0;h<6;++h){g=D.bB5[h]
o=p===g
n=o?$.ay:C.am
o=o?C.t:C.y
a0.push(new A.i_(A.fk(C.H,A.i(g,e,e,e,e,new A.O(!0,o,e,e,e,e,14,C.F,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e),e,C.aQ,new A.dC(n,e,e,e,C.ad),C.fx,e,38,e,C.cp,e),new B.csw(f,g),g,e))}r.push(A.es(C.bl,a0,C.r,C.br,8,8))
if(!a1)r.push(new A.h3("Ver perfil",new B.csx(a2,d),!0,e))
r.push(C.ac)
a0=f.r
a1=A.a1(new A.h3("Recusar",a0?new B.csy():new B.csz(f),!0,e),1)
r.push(A.K(A.a([a1,C.ab,A.a1(new A.h3("Aceitar",a0?new B.csA():new B.csB(f),!1,e),1)],q),C.u,C.h,C.l,0,e))
return A.y(e,A.x(r,C.E,C.h,C.l),C.r,e,e,new A.R(C.t,e,s,v,e,e,C.z),e,e,C.nv,C.ck,e,e,e)}}
var z=a.updateTypes(["B(pt)"])
B.c7W.prototype={
$0(){var x=this.a
x.z=!0
x.x.C(0,this.b.a)
x.w=null},
$S:0}
B.c7X.prototype={
$0(){return this.a.x.K(0,this.b.a)},
$S:0}
B.c7Y.prototype={
$0(){return this.a.z=!1},
$S:0}
B.c80.prototype={
$1(d){return!this.a.x.u(0,d.a)},
$S:z+0}
B.c81.prototype={
$1(d){var x=this.a,w=x.w
if(w===$)w=x.w=x.a.d
return d.a===w},
$S:z+0}
B.c82.prototype={
$0(){return A.i1(this.a,!0)},
$S:0}
B.c83.prototype={
$1(d){var x=this.a
return x.p(new B.c8_(x,d))},
$S:3}
B.c8_.prototype={
$0(){var x=this.a,w=this.b
return x.y=x.y===w?null:w},
$S:0}
B.c84.prototype={
$1(d){var x=this.c
x.toString
return this.a.KA(this.b,d,x)},
$S:10}
B.c85.prototype={
$0(){var x=this.a
return x.p(new B.c7Z(x,this.b))},
$S:0}
B.c7Z.prototype={
$0(){var x=this.a
x.w=this.b.a
x.y=null},
$S:0}
B.csC.prototype={
$2(d,e){var x=null
return A.x(A.a([A.i(d,x,x,x,x,C.a5,x,x),A.i(e,x,x,x,x,C.bo,x,x)],y.p),C.u,C.h,C.l)},
$S:105}
B.csv.prototype={
$1(d){return C.e.gJ(d.b.split(" "))},
$S:477}
B.csw.prototype={
$0(){return this.a.w.$1(this.b)},
$S:0}
B.csx.prototype={
$0(){return A.ae(this.a).ad("/u/"+A.p(this.b.b),null,y.X)},
$S:0}
B.csy.prototype={
$0(){},
$S:0}
B.csz.prototype={
$0(){return this.a.x.$1(!1)},
$S:0}
B.csA.prototype={
$0(){},
$S:0}
B.csB.prototype={
$0(){return this.a.x.$1(!0)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.a48,A.dF)
x(B.aID,A.dB)
w(A.bS,[B.c7W,B.c7X,B.c7Y,B.c82,B.c8_,B.c85,B.c7Z,B.csw,B.csx,B.csy,B.csz,B.csA,B.csB])
w(A.bx,[B.c80,B.c81,B.c83,B.c84,B.csv])
w(A.eT,[B.aLd,B.aO2])
x(B.csC,A.cJ)})()
A.bF(b.typeUniverse,JSON.parse('{"a48":{"I":[],"e":[],"f":[]},"aID":{"a2":["a48"]},"aLd":{"I":[],"e":[],"f":[]},"aO2":{"I":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{b:x("ax<t<pt>>"),m:x("ax<tJ?>"),v:x("ew"),E:x("qD"),S:x("r<pt>"),s:x("r<c>"),p:x("r<e>"),N:x("c"),O:x("de<c>"),q:x("df"),z:x("@"),r:x("v"),X:x("M?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bB5=x(["Fam\xedlia","Amigos","Trabalho","Vizinhos","Escola / Faculdade","Outro"],y.s)
D.a8f=new A.bR(22,null,null,null)
D.caS=new A.F("Quem \xe9 para voc\xeas?",null,C.L,null,null,null,null,null,null,null)})()};
(a=>{a["EUPnqND1lUsWk+DYSqzeIqoIRvE="]=a.current})($__dart_deferred_initializers__);