((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dGF(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
d_d(d){var x
A:{if(C.a6Q===d){x="fotografia"
break A}if(C.H6===d){x="coment\xe1rio"
break A}if(C.H7===d||C.rv===d){x="mensagem"
break A}x=null}return x},
wx(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wx=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a0(0,$.bc(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bP(null,new B.cTq(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wx)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aVd(d,i,j),$async$wx)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aUW(d,e,g,u),$async$wx)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wx,w)},
aVd(d,e,f){return B.dID(d,e,f)},
dID(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aVd=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bP(null,new B.cGw(e),!1,d,!0,!1,null,o),$async$aVd)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.P().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aF("report_content",A.S(["p_kind",B.dGF(e),"p_target",f,"p_reason",n],o,q),q),$async$aVd)
case 8:s="Obrigado. A equipa vai rever esta "+B.d_d(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.O(y.q).f.a4(A.c7(null,null,null,null,null,D.x,null,A.h(s,null,null,null,null,null,null,null),null,D.U,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aVd,w)},
Vv:function Vv(d,e){this.a=d
this.b=e},
cTq:function cTq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cTn:function cTn(d){this.a=d},
cTo:function cTo(d){this.a=d},
cTp:function cTp(d){this.a=d},
cGw:function cGw(d){this.a=d},
cGv:function cGv(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[157],B)
C=c[238]
E=c[278]
F=c[165]
G=c[419]
B.Vv.prototype={
I(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cTq.prototype={
$1(d){var x=this,w=null,v=A.a([A.jp(!1,w,w,w,!0,w,w,w,!0,w,C.Pc,w,w,w,w,new B.cTn(d),!1,w,w,w,w,w,w,w,A.h("Denunciar "+B.d_d(x.a),w,w,w,w,C.c5U,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jp(!1,w,w,w,!0,w,w,w,!0,w,C.aDL,w,w,w,w,new B.cTo(d),!1,w,w,w,w,w,C.c8H,w,A.h("Bloquear "+x.d,w,w,w,w,D.hr,w,w),w,w,w))
v.push(A.jp(!1,w,w,w,!0,w,w,w,!0,w,C.aDn,w,w,w,w,new B.cTp(d),!1,w,w,w,w,w,w,w,D.d0,w,w,w))
return A.bF(!0,new A.Q(D.cm,A.w(v,D.u,D.h,D.J),w),w,D.Z,!0)},
$S:31}
B.cTn.prototype={
$0(){return A.ap(this.a,!1).ao("report")},
$S:0}
B.cTo.prototype={
$0(){return A.ap(this.a,!1).ao("block")},
$S:0}
B.cTp.prototype={
$0(){return A.ap(this.a,!1).bz()},
$S:0}
B.cGw.prototype={
$1(d){var x,w,v=null,u=A.a([new A.Q(C.atE,A.h("Porque queres denunciar esta "+B.d_d(this.a)+"?",v,v,v,v,E.aas,v,v),v),C.bLA],y.u)
for(x=0;x<6;++x){w=C.buV[x]
u.push(A.jp(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cGv(d,w),!1,v,v,v,v,v,v,v,A.h(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bF(!0,new A.Q(D.cm,A.w(u,D.E,D.h,D.J),v),v,D.Z,!0)},
$S:31}
B.cGv.prototype={
$0(){return A.ap(this.a,!1).ao(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Vv,A.fm)
w(A.bv,[B.cTq,B.cGw])
w(A.bQ,[B.cTn,B.cTo,B.cTp,B.cGv])})()
var y={e:A.B("cH"),u:A.B("r<e>"),w:A.B("c"),q:A.B("dr"),b:A.B("@"),v:A.B("~")};(function constants(){var x=a.makeConstList
C.N7=new A.a1(0,0,0,2)
C.atE=new A.a1(20,8,20,4)
C.Pc=new A.b3(G.vr,null,D.fY,null,null,null)
C.aDn=new A.b3(D.hf,null,null,null,null,null)
C.aDL=new A.b3(D.nY,null,D.y,null,null,null)
C.bSs=new A.Y("offensive","Ofensivo ou \xf3dio")
C.bRD=new A.Y("harassment","Ass\xe9dio ou amea\xe7as")
C.bRa=new A.Y("sexual","Conte\xfado sexual")
C.bSl=new A.Y("violence","Viol\xeancia")
C.bS_=new A.Y("spam","Spam ou burla")
C.bRC=new A.Y("other","Outro motivo")
C.buV=x([C.bSs,C.bRD,C.bRa,C.bSl,C.bS_,C.bRC],A.B("r<+(c,c)>"))
C.at2=new A.a1(20,0,20,6)
C.ceq=new A.F("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.kg,null,null,null,null,null,null,null)
C.bLA=new A.Q(C.at2,C.ceq,null)
C.a6Q=new B.Vv(0,"galleryPhoto")
C.H6=new B.Vv(1,"galleryComment")
C.H7=new B.Vv(2,"groupMessage")
C.rv=new B.Vv(3,"message")
C.c5U=new A.O(!0,D.fY,null,null,null,null,null,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.c8H=new A.F("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["cyz/3yzmdRdmcc9kiKBWOTNTdaI="]=a.current})($__dart_deferred_initializers__);