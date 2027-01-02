((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dJz(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
d1Z(d){var x
A:{if(C.a7e===d){x="fotografia"
break A}if(C.Hi===d){x="coment\xe1rio"
break A}if(C.Hj===d||C.rN===d){x="mensagem"
break A}x=null}return x},
wA(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wA=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a_(0,$.be(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bO(null,new B.cWa(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wA)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aVF(d,i,j),$async$wA)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aVj(d,e,g,u),$async$wA)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wA,w)},
aVF(d,e,f){return B.dLw(d,e,f)},
dLw(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aVF=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bO(null,new B.cIW(e),!1,d,!0,!1,null,o),$async$aVF)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.Q().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aF("report_content",A.R(["p_kind",B.dJz(e),"p_target",f,"p_reason",n],o,q),q),$async$aVF)
case 8:s="Obrigado. A equipa vai rever esta "+B.d1Z(e)+" em menos de 24 horas."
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
return A.m($async$aVF,w)},
VD:function VD(d,e){this.a=d
this.b=e},
cWa:function cWa(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cW7:function cW7(d){this.a=d},
cW8:function cW8(d){this.a=d},
cW9:function cW9(d){this.a=d},
cIW:function cIW(d){this.a=d},
cIV:function cIV(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[151],B)
C=c[215]
E=c[256]
F=c[160]
G=c[398]
B.VD.prototype={
J(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cWa.prototype={
$1(d){var x=this,w=null,v=A.a([A.jK(!1,w,w,w,!0,w,w,w,!0,w,C.PB,w,w,w,w,new B.cW7(d),!1,w,w,w,w,w,w,w,A.h("Denunciar "+B.d1Z(x.a),w,w,w,w,C.c7u,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jK(!1,w,w,w,!0,w,w,w,!0,w,C.aEb,w,w,w,w,new B.cW8(d),!1,w,w,w,w,w,C.caj,w,A.h("Bloquear "+x.d,w,w,w,w,D.fX,w,w),w,w,w))
v.push(A.jK(!1,w,w,w,!0,w,w,w,!0,w,C.aDN,w,w,w,w,new B.cW9(d),!1,w,w,w,w,w,w,w,D.cY,w,w,w))
return A.bG(!0,new A.N(D.cd,A.w(v,D.u,D.h,D.I),w),w,D.a_,!0)},
$S:29}
B.cW7.prototype={
$0(){return A.an(this.a,!1).an("report")},
$S:0}
B.cW8.prototype={
$0(){return A.an(this.a,!1).an("block")},
$S:0}
B.cW9.prototype={
$0(){return A.an(this.a,!1).bv()},
$S:0}
B.cIW.prototype={
$1(d){var x,w,v=null,u=A.a([new A.N(C.au3,A.h("Porque queres denunciar esta "+B.d1Z(this.a)+"?",v,v,v,v,E.aaU,v,v),v),C.bMa],y.u)
for(x=0;x<6;++x){w=C.bvq[x]
u.push(A.jK(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cIV(d,w),!1,v,v,v,v,v,v,v,A.h(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bG(!0,new A.N(D.cd,A.w(u,D.E,D.h,D.I),v),v,D.a_,!0)},
$S:29}
B.cIV.prototype={
$0(){return A.an(this.a,!1).an(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.VD,A.ft)
w(A.bE,[B.cWa,B.cIW])
w(A.bY,[B.cW7,B.cW8,B.cW9,B.cIV])})()
var y={e:A.D("cJ"),u:A.D("r<e>"),w:A.D("c"),q:A.D("dl"),b:A.D("@"),v:A.D("~")};(function constants(){var x=a.makeConstList
C.Nv=new A.X(0,0,0,2)
C.au3=new A.X(20,8,20,4)
C.PB=new A.aZ(G.vx,null,D.h8,null,null,null)
C.aDN=new A.aZ(D.ho,null,null,null,null,null)
C.aEb=new A.aZ(D.oh,null,D.y,null,null,null)
C.bTz=new A.T("offensive","Ofensivo ou \xf3dio")
C.bSy=new A.T("harassment","Ass\xe9dio ou amea\xe7as")
C.bRW=new A.T("sexual","Conte\xfado sexual")
C.bTr=new A.T("violence","Viol\xeancia")
C.bT0=new A.T("spam","Spam ou burla")
C.bSu=new A.T("other","Outro motivo")
C.bvq=x([C.bTz,C.bSy,C.bRW,C.bTr,C.bT0,C.bSu],A.D("r<+(c,c)>"))
C.atp=new A.X(20,0,20,6)
C.cge=new A.C("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.mW,null,null,null,null,null,null,null)
C.bMa=new A.N(C.atp,C.cge,null)
C.a7e=new B.VD(0,"galleryPhoto")
C.Hi=new B.VD(1,"galleryComment")
C.Hj=new B.VD(2,"groupMessage")
C.rN=new B.VD(3,"message")
C.c7u=new A.O(!0,D.h8,null,null,null,null,null,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.caj=new A.C("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["ehm+TgLy+C8IsRIh4Lyh2vex6NE="]=a.current})($__dart_deferred_initializers__);