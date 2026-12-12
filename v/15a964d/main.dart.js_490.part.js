((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dtI(d){return new B.a4o(d,null)},
cZw(d){var x,w=C.j.aL(new A.aa(Date.now(),0,!1).cd(d).a,864e8)
if(w<=0)x="pediu hoje"
else x=w===1?"pediu ontem":"pediu h\xe1 "+w+" dias"
return x},
a4o:function a4o(d,e){this.d=d
this.a=e},
aIR:function aIR(d){var _=this
_.w=$
_.x=d
_.y=null
_.z=!1
_.d=$
_.c=_.a=null},
c8f:function c8f(d,e){this.a=d
this.b=e},
c8g:function c8g(d,e){this.a=d
this.b=e},
c8h:function c8h(d){this.a=d},
c8k:function c8k(d){this.a=d},
c8l:function c8l(d){this.a=d},
c8m:function c8m(d){this.a=d},
c8n:function c8n(d){this.a=d},
c8j:function c8j(d,e){this.a=d
this.b=e},
c8o:function c8o(d,e,f){this.a=d
this.b=e
this.c=f},
c8p:function c8p(d,e){this.a=d
this.b=e},
c8i:function c8i(d,e){this.a=d
this.b=e},
aLp:function aLp(d,e,f){this.e=d
this.f=e
this.a=f},
aOg:function aOg(d,e,f,g,h,i){var _=this
_.e=d
_.f=e
_.r=f
_.w=g
_.x=h
_.a=i},
ctb:function ctb(){},
ct4:function ct4(){},
ct5:function ct5(d,e){this.a=d
this.b=e},
ct6:function ct6(d,e){this.a=d
this.b=e},
ct7:function ct7(){},
ct8:function ct8(d){this.a=d},
ct9:function ct9(){},
cta:function cta(d){this.a=d},
aVW(d,e,f){var x=0,w=A.n(y.H),v,u,t,s
var $async$aVW=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:t=$.P()
s=t.b
s===$&&A.b()
v=y.z
x=2
return A.d(s.aF("review_join_request",A.R(["p_request",d,"p_approve",e],y.N,v),v),$async$aVW)
case 2:u=h
x=e&&f!=null&&typeof u=="string"?3:4
break
case 3:x=5
return A.d(t.b.R("guests").bg(0,A.R(["group_label",f],v,v)).V("id",u),$async$aVW)
case 5:case 4:return A.l(null,w)}})
return A.m($async$aVW,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[48],B)
D=c[314]
B.a4o.prototype={
P(){return new B.aIR(A.aN(y.N))}}
B.aIR.prototype={
KH(d,e,f){return this.bg5(d,e,f)},
bg5(d,e,f){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m
var $async$KH=A.j(function(g,h){if(g===1){u.push(h)
x=v}for(;;)switch(x){case 0:p=s.c.O(y.q).f
o=s.gS()
n=o.a0(0,$.jh().gb1(),y.E)
s.p(new B.c8f(s,d))
r=e?s.y:null
s.y=null
v=3
x=6
return A.d(B.aVW(d.a,e,r),$async$KH)
case 6:o.ak($.a00().$1(f))
x=e?7:8
break
case 7:x=9
return A.d(J.dnR(n,f),$async$KH)
case 9:case 8:o=d.c
p.a4(A.c7(null,null,null,null,null,C.y,null,A.h(e?o+" est\xe1 na lista de convidados.":"Pedido de "+o+" recusado.",null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))
t.push(5)
x=4
break
case 3:v=2
m=u.pop()
if(s.c!=null)s.p(new B.c8g(s,d))
p.a4(C.dY)
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new B.c8h(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$KH,w)},
t(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gS(),f=g.F($.cp(),y.v).b,e=f==null,d=e?h:f.a
if(d==null)x=C.ob
else{g=g.F($.a00().$1(d),y.b)
g=g.gv(g)
x=g==null?C.ob:g}g=J.dP(x,new B.c8k(i))
w=A.U(g,g.$ti.i("z.E"))
v=A.f7(new A.a7(w,new B.c8l(i),A.a8(w).i("a7<1>")))
if(v==null)v=A.f7(w)
g=A.a([],y.S)
for(u=w.length,t=v==null,s=0;s<w.length;w.length===u||(0,A.I)(w),++s){r=w[s]
q=t?h:v.a
if(r.a!==q)g.push(r)}p=e?"":A.ki(f.gcz())
e=w.length
if(e===0)e=p
else{u=e===1?"pessoa quer":"pessoas querem"
u=""+e+" "+u+" entrar no "+p
e=u}u=y.p
e=A.a([C.fE,A.Ez("Pedidos para entrar",e)],u)
if(t)e.push(new A.c1("Pedidos",h,A.a([A.JR(A.a([new A.h6("Ver convidados",new B.c8m(a0),!0,h)],u),C.h2,"Respondeste a todos os pedidos. Os novos aparecem aqui.","Est\xe1 tudo tratado")],u),16,h))
else{t=v.a
t=A.a([new B.aOg(v,i.y,i.z,new B.c8n(i),new B.c8o(i,v,d),new A.di(t,y.O))],u)
q=g.length
if(q!==0){o=A.a([],u)
for(n=g.length,m=y.s,s=0;s<g.length;g.length===n||(0,A.I)(g),++s){r=g[s]
l=r.f
k=C.j.aL(0-l.b+1000*(Date.now()-l.a),864e8)
if(k<=0)l="pediu hoje"
else l=k===1?"pediu ontem":"pediu h\xe1 "+k+" dias"
l=A.a([l],m)
j=r.gAn()
if((j==null?0:j)>0)l.push("traz "+A.p(r.gAn()))
o.push(new A.il(new B.aLp(r,44,h),r.c,C.e.a1(l,", "),new A.ma("Ver",new B.c8p(i,r),!1,h),!1,h,!1,h))}t.push(new A.c1("Outros pedidos ("+q+")",h,A.a([A.eR(o,0)],u),16,h))}C.e.n(e,t)}return A.cO(h,C.cS,A.nQ(C.f_,40,e,h,!0,!1),!0,h)}}
B.aLp.prototype={
b7(d,e){var x,w=this.e,v=w.b
if(v==null)x=null
else{v=e.F($.nv().$1(v),y.m)
x=v.gv(v)}v=x==null?null:x.d
return new A.cg(w.c,this.f,v,!1,!0,null)}}
B.aOg.prototype={
b7(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.e,a0=d.b,a1=a0==null
if(a1)x=e
else{a0=a3.F($.nv().$1(a0),y.m)
x=a0.gv(a0)}a0=x==null
w=a0?e:x.gXB()
if(w==null){v=d.d
if(v==null)v=d.e
w=v==null?"":v}u=new B.ctb()
t=d.gAn()
v=A.a3(22)
s=A.aW(C.bb,1)
r=d.c
q=y.p
r=A.a([A.bZ(new A.cg(r,76,a0?e:x.d,!1,!0,e),e,e),C.M,A.h(r,e,e,e,e,C.cb,C.a3,e)],q)
if(w.length!==0)r.push(A.h(w,e,e,e,e,C.L,C.a3,e))
if(!a0||t!=null){p=A.a([],q)
o=!a0
if(o){n=x.as
m=n===1?"evento":"eventos"
C.e.n(p,A.a([u.$2(""+n,m),D.a8s],q))}if(o)C.e.n(p,A.a([u.$2(""+x.ch,"em comum"),D.a8s],q))
if(t!=null){o=t===0
n=o?"S\xf3":"+"+A.p(t)
p.push(u.$2(n,o?"vem sozinho":"traz"))}C.e.n(r,A.a([C.ad,A.N(p,C.u,C.bS,C.l,0,e)],q))}if(!a0&&x.ay.length!==0){a0=x.ay
p=y.r
o=A.a8(a0)
n=o.c
m=A.dv(a0,0,A.eu(3,"count",p),n).gA(0)
l=A.a([],q)
o=o.i("bn<1>")
k=0
for(;;){j=new A.bn(a0,0,3,o)
j.cf(a0,0,3,n)
if(!(k<j.gA(0)))break
i=new A.b9(C.t,2,C.ae,-1)
j=a0[k]
l.push(new A.eV(k*22,e,e,e,e,e,A.A(e,new A.cg(j.b,28,j.c,!1,!0,e),C.r,e,e,new A.Q(e,e,new A.dM(i,i,i,i),e,e,e,C.ap),e,e,e,e,e,e,e),e));++k}o=A.aG(new A.bA(C.av,e,C.aD,C.y,l,e),32,32+(m-1)*22)
n=A.dv(a0,0,A.eu(2,"count",p),n)
n=new A.ak(n,new B.ct4(),n.$ti.i("ak<aY.E,c>")).a1(0,", ")
a0=x.ch
a0=a0>2?" e mais "+(a0-2):""
C.e.n(r,A.a([C.S,C.iJ,C.ad,A.N(A.a([o,C.a9,A.a4(A.h("Em comum: "+n+a0,2,e,e,e,C.L,e,e),1)],q),C.u,C.h,C.l,0,e)],q))}a0=d.f
if(d.gauX()!=null){p=d.gauX()
p.toString
r.push(new A.fK(p+", "+B.cZw(a0),10,e))}else r.push(new A.fK(B.cZw(a0)[0].toUpperCase()+C.f.bC(B.cZw(a0),1),10,e))
r.push(C.S)
r.push(D.cb6)
r.push(C.M)
a0=A.a([],q)
for(p=f.f,h=0;h<6;++h){g=D.bBo[h]
o=p===g
n=o?$.ax:C.aq
o=o?C.t:C.x
a0.push(new A.iF(A.fv(C.J,A.h(g,e,e,e,e,new A.O(!0,o,e,e,e,e,14,C.F,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e),e,C.aM,new A.dO(n,e,e,e,C.aa),C.fy,e,38,e,C.cF,e),new B.ct5(f,g),g,e))}r.push(A.em(C.bl,a0,C.r,C.bq,8,8))
if(!a1)r.push(new A.h6("Ver perfil",new B.ct6(a2,d),!0,e))
r.push(C.ad)
a0=f.r
a1=A.a4(new A.h6("Recusar",a0?new B.ct7():new B.ct8(f),!0,e),1)
r.push(A.N(A.a([a1,C.a9,A.a4(new A.h6("Aceitar",a0?new B.ct9():new B.cta(f),!1,e),1)],q),C.u,C.h,C.l,0,e))
return A.A(e,A.x(r,C.E,C.h,C.l),C.r,e,e,new A.Q(C.t,e,s,v,e,e,C.z),e,e,C.nn,C.cn,e,e,e)}}
var z=a.updateTypes([])
B.c8f.prototype={
$0(){var x=this.a
x.z=!0
x.x.B(0,this.b.a)
x.w=null},
$S:0}
B.c8g.prototype={
$0(){return this.a.x.K(0,this.b.a)},
$S:0}
B.c8h.prototype={
$0(){return this.a.z=!1},
$S:0}
B.c8k.prototype={
$1(d){return!this.a.x.u(0,d.a)},
$S:526}
B.c8l.prototype={
$1(d){var x=this.a,w=x.w
if(w===$)w=x.w=x.a.d
return d.a===w},
$S:526}
B.c8m.prototype={
$0(){return A.iK(this.a,!0)},
$S:0}
B.c8n.prototype={
$1(d){var x=this.a
return x.p(new B.c8j(x,d))},
$S:3}
B.c8j.prototype={
$0(){var x=this.a,w=this.b
return x.y=x.y===w?null:w},
$S:0}
B.c8o.prototype={
$1(d){var x=this.c
x.toString
return this.a.KH(this.b,d,x)},
$S:10}
B.c8p.prototype={
$0(){var x=this.a
return x.p(new B.c8i(x,this.b))},
$S:0}
B.c8i.prototype={
$0(){var x=this.a
x.w=this.b.a
x.y=null},
$S:0}
B.ctb.prototype={
$2(d,e){var x=null
return A.x(A.a([A.h(d,x,x,x,x,C.ab,x,x),A.h(e,x,x,x,x,C.bk,x,x)],y.p),C.u,C.h,C.l)},
$S:190}
B.ct4.prototype={
$1(d){return C.e.gJ(d.b.split(" "))},
$S:503}
B.ct5.prototype={
$0(){return this.a.w.$1(this.b)},
$S:0}
B.ct6.prototype={
$0(){return A.ae(this.a).ag("/u/"+A.p(this.b.b),null,y.X)},
$S:0}
B.ct7.prototype={
$0(){},
$S:0}
B.ct8.prototype={
$0(){return this.a.x.$1(!1)},
$S:0}
B.ct9.prototype={
$0(){},
$S:0}
B.cta.prototype={
$0(){return this.a.x.$1(!0)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.a4o,A.dD)
x(B.aIR,A.dz)
w(A.bX,[B.c8f,B.c8g,B.c8h,B.c8m,B.c8j,B.c8p,B.c8i,B.ct5,B.ct6,B.ct7,B.ct8,B.ct9,B.cta])
w(A.bC,[B.c8k,B.c8l,B.c8n,B.c8o,B.ct4])
w(A.eD,[B.aLp,B.aOg])
x(B.ctb,A.cM)})()
A.bE(b.typeUniverse,JSON.parse('{"a4o":{"G":[],"e":[],"f":[]},"aIR":{"a0":["a4o"]},"aLp":{"G":[],"e":[],"f":[]},"aOg":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=A.C
return{b:x("ay<t<pu>>"),m:x("ay<tL?>"),v:x("ex"),E:x("qH"),S:x("r<pu>"),s:x("r<c>"),p:x("r<e>"),N:x("c"),O:x("di<c>"),q:x("dq"),z:x("@"),r:x("v"),X:x("M?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bBo=x(["Fam\xedlia","Amigos","Trabalho","Vizinhos","Escola / Faculdade","Outro"],y.s)
D.a8s=new A.bO(22,null,null,null)
D.cb6=new A.F("Quem \xe9 para voc\xeas?",null,C.L,null,null,null,null,null,null,null)})()};
(a=>{a["YYM3bIwNSbqhjgTegwL7VYeRYwE="]=a.current})($__dart_deferred_initializers__);