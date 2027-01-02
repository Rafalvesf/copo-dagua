((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dUB(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
dbR(d){var x
A:{if(C.a8p===d){x="fotografia"
break A}if(C.Ir===d){x="coment\xe1rio"
break A}if(C.Is===d||C.tn===d){x="mensagem"
break A}x=null}return x},
xt(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$xt=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a1(0,$.b8(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bN(null,new B.d4C(i,f,g,u),!1,d,!0,!1,null,y.w),$async$xt)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aZ9(d,i,j),$async$xt)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aYP(d,e,g,u),$async$xt)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$xt,w)},
aZ9(d,e,f){return B.dWB(d,e,f)},
dWB(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aZ9=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bN(null,new B.cRW(e),!1,d,!0,!1,null,o),$async$aZ9)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.R().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aI("report_content",A.S(["p_kind",B.dUB(e),"p_target",f,"p_reason",n],o,q),q),$async$aZ9)
case 8:s="Obrigado. A equipa vai rever esta "+B.dbR(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.R(y.q).f.a3(A.c5(null,null,null,null,null,D.x,null,A.f(s,null,null,null,null,null,null,null),null,D.W,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aZ9,w)},
X4:function X4(d,e){this.a=d
this.b=e},
d4C:function d4C(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d4z:function d4z(d){this.a=d},
d4A:function d4A(d){this.a=d},
d4B:function d4B(d){this.a=d},
cRW:function cRW(d){this.a=d},
cRV:function cRV(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[165],B)
C=c[236]
E=c[279]
F=c[175]
G=c[428]
B.X4.prototype={
J(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.d4C.prototype={
$1(d){var x=this,w=null,v=A.a([A.jZ(!1,w,w,w,!0,w,w,w,!0,w,C.QP,w,w,w,w,new B.d4z(d),!1,w,w,w,w,w,w,w,A.f("Denunciar "+B.dbR(x.a),w,w,w,w,C.ca6,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jZ(!1,w,w,w,!0,w,w,w,!0,w,C.aFA,w,w,w,w,new B.d4A(d),!1,w,w,w,w,w,C.cd_,w,A.f("Bloquear "+x.d,w,w,w,w,D.ha,w,w),w,w,w))
v.push(A.jZ(!1,w,w,w,!0,w,w,w,!0,w,C.aFb,w,w,w,w,new B.d4B(d),!1,w,w,w,w,w,w,w,D.d6,w,w,w))
return A.bK(!0,new A.M(D.cf,A.w(v,D.t,D.h,D.I),w),w,D.a4,!0)},
$S:29}
B.d4z.prototype={
$0(){return A.ak(this.a,!1).al("report")},
$S:0}
B.d4A.prototype={
$0(){return A.ak(this.a,!1).al("block")},
$S:0}
B.d4B.prototype={
$0(){return A.ak(this.a,!1).bq()},
$S:0}
B.cRW.prototype={
$1(d){var x,w,v=null,u=A.a([new A.M(C.avp,A.f("Porque queres denunciar esta "+B.dbR(this.a)+"?",v,v,v,v,E.ac4,v,v),v),C.bO9],y.u)
for(x=0;x<6;++x){w=C.bx6[x]
u.push(A.jZ(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cRV(d,w),!1,v,v,v,v,v,v,v,A.f(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bK(!0,new A.M(D.cf,A.w(u,D.B,D.h,D.I),v),v,D.a4,!0)},
$S:29}
B.cRV.prototype={
$0(){return A.ak(this.a,!1).al(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.X4,A.fi)
w(A.bA,[B.d4C,B.cRW])
w(A.bQ,[B.d4z,B.d4A,B.d4B,B.cRV])})()
var y={e:A.B("cH"),u:A.B("r<e>"),w:A.B("c"),q:A.B("dm"),b:A.B("@"),v:A.B("~")};(function constants(){var x=a.makeConstList
C.ON=new A.Z(0,0,0,2)
C.avp=new A.Z(20,8,20,4)
C.QP=new A.b_(G.wf,null,D.hj,null,null,null)
C.aFb=new A.b_(D.hz,null,null,null,null,null)
C.aFA=new A.b_(D.oJ,null,D.y,null,null,null)
C.bVE=new A.T("offensive","Ofensivo ou \xf3dio")
C.bUB=new A.T("harassment","Ass\xe9dio ou amea\xe7as")
C.bU0=new A.T("sexual","Conte\xfado sexual")
C.bVv=new A.T("violence","Viol\xeancia")
C.bV4=new A.T("spam","Spam ou burla")
C.bUx=new A.T("other","Outro motivo")
C.bx6=x([C.bVE,C.bUB,C.bU0,C.bVv,C.bV4,C.bUx],A.B("r<+(c,c)>"))
C.auO=new A.Z(20,0,20,6)
C.cj6=new A.D("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.lI,null,null,null,null,null,null,null)
C.bO9=new A.M(C.auO,C.cj6,null)
C.a8p=new B.X4(0,"galleryPhoto")
C.Ir=new B.X4(1,"galleryComment")
C.Is=new B.X4(2,"groupMessage")
C.tn=new B.X4(3,"message")
C.ca6=new A.P(!0,D.hj,null,null,null,null,null,D.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.cd_=new A.D("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["a9KMQZS3zr49Sltky4VmbcKK5qw="]=a.current})($__dart_deferred_initializers__);