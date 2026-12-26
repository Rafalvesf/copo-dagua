((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dIw(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
d0Z(d){var x
A:{if(C.a78===d){x="fotografia"
break A}if(C.Hg===d){x="coment\xe1rio"
break A}if(C.Hh===d||C.rK===d){x="mensagem"
break A}x=null}return x},
wu(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wu=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a0(0,$.bd(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bN(null,new B.cVa(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wu)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aVr(d,i,j),$async$wu)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aV5(d,e,g,u),$async$wu)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wu,w)},
aVr(d,e,f){return B.dKu(d,e,f)},
dKu(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aVr=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bN(null,new B.cI2(e),!1,d,!0,!1,null,o),$async$aVr)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.Q().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aF("report_content",A.R(["p_kind",B.dIw(e),"p_target",f,"p_reason",n],o,q),q),$async$aVr)
case 8:s="Obrigado. A equipa vai rever esta "+B.d0Z(e)+" em menos de 24 horas."
u=2
x=7
break
case 5:u=4
m=t.pop()
s="N\xe3o foi poss\xedvel enviar a den\xfancia. Tenta outra vez."
x=7
break
case 4:x=2
break
case 7:if(d.e!=null)d.O(y.q).f.a3(A.c0(null,null,null,null,null,D.x,null,A.h(s,null,null,null,null,null,null,null),null,D.T,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aVr,w)},
Vz:function Vz(d,e){this.a=d
this.b=e},
cVa:function cVa(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cV7:function cV7(d){this.a=d},
cV8:function cV8(d){this.a=d},
cV9:function cV9(d){this.a=d},
cI2:function cI2(d){this.a=d},
cI1:function cI1(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[151],B)
C=c[216]
E=c[258]
F=c[160]
G=c[399]
B.Vz.prototype={
I(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cVa.prototype={
$1(d){var x=this,w=null,v=A.a([A.jJ(!1,w,w,w,!0,w,w,w,!0,w,C.Py,w,w,w,w,new B.cV7(d),!1,w,w,w,w,w,w,w,A.h("Denunciar "+B.d0Z(x.a),w,w,w,w,C.c6Z,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jJ(!1,w,w,w,!0,w,w,w,!0,w,C.aDV,w,w,w,w,new B.cV8(d),!1,w,w,w,w,w,C.c9N,w,A.h("Bloquear "+x.d,w,w,w,w,D.fX,w,w),w,w,w))
v.push(A.jJ(!1,w,w,w,!0,w,w,w,!0,w,C.aDw,w,w,w,w,new B.cV9(d),!1,w,w,w,w,w,w,w,D.cX,w,w,w))
return A.bG(!0,new A.O(D.cs,A.w(v,D.u,D.h,D.I),w),w,D.a_,!0)},
$S:30}
B.cV7.prototype={
$0(){return A.ao(this.a,!1).ao("report")},
$S:0}
B.cV8.prototype={
$0(){return A.ao(this.a,!1).ao("block")},
$S:0}
B.cV9.prototype={
$0(){return A.ao(this.a,!1).bt()},
$S:0}
B.cI2.prototype={
$1(d){var x,w,v=null,u=A.a([new A.O(C.atO,A.h("Porque queres denunciar esta "+B.d0Z(this.a)+"?",v,v,v,v,E.aaP,v,v),v),C.bLO],y.u)
for(x=0;x<6;++x){w=C.bv2[x]
u.push(A.jJ(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cI1(d,w),!1,v,v,v,v,v,v,v,A.h(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bG(!0,new A.O(D.cs,A.w(u,D.E,D.h,D.I),v),v,D.a_,!0)},
$S:30}
B.cI1.prototype={
$0(){return A.ao(this.a,!1).ao(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Vz,A.fs)
w(A.bE,[B.cVa,B.cI2])
w(A.bY,[B.cV7,B.cV8,B.cV9,B.cI1])})()
var y={e:A.C("cJ"),u:A.C("r<e>"),w:A.C("c"),q:A.C("dl"),b:A.C("@"),v:A.C("~")};(function constants(){var x=a.makeConstList
C.Ns=new A.a0(0,0,0,2)
C.atO=new A.a0(20,8,20,4)
C.Py=new A.b0(G.vx,null,D.h7,null,null,null)
C.aDw=new A.b0(D.hl,null,null,null,null,null)
C.aDV=new A.b0(D.oe,null,D.y,null,null,null)
C.bT9=new A.T("offensive","Ofensivo ou \xf3dio")
C.bSc=new A.T("harassment","Ass\xe9dio ou amea\xe7as")
C.bRz=new A.T("sexual","Conte\xfado sexual")
C.bT2=new A.T("violence","Viol\xeancia")
C.bSD=new A.T("spam","Spam ou burla")
C.bS8=new A.T("other","Outro motivo")
C.bv2=x([C.bT9,C.bSc,C.bRz,C.bT2,C.bSD,C.bS8],A.C("r<+(c,c)>"))
C.atd=new A.a0(20,0,20,6)
C.cfH=new A.D("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.lj,null,null,null,null,null,null,null)
C.bLO=new A.O(C.atd,C.cfH,null)
C.a78=new B.Vz(0,"galleryPhoto")
C.Hg=new B.Vz(1,"galleryComment")
C.Hh=new B.Vz(2,"groupMessage")
C.rK=new B.Vz(3,"message")
C.c6Z=new A.P(!0,D.h7,null,null,null,null,null,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.c9N=new A.D("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["6jPLOYNvy03dK9gTPXpGtNCtaf0="]=a.current})($__dart_deferred_initializers__);