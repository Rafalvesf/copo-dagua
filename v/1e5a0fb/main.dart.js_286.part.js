((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dJy(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
d20(d){var x
A:{if(C.a7e===d){x="fotografia"
break A}if(C.Hi===d){x="coment\xe1rio"
break A}if(C.Hj===d||C.rN===d){x="mensagem"
break A}x=null}return x},
wA(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wA=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a0(0,$.be(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bO(null,new B.cWb(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wA)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aVH(d,i,j),$async$wA)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aVl(d,e,g,u),$async$wA)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wA,w)},
aVH(d,e,f){return B.dLv(d,e,f)},
dLv(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aVH=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bO(null,new B.cIX(e),!1,d,!0,!1,null,o),$async$aVH)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.Q().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aF("report_content",A.R(["p_kind",B.dJy(e),"p_target",f,"p_reason",n],o,q),q),$async$aVH)
case 8:s="Obrigado. A equipa vai rever esta "+B.d20(e)+" em menos de 24 horas."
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
return A.m($async$aVH,w)},
VB:function VB(d,e){this.a=d
this.b=e},
cWb:function cWb(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cW8:function cW8(d){this.a=d},
cW9:function cW9(d){this.a=d},
cWa:function cWa(d){this.a=d},
cIX:function cIX(d){this.a=d},
cIW:function cIW(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[151],B)
C=c[215]
E=c[256]
F=c[160]
G=c[397]
B.VB.prototype={
J(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cWb.prototype={
$1(d){var x=this,w=null,v=A.a([A.jK(!1,w,w,w,!0,w,w,w,!0,w,C.PA,w,w,w,w,new B.cW8(d),!1,w,w,w,w,w,w,w,A.h("Denunciar "+B.d20(x.a),w,w,w,w,C.c7s,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jK(!1,w,w,w,!0,w,w,w,!0,w,C.aEa,w,w,w,w,new B.cW9(d),!1,w,w,w,w,w,C.cah,w,A.h("Bloquear "+x.d,w,w,w,w,D.fW,w,w),w,w,w))
v.push(A.jK(!1,w,w,w,!0,w,w,w,!0,w,C.aDM,w,w,w,w,new B.cWa(d),!1,w,w,w,w,w,w,w,D.cY,w,w,w))
return A.bG(!0,new A.O(D.ck,A.w(v,D.u,D.h,D.I),w),w,D.a_,!0)},
$S:30}
B.cW8.prototype={
$0(){return A.an(this.a,!1).an("report")},
$S:0}
B.cW9.prototype={
$0(){return A.an(this.a,!1).an("block")},
$S:0}
B.cWa.prototype={
$0(){return A.an(this.a,!1).bv()},
$S:0}
B.cIX.prototype={
$1(d){var x,w,v=null,u=A.a([new A.O(C.au2,A.h("Porque queres denunciar esta "+B.d20(this.a)+"?",v,v,v,v,E.aaU,v,v),v),C.bM7],y.u)
for(x=0;x<6;++x){w=C.bvo[x]
u.push(A.jK(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cIW(d,w),!1,v,v,v,v,v,v,v,A.h(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bG(!0,new A.O(D.ck,A.w(u,D.E,D.h,D.I),v),v,D.a_,!0)},
$S:30}
B.cIW.prototype={
$0(){return A.an(this.a,!1).an(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.VB,A.ft)
w(A.bF,[B.cWb,B.cIX])
w(A.bY,[B.cW8,B.cW9,B.cWa,B.cIW])})()
var y={e:A.D("cJ"),u:A.D("r<e>"),w:A.D("c"),q:A.D("dl"),b:A.D("@"),v:A.D("~")};(function constants(){var x=a.makeConstList
C.Nv=new A.Y(0,0,0,2)
C.au2=new A.Y(20,8,20,4)
C.PA=new A.b0(G.vy,null,D.h7,null,null,null)
C.aDM=new A.b0(D.hn,null,null,null,null,null)
C.aEa=new A.b0(D.oi,null,D.y,null,null,null)
C.bTw=new A.T("offensive","Ofensivo ou \xf3dio")
C.bSv=new A.T("harassment","Ass\xe9dio ou amea\xe7as")
C.bRT=new A.T("sexual","Conte\xfado sexual")
C.bTo=new A.T("violence","Viol\xeancia")
C.bSY=new A.T("spam","Spam ou burla")
C.bSr=new A.T("other","Outro motivo")
C.bvo=x([C.bTw,C.bSv,C.bRT,C.bTo,C.bSY,C.bSr],A.D("r<+(c,c)>"))
C.ato=new A.Y(20,0,20,6)
C.cgc=new A.C("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.mX,null,null,null,null,null,null,null)
C.bM7=new A.O(C.ato,C.cgc,null)
C.a7e=new B.VB(0,"galleryPhoto")
C.Hi=new B.VB(1,"galleryComment")
C.Hj=new B.VB(2,"groupMessage")
C.rN=new B.VB(3,"message")
C.c7s=new A.N(!0,D.h7,null,null,null,null,null,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.cah=new A.C("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["/Qq0M+ztcAWqLvqTcZ776Ci+A3Q="]=a.current})($__dart_deferred_initializers__);