((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dIh(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
d0H(d){var x
A:{if(C.a6Z===d){x="fotografia"
break A}if(C.H6===d){x="coment\xe1rio"
break A}if(C.H7===d||C.rB===d){x="mensagem"
break A}x=null}return x},
wA(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wA=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.Z(0,$.bd(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bM(null,new B.cUX(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wA)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aVj(d,i,j),$async$wA)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aV0(d,e,g,u),$async$wA)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wA,w)},
aVj(d,e,f){return B.dKf(d,e,f)},
dKf(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aVj=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bM(null,new B.cHQ(e),!1,d,!0,!1,null,o),$async$aVj)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.Q().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aE("report_content",A.R(["p_kind",B.dIh(e),"p_target",f,"p_reason",n],o,q),q),$async$aVj)
case 8:s="Obrigado. A equipa vai rever esta "+B.d0H(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.O(y.q).f.a3(A.c0(null,null,null,null,null,D.x,null,A.h(s,null,null,null,null,null,null,null),null,D.S,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aVj,w)},
Vu:function Vu(d,e){this.a=d
this.b=e},
cUX:function cUX(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cUU:function cUU(d){this.a=d},
cUV:function cUV(d){this.a=d},
cUW:function cUW(d){this.a=d},
cHQ:function cHQ(d){this.a=d},
cHP:function cHP(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[155],B)
C=c[232]
E=c[269]
F=c[163]
G=c[410]
B.Vu.prototype={
I(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cUX.prototype={
$1(d){var x=this,w=null,v=A.a([A.jp(!1,w,w,w,!0,w,w,w,!0,w,C.Pn,w,w,w,w,new B.cUU(d),!1,w,w,w,w,w,w,w,A.h("Denunciar "+B.d0H(x.a),w,w,w,w,C.c6l,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jp(!1,w,w,w,!0,w,w,w,!0,w,C.aDy,w,w,w,w,new B.cUV(d),!1,w,w,w,w,w,C.c98,w,A.h("Bloquear "+x.d,w,w,w,w,D.fY,w,w),w,w,w))
v.push(A.jp(!1,w,w,w,!0,w,w,w,!0,w,C.aD9,w,w,w,w,new B.cUW(d),!1,w,w,w,w,w,w,w,D.cV,w,w,w))
return A.bG(!0,new A.O(D.cr,A.w(v,D.u,D.h,D.I),w),w,D.Y,!0)},
$S:29}
B.cUU.prototype={
$0(){return A.ao(this.a,!1).an("report")},
$S:0}
B.cUV.prototype={
$0(){return A.ao(this.a,!1).an("block")},
$S:0}
B.cUW.prototype={
$0(){return A.ao(this.a,!1).bq()},
$S:0}
B.cHQ.prototype={
$1(d){var x,w,v=null,u=A.a([new A.O(C.ats,A.h("Porque queres denunciar esta "+B.d0H(this.a)+"?",v,v,v,v,E.aaA,v,v),v),C.bLt],y.u)
for(x=0;x<6;++x){w=C.buF[x]
u.push(A.jp(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cHP(d,w),!1,v,v,v,v,v,v,v,A.h(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bG(!0,new A.O(D.cr,A.w(u,D.E,D.h,D.I),v),v,D.Y,!0)},
$S:29}
B.cHP.prototype={
$0(){return A.ao(this.a,!1).an(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Vu,A.fk)
w(A.bu,[B.cUX,B.cHQ])
w(A.bS,[B.cUU,B.cUV,B.cUW,B.cHP])})()
var y={e:A.B("cI"),u:A.B("r<e>"),w:A.B("c"),q:A.B("df"),b:A.B("@"),v:A.B("~")};(function constants(){var x=a.makeConstList
C.Nh=new A.a_(0,0,0,2)
C.ats=new A.a_(20,8,20,4)
C.Pn=new A.b0(G.vx,null,D.h5,null,null,null)
C.aD9=new A.b0(D.hh,null,null,null,null,null)
C.aDy=new A.b0(D.o7,null,D.y,null,null,null)
C.bSD=new A.V("offensive","Ofensivo ou \xf3dio")
C.bRL=new A.V("harassment","Ass\xe9dio ou amea\xe7as")
C.bR9=new A.V("sexual","Conte\xfado sexual")
C.bSw=new A.V("violence","Viol\xeancia")
C.bS7=new A.V("spam","Spam ou burla")
C.bRH=new A.V("other","Outro motivo")
C.buF=x([C.bSD,C.bRL,C.bR9,C.bSw,C.bS7,C.bRH],A.B("r<+(c,c)>"))
C.asS=new A.a_(20,0,20,6)
C.ceX=new A.E("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.ld,null,null,null,null,null,null,null)
C.bLt=new A.O(C.asS,C.ceX,null)
C.a6Z=new B.Vu(0,"galleryPhoto")
C.H6=new B.Vu(1,"galleryComment")
C.H7=new B.Vu(2,"groupMessage")
C.rB=new B.Vu(3,"message")
C.c6l=new A.P(!0,D.h5,null,null,null,null,null,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.c98=new A.E("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["MvRXZxSF7lCJJZ9HJ05g4hBbSZs="]=a.current})($__dart_deferred_initializers__);