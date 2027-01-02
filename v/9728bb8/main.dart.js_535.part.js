((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
dHK(d){return new B.a6f(d,null)},
dby(d){var x,w=C.l.aO(new A.aa(Date.now(),0,!1).cc(d).a,864e8)
if(w<=0)x="pediu hoje"
else x=w===1?"pediu ontem":"pediu h\xe1 "+w+" dias"
return x},
a6f:function a6f(d,e){this.d=d
this.a=e},
aMy:function aMy(d){var _=this
_.w=$
_.x=d
_.y=null
_.z=!1
_.d=$
_.c=_.a=null},
cfI:function cfI(d,e){this.a=d
this.b=e},
cfJ:function cfJ(d,e){this.a=d
this.b=e},
cfK:function cfK(d){this.a=d},
cfN:function cfN(d){this.a=d},
cfO:function cfO(d){this.a=d},
cfP:function cfP(d){this.a=d},
cfQ:function cfQ(d){this.a=d},
cfM:function cfM(d,e){this.a=d
this.b=e},
cfR:function cfR(d,e,f){this.a=d
this.b=e
this.c=f},
cfS:function cfS(d,e){this.a=d
this.b=e},
cfL:function cfL(d,e){this.a=d
this.b=e},
aP9:function aP9(d,e,f){this.e=d
this.f=e
this.a=f},
aS8:function aS8(d,e,f,g,h,i){var _=this
_.e=d
_.f=e
_.r=f
_.w=g
_.x=h
_.a=i},
cDd:function cDd(){},
cD6:function cD6(){},
cD7:function cD7(d,e){this.a=d
this.b=e},
cD8:function cD8(d,e){this.a=d
this.b=e},
cD9:function cD9(){},
cDa:function cDa(d){this.a=d},
cDb:function cDb(){},
cDc:function cDc(d){this.a=d},
b_d(d,e,f){var x=0,w=A.n(y.H),v,u,t,s
var $async$b_d=A.j(function(g,h){if(g===1)return A.k(h,w)
for(;;)switch(x){case 0:t=$.R()
s=t.b
s===$&&A.b()
v=y.z
x=2
return A.d(s.aI("review_join_request",A.S(["p_request",d,"p_approve",e],y.N,v),v),$async$b_d)
case 2:u=h
x=e&&f!=null&&typeof u=="string"?3:4
break
case 3:x=5
return A.d(t.b.S("guests").bh(0,A.S(["group_label",f],v,v)).U("id",u),$async$b_d)
case 5:case 4:return A.l(null,w)}})
return A.m($async$b_d,w)}},D
J=c[1]
A=c[0]
C=c[2]
E=c[259]
B=a.updateHolder(c[49],B)
D=c[339]
B.a6f.prototype={
O(){return new B.aMy(A.aO(y.N))}}
B.aMy.prototype={
M5(d,e,f){return this.blN(d,e,f)},
blN(d,e,f){var x=0,w=A.n(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m
var $async$M5=A.j(function(g,h){if(g===1){u.push(h)
x=v}for(;;)switch(x){case 0:p=s.c.R(y.q).f
o=s.gP()
n=o.a1(0,$.hY().gb0(),y.E)
s.p(new B.cfI(s,d))
r=e?s.y:null
s.y=null
v=3
x=6
return A.d(B.b_d(d.a,e,r),$async$M5)
case 6:o.aj($.Sc().$1(f))
x=e?7:8
break
case 7:x=9
return A.d(J.dBP(n,f),$async$M5)
case 9:case 8:o=d.c
p.a3(A.c5(null,null,null,null,null,C.x,null,A.f(e?o+" est\xe1 na lista de convidados.":"Pedido de "+o+" recusado.",null,null,null,null,null,null,null),null,C.W,null,null,null,null,null,null,null,null,null,null))
t.push(5)
x=4
break
case 3:v=2
m=u.pop()
if(s.c!=null)s.p(new B.cfJ(s,d))
p.a3(C.e3)
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.p(new B.cfK(s))
x=t.pop()
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$M5,w)},
t(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gP(),f=g.F($.cG(),y.v).b,e=f==null,d=e?h:f.a
if(d==null)x=E.lp
else{g=g.F($.Sc().$1(d),y.b)
g=g.gu(g)
x=g==null?E.lp:g}g=J.dw(x,new B.cfN(i))
w=A.W(g,g.$ti.i("z.E"))
v=A.et(new A.a5(w,new B.cfO(i),A.a8(w).i("a5<1>")))
if(v==null)v=A.et(w)
g=A.a([],y.S)
for(u=w.length,t=v==null,s=0;s<w.length;w.length===u||(0,A.K)(w),++s){r=w[s]
q=t?h:v.a
if(r.a!==q)g.push(r)}p=e?"":A.hK(f.gcB())
e=w.length
if(e===0)e=p
else{u=e===1?"pessoa quer":"pessoas querem"
u=""+e+" "+u+" entrar no "+p
e=u}u=y.p
e=A.a([C.dM,A.w3("Pedidos para entrar",e)],u)
if(t)e.push(new A.cx("Pedidos",h,A.a([A.Um(A.a([new A.h1("Ver convidados",new B.cfP(a0),!0,h)],u),C.fX,"Respondeste a todos os pedidos. Os novos aparecem aqui.","Est\xe1 tudo tratado")],u),16,h))
else{t=v.a
t=A.a([new B.aS8(v,i.y,i.z,new B.cfQ(i),new B.cfR(i,v,d),new A.dt(t,y.O))],u)
q=g.length
if(q!==0){o=A.a([],u)
for(n=g.length,m=y.s,s=0;s<g.length;g.length===n||(0,A.K)(g),++s){r=g[s]
l=r.f
k=C.l.aO(0-l.b+1000*(Date.now()-l.a),864e8)
if(k<=0)l="pediu hoje"
else l=k===1?"pediu ontem":"pediu h\xe1 "+k+" dias"
l=A.a([l],m)
j=r.gB5()
if((j==null?0:j)>0)l.push("traz "+A.p(r.gB5()))
o.push(new A.ki(new B.aP9(r,44,h),r.c,C.e.a_(l,", "),new A.rk("Ver",new B.cfS(i,r),!1,h),!1,h,!1,h))}t.push(new A.cx("Outros pedidos ("+q+")",h,A.a([A.hg(o,0)],u),16,h))}C.e.n(e,t)}return A.cv(h,C.cD,A.jX(C.dq,40,e,h,!0,!1),!0,h)}}
B.aP9.prototype={
bb(d,e){var x,w=this.e,v=w.b
if(v==null)x=null
else{v=e.F($.pB().$1(v),y.m)
x=v.gu(v)}v=x==null?null:x.d
return new A.cn(w.c,this.f,v,!1,!0,null)}}
B.aS8.prototype={
bb(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=f.e,a0=d.b,a1=a0==null
if(a1)x=e
else{a0=a3.F($.pB().$1(a0),y.m)
x=a0.gu(a0)}a0=x==null
w=a0?e:x.gacl()
if(w==null){v=d.d
if(v==null)v=d.e
w=v==null?"":v}u=new B.cDd()
t=d.gB5()
v=A.a0(22)
s=A.aY(C.bg,C.J,1)
r=d.c
q=y.p
r=A.a([A.c7(new A.cn(r,76,a0?e:x.d,!1,!0,e),e,e),C.N,A.f(r,e,e,e,e,C.bZ,C.a5,e)],q)
if(w.length!==0)r.push(A.f(w,e,e,e,e,C.K,C.a5,e))
if(!a0||t!=null){p=A.a([],q)
o=!a0
if(o){n=x.as
m=n===1?"evento":"eventos"
C.e.n(p,A.a([u.$2(""+n,m),D.aa9],q))}if(o)C.e.n(p,A.a([u.$2(""+x.ch,"em comum"),D.aa9],q))
if(t!=null){o=t===0
n=o?"S\xf3":"+"+A.p(t)
p.push(u.$2(n,o?"vem sozinho":"traz"))}C.e.n(r,A.a([C.af,A.G(p,C.t,C.bH,C.i,0,e)],q))}if(!a0&&x.ay.length!==0){a0=x.ay
p=y.r
o=A.a8(a0)
n=o.c
m=A.cT(a0,0,A.di(3,"count",p),n).gA(0)
l=A.a([],q)
o=o.i("br<1>")
k=0
for(;;){j=new A.br(a0,0,3,o)
j.cm(a0,0,3,n)
if(!(k<j.gA(0)))break
i=new A.bf(C.u,2,C.J,-1)
j=a0[k]
l.push(new A.ep(k*22,e,e,e,e,e,A.x(e,new A.cn(j.b,28,j.c,!1,!0,e),C.n,e,e,new A.Q(e,e,new A.dR(i,i,i,i),e,e,e,C.ap),e,e,e,e,e,e,e),e));++k}o=A.az(A.bu(C.al,l,C.x,C.av,e),32,32+(m-1)*22)
n=A.cT(a0,0,A.di(2,"count",p),n)
n=new A.al(n,new B.cD6(),n.$ti.i("al<aR.E,c>")).a_(0,", ")
a0=x.ch
a0=a0>2?" e mais "+(a0-2):""
C.e.n(r,A.a([C.V,C.e_,C.af,A.G(A.a([o,C.a8,A.V(A.f("Em comum: "+n+a0,2,e,e,e,C.K,e,e),1)],q),C.t,C.h,C.i,0,e)],q))}a0=d.f
if(d.gay2()!=null){p=d.gay2()
p.toString
r.push(new A.jc(p+", "+B.dby(a0),10,e))}else r.push(new A.jc(B.dby(a0)[0].toUpperCase()+C.f.by(B.dby(a0),1),10,e))
r.push(C.V)
r.push(D.cfZ)
r.push(C.N)
a0=A.a([],q)
for(p=f.f,h=0;h<6;++h){g=D.bEa[h]
o=p===g
n=o?$.aJ:C.ah
o=o?C.u:C.y
a0.push(new A.fE(A.f1(C.E,A.f(g,e,e,e,e,new A.P(!0,o,e,e,e,e,14,C.D,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e),e,C.aM,new A.cw(n,e,e,e,C.ai),C.fT,e,38,e,C.ca,e),new B.cD7(f,g),g,e))}r.push(A.eE(C.bq,a0,C.n,C.bB,8,8))
if(!a1)r.push(new A.h1("Ver perfil",new B.cD8(a2,d),!0,e))
r.push(C.af)
a0=f.r
a1=A.V(new A.h1("Recusar",a0?new B.cD9():new B.cDa(f),!0,e),1)
r.push(A.G(A.a([a1,C.a8,A.V(new A.h1("Aceitar",a0?new B.cDb():new B.cDc(f),!1,e),1)],q),C.t,C.h,C.i,0,e))
return A.x(e,A.w(r,C.B,C.h,C.i),C.n,e,e,new A.Q(C.u,e,s,v,e,e,C.z),e,e,C.mm,C.d0,e,e,e)}}
var z=a.updateTypes(["A(pZ)"])
B.cfI.prototype={
$0(){var x=this.a
x.z=!0
x.x.C(0,this.b.a)
x.w=null},
$S:0}
B.cfJ.prototype={
$0(){return this.a.x.M(0,this.b.a)},
$S:0}
B.cfK.prototype={
$0(){return this.a.z=!1},
$S:0}
B.cfN.prototype={
$1(d){return!this.a.x.v(0,d.a)},
$S:z+0}
B.cfO.prototype={
$1(d){var x=this.a,w=x.w
if(w===$)w=x.w=x.a.d
return d.a===w},
$S:z+0}
B.cfP.prototype={
$0(){return A.hW(this.a,!0)},
$S:0}
B.cfQ.prototype={
$1(d){var x=this.a
return x.p(new B.cfM(x,d))},
$S:3}
B.cfM.prototype={
$0(){var x=this.a,w=this.b
return x.y=x.y===w?null:w},
$S:0}
B.cfR.prototype={
$1(d){var x=this.c
x.toString
return this.a.M5(this.b,d,x)},
$S:11}
B.cfS.prototype={
$0(){var x=this.a
return x.p(new B.cfL(x,this.b))},
$S:0}
B.cfL.prototype={
$0(){var x=this.a
x.w=this.b.a
x.y=null},
$S:0}
B.cDd.prototype={
$2(d,e){var x=null
return A.w(A.a([A.f(d,x,x,x,x,C.a1,x,x),A.f(e,x,x,x,x,C.bA,x,x)],y.p),C.t,C.h,C.i)},
$S:122}
B.cD6.prototype={
$1(d){return C.e.gI(d.b.split(" "))},
$S:509}
B.cD7.prototype={
$0(){return this.a.w.$1(this.b)},
$S:0}
B.cD8.prototype={
$0(){return A.ad(this.a).ah("/u/"+A.p(this.b.b),null,y.X)},
$S:0}
B.cD9.prototype={
$0(){},
$S:0}
B.cDa.prototype={
$0(){return this.a.x.$1(!1)},
$S:0}
B.cDb.prototype={
$0(){},
$S:0}
B.cDc.prototype={
$0(){return this.a.x.$1(!0)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.a6f,A.dD)
x(B.aMy,A.dx)
w(A.bQ,[B.cfI,B.cfJ,B.cfK,B.cfP,B.cfM,B.cfS,B.cfL,B.cD7,B.cD8,B.cD9,B.cDa,B.cDb,B.cDc])
w(A.bA,[B.cfN,B.cfO,B.cfQ,B.cfR,B.cD6])
w(A.eF,[B.aP9,B.aS8])
x(B.cDd,A.cs)})()
A.bz(b.typeUniverse,JSON.parse('{"a6f":{"I":[],"e":[],"h":[]},"aMy":{"Y":["a6f"]},"aP9":{"I":[],"e":[],"h":[]},"aS8":{"I":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=A.B
return{b:x("av<t<pZ>>"),m:x("av<un?>"),v:x("eQ"),E:x("pW"),S:x("r<pZ>"),s:x("r<c>"),p:x("r<e>"),N:x("c"),O:x("dt<c>"),q:x("dm"),z:x("@"),r:x("u"),X:x("O?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bEa=x(["Fam\xedlia","Amigos","Trabalho","Vizinhos","Escola / Faculdade","Outro"],y.s)
D.aa9=new A.bJ(22,null,null,null)
D.cfZ=new A.D("Quem \xe9 para voc\xeas?",null,C.K,null,null,null,null,null,null,null)})()};
(a=>{a["VA68ElnPnSH2rS3PeuZoF0lWgf4="]=a.current})($__dart_deferred_initializers__);