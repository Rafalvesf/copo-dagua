((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dOf(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
d6g(d){var x
A:{if(C.a7z===d){x="fotografia"
break A}if(C.HE===d){x="coment\xe1rio"
break A}if(C.HF===d||C.t1===d){x="mensagem"
break A}x=null}return x},
wS(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wS=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a_(0,$.b8(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bK(null,new B.d_i(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wS)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aX4(d,i,j),$async$wS)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aWK(d,e,g,u),$async$wS)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wS,w)},
aX4(d,e,f){return B.dQf(d,e,f)},
dQf(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aX4=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bK(null,new B.cME(e),!1,d,!0,!1,null,o),$async$aX4)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.Q().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aG("report_content",A.S(["p_kind",B.dOf(e),"p_target",f,"p_reason",n],o,q),q),$async$aX4)
case 8:s="Obrigado. A equipa vai rever esta "+B.d6g(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.O(y.q).f.a3(A.c1(null,null,null,null,null,D.x,null,A.f(s,null,null,null,null,null,null,null),null,D.T,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aX4,w)},
We:function We(d,e){this.a=d
this.b=e},
d_i:function d_i(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d_f:function d_f(d){this.a=d},
d_g:function d_g(d){this.a=d},
d_h:function d_h(d){this.a=d},
cME:function cME(d){this.a=d},
cMD:function cMD(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[157],B)
C=c[225]
E=c[267]
F=c[167]
G=c[411]
B.We.prototype={
J(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.d_i.prototype={
$1(d){var x=this,w=null,v=A.a([A.jN(!1,w,w,w,!0,w,w,w,!0,w,C.PV,w,w,w,w,new B.d_f(d),!1,w,w,w,w,w,w,w,A.f("Denunciar "+B.d6g(x.a),w,w,w,w,C.c8G,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jN(!1,w,w,w,!0,w,w,w,!0,w,C.aEy,w,w,w,w,new B.d_g(d),!1,w,w,w,w,w,C.cbA,w,A.f("Bloquear "+x.d,w,w,w,w,D.h9,w,w),w,w,w))
v.push(A.jN(!1,w,w,w,!0,w,w,w,!0,w,C.aE8,w,w,w,w,new B.d_h(d),!1,w,w,w,w,w,w,w,D.d4,w,w,w))
return A.bL(!0,new A.N(D.cm,A.w(v,D.t,D.h,D.I),w),w,D.a3,!0)},
$S:32}
B.d_f.prototype={
$0(){return A.ao(this.a,!1).an("report")},
$S:0}
B.d_g.prototype={
$0(){return A.ao(this.a,!1).an("block")},
$S:0}
B.d_h.prototype={
$0(){return A.ao(this.a,!1).bt()},
$S:0}
B.cME.prototype={
$1(d){var x,w,v=null,u=A.a([new A.N(C.auq,A.f("Porque queres denunciar esta "+B.d6g(this.a)+"?",v,v,v,v,E.abf,v,v),v),C.bMP],y.u)
for(x=0;x<6;++x){w=C.bvX[x]
u.push(A.jN(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cMD(d,w),!1,v,v,v,v,v,v,v,A.f(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bL(!0,new A.N(D.cm,A.w(u,D.B,D.h,D.I),v),v,D.a3,!0)},
$S:32}
B.cMD.prototype={
$0(){return A.ao(this.a,!1).an(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.We,A.fs)
w(A.bA,[B.d_i,B.cME])
w(A.bQ,[B.d_f,B.d_g,B.d_h,B.cMD])})()
var y={e:A.D("cM"),u:A.D("r<e>"),w:A.D("c"),q:A.D("di"),b:A.D("@"),v:A.D("~")};(function constants(){var x=a.makeConstList
C.NV=new A.Y(0,0,0,2)
C.auq=new A.Y(20,8,20,4)
C.PV=new A.aY(G.vW,null,D.hi,null,null,null)
C.aE8=new A.aY(D.hz,null,null,null,null,null)
C.aEy=new A.aY(D.ot,null,D.y,null,null,null)
C.bUh=new A.T("offensive","Ofensivo ou \xf3dio")
C.bTe=new A.T("harassment","Ass\xe9dio ou amea\xe7as")
C.bSD=new A.T("sexual","Conte\xfado sexual")
C.bU8=new A.T("violence","Viol\xeancia")
C.bTI=new A.T("spam","Spam ou burla")
C.bTa=new A.T("other","Outro motivo")
C.bvX=x([C.bUh,C.bTe,C.bSD,C.bU8,C.bTI,C.bTa],A.D("r<+(c,c)>"))
C.atM=new A.Y(20,0,20,6)
C.chG=new A.C("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.lA,null,null,null,null,null,null,null)
C.bMP=new A.N(C.atM,C.chG,null)
C.a7z=new B.We(0,"galleryPhoto")
C.HE=new B.We(1,"galleryComment")
C.HF=new B.We(2,"groupMessage")
C.t1=new B.We(3,"message")
C.c8G=new A.O(!0,D.hi,null,null,null,null,null,D.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.cbA=new A.C("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["Yh1AopHqOI6hLJAuUFD+4Zfilto="]=a.current})($__dart_deferred_initializers__);