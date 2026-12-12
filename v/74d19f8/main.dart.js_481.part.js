((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,E,B={
dpo(){return new B.De(null)},
De:function De(d){this.a=d},
aEl:function aEl(){var _=this
_.x=_.w=null
_.d=$
_.c=_.a=null},
bNF:function bNF(){},
bNG:function bNG(){},
bNH:function bNH(d){this.a=d},
bNI:function bNI(d){this.a=d},
bNJ:function bNJ(d){this.a=d},
bNK:function bNK(){},
bNL:function bNL(d,e){this.a=d
this.b=e},
bNM:function bNM(d){this.a=d},
bNE:function bNE(d,e){this.a=d
this.b=e},
bNN:function bNN(d){this.a=d},
bND:function bND(d,e){this.a=d
this.b=e},
cHn(d,e){var x=0,w=A.n(y.f),v,u,t,s,r
var $async$cHn=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:t=$.I5()
s=y.p
r=e.a0(0,t.gb2(),s).x
if(r==null){x=1
break}x=3
return A.d(F.df3(d),$async$cHn)
case 3:u=g
if(u==null){x=1
break}e.a0(0,t.gb2(),s).LF(new G.hF("",r,u.a,u.b,!1,u.c,null,null,null,C.a9))
case 1:return A.l(v,w)}})
return A.m($async$cHn,w)}},D,F,G,H
A=c[0]
C=c[2]
E=c[79]
B=a.updateHolder(c[43],B)
D=c[222]
F=c[84]
G=c[119]
H=c[95]
B.De.prototype={
P(){return new B.aEl()}}
B.aEl.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.gS().G($.I5(),y.h).b,h=A.a8(i).i("a7<1>"),g=A.V(new A.a7(i,new B.bNF(),h),h.i("A.E"))
i=A.a8(g)
x=new A.al(g,new B.bNG(),i.i("al<1,aa>")).f5(0)
h=new A.aa(Date.now(),0,!1)
w=A.bq(A.az(h),A.ao(h),A.aw(h),0,0)
v=k.w
if(v==null)if(x.u(0,w))v=w
else{h=A.V(x,A.u(x).c)
C.e.kM(h)
h=C.e.he(h,new B.bNH(w),new B.bNI(w))
v=h}u=k.x
if(u==null)u=A.bq(A.az(v),A.ao(v),1,0,0)
i=i.i("a7<1>")
t=A.V(new A.a7(g,new B.bNJ(v),i),i.i("A.E"))
C.e.cA(t,new B.bNK())
s=["Seg","Ter","Qua","Qui","Sex","S\xe1b","Dom"][A.ej(v)-1]
i=C.j2[A.ao(v)-1]
h=y.e
r=A.a([new A.qM(new B.bNL(k,d),"Nova tarefa",j)],h)
i=H.d6U(s+", "+A.aw(v)+" de "+i.toLowerCase())
q=A.a([],h)
p=t.length
if(p===0)q.push(D.aH8)
else for(o=0;o<t.length;t.length===p||(0,A.I)(t),++o){n=t[o]
m=n.f
m.toString
m=A.h(C.f.aO(C.j.k(A.hZ(m)),2,"0")+":"+C.f.aO(C.j.k(A.hN(m)),2,"0"),j,j,j,j,C.ec,j,j)
l=n.d
l=l.length===0?j:new A.dV(l,C.d6,j)
q.push(new A.ip(new A.bR(44,j,m,j),n.c,j,l,!1,j,!1,j))}return A.cN(j,C.cR,A.nO(C.f2,40,A.a([new A.pu(r,j),D.aHG,C.bq,new E.a5f(u,v,x,new B.bNM(k),new B.bNN(k),j),i,A.eQ(q,0)],h),j,!0,!1),!0,j)}}
var z=a.updateTypes(["C(hF)","aa(hF)","v(hF,hF)"])
B.bNF.prototype={
$1(d){return d.f!=null},
$S:z+0}
B.bNG.prototype={
$1(d){var x=d.f
x.toString
return A.bq(A.az(x),A.ao(x),A.aw(x),0,0)},
$S:z+1}
B.bNH.prototype={
$1(d){return!d.ff(this.a)},
$S:120}
B.bNI.prototype={
$0(){return this.a},
$S:244}
B.bNJ.prototype={
$1(d){var x=d.f
x.toString
return A.bq(A.az(x),A.ao(x),A.aw(x),0,0).l(0,this.a)},
$S:z+0}
B.bNK.prototype={
$2(d,e){var x,w=d.f
w.toString
x=e.f
x.toString
return w.by(0,x)},
$S:z+2}
B.bNL.prototype={
$0(){return B.cHn(this.b,this.a.gS())},
$S:0}
B.bNM.prototype={
$1(d){var x=this.a
return x.p(new B.bNE(x,d))},
$S:76}
B.bNE.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.bNN.prototype={
$1(d){var x=this.a
return x.p(new B.bND(x,d))},
$S:76}
B.bND.prototype={
$0(){return this.a.x=this.b},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.De,A.dN)
x(B.aEl,A.dF)
w(A.bv,[B.bNF,B.bNG,B.bNH,B.bNJ,B.bNM,B.bNN])
w(A.bQ,[B.bNI,B.bNL,B.bNE,B.bND])
x(B.bNK,A.cL)})()
A.bC(b.typeUniverse,JSON.parse('{"De":{"H":[],"e":[],"f":[]},"aEl":{"Z":["De"]}}'))
var y={p:A.B("wZ"),h:A.B("rP"),e:A.B("r<e>"),f:A.B("~")};(function constants(){D.aH8=new A.ip(null,"Sem compromissos neste dia.",null,null,!1,null,!1,null)
D.aHG=new A.li("Calend\xe1rio","As reuni\xf5es e os prazos do vosso evento.",null)})()};
(a=>{a["28gGO7UxetWqxkMS2iUycl0gjv4="]=a.current})($__dart_deferred_initializers__);