((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dJk(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
d1L(d){var x
A:{if(C.a7d===d){x="fotografia"
break A}if(C.Hd===d){x="coment\xe1rio"
break A}if(C.He===d||C.rK===d){x="mensagem"
break A}x=null}return x},
wB(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wB=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.Z(0,$.be(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bO(null,new B.cW_(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wB)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aVG(d,i,j),$async$wB)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aVm(d,e,g,u),$async$wB)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wB,w)},
aVG(d,e,f){return B.dLi(d,e,f)},
dLi(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aVG=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bO(null,new B.cIR(e),!1,d,!0,!1,null,o),$async$aVG)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.Q().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aG("report_content",A.R(["p_kind",B.dJk(e),"p_target",f,"p_reason",n],o,q),q),$async$aVG)
case 8:s="Obrigado. A equipa vai rever esta "+B.d1L(e)+" em menos de 24 horas."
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
return A.m($async$aVG,w)},
VB:function VB(d,e){this.a=d
this.b=e},
cW_:function cW_(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cVX:function cVX(d){this.a=d},
cVY:function cVY(d){this.a=d},
cVZ:function cVZ(d){this.a=d},
cIR:function cIR(d){this.a=d},
cIQ:function cIQ(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[155],B)
C=c[230]
E=c[268]
F=c[163]
G=c[409]
B.VB.prototype={
I(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cW_.prototype={
$1(d){var x=this,w=null,v=A.a([A.jq(!1,w,w,w,!0,w,w,w,!0,w,C.PA,w,w,w,w,new B.cVX(d),!1,w,w,w,w,w,w,w,A.h("Denunciar "+B.d1L(x.a),w,w,w,w,C.c7d,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jq(!1,w,w,w,!0,w,w,w,!0,w,C.aDX,w,w,w,w,new B.cVY(d),!1,w,w,w,w,w,C.ca2,w,A.h("Bloquear "+x.d,w,w,w,w,D.fw,w,w),w,w,w))
v.push(A.jq(!1,w,w,w,!0,w,w,w,!0,w,C.aDy,w,w,w,w,new B.cVZ(d),!1,w,w,w,w,w,w,w,D.cY,w,w,w))
return A.bG(!0,new A.O(D.cn,A.w(v,D.u,D.h,D.I),w),w,D.Z,!0)},
$S:29}
B.cVX.prototype={
$0(){return A.ao(this.a,!1).ap("report")},
$S:0}
B.cVY.prototype={
$0(){return A.ao(this.a,!1).ap("block")},
$S:0}
B.cVZ.prototype={
$0(){return A.ao(this.a,!1).br()},
$S:0}
B.cIR.prototype={
$1(d){var x,w,v=null,u=A.a([new A.O(C.atO,A.h("Porque queres denunciar esta "+B.d1L(this.a)+"?",v,v,v,v,E.aaR,v,v),v),C.bM_],y.u)
for(x=0;x<6;++x){w=C.bv9[x]
u.push(A.jq(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cIQ(d,w),!1,v,v,v,v,v,v,v,A.h(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bG(!0,new A.O(D.cn,A.w(u,D.E,D.h,D.I),v),v,D.Z,!0)},
$S:29}
B.cIQ.prototype={
$0(){return A.ao(this.a,!1).ap(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.VB,A.fm)
w(A.by,[B.cW_,B.cIR])
w(A.bS,[B.cVX,B.cVY,B.cVZ,B.cIQ])})()
var y={e:A.C("cL"),u:A.C("r<e>"),w:A.C("c"),q:A.C("dg"),b:A.C("@"),v:A.C("~")};(function constants(){var x=a.makeConstList
C.Nt=new A.a0(0,0,0,2)
C.atO=new A.a0(20,8,20,4)
C.PA=new A.b1(G.vz,null,D.h7,null,null,null)
C.aDy=new A.b1(D.hk,null,null,null,null,null)
C.aDX=new A.b1(D.oc,null,D.y,null,null,null)
C.bTl=new A.U("offensive","Ofensivo ou \xf3dio")
C.bSo=new A.U("harassment","Ass\xe9dio ou amea\xe7as")
C.bRL=new A.U("sexual","Conte\xfado sexual")
C.bTe=new A.U("violence","Viol\xeancia")
C.bSP=new A.U("spam","Spam ou burla")
C.bSk=new A.U("other","Outro motivo")
C.bv9=x([C.bTl,C.bSo,C.bRL,C.bTe,C.bSP,C.bSk],A.C("r<+(c,c)>"))
C.atd=new A.a0(20,0,20,6)
C.cfU=new A.E("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.lg,null,null,null,null,null,null,null)
C.bM_=new A.O(C.atd,C.cfU,null)
C.a7d=new B.VB(0,"galleryPhoto")
C.Hd=new B.VB(1,"galleryComment")
C.He=new B.VB(2,"groupMessage")
C.rK=new B.VB(3,"message")
C.c7d=new A.P(!0,D.h7,null,null,null,null,null,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ca2=new A.E("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["rpZbTpLzordKHsO+KmmMvO2p9v8="]=a.current})($__dart_deferred_initializers__);