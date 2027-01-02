((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dJm(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
d1K(d){var x
A:{if(C.a7d===d){x="fotografia"
break A}if(C.Hk===d){x="coment\xe1rio"
break A}if(C.Hl===d||C.rL===d){x="mensagem"
break A}x=null}return x},
wz(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wz=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a_(0,$.be(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bO(null,new B.cVW(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wz)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aVB(d,i,j),$async$wz)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aVf(d,e,g,u),$async$wz)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wz,w)},
aVB(d,e,f){return B.dLj(d,e,f)},
dLj(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aVB=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bO(null,new B.cII(e),!1,d,!0,!1,null,o),$async$aVB)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.Q().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aF("report_content",A.R(["p_kind",B.dJm(e),"p_target",f,"p_reason",n],o,q),q),$async$aVB)
case 8:s="Obrigado. A equipa vai rever esta "+B.d1K(e)+" em menos de 24 horas."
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
return A.m($async$aVB,w)},
VE:function VE(d,e){this.a=d
this.b=e},
cVW:function cVW(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cVT:function cVT(d){this.a=d},
cVU:function cVU(d){this.a=d},
cVV:function cVV(d){this.a=d},
cII:function cII(d){this.a=d},
cIH:function cIH(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[150],B)
C=c[215]
E=c[256]
F=c[159]
G=c[398]
B.VE.prototype={
J(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cVW.prototype={
$1(d){var x=this,w=null,v=A.a([A.jK(!1,w,w,w,!0,w,w,w,!0,w,C.PB,w,w,w,w,new B.cVT(d),!1,w,w,w,w,w,w,w,A.h("Denunciar "+B.d1K(x.a),w,w,w,w,C.c7p,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jK(!1,w,w,w,!0,w,w,w,!0,w,C.aE8,w,w,w,w,new B.cVU(d),!1,w,w,w,w,w,C.cae,w,A.h("Bloquear "+x.d,w,w,w,w,D.fY,w,w),w,w,w))
v.push(A.jK(!1,w,w,w,!0,w,w,w,!0,w,C.aDK,w,w,w,w,new B.cVV(d),!1,w,w,w,w,w,w,w,D.cY,w,w,w))
return A.bG(!0,new A.N(D.cd,A.w(v,D.u,D.h,D.I),w),w,D.Z,!0)},
$S:29}
B.cVT.prototype={
$0(){return A.an(this.a,!1).an("report")},
$S:0}
B.cVU.prototype={
$0(){return A.an(this.a,!1).an("block")},
$S:0}
B.cVV.prototype={
$0(){return A.an(this.a,!1).bv()},
$S:0}
B.cII.prototype={
$1(d){var x,w,v=null,u=A.a([new A.N(C.au0,A.h("Porque queres denunciar esta "+B.d1K(this.a)+"?",v,v,v,v,E.aaT,v,v),v),C.bM6],y.u)
for(x=0;x<6;++x){w=C.bvm[x]
u.push(A.jK(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cIH(d,w),!1,v,v,v,v,v,v,v,A.h(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bG(!0,new A.N(D.cd,A.w(u,D.E,D.h,D.I),v),v,D.Z,!0)},
$S:29}
B.cIH.prototype={
$0(){return A.an(this.a,!1).an(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.VE,A.ft)
w(A.bE,[B.cVW,B.cII])
w(A.bY,[B.cVT,B.cVU,B.cVV,B.cIH])})()
var y={e:A.D("cJ"),u:A.D("r<e>"),w:A.D("c"),q:A.D("dl"),b:A.D("@"),v:A.D("~")};(function constants(){var x=a.makeConstList
C.Nw=new A.X(0,0,0,2)
C.au0=new A.X(20,8,20,4)
C.PB=new A.b0(G.vx,null,D.h8,null,null,null)
C.aDK=new A.b0(D.hn,null,null,null,null,null)
C.aE8=new A.b0(D.og,null,D.y,null,null,null)
C.bTw=new A.T("offensive","Ofensivo ou \xf3dio")
C.bSv=new A.T("harassment","Ass\xe9dio ou amea\xe7as")
C.bRS=new A.T("sexual","Conte\xfado sexual")
C.bTo=new A.T("violence","Viol\xeancia")
C.bSY=new A.T("spam","Spam ou burla")
C.bSr=new A.T("other","Outro motivo")
C.bvm=x([C.bTw,C.bSv,C.bRS,C.bTo,C.bSY,C.bSr],A.D("r<+(c,c)>"))
C.atm=new A.X(20,0,20,6)
C.cg9=new A.C("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.lm,null,null,null,null,null,null,null)
C.bM6=new A.N(C.atm,C.cg9,null)
C.a7d=new B.VE(0,"galleryPhoto")
C.Hk=new B.VE(1,"galleryComment")
C.Hl=new B.VE(2,"groupMessage")
C.rL=new B.VE(3,"message")
C.c7p=new A.O(!0,D.h8,null,null,null,null,null,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.cae=new A.C("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["REB14GOf+/cjPRBHgCTH6+jfJqI="]=a.current})($__dart_deferred_initializers__);