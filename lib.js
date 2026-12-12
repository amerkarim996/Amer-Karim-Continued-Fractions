(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.Continued=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
function read(x){const s=String(x).trim().replace(/[٠-٩۰-۹]/g,c=>String(c.charCodeAt(0)-(c.charCodeAt(0)<1776?1632:1776)));if(!/^\d{1,6}$/.test(s))throw new Error('أدخل عددًا صحيحًا غير سالب من 1 إلى 6 خانات في كل حقل.');return BigInt(s);}
function expand(n,d){let a=read(n),b=read(d);if(b===0n)throw new Error('يجب أن يكون المقام أكبر من صفر.');let p0=0n,p1=1n,q0=1n,q1=0n;const out=[];while(b>0n){const k=a/b,r=a%b,p=k*p1+p0,q=k*q1+q0;out.push({a:String(a),b:String(b),k:String(k),r:String(r),convergent:`${p}/${q}`});[a,b,p0,p1,q0,q1]=[b,r,p1,p,q1,q];}return {rows:out,coefficients:out.map(x=>x.k)};}
return {expand};
}));
