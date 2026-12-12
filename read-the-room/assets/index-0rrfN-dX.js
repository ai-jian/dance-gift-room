const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./BVHLoader-BwmTWtFs.js","./three.core-8SdOSNbz.js"])))=>i.map(i=>d[i]);
import{$ as e,$n as t,A as n,An as r,Ar as i,At as a,B as o,Bn as s,Bt as c,C as l,Cr as u,Ct as d,D as f,Dn as p,Dr as m,Dt as h,E as g,En as _,Er as v,Et as y,F as b,Ft as x,G as S,Gn as C,I as w,In as T,It as E,J as D,Jn as O,Jt as k,K as A,Kn as j,L as ee,Ln as M,Lt as te,M as ne,Mt as re,N as ie,Nt as ae,O as N,Or as P,Ot as oe,P as se,Pt as ce,Q as le,Qn as ue,R as de,Rn as F,Rt as I,S as fe,Sr as pe,St as me,T as L,Tn as R,Tr as he,Tt as ge,U as z,Un as _e,Ut as ve,V as ye,Vn as be,Vt as xe,W as Se,Wn as Ce,Xn as we,Y as Te,Yn as Ee,Z as De,Zn as B,_ as V,_r as Oe,_t as H,a as ke,ar as Ae,at as je,b as U,br as Me,bt as W,c as Ne,ct as Pe,d as Fe,dr as Ie,dt as Le,er as Re,et as ze,f as Be,fr as Ve,ft as He,g as Ue,gr as We,gt as Ge,h as Ke,hr as qe,ht as Je,i as Ye,ir as Xe,it as Ze,j as Qe,jn as $e,jr as et,jt as tt,k as nt,kn as rt,kr as it,kt as at,l as ot,lr as st,lt as ct,m as lt,mr as G,mt as ut,n as dt,nr as ft,nt as pt,o as mt,ot as ht,p as gt,pr as K,pt as _t,q as vt,qn as yt,qt as bt,r as xt,rr as St,rt as Ct,s as wt,sr as Tt,st as Et,tr as Dt,tt as Ot,ur as kt,ut as At,v as jt,vr as Mt,vt as Nt,w as Pt,wn as Ft,wr as It,wt as Lt,x as Rt,xr as zt,xt as Bt,y as Vt,yr as Ht,yt as q,z as Ut,zn as Wt,zt as Gt}from"./three.core-8SdOSNbz.js";var Kt=Object.defineProperty,qt=(e,t)=>{let n=Object.setPrototypeOf({},null);for(var r in e)Kt(n,r,{get:e[r],enumerable:!0});return t&1||Kt(n,Symbol.toStringTag,{value:`Module`}),t&2?n:Object.preventExtensions(n)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function Jt(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Yt(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Xt={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},J={common:{diffuse:{value:new V(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new V(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new V(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new V(0xffffff)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},Zt={basic:{uniforms:P([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:P([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new V(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:P([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new V(0)},specular:{value:new V(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:P([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new V(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:P([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new V(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:P([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:P([J.points,J.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:P([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:P([J.common,J.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:P([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:P([J.sprite,J.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:P([J.common,J.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:P([J.lights,J.fog,{color:{value:new V(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Zt.physical={uniforms:P([Zt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new V(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new V(0)},specularColor:{value:new V(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var Qt={r:0,b:0,g:0},$t=new Nt,en=new H;en.set(-1,0,0,0,1,0,0,0,1);function tn(e,t,n,r,i,a){let o=new V(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new q(new wt(1,1,1),new Wt({name:`BackgroundCubeMaterial`,uniforms:Me(Zt.backgroundCube.uniforms),vertexShader:Zt.backgroundCube.vertexShader,fragmentShader:Zt.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4($t.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(en),l.material.toneMapped=jt.getTransfer(i.colorSpace)!==M,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new q(new x(2,2),new Wt({name:`BackgroundMaterial`,uniforms:Me(Zt.background.uniforms),vertexShader:Zt.background.vertexShader,fragmentShader:Zt.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=jt.getTransfer(i.colorSpace)!==M,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Qt,v(e)),n.buffers.color.setClear(Qt.r,Qt.g,Qt.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function nn(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function rn(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function an(e,t,n,r){let a;function o(){if(a!==void 0)return a;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);a=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function c(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let u=n.precision===void 0?`highp`:n.precision,d=l(u);d!==u&&(i(`WebGLRenderer:`,u,`not supported, using`,d,`instead.`),u=d);let f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),p=n.logarithmicDepthBuffer===!0&&f===!1;n.reversedDepthBuffer===!0&&f===!1&&i(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&f===!0&&i(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_TEXTURE_SIZE),_=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),v=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),S=e.getParameter(e.MAX_SAMPLES),C=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:c,precision:u,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:h,maxTextureSize:g,maxCubemapSize:_,maxAttributes:v,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:x,maxSamples:S,samples:C}}function on(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ce,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var sn=class extends Mt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new fe(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new wt(5,5,5),i=new Wt({name:`CubemapFromEquirect`,uniforms:Me(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new q(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Pe),new U(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},cn=256,ln=3,un=20,dn=256,fn=16,pn=3,mn=new G,hn=new V,gn=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new U(1,10,null),this._boxMesh=new q(new wt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=mn}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(hn));let h=new U(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cn(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sn(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cn,It(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?cn:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=_n(e,!1,!1),n=Math.log2(e)-ln;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_n(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cn()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sn()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=yn(),this._integrationMaterial=bn());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/fn);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-pn)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(dn*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xn());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function _n(e,t,n){return new sn(e,{minFilter:ct,generateMipmaps:t,type:Se,colorSpace:Le,depthBuffer:n})}function vn(e,t,n){return new Wt({name:e,uniforms:t,vertexShader:Xt.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function yn(){return vn(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dn}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function bn(){return vn(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fn}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function xn(){return vn(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${un}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Sn(){return vn(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Cn(){return vn(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function wn(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new sn(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new gn(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new gn(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Tn(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&et(`WebGLRenderer: `+e+` extension not supported.`),t}}}function En(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?St:ft)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Dn(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function On(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:u(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function kn(e,t,n){let r=new WeakMap,i=new qe;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new L(h,p,m,u);g.type=de,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new K(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function An(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var jn={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Mn(e,t,n,r,i,a){let o=new Mt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ot;u.setAttribute(`position`,new ee([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ee([0,2,0,0,2,0],2));let d=new _({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new q(u,d),p=new tt(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,b=[],x=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,x=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new Mt(t,n,{type:Se,depthBuffer:!1,stencilBuffer:!1}),c=new Mt(t,n,{type:Se,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new nt(t,n),a===!0&&(l.format=N,l.type=Tt)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e,t){e.toneMapping=v,g=!0;let n=o,r=s;for(let i=0;i<b.length;i++){let a=b[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},jt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=jn[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Nn=new B,Pn=new nt(1,1),Fn=new Rt(1),In=new L,Ln=new Pt,Rn=new fe,zn=[],Bn=[],Vn=new Float32Array(16),Hn=new Float32Array(9),Un=new Float32Array(4);function Wn(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=zn[i];if(a===void 0&&(a=new Float32Array(i),zn[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Gn(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Kn(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function qn(e,t){let n=Bn[t];n===void 0&&(n=new Int32Array(t),Bn[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Jn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Yn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Gn(n,t))return;e.uniform2fv(this.addr,t),Kn(n,t)}}function Xn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Gn(n,t))return;e.uniform3fv(this.addr,t),Kn(n,t)}}function Zn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Gn(n,t))return;e.uniform4fv(this.addr,t),Kn(n,t)}}function Qn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Gn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Kn(n,t)}else{if(Gn(n,r))return;Un.set(r),e.uniformMatrix2fv(this.addr,!1,Un),Kn(n,r)}}function $n(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Gn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Kn(n,t)}else{if(Gn(n,r))return;Hn.set(r),e.uniformMatrix3fv(this.addr,!1,Hn),Kn(n,r)}}function er(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Gn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Kn(n,t)}else{if(Gn(n,r))return;Vn.set(r),e.uniformMatrix4fv(this.addr,!1,Vn),Kn(n,r)}}function tr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function nr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Gn(n,t))return;e.uniform2iv(this.addr,t),Kn(n,t)}}function rr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Gn(n,t))return;e.uniform3iv(this.addr,t),Kn(n,t)}}function ir(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Gn(n,t))return;e.uniform4iv(this.addr,t),Kn(n,t)}}function ar(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function or(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Gn(n,t))return;e.uniform2uiv(this.addr,t),Kn(n,t)}}function sr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Gn(n,t))return;e.uniform3uiv(this.addr,t),Kn(n,t)}}function cr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Gn(n,t))return;e.uniform4uiv(this.addr,t),Kn(n,t)}}function lr(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ur(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?lr(Pn):Nn,n.setTexture2D(t||a,i)}function dr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Ln,i)}function fr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?lr(Fn):Rn,n.setTextureCube(t||a,i)}function pr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||In,i)}function mr(e){switch(e){case 5126:return Jn;case 35664:return Yn;case 35665:return Xn;case 35666:return Zn;case 35674:return Qn;case 35675:return $n;case 35676:return er;case 5124:case 35670:return tr;case 35667:case 35671:return nr;case 35668:case 35672:return rr;case 35669:case 35673:return ir;case 5125:return ar;case 36294:return or;case 36295:return sr;case 36296:return cr;case 35678:case 36198:case 36298:case 36306:case 35682:return ur;case 35679:case 36299:case 36307:return dr;case 35680:case 36300:case 36308:case 36293:return fr;case 36289:case 36303:case 36311:case 36292:return pr}}function hr(e,t){e.uniform1fv(this.addr,t)}function gr(e,t){let n=Wn(t,this.size,2);e.uniform2fv(this.addr,n)}function _r(e,t){let n=Wn(t,this.size,3);e.uniform3fv(this.addr,n)}function vr(e,t){let n=Wn(t,this.size,4);e.uniform4fv(this.addr,n)}function yr(e,t){let n=Wn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function br(e,t){let n=Wn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function xr(e,t){let n=Wn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Sr(e,t){e.uniform1iv(this.addr,t)}function Cr(e,t){e.uniform2iv(this.addr,t)}function wr(e,t){e.uniform3iv(this.addr,t)}function Tr(e,t){e.uniform4iv(this.addr,t)}function Er(e,t){e.uniform1uiv(this.addr,t)}function Dr(e,t){e.uniform2uiv(this.addr,t)}function Or(e,t){e.uniform3uiv(this.addr,t)}function kr(e,t){e.uniform4uiv(this.addr,t)}function Ar(e,t,n){let r=this.cache,i=t.length,a=qn(n,i);Gn(r,a)||(e.uniform1iv(this.addr,a),Kn(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?lr(Pn):Nn;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function jr(e,t,n){let r=this.cache,i=t.length,a=qn(n,i);Gn(r,a)||(e.uniform1iv(this.addr,a),Kn(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Ln,a[e])}function Mr(e,t,n){let r=this.cache,i=t.length,a=qn(n,i);Gn(r,a)||(e.uniform1iv(this.addr,a),Kn(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?lr(Fn):Rn;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Nr(e,t,n){let r=this.cache,i=t.length,a=qn(n,i);Gn(r,a)||(e.uniform1iv(this.addr,a),Kn(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||In,a[e])}function Pr(e){switch(e){case 5126:return hr;case 35664:return gr;case 35665:return _r;case 35666:return vr;case 35674:return yr;case 35675:return br;case 35676:return xr;case 5124:case 35670:return Sr;case 35667:case 35671:return Cr;case 35668:case 35672:return wr;case 35669:case 35673:return Tr;case 5125:return Er;case 36294:return Dr;case 36295:return Or;case 36296:return kr;case 35678:case 36198:case 36298:case 36306:case 35682:return Ar;case 35679:case 36299:case 36307:return jr;case 35680:case 36300:case 36308:case 36293:return Mr;case 36289:case 36303:case 36311:case 36292:return Nr}}var Fr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=mr(t.type)}},Ir=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Pr(t.type)}},Lr=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Rr=/(\w+)(\])?(\[|\.)?/g;function zr(e,t){e.seq.push(t),e.map[t.id]=t}function Br(e,t,n){let r=e.name,i=r.length;for(Rr.lastIndex=0;;){let a=Rr.exec(r),o=Rr.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){zr(n,l===void 0?new Fr(s,e,t):new Ir(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Lr(s),zr(n,e)),n=e}}}var Vr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Br(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Hr(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Ur=37297,Wr=0;function Gr(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Kr=new H;function qr(e){jt._getMatrix(Kr,jt.workingColorSpace,e);let t=`mat3( ${Kr.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(e)){case He:return[t,`LinearTransferOETF`];case M:return[t,`sRGBTransferOETF`];default:return i(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Jr(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Gr(e.getShaderSource(t),r)}return i}function Yr(e,t){let n=qr(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Xr={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Zr(e,t){let n=Xr[t];return n===void 0?(i(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Qr=new G;function $r(){return jt.getLuminanceCoefficients(Qr),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Qr.x.toFixed(4)}, ${Qr.y.toFixed(4)}, ${Qr.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function ei(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ri).join(`
`)}function ti(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ni(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ri(e){return e!==``}function ii(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ai(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var oi=/^[ \t]*#include +<([\w\d./]+)>/gm;function si(e){return e.replace(oi,ci)}function ci(e,t){let n=Xt[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return si(n)}var li=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ui(e){return e.replace(li,di)}function di(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function fi(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var pi={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function mi(e){return pi[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var hi={302:`ENVMAP_MODE_REFRACTION`};function gi(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:hi[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var _i={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function vi(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:_i[e.combine]||`ENVMAP_BLENDING_NONE`}function yi(e,t,n,r){let a=e.getContext(),o=n.defines,s=n.vertexShader,c=n.fragmentShader,l=mi(n),d=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,f=gi(n),p=vi(n),m=ei(n),h=ti(o),g=a.createProgram(),_,v,y=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(ri).join(`
`),_.length>0&&(_+=`
`),v=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(ri).join(`
`),v.length>0&&(v+=`
`)):(_=[fi(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+f:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ri).join(`
`),v=[fi(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+d:``,n.envMap?`#define `+f:``,n.envMap?`#define `+p:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Xt.tonemapping_pars_fragment,n.toneMapping===0?``:Zr(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Xt.colorspace_pars_fragment,Yr(`linearToOutputTexel`,n.outputColorSpace),$r(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ri).join(`
`)),s=si(s),s=ii(s,n),s=ai(s,n),c=si(c),c=ii(c,n),c=ai(c,n),s=ui(s),c=ui(c),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,_=[m,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+_,v=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+v);let b=y+_+s,x=y+v+c,S=Hr(a,a.VERTEX_SHADER,b),C=Hr(a,a.FRAGMENT_SHADER,x);a.attachShader(g,S),a.attachShader(g,C),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&a.bindAttribLocation(g,0,`position`):a.bindAttribLocation(g,0,n.index0AttributeName),a.linkProgram(g);function w(t){if(e.debug.checkShaderErrors){let n=a.getProgramInfoLog(g)||``,r=a.getShaderInfoLog(S)||``,o=a.getShaderInfoLog(C)||``,s=n.trim(),c=r.trim(),l=o.trim(),d=!0,f=!0;if(a.getProgramParameter(g,a.LINK_STATUS)===!1){if(d=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(a,g,S,C);else{let e=Jr(a,S,`vertex`),n=Jr(a,C,`fragment`);u(`WebGLProgram: Shader Error `+a.getError()+` - VALIDATE_STATUS `+a.getProgramParameter(g,a.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+s+`
`+e+`
`+n)}}else s===``?(c===``||l===``)&&(f=!1):i(`WebGLProgram: Program Info Log:`,s);f&&(t.diagnostics={runnable:d,programLog:s,vertexShader:{log:c,prefix:_},fragmentShader:{log:l,prefix:v}})}a.deleteShader(S),a.deleteShader(C),T=new Vr(a,g),E=ni(a,g)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=a.getProgramParameter(g,Ur)),D},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Wr++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=C,this}var bi=0,xi=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Si(e),t.set(e,n)),n}},Si=class{constructor(e){this.id=bi++,this.code=e,this.usedTimes=0}};function Ci(e){return e===1030||e===37490||e===36285}function wi(e,t,n,r,a,o){let s=new Ct,c=new xi,l=new Set,u=[],d=new Map,f=r.logarithmicDepthBuffer,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return l.add(e),e===0?`uv`:`uv${e}`}function h(a,s,u,d,h,g){let _=d.fog,v=h.geometry,y=a.isMeshStandardMaterial||a.isMeshLambertMaterial||a.isMeshPhongMaterial?d.environment:null,b=a.isMeshStandardMaterial||a.isMeshLambertMaterial&&!a.envMap||a.isMeshPhongMaterial&&!a.envMap,x=t.get(a.envMap||y,b),S=p[a.type],C=r.precision;a.precision!==null&&(C=r.getMaxPrecision(a.precision),C!==a.precision&&i(`WebGLProgram.getParameters:`,a.precision,`not supported, using`,C,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(S){let e=Zt[S];D=e.vertexShader,O=e.fragmentShader}else{D=a.vertexShader,O=a.fragmentShader;let e=c.getVertexShaderStage(a),t=c.getFragmentShaderStage(a);c.update(a,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=h.isInstancedMesh===!0,te=h.isBatchedMesh===!0,ne=!!a.map,re=!!a.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,N=!!a.aoMap,P=!!a.lightMap,oe=!!a.bumpMap&&a.wireframe===!1,se=!!a.normalMap,ce=!!a.displacementMap,le=!!a.emissiveMap,ue=!!a.metalnessMap,de=!!a.roughnessMap,F=a.anisotropy>0,I=a.clearcoat>0,fe=a.diffuseRoughness>0,pe=a.dispersion>0,me=a.retroreflectivity>0,L=a.iridescence>0,R=a.sheen>0,he=a.transmission>0,ge=F&&!!a.anisotropyMap,z=I&&!!a.clearcoatMap,_e=I&&!!a.clearcoatNormalMap,ve=I&&!!a.clearcoatRoughnessMap,ye=fe&&!!a.diffuseRoughnessMap,be=L&&!!a.iridescenceMap,xe=L&&!!a.iridescenceThicknessMap,Se=R&&!!a.sheenColorMap,Ce=R&&!!a.sheenRoughnessMap,we=!!a.specularMap,Te=!!a.specularColorMap,Ee=!!a.specularIntensityMap,De=he&&!!a.transmissionMap,B=he&&!!a.thicknessMap,V=!!a.gradientMap,Oe=!!a.alphaMap,H=a.alphaTest>0,ke=!!a.alphaHash,Ae=!!a.extensions,je=0;a.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(je=e.toneMapping);let U=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,Me={shaderID:S,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:O,defines:a.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:C,batching:te,batchingColor:te&&h._colorsTexture!==null,instancing:M,instancingColor:M&&h.instanceColor!==null,instancingMorph:M&&h.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!a.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?U.length-1:null,envMapSize:ae?U[0].width:null,aoMap:N,lightMap:P,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&a.normalMapType===1,normalMapTangentSpace:se&&a.normalMapType===0,packedNormalMap:se&&a.normalMapType===0&&Ci(a.normalMap.format),metalnessMap:ue,roughnessMap:de,anisotropy:F,anisotropyMap:ge,clearcoat:I,clearcoatMap:z,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,diffuseRoughness:fe,diffuseRoughnessMap:ye,dispersion:pe,retroreflection:me,iridescence:L,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:R,sheenColorMap:Se,sheenRoughnessMap:Ce,specularMap:we,specularColorMap:Te,specularIntensityMap:Ee,transmission:he,transmissionMap:De,thicknessMap:B,gradientMap:V,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:Oe,alphaTest:H,alphaHash:ke,combine:a.combine,mapUv:ne&&m(a.map.channel),aoMapUv:N&&m(a.aoMap.channel),lightMapUv:P&&m(a.lightMap.channel),bumpMapUv:oe&&m(a.bumpMap.channel),normalMapUv:se&&m(a.normalMap.channel),displacementMapUv:ce&&m(a.displacementMap.channel),emissiveMapUv:le&&m(a.emissiveMap.channel),metalnessMapUv:ue&&m(a.metalnessMap.channel),roughnessMapUv:de&&m(a.roughnessMap.channel),anisotropyMapUv:ge&&m(a.anisotropyMap.channel),clearcoatMapUv:z&&m(a.clearcoatMap.channel),clearcoatNormalMapUv:_e&&m(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&m(a.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&m(a.diffuseRoughnessMap.channel),iridescenceMapUv:be&&m(a.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&m(a.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&m(a.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&m(a.sheenRoughnessMap.channel),specularMapUv:we&&m(a.specularMap.channel),specularColorMapUv:Te&&m(a.specularColorMap.channel),specularIntensityMapUv:Ee&&m(a.specularIntensityMap.channel),transmissionMapUv:De&&m(a.transmissionMap.channel),thicknessMapUv:B&&m(a.thicknessMap.channel),alphaMapUv:Oe&&m(a.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||F),vertexNormals:!!v.attributes.normal,vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(ne||Oe),fog:!!_,useFog:a.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:a.wireframe===!1&&(a.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(a.isMeshLambertMaterial||a.isMeshPhongMaterial||a.isMeshStandardMaterial||a.isMeshPhysicalMaterial)),sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ee,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:s.sun.length,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numSunLightShadows:s.sunShadowMap.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numLightProbeGrids:g.filter(e=>e.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:je,decodeVideoTexture:ne&&a.map.isVideoTexture===!0&&jt.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&a.emissiveMap.isVideoTexture===!0&&jt.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:Ae&&a.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ae&&a.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){s.disableAll(),t.instancing&&s.enable(0),t.instancingColor&&s.enable(1),t.instancingMorph&&s.enable(2),t.matcap&&s.enable(3),t.envMap&&s.enable(4),t.normalMapObjectSpace&&s.enable(5),t.normalMapTangentSpace&&s.enable(6),t.clearcoat&&s.enable(7),t.iridescence&&s.enable(8),t.alphaTest&&s.enable(9),t.vertexColors&&s.enable(10),t.vertexAlphas&&s.enable(11),t.vertexUv1s&&s.enable(12),t.vertexUv2s&&s.enable(13),t.vertexUv3s&&s.enable(14),t.vertexTangents&&s.enable(15),t.anisotropy&&s.enable(16),t.alphaHash&&s.enable(17),t.batching&&s.enable(18),t.dispersion&&s.enable(19),t.retroreflection&&s.enable(24),t.diffuseRoughness&&s.enable(25),t.batchingColor&&s.enable(20),t.gradientMap&&s.enable(21),t.packedNormalMap&&s.enable(22),t.vertexNormals&&s.enable(23),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),t.numLightProbeGrids>0&&s.enable(22),t.hasPositionAttribute&&s.enable(23),e.push(s.mask)}function y(e){let t=p[e.type],n;if(t){let e=Zt[t];n=Xe.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=d.get(n);return r===void 0?(r=new yi(e,n,t,a),u.push(r),d.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),d.delete(e.cacheKey),e.destroy()}}function S(e){c.remove(e)}function C(){c.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:u,dispose:C}}function Ti(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Ei(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Di(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Oi(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Ei),r.length>1&&r.sort(t||Di),i.length>1&&i.sort(t||Di)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function ki(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Oi,e.set(t,[i])):n>=r.length?(i=new Oi,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Ai(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new V};break;case`SpotLight`:n={position:new G,direction:new G,color:new V,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new V,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new V,groundColor:new V};break;case`RectAreaLight`:n={color:new V,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}function ji(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Mi=0;function Ni(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Pi(e){let t=new Ai,n=ji(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new G);let i=new G,a=new Nt,o=new Nt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Ni);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Mi++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Fi(e){let t=new Pi(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Ii(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Fi(e),t.set(n,[a])):r>=i.length?(a=new Fi(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Li=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ri=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,zi=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Bi=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Vi=new Nt,Hi=new G,Ui=new G;function Wi(e,t,n){let r=new o,a=new K,s=new K,c=new qe,l=new Bt,u=new me,d={},p=n.maxTextureSize,m={0:1,1:0,2:2},h=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:Li,fragmentShader:Ri}),g=h.clone();g.defines.HORIZONTAL_PASS=1;let _=new ot;_.setAttribute(`position`,new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new q(_,h),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,o){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(i(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=x!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],d=u.shadow;if(d===void 0){i(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;a.copy(d.mapSize);let g=d.getFrameExtents();a.multiply(g),s.copy(d.mapSize),(a.x>p||a.y>p)&&(a.x>p&&(s.x=Math.floor(p/g.x),a.x=s.x*g.x,d.mapSize.x=s.x),a.y>p&&(s.y=Math.floor(p/g.y),a.y=s.y*g.y,d.mapSize.y=s.y));let _=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=_,d.map===null||h===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(u.isPointLight){i(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Mt(a.x,a.y,{format:Ft,type:Se,minFilter:Pe,magFilter:Pe,generateMipmaps:!1}),d.map.texture.name=u.name+`.shadowMap`,d.map.depthTexture=new nt(a.x,a.y,de),d.map.depthTexture.name=u.name+`.shadowMapDepth`,d.map.depthTexture.format=f,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=y,d.map.depthTexture.magFilter=y}else u.isPointLight?(d.map=new sn(a.x),d.map.depthTexture=new Rt(a.x,st)):(d.map=new Mt(a.x,a.y),d.map.depthTexture=new nt(a.x,a.y,st)),d.map.depthTexture.name=u.name+`.shadowMap`,d.map.depthTexture.format=f,this.type===1?(d.map.depthTexture.compareFunction=_?518:515,d.map.depthTexture.minFilter=Pe,d.map.depthTexture.magFilter=Pe):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=y,d.map.depthTexture.magFilter=y);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==a.x||d.map.height!==a.y)&&d.map.setSize(a.x,a.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();u.isPointLight!==!0&&d.updateMatrices(u,o);let b=d.camera.layers.mask&0xfffffffe?d.camera.layers:o.layers;for(let t=0;t<v;t++){let i=d.getCamera(t);if(u.isPointLight){let e=d.camera,n=d.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Hi.setFromMatrixPosition(u.matrixWorld),e.position.copy(Hi),Ui.copy(e.position),Ui.add(zi[t]),e.up.copy(Bi[t]),e.lookAt(Ui),e.updateMatrixWorld(),n.makeTranslation(-Hi.x,-Hi.y,-Hi.z),Vi.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Vi,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),m.viewport(c)}r=d.getFrustum(t),w(n,o,i,u,b,this.type)}d.isPointLightShadow!==!0&&this.type===3&&S(d,o),d.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,d)};function S(n,r){let i=t.update(v);h.defines.VSM_SAMPLES!==n.blurSamples&&(h.defines.VSM_SAMPLES=n.blurSamples,g.defines.VSM_SAMPLES=n.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),n.mapPass===null?n.mapPass=new Mt(a.x,a.y,{format:Ft,type:Se}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),h.uniforms.shadow_pass.value=n.map.depthTexture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,h,v,null),g.uniforms.shadow_pass.value=n.mapPass.texture,g.uniforms.resolution.value.set(n.map.width,n.map.height),g.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,g,v,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,T)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?m[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function T(e){e.target.removeEventListener(`dispose`,T);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Gi(e,t){function n(){let t=!1,n=new qe,r=null,i=new qe(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=$e[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,d={},f={},p={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new V(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,ee=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,ne=0,re=e.getParameter(e.VERSION);re.indexOf(`WebGL`)===-1?re.indexOf(`OpenGL ES`)!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),te=ne>=2):(ne=parseFloat(/^WebGL (\d)/.exec(re)[1]),te=ne>=1);let ie=null,ae={},N=e.getParameter(e.SCISSOR_BOX),P=e.getParameter(e.VIEWPORT),oe=new qe().fromArray(N),se=new qe().fromArray(P);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ue(e.DEPTH_TEST),o.setFunc(3),he(!1),ge(1),ue(e.CULL_FACE),L(0);function ue(t){d[t]!==!0&&(e.enable(t),d[t]=!0)}function de(t){d[t]!==!1&&(e.disable(t),d[t]=!1)}function F(t,n){return p[t]!==n&&(e.bindFramebuffer(t,n),p[t]=n,t===e.DRAW_FRAMEBUFFER&&(p[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(p[e.DRAW_FRAMEBUFFER]=n),!0)}function I(t,n){let r=h,i=!1;if(t){r=m.get(n),r===void 0&&(r=[],m.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function fe(t){return g!==t&&(e.useProgram(t),g=t,!0)}let pe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};pe[103]=e.MIN,pe[104]=e.MAX;let me={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function L(t,n,r,i,a,o,s,c,l,d){if(t===0)_===!0&&(de(e.BLEND),_=!1);else if(_===!1&&(ue(e.BLEND),_=!0),t!==5){if(t!==v||d!==D){if((y!==100||S!==100)&&(e.blendEquation(e.FUNC_ADD),y=100,S=100),d)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:u(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:u(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:u(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:u(`WebGLState: Invalid blending: `,t)}b=null,x=null,C=null,w=null,T.set(0,0,0),E=0,v=t,D=d}}else a||=n,o||=r,s||=i,(n!==y||a!==S)&&(e.blendEquationSeparate(pe[n],pe[a]),y=n,S=a),(r!==b||i!==x||o!==C||s!==w)&&(e.blendFuncSeparate(me[r],me[i],me[o],me[s]),b=r,x=i,C=o,w=s),(c.equals(T)===!1||l!==E)&&(e.blendColor(c.r,c.g,c.b,l),T.copy(c),E=l),v=t,D=!1}function R(t,n){t.side===2?de(e.CULL_FACE):ue(e.CULL_FACE);let r=t.side===1;n&&(r=!r),he(r),t.blending===1&&t.transparent===!1?L(0):L(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),_e(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function he(t){O!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),O=t)}function ge(t){t===0?de(e.CULL_FACE):(ue(e.CULL_FACE),t!==k&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),k=t}function z(t){t!==A&&(te&&e.lineWidth(t),A=t)}function _e(t,n,r){t?(ue(e.POLYGON_OFFSET_FILL),(j!==n||ee!==r)&&(j=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):de(e.POLYGON_OFFSET_FILL)}function ve(t){t?ue(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function ye(t){t===void 0&&(t=e.TEXTURE0+M-1),ie!==t&&(e.activeTexture(t),ie=t)}function be(t,n,r){r===void 0&&(r=ie===null?e.TEXTURE0+M-1:ie);let i=ae[r];i===void 0&&(i={type:void 0,texture:void 0},ae[r]=i),(i.type!==t||i.texture!==n)&&(ie!==r&&(e.activeTexture(r),ie=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function xe(){let t=ae[ie];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Se(){try{e.compressedTexImage2D(...arguments)}catch(e){u(`WebGLState:`,e)}}function Ce(){try{e.compressedTexImage3D(...arguments)}catch(e){u(`WebGLState:`,e)}}function we(){try{e.texSubImage2D(...arguments)}catch(e){u(`WebGLState:`,e)}}function Te(){try{e.texSubImage3D(...arguments)}catch(e){u(`WebGLState:`,e)}}function Ee(){try{e.compressedTexSubImage2D(...arguments)}catch(e){u(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage3D(...arguments)}catch(e){u(`WebGLState:`,e)}}function B(){try{e.texStorage2D(...arguments)}catch(e){u(`WebGLState:`,e)}}function Oe(){try{e.texStorage3D(...arguments)}catch(e){u(`WebGLState:`,e)}}function H(){try{e.texImage2D(...arguments)}catch(e){u(`WebGLState:`,e)}}function ke(){try{e.texImage3D(...arguments)}catch(e){u(`WebGLState:`,e)}}function Ae(t){return f[t]===void 0?e.getParameter(t):f[t]}function je(t,n){f[t]!==n&&(e.pixelStorei(t,n),f[t]=n)}function U(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function Me(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function W(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Ne(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Pe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),d={},f={},ie=null,ae={},p={},c={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new V(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,ee=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ue,disable:de,bindFramebuffer:F,drawBuffers:I,useProgram:fe,setBlending:L,setMaterial:R,setFlipSided:he,setCullFace:ge,setLineWidth:z,setPolygonOffset:_e,setScissorTest:ve,activeTexture:ye,bindTexture:be,unbindTexture:xe,compressedTexImage2D:Se,compressedTexImage3D:Ce,texImage2D:H,texImage3D:ke,pixelStorei:je,getParameter:Ae,updateUBOMapping:W,uniformBlockBinding:Ne,texStorage2D:B,texStorage3D:Oe,texSubImage2D:we,texSubImage3D:Te,compressedTexSubImage2D:Ee,compressedTexSubImage3D:De,scissor:U,viewport:Me,reset:Pe}}function Ki(e,t,n,a,o,s,c){let l=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,d=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),f=new K,p=new WeakMap,m=new Set,g,_=new WeakMap,v=new Set,b=new FinalizationRegistry(e=>v.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):pe(`canvas`)}function C(e,t,n){let r=1,a=Ee(e);if((a.width>n||a.height>n)&&(r=n/Math.max(a.width,a.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*a.width),o=Math.floor(r*a.height);g===void 0&&(g=S(n,o));let s=t?S(n,o):g;return s.width=n,s.height=o,s.getContext(`2d`).drawImage(e,0,0,n,o),i(`WebGLRenderer: Texture has been resized from (`+a.width+`x`+a.height+`) to (`+n+`x`+o+`).`),s}return`data`in e&&i(`WebGLRenderer: Image in DataTexture is too big (`+a.width+`x`+a.height+`).`),e}return e}function w(e){return e.generateMipmaps}function T(t){e.generateMipmap(t)}function E(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function D(n,r,a,o,s,c=!1){if(n!==null){if(e[n]!==void 0)return e[n];i(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let l;o&&(l=t.get(`EXT_texture_norm16`),l||i(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let u=r;if(r===e.RED&&(a===e.FLOAT&&(u=e.R32F),a===e.HALF_FLOAT&&(u=e.R16F),a===e.UNSIGNED_BYTE&&(u=e.R8),a===e.UNSIGNED_SHORT&&l&&(u=l.R16_EXT),a===e.SHORT&&l&&(u=l.R16_SNORM_EXT)),r===e.RED_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.R8UI),a===e.UNSIGNED_SHORT&&(u=e.R16UI),a===e.UNSIGNED_INT&&(u=e.R32UI),a===e.BYTE&&(u=e.R8I),a===e.SHORT&&(u=e.R16I),a===e.INT&&(u=e.R32I)),r===e.RG&&(a===e.FLOAT&&(u=e.RG32F),a===e.HALF_FLOAT&&(u=e.RG16F),a===e.UNSIGNED_BYTE&&(u=e.RG8),a===e.UNSIGNED_SHORT&&l&&(u=l.RG16_EXT),a===e.SHORT&&l&&(u=l.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.RG8UI),a===e.UNSIGNED_SHORT&&(u=e.RG16UI),a===e.UNSIGNED_INT&&(u=e.RG32UI),a===e.BYTE&&(u=e.RG8I),a===e.SHORT&&(u=e.RG16I),a===e.INT&&(u=e.RG32I)),r===e.RGB_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.RGB8UI),a===e.UNSIGNED_SHORT&&(u=e.RGB16UI),a===e.UNSIGNED_INT&&(u=e.RGB32UI),a===e.BYTE&&(u=e.RGB8I),a===e.SHORT&&(u=e.RGB16I),a===e.INT&&(u=e.RGB32I)),r===e.RGBA_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.RGBA8UI),a===e.UNSIGNED_SHORT&&(u=e.RGBA16UI),a===e.UNSIGNED_INT&&(u=e.RGBA32UI),a===e.BYTE&&(u=e.RGBA8I),a===e.SHORT&&(u=e.RGBA16I),a===e.INT&&(u=e.RGBA32I)),r===e.RGB&&(a===e.UNSIGNED_SHORT&&l&&(u=l.RGB16_EXT),a===e.SHORT&&l&&(u=l.RGB16_SNORM_EXT),a===e.UNSIGNED_INT_5_9_9_9_REV&&(u=e.RGB9_E5),a===e.UNSIGNED_INT_10F_11F_11F_REV&&(u=e.R11F_G11F_B10F)),r===e.RGBA){let t=c?He:jt.getTransfer(s);a===e.FLOAT&&(u=e.RGBA32F),a===e.HALF_FLOAT&&(u=e.RGBA16F),a===e.UNSIGNED_BYTE&&(u=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),a===e.UNSIGNED_SHORT&&l&&(u=l.RGBA16_EXT),a===e.SHORT&&l&&(u=l.RGBA16_SNORM_EXT),a===e.UNSIGNED_SHORT_4_4_4_4&&(u=e.RGBA4),a===e.UNSIGNED_SHORT_5_5_5_1&&(u=e.RGB5_A1)}return(u===e.R16F||u===e.R32F||u===e.RG16F||u===e.RG32F||u===e.RGBA16F||u===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),u}function O(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,i(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function k(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function A(e){let t=new WeakRef(e);a.get(e).__ref=t,v.add(t),b.register(e,t,t)}function j(e){let t=a.get(e).__ref;t!==void 0&&(v.delete(t),b.unregister(t))}function ee(e){te(e.target)}function M(e){ne(e.target)}function te(e){e.removeEventListener(`dispose`,ee),j(e),re(e),e.isVideoTexture&&p.delete(e),e.isHTMLTexture&&m.delete(e)}function ne(e){e.removeEventListener(`dispose`,M),j(e),ae(e)}function re(e){let t=a.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=_.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ie(e),Object.keys(r).length===0&&_.delete(n)}a.remove(e)}function ie(t){let n=a.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=_.get(r);delete i[n.__cacheKey],c.memory.textures--}function ae(t){let n=a.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&te(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=a.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),c.memory.textures--),a.remove(i[t])}a.remove(t)}let P=0;function se(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ce(t,r){let o=a.get(t);if(t.isVideoTexture&&we(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&o.__version!==t.version){let e=t.image;if(e===null)i(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)i(`WebGLRenderer: Texture marked for update but image is incomplete`);else{R(o,t,r);return}}else t.isExternalTexture&&(o.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,o.__webglTexture,e.TEXTURE0+r)}function le(t,r){let i=a.get(t);t.version>0&&i.__version!==t.version?z(i,t,r):n.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture,e.TEXTURE0+r)}let ue={[r]:e.REPEAT,[Ke]:e.CLAMP_TO_EDGE,[ge]:e.MIRRORED_REPEAT},de={[y]:e.NEAREST,[oe]:e.NEAREST_MIPMAP_NEAREST,[h]:e.NEAREST_MIPMAP_LINEAR,[Pe]:e.LINEAR,[At]:e.LINEAR_MIPMAP_NEAREST,[ct]:e.LINEAR_MIPMAP_LINEAR},F={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function I(n,r){if(r.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&i(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ue[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ue[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ue[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,de[r.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,de[r.minFilter]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,F[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||a.get(r).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,o.getMaxAnisotropy())),a.get(r).__currentAnisotropy=r.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ee),A(n));let i=n.source,a=_.get(i);a===void 0&&(a={},_.set(i,a));let o=se(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},c.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ie(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function me(e,t,n){return Math.floor(Math.floor(e/n)/t)}function L(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=me(n.start,r.width,4),c=me(t.start,r.width,4);n.start<=i+1&&a===c&&me(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function R(t,r,c){let l=e.TEXTURE_2D;(r.isDataArrayTexture||r.isCompressedArrayTexture)&&(l=e.TEXTURE_2D_ARRAY),r.isData3DTexture&&(l=e.TEXTURE_3D);let u=fe(t,r),d=r.source;n.bindTexture(l,t.__webglTexture,e.TEXTURE0+c);let f=a.get(d);if(d.version!==f.__version||u===!0){if(n.activeTexture(e.TEXTURE0+c),!(typeof ImageBitmap<`u`&&r.image instanceof ImageBitmap)){let t=jt.getPrimaries(jt.workingColorSpace),i=r.colorSpace===``?null:jt.getPrimaries(r.colorSpace),a=r.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment);let t=C(r.image,!1,o.maxTextureSize);t=Te(r,t);let a=s.convert(r.format,r.colorSpace),p=s.convert(r.type),h=D(r.internalFormat,a,p,r.normalized,r.colorSpace,r.isVideoTexture);I(l,r);let g,_=r.mipmaps,v=r.isVideoTexture!==!0,y=f.__version===void 0||u===!0,b=d.dataReady,x=k(r,t);if(r.isDepthTexture)h=O(r.format===N,r.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,a,p,null));else if(r.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,a,p,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,a,p,g.data);r.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,h,t.width,t.height),b&&L(r,t,a,p)):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,a,p,t.data)}else if(r.isCompressedTexture){if(r.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,h,_[0].width,_[0].height,t.depth);for(let o=0,s=_.length;o<s;o++)if(g=_[o],r.format!==1023){if(a!==null){if(v){if(b){if(r.layerUpdates.size>0){let t=he(g.width,g.height,r.format,r.type);for(let i of r.layerUpdates){let r=g.data.subarray(i*t/g.data.BYTES_PER_ELEMENT,(i+1)*t/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,o,0,0,i,g.width,g.height,1,a,r)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,o,0,0,0,g.width,g.height,t.depth,a,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,o,h,g.width,g.height,t.depth,0,g.data,0,0)}else i(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,o,0,0,0,g.width,g.height,t.depth,a,p,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,o,h,g.width,g.height,t.depth,0,a,p,g.data);r.layerUpdates.size>0&&r.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,h,_[0].width,_[0].height);for(let t=0,o=_.length;t<o;t++)g=_[t],r.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,a,p,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,a,p,g.data):a===null?i(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,a,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(r.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,h,t.width,t.height,t.depth),b){if(r.layerUpdates.size>0){let i=he(t.width,t.height,r.format,r.type);for(let o of r.layerUpdates){let r=t.data.subarray(o*i/t.data.BYTES_PER_ELEMENT,(o+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,a,p,r)}r.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,a,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,t.width,t.height,t.depth,0,a,p,t.data)}else if(r.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,h,t.width,t.height,t.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,a,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,h,t.width,t.height,t.depth,0,a,p,t.data);else if(r.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,h,t.width,t.height);else{let r=t.width,i=t.height;for(let t=0;t<x;t++)n.texImage2D(e.TEXTURE_2D,t,h,r,i,0,a,p,null),r>>=1,i>>=1}}}else if(r.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),m.add(r),n.onpaint=e=>{let t=e.changedElements;for(let e of m)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=Ee(_[0]);n.texStorage2D(e.TEXTURE_2D,x,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,a,p,g):n.texImage2D(e.TEXTURE_2D,t,h,a,p,g);r.generateMipmaps=!1}else if(v){if(y){let r=Ee(t);n.texStorage2D(e.TEXTURE_2D,x,h,r.width,r.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,a,p,t)}else n.texImage2D(e.TEXTURE_2D,0,h,a,p,t);w(r)&&r.mipmapsAutoUpdate===!0&&T(l),f.__version=d.version,r.onUpdate&&r.onUpdate(r)}t.__version=r.version}function z(t,r,c){if(r.image.length!==6)return;let l=fe(t,r),u=r.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+c);let d=a.get(u);if(u.version!==d.__version||l===!0){n.activeTexture(e.TEXTURE0+c);let t=jt.getPrimaries(jt.workingColorSpace),a=r.colorSpace===``?null:jt.getPrimaries(r.colorSpace),f=r.colorSpace===``||t===a?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=r.isCompressedTexture||r.image[0].isCompressedTexture,m=r.image[0]&&r.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=C(r.image[e],!0,o.maxCubemapSize):h[e]=m?r.image[e].image:r.image[e],h[e]=Te(r,h[e]);let g=h[0],_=s.convert(r.format,r.colorSpace),v=s.convert(r.type),y=D(r.internalFormat,_,v,r.normalized,r.colorSpace),b=r.isVideoTexture!==!0,x=d.__version===void 0||l===!0,S=u.dataReady,E=k(r,g);I(e.TEXTURE_CUBE_MAP,r);let A;if(r.isDepthTexture){if(y=O(r.format===N,r.type),x){if(b)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g.width,g.height,0,_,v,null)}}else if(p){b&&x&&n.texStorage2D(e.TEXTURE_CUBE_MAP,E,y,g.width,g.height);for(let t=0;t<6;t++){A=h[t].mipmaps;for(let a=0;a<A.length;a++){let o=A[a];r.format===1023?b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,a,0,0,o.width,o.height,_,v,o.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,a,y,o.width,o.height,0,_,v,o.data):_===null?i(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?S&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,a,0,0,o.width,o.height,_,o.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,a,y,o.width,o.height,0,o.data)}}}else{if(A=r.mipmaps,b&&x){A.length>0&&E++;let t=Ee(h[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,E,y,t.width,t.height)}for(let t=0;t<6;t++)if(m){b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h[t].width,h[t].height,0,_,v,h[t].data);for(let r=0;r<A.length;r++){let i=A[r].image[t].image;b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,_,v,i.data)}}else{b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,h[t]);for(let r=0;r<A.length;r++){let i=A[r];b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,_,v,i.image[t])}}}w(r)&&r.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),d.__version=u.version,r.onUpdate&&r.onUpdate(r)}t.__version=r.version}function _e(t,r,i,o,c,u){let d=s.convert(i.format,i.colorSpace),f=s.convert(i.type),p=D(i.internalFormat,d,f,i.normalized,i.colorSpace),m=a.get(r),h=a.get(i);if(h.__renderTarget=r,!m.__hasExternalTextures){let t=Math.max(1,r.width>>u),i=Math.max(1,r.height>>u);c===e.TEXTURE_3D||c===e.TEXTURE_2D_ARRAY?n.texImage3D(c,u,p,t,i,r.depth,0,d,f,null):n.texImage2D(c,u,p,t,i,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ce(r)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,c,h.__webglTexture,0,Se(r)):(c===e.TEXTURE_2D||c>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,c,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ve(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=O(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ce(n)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=s.convert(a.format,a.colorSpace),c=s.convert(a.type),u=D(a.internalFormat,o,c,a.normalized,a.colorSpace);Ce(n)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ye(t,r,i){let o=r.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(r.depthTexture&&r.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=a.get(r.depthTexture);s.__renderTarget=r;let c=o?r.depthTexture.image[0]:r.depthTexture.image;s.__webglTexture&&c.width===r.width&&c.height===r.height||(c.width=r.width,c.height=r.height,r.depthTexture.needsUpdate=!0),o?le(r.depthTexture,0):ce(r.depthTexture,0);let u=s.__webglTexture,d=Se(r),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+i:e.TEXTURE_2D,p=r.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(r.depthTexture.format===1026)Ce(r)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(r.depthTexture.format===1027)Ce(r)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function be(t){let r=a.get(t),i=t.isWebGLCubeRenderTarget===!0;if(r.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(r.__depthDisposeCallback&&r.__depthDisposeCallback(),e){let t=()=>{delete r.__boundDepthTexture,delete r.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),r.__depthDisposeCallback=t}r.__boundDepthTexture=e}if(t.depthTexture&&!r.__autoAllocateDepthBuffer){if(i)for(let e=0;e<6;e++)ye(r.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ye(r.__webglFramebuffer[0],t,0):ye(r.__webglFramebuffer,t,0)}else if(i){r.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[i]),r.__webglDepthbuffer[i]===void 0)r.__webglDepthbuffer[i]=e.createRenderbuffer(),ve(r.__webglDepthbuffer[i],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=r.__webglDepthbuffer[i];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer),r.__webglDepthbuffer===void 0)r.__webglDepthbuffer=e.createRenderbuffer(),ve(r.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=r.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,i)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let xe=[];function Se(e){return Math.min(o.maxSamples,e.samples)}function Ce(e){let n=a.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function we(e){let t=c.render.frame;p.get(e)!==t&&(p.set(e,t),e.update())}function Te(e,t){let n=e.colorSpace,r=e.format,a=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(jt.getTransfer(n)===`srgb`?(r!==1023||a!==1009)&&i(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):u(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ee(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(f.width=e.naturalWidth||e.width,f.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(f.width=e.displayWidth,f.height=e.displayHeight):(f.width=e.width,f.height=e.height),f}this.allocateTextureUnit=function(){let e=P;return e>=o.maxTextures&&i(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+o.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=ce,this.setTexture2DArray=function(t,r){let i=a.get(t);t.isRenderTargetTexture===!1&&t.version>0&&i.__version!==t.version?R(i,t,r):(t.isExternalTexture&&(i.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,i.__webglTexture,e.TEXTURE0+r))},this.setTexture3D=function(t,r){let i=a.get(t);t.isRenderTargetTexture===!1&&t.version>0&&i.__version!==t.version?R(i,t,r):n.bindTexture(e.TEXTURE_3D,i.__webglTexture,e.TEXTURE0+r)},this.setTextureCube=le,this.rebindTextures=function(t,n,r){let i=a.get(t);n!==void 0&&_e(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&be(t)},this.setupRenderTarget=function(t){let r=t.texture,i=a.get(t),o=a.get(r);t.addEventListener(`dispose`,M),A(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=r.version,c.memory.textures++),u){i.__webglFramebuffer=[];for(let t=0;t<6;t++)if(r.mipmaps.length>0){i.__webglFramebuffer[t]=[];for(let n=0;n<r.mipmaps.length;n++)i.__webglFramebuffer[t][n]=e.createFramebuffer()}else i.__webglFramebuffer[t]=e.createFramebuffer()}else{if(r.mipmaps.length>0){i.__webglFramebuffer=[];for(let t=0;t<r.mipmaps.length;t++)i.__webglFramebuffer[t]=e.createFramebuffer()}else i.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=a.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),c.memory.textures++)}if(t.samples>0&&Ce(t)===!1){i.__webglMultisampledFramebuffer=e.createFramebuffer(),i.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,i.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];i.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,i.__webglColorRenderbuffer[n]);let a=s.convert(r.format,r.colorSpace),o=s.convert(r.type),c=D(r.internalFormat,a,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,i.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(i.__webglDepthRenderbuffer=e.createRenderbuffer(),ve(i.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),I(e.TEXTURE_CUBE_MAP,r);for(let n=0;n<6;n++)if(r.mipmaps.length>0)for(let a=0;a<r.mipmaps.length;a++)_e(i.__webglFramebuffer[n][a],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,a);else _e(i.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(r)?T(e.TEXTURE_CUBE_MAP):r.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),n.unbindTexture()}else if(d){for(let r=0,o=l.length;r<o;r++){let o=l[r],s=a.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),I(c,o),_e(i.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+r,c,0),w(o)&&T(c)}n.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(a,o.__webglTexture),I(a,r),r.mipmaps.length>0)for(let n=0;n<r.mipmaps.length;n++)_e(i.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,a,n);else _e(i.__webglFramebuffer,t,r,e.COLOR_ATTACHMENT0,a,0);w(r)?T(a):r.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&be(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let r=0,i=t.length;r<i;r++){let i=t[r];if(w(i)&&i.mipmapsAutoUpdate===!0){let t=E(e),r=a.get(i).__webglTexture;n.bindTexture(t,r),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ce(t)===!1){let r=t.textures,i=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=a.get(t),u=r.length>1;if(u)for(let t=0;t<r.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<r.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=a.get(r[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,i,o,0,0,i,o,s,e.NEAREST),d===!0&&(xe.length=0,xe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&xe.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,xe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<r.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let i=a.get(r[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,i,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&d){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ce,this.dispose=function(){for(let e of v){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ne(t):te(t))}v.clear(),m.clear()}}function qi(e,t){function n(n,r=``){let i,a=jt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Ji=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yi=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Xi=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new se(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Wt({vertexShader:Ji,fragmentShader:Yi,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new q(new x(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zi=class extends ie{constructor(e,t){super();let n=this,r=null,a=1,o=null,s=`local-floor`,c=1,l=null,u=null,d=null,p=null,m=null,h=null,g=typeof XRWebGLBinding<`u`,_=new Xi,v={},y=t.getContextAttributes(),b=null,x=null,S=[],C=[],w=new K,T=null,E=null,D=new ae;D.viewport=new qe;let O=new ae;O.viewport=new qe;let k=[D,O],A=new Ye,j=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new Ht,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new Ht,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new Ht,S[e]=t),t.getHandSpace()};function M(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,l||o),n.dispatchEvent({type:e.type,data:e.inputSource}))}function te(){r.removeEventListener(`select`,M),r.removeEventListener(`selectstart`,M),r.removeEventListener(`selectend`,M),r.removeEventListener(`squeeze`,M),r.removeEventListener(`squeezestart`,M),r.removeEventListener(`squeezeend`,M),r.removeEventListener(`end`,te),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<S.length;e++){let t=C[e];t!==null&&(C[e]=null,S[e].disconnect(t))}j=null,ee=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),m=null,p=null,d=null,r=null,x=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){a=e,n.isPresenting===!0&&i(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,n.isPresenting===!0&&i(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(e){l=e},this.getBaseLayer=function(){return p===null?m:p},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(i){if(r=i,r!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,M),r.addEventListener(`selectstart`,M),r.addEventListener(`selectend`,M),r.addEventListener(`squeeze`,M),r.addEventListener(`squeezestart`,M),r.addEventListener(`squeezeend`,M),r.addEventListener(`end`,te),r.addEventListener(`inputsourceschange`,ne),y.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,i=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?N:f,i=y.stencil?Tt:st);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:a};d=this.getBinding(),p=d.createProjectionLayer(s),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),x=new Mt(p.textureWidth,p.textureHeight,{format:bt,type:Ae,depthTexture:new nt(p.textureWidth,p.textureHeight,i,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new Mt(m.framebufferWidth,m.framebufferHeight,{format:bt,type:Ae,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(s),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=C.length){C.push(n),r=e;break}else if(C[e]===null){C[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),A.near=O.near=D.near=t,A.far=O.far=D.far=n,(j!==A.near||ee!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),j=A.near,ee=A.far),A.layers.mask=e.layers.mask|6,D.layers.mask=A.layers.mask&-5,O.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;re(A,i);for(let e=0;e<a.length;e++)re(a[e],i);A.projectionMatrix.copy(D.projectionMatrix),A.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),ie(e,A,i)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ve*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(p!==null||m!==null)return c},this.setFoveation=function(e){c=e,p!==null&&(p.fixedFoveation=e),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(A)},this.getCameraTexture=function(e){return v[e]};let P=null;function oe(t,i){if(u=i.getViewerPose(l||o),h=i,u!==null){let t=u.views;m!==null&&(e.setRenderTargetFramebuffer(x,m.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(m!==null)a=m.getViewport(r);else{let t=d.getViewSubImage(p,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=k[n];o===void 0&&(o=new ae,o.layers.enable(n),o.viewport=new qe,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new se,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<S.length;e++){let t=C[e],n=S[e];t!==null&&n!==void 0&&n.update(t,i,l||o)}P&&P(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let ce=new Jt;ce.setAnimationLoop(oe),this.setAnimationLoop=function(e){P=e},this.dispose=function(){}}},Qi=new Nt,$i=new H;$i.set(-1,0,0,0,1,0,0,0,1);function ea(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,v(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Qi.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply($i),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function ta(e,t,n,r){let a={},o={};function s(e,t){let n=t.program;r.uniformBlockBinding(e,n,a[e.id])}function c(e,n){let i=a[e.id];i===void 0&&(h(e),i=l(e),a[e.id]=i,e.addEventListener(`dispose`,_));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;o[e.id]!==c&&(u(e),o[e.id]=c)}function l(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function u(t){let n=a[t.id],r=t.uniforms,i=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)d(t[n],e,n,i);else d(t,e,0,i)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(t,n,r,i){if(p(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=g(i,!0);f(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else f(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function f(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)m(i[n],e,n)===!0&&(t=!0);return t}return m(i,r,a)}function m(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function h(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=g(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function g(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?i(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):i(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function _(t){let n=t.target;n.removeEventListener(`dispose`,_),e.deleteBuffer(a[n.id]),delete a[n.id],delete o[n.id]}function v(){for(let t in a)e.deleteBuffer(a[t]);a={},o={}}return{bind:s,update:c,dispose:v}}var na=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ra=null;function ia(){return ra===null&&(ra=new g(na,16,16,Ft,Se),ra.name=`DFG_LUT`,ra.minFilter=Pe,ra.magFilter=Pe,ra.wrapS=Ke,ra.wrapT=Ke,ra.generateMipmaps=!1,ra.needsUpdate=!0),ra}var aa=class{constructor(e={}){let{canvas:t=zt(),context:n=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:g=Ae}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);_=n.getContextAttributes().alpha}else _=s;let v=g,y=new Set([k,R,rt]),b=new Set([Ae,st,Ve,Tt,kt,Ie]),x=new Uint32Array(4),S=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]},w=null,E=null,D=[],O=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,ee=!1,M=null,te=null,ne=null,re=null;this._outputColorSpace=T;let ie=0,ae=0,N=null,P=-1,oe=null,se=new qe,ce=new qe,le=null,ue=new V(0),de=0,F=t.width,I=t.height,fe=1,pe=null,me=null,L=new qe(0,0,F,I),he=new qe(0,0,F,I),ge=!1,z=new o,_e=new ye,ve=!1,be=!1,xe=new Nt,Ce=new G,we=new qe,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function De(){return N===null?fe:1}let B=n;function H(e,n){return t.getContext(e,n)}let ke,je,U,Me,W,Ne,Pe,Fe,Le,Re,ze,Be,He,Ue,We,Ge,Ke,Je,Ye,Xe,Ze,Qe,$e;try{let e={alpha:!0,depth:r,stencil:a,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,nt,!1),t.addEventListener(`webglcontextrestored`,at,!1),t.addEventListener(`webglcontextcreationerror`,ot,!1),B===null){let t=`webgl2`;if(B=H(t,e),B===null)throw H(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}et()}catch(e){throw t.removeEventListener(`webglcontextlost`,nt,!1),t.removeEventListener(`webglcontextrestored`,at,!1),t.removeEventListener(`webglcontextcreationerror`,ot,!1),u(`WebGLRenderer: `+e.message),e}function et(){ke=new Tn(B),ke.init(),Ze=new qi(B,ke),je=new an(B,ke,e,Ze),U=new Gi(B,ke),je.reversedDepthBuffer&&h&&U.buffers.depth.setReversed(!0),te=B.createFramebuffer(),ne=B.createFramebuffer(),re=B.createFramebuffer(),Me=new On(B),W=new Ti,Ne=new Ki(B,ke,U,W,je,Ze,Me),Pe=new wn(j),Fe=new Yt(B),Qe=new nn(B,Fe),Le=new En(B,Fe,Me,Qe),Re=new An(B,Le,Fe,Qe,Me),Je=new kn(B,je,Ne),We=new on(W),ze=new wi(j,Pe,ke,je,Qe,We),Be=new ea(j,W),He=new ki,Ue=new Ii(ke),Ke=new tn(j,Pe,U,Re,_,l),Ge=new Wi(j,Re,je),$e=new ta(B,Me,je,U),Ye=new rn(B,ke,Me),Xe=new Dn(B,ke,Me),Me.programs=ze.programs,j.capabilities=je,j.extensions=ke,j.properties=W,j.renderLists=He,j.shadowMap=Ge,j.state=U,j.info=Me}v!==1009&&(A=new Mn(v,t.width,t.height,c,r,a));let tt=new Zi(j,B);this.xr=tt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=ke.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ke.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(e){e!==void 0&&(fe=e,this.setSize(F,I,!1))},this.getSize=function(e){return e.set(F,I)},this.setSize=function(e,n,r=!0){tt.isPresenting?i(`WebGLRenderer: Can't change size while VR device is presenting.`):(F=e,I=n,t.width=Math.floor(e*fe),t.height=Math.floor(n*fe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(F*fe,I*fe).floor()},this.setDrawingBufferSize=function(e,n,r){F=e,I=n,fe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(v===1009)u(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){i(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}A.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(se)},this.getViewport=function(e){return e.copy(L)},this.setViewport=function(e,t,n,r){e.isVector4?L.set(e.x,e.y,e.z,e.w):L.set(e,t,n,r),U.viewport(se.copy(L).multiplyScalar(De()).round())},this.getScissor=function(e){return e.copy(he)},this.setScissor=function(e,t,n,r){e.isVector4?he.set(e.x,e.y,e.z,e.w):he.set(e,t,n,r),U.scissor(ce.copy(he).multiplyScalar(De()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(e){U.setScissorTest(ge=e)},this.setOpaqueSort=function(e){pe=e},this.setTransparentSort=function(e){me=e},this.getClearColor=function(e){return e.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor(...arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=y.has(t)}if(e){let e=N.texture.type,t=b.has(e),n=Ke.getClearColor(),r=Ke.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(x[0]=i,x[1]=a,x[2]=o,x[3]=r,B.clearBufferuiv(B.COLOR,0,x)):(S[0]=i,S[1]=a,S[2]=o,S[3]=r,B.clearBufferiv(B.COLOR,0,S))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),M=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,nt,!1),t.removeEventListener(`webglcontextrestored`,at,!1),t.removeEventListener(`webglcontextcreationerror`,ot,!1),Ke.dispose(),He.dispose(),Ue.dispose(),Ne.dispose(),W.dispose(),Pe.dispose(),Re.dispose(),Le.dispose(),Qe.dispose(),$e.dispose(),ze.dispose(),tt.dispose(),tt.removeEventListener(`sessionstart`,ht),tt.removeEventListener(`sessionend`,gt),K.stop()};function nt(e){e.preventDefault(),m(`WebGLRenderer: Context Lost.`),ee=!0}function at(){m(`WebGLRenderer: Context Restored.`),ee=!1;let e=Me.autoReset,t=Ge.enabled,n=Ge.autoUpdate,r=Ge.needsUpdate,i=Ge.type;et(),Me.autoReset=e,Ge.enabled=t,Ge.autoUpdate=n,Ge.needsUpdate=r,Ge.type=i}function ot(e){u(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function lt(e){let t=e.target;t.removeEventListener(`dispose`,lt),ut(t)}function ut(e){dt(e),W.remove(e)}function dt(e){let t=W.get(e).programs;t!==void 0&&(t.forEach(function(e){ze.releaseProgram(e)}),e.isShaderMaterial&&ze.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Te);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Ot(e,t,n,r,i);U.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Le.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Qe.setup(i,r,s,n,c);let h,g=Ye;if(c!==null&&(h=Fe.get(c),g=Xe,g.setIndex(h)),i.isMesh)r.wireframe===!0?(U.setLineWidth(r.wireframeLinewidth*De()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),U.setLineWidth(e*De()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(ke.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Fe.get(c).bytesPerElement:1,o=W.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ft(e,t,n,r){M!==null&&e.isNodeMaterial&&M.setObject(r,e),ve===!0&&We.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ct(e,t,r),e.side=0,e.needsUpdate=!0,Ct(e,t,r),e.side=2):Ct(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),M!==null&&M.renderStart(e,t,n),E=Ue.get(n),E.init(t),O.push(E),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),E.setupLights(),M!==null&&M.updateLights(E.state.lightsArray),be=this.localClippingEnabled,ve=We.init(this.clippingPlanes,be),ve===!0&&We.setGlobalState(this.clippingPlanes,t),M!==null&&Ge.render(E.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ft(o,n,t,e),r.add(o)}else ft(i,n,t,e),r.add(i)}}),E=O.pop(),M!==null&&M.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=W.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ke.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pt=null;function mt(e){pt&&pt(e)}function ht(){K.stop()}function gt(){K.start()}let K=new Jt;K.setAnimationLoop(mt),typeof self<`u`&&K.setContext(self),this.setAnimationLoop=function(e){pt=e,tt.setAnimationLoop(e),e===null?K.stop():K.start()},tt.addEventListener(`sessionstart`,ht),tt.addEventListener(`sessionend`,gt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){u(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ee===!0)return;M!==null&&M.renderStart(e,t);let n=tt.enabled===!0&&tt.isPresenting===!0,r=A!==null&&(N===null||n)&&A.begin(j,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(t),t=tt.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,N),E=Ue.get(e,O.length),E.init(t),E.state.textureUnits=Ne.getTextureUnits(),O.push(E),xe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?_e.setFromArrayCamera(t):z.setFromProjectionMatrix(xe,Oe,t.reversedDepth),be=this.localClippingEnabled,ve=We.init(this.clippingPlanes,be),w=He.get(e,D.length),w.init(),D.push(w),this.info.render.frame++,tt.enabled===!0&&tt.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&_t(e,t,-1/0,j.sortObjects)}_t(e,t,0,j.sortObjects),w.finish(),M!==null&&M.updateLights(E.state.lightsArray),j.sortObjects===!0&&w.sort(pe,me),Ee=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,Ee&&Ke.addToRenderList(w,e),this.info.autoReset===!0&&this.info.reset(),ve===!0&&We.beginShadows();let i=E.state.shadowsArray;if(Ge.render(i,e,t),ve===!0&&We.endShadows(),(r&&A.hasRenderPass())===!1){let n=w.opaque,r=w.transmissive;if(E.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)yt(n,r,e,i[t]);Ee&&Ke.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vt(w,e,n,n.viewport)}}else r.length>0&&yt(n,r,e,t),Ee&&Ke.render(e),vt(w,e,t)}N!==null&&ae===0&&(Ne.updateMultisampleRenderTarget(N),Ne.updateRenderTargetMipmap(N)),r&&A.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),Qe.resetDefaultState(),P=-1,oe=null,O.pop(),O.length>0?(E=O[O.length-1],Ne.setTextureUnits(E.state.textureUnits),ve===!0&&We.setGlobalState(j.clippingPlanes,E.state.camera)):E=null,D.pop(),w=D.length>0?D[D.length-1]:null,M!==null&&M.renderEnd()};function _t(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)E.pushLight(e),e.castShadow&&E.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?_e:z;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&we.setFromMatrixPosition(e.matrixWorld).applyMatrix4(xe);let i=Re.update(e),a=e.material;a.visible&&w.push(e,i,a,n,we.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?_e:z;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Re.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),we.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),we.copy(e.boundingSphere.center)),we.applyMatrix4(e.matrixWorld).applyMatrix4(xe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&w.push(e,i,c,n,we.z,s,t)}}else a.visible&&w.push(e,i,a,n,we.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_t(i[e],t,n,r)}function vt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;E.setupLightsView(n),ve===!0&&We.setGlobalState(j.clippingPlanes,n),r&&U.viewport(se.copy(r)),i.length>0&&bt(i,t,n),a.length>0&&bt(a,t,n),o.length>0&&bt(o,t,n),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function yt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[r.id]===void 0){let e=ke.has(`EXT_color_buffer_half_float`)||ke.has(`EXT_color_buffer_float`);E.state.transmissionRenderTarget[r.id]=new Mt(1,1,{generateMipmaps:!0,type:e?Se:Ae,minFilter:ct,samples:Math.max(4,je.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}let i=E.state.transmissionRenderTarget[r.id],o=r.viewport||se;i.setSize(o.z*j.transmissionResolutionScale,o.w*j.transmissionResolutionScale);let s=j.getRenderTarget(),c=j.getActiveCubeFace(),l=j.getActiveMipmapLevel();j.setRenderTarget(i),j.getClearColor(ue),de=j.getClearAlpha(),de<1&&j.setClearColor(0xffffff,.5),j.clear(),Ee&&Ke.render(n);let u=j.toneMapping;j.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),E.setupLightsView(r),ve===!0&&We.setGlobalState(j.clippingPlanes,r),bt(e,n,r),Ne.updateMultisampleRenderTarget(i),Ne.updateRenderTargetMipmap(i),ke.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ne.updateMultisampleRenderTarget(i),Ne.updateRenderTargetMipmap(i))}j.setRenderTarget(s,c,l),j.setClearColor(ue,de),d!==void 0&&(r.viewport=d),j.toneMapping=u}function bt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xt(o,t,n,s,l,c)}}function xt(e,t,n,r,i,a){M!==null&&i.isNodeMaterial&&M.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function St(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Ct(e,t,n){t.isScene!==!0&&(t=Te);let r=W.get(e),i=E.state.lights,a=E.state.shadowsArray,o=i.state.version,s=ze.getParameters(e,i.state,a,t,n,E.state.lightProbeGridArray),c=ze.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Pe.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,lt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Dt(e,s),d}else s.uniforms=ze.getUniforms(e),M!==null&&e.isNodeMaterial&&M.build(e,n,s),e.onBeforeCompile(s,j),d=ze.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=We.uniform),Dt(e,s),r.needsLights=Pt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=St(E.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wt(e,t,n,r,i){let a=W.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Ct(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Et(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Vr.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Dt(e,t){let n=W.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Ot(e,t,n,r,i){t.isScene!==!0&&(t=Te),Ne.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?j.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:jt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Pe.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=j.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=W.get(r),y=E.state.lights;if(ve===!0&&(be===!0||e!==oe)){let t=e===oe&&r.id===P;We.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==We.numPlanes||v.numIntersection!==We.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===St(E.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?wt(r,t,i,s,h):Ct(r,t,i),M&&r.isNodeMaterial&&M.onUpdateProgram(r,S,v));let w=!1,T=!1,D=!1,O=S.getUniforms(),k=v.uniforms;if(U.useProgram(S.program)&&(w=!0,T=!0,D=!0),r.id!==P&&(P=r.id,T=!0),w||oe!==e){U.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(B,`projectionMatrix`,e.projectionMatrix),O.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(B,Ce.setFromMatrixPosition(e.matrixWorld)),je.logarithmicDepthBuffer&&O.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),oe!==e&&(oe=e,T=!0,D=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(B,`sunShadowMap`,y.state.sunShadowMap,Ne),y.state.directionalShadowMap.length>0&&O.setValue(B,`directionalShadowMap`,y.state.directionalShadowMap,Ne),y.state.spotShadowMap.length>0&&O.setValue(B,`spotShadowMap`,y.state.spotShadowMap,Ne),y.state.pointShadowMap.length>0&&O.setValue(B,`pointShadowMap`,y.state.pointShadowMap,Ne)),i.isSkinnedMesh){O.setOptional(B,i,`bindMatrix`),O.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(B,`boneTexture`,e.boneTexture,Ne))}i.isBatchedMesh&&(O.setOptional(B,i,`batchingTexture`),O.setValue(B,`batchingTexture`,i._matricesTexture,Ne),O.setOptional(B,i,`batchingIdTexture`),O.setValue(B,`batchingIdTexture`,i._indirectTexture,Ne),O.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(B,`batchingColorTexture`,i._colorsTexture,Ne));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Je.update(i,n,S),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=ia()),T){if(O.setValue(B,`toneMappingExposure`,j.toneMappingExposure),v.needsLights&&At(k,D),a&&r.fog===!0&&Be.refreshFogUniforms(k,a),Be.refreshMaterialUniforms(k,r,fe,I,E.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=C,t=0;for(let n of E.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution}Vr.upload(B,Et(v),k,Ne)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Vr.upload(B,Et(v),k,Ne),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(B,`center`,i.center),O.setValue(B,`modelViewMatrix`,i.modelViewMatrix),O.setValue(B,`normalMatrix`,i.normalMatrix),O.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];$e.update(n,S),$e.bind(n,S)}}return S}function At(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Pt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return ae},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=W.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),W.get(e.texture).__webglTexture=t,W.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=W.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,ie=t,ae=n;let r=null,i=!1,a=!1;if(e){let o=W.get(e);if(o.__useDefaultFramebuffer!==void 0){U.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),se.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest,U.viewport(se),U.scissor(ce),U.setScissorTest(le),P=-1;return}if(o.__webglFramebuffer===void 0)Ne.setupRenderTarget(e);else if(o.__hasExternalTextures)Ne.rebindTextures(e,W.get(e.texture).__webglTexture,W.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&W.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ne.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=W.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ne.useMultisampledRTT(e)===!1?W.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,se.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest}else se.copy(L).multiplyScalar(fe).floor(),ce.copy(he).multiplyScalar(fe).floor(),le=ge;if(n!==0&&(r=te),U.bindFramebuffer(B.FRAMEBUFFER,r)&&U.drawBuffers(e,r),U.viewport(se),U.scissor(ce),U.setScissorTest(le),i){let r=W.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=W.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=W.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}P=-1};function Ft(e){let t=W.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=je.textureFormatReadable(e.format),t.__typeReadable=je.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){u(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=W.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){U.bindFramebuffer(B.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let d=Ft(o);if(d.__formatReadable===!1){u(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(d.__typeReadable===!1){u(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,Ze.convert(c),Ze.convert(l),a)}finally{let e=N===null?null:W.get(N).__webglFramebuffer;U.bindFramebuffer(B.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=W.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){U.bindFramebuffer(B.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let d=Ft(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,Ze.convert(l),Ze.convert(u),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let p=N===null?null:W.get(N).__webglFramebuffer;U.bindFramebuffer(B.FRAMEBUFFER,p);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await it(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(f),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ne.setTexture2D(e,0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),U.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Ze.convert(t.format),_=Ze.convert(t.type),v;t.isData3DTexture?(Ne.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ne.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(Ne.setTexture2D(t,0),v=B.TEXTURE_2D),U.activeTexture(B.TEXTURE0),U.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),U.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),U.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=U.getParameter(B.UNPACK_ROW_LENGTH),b=U.getParameter(B.UNPACK_IMAGE_HEIGHT),x=U.getParameter(B.UNPACK_SKIP_PIXELS),S=U.getParameter(B.UNPACK_SKIP_ROWS),C=U.getParameter(B.UNPACK_SKIP_IMAGES);U.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),U.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),U.pixelStorei(B.UNPACK_SKIP_PIXELS,l),U.pixelStorei(B.UNPACK_SKIP_ROWS,u),U.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=W.get(e),r=W.get(t),h=W.get(n.__renderTarget),g=W.get(r.__renderTarget);U.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),U.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,W.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,W.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);U.bindFramebuffer(B.READ_FRAMEBUFFER,null),U.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||W.has(e)){let n=W.get(e),r=W.get(t);U.bindFramebuffer(B.READ_FRAMEBUFFER,ne),U.bindFramebuffer(B.DRAW_FRAMEBUFFER,re);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);U.bindFramebuffer(B.READ_FRAMEBUFFER,null),U.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);U.pixelStorei(B.UNPACK_ROW_LENGTH,y),U.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),U.pixelStorei(B.UNPACK_SKIP_PIXELS,x),U.pixelStorei(B.UNPACK_SKIP_ROWS,S),U.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),U.unbindTexture()},this.initRenderTarget=function(e){W.get(e).__webglFramebuffer===void 0&&Ne.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ne.setTextureCube(e,0):e.isData3DTexture?Ne.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ne.setTexture2DArray(e,0):Ne.setTexture2D(e,0),U.unbindTexture()},this.resetState=function(){ie=0,ae=0,N=null,U.reset(),Qe.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Oe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(e),t.unpackColorSpace=jt._getUnpackColorSpace()}},Y={orange:{deep:`#573619`,mid:`#AE6729`,bright:`#F09342`,glow:`#FFB370`},green:{deep:`#19432D`,mid:`#388A5E`,bright:`#5CD695`,glow:`#80FFBB`},violet:{deep:`#311C4A`,mid:`#683E98`,bright:`#A467E9`,glow:`#C999FF`},n:{ink:`#120F15`,asphalt:`#252D29`,concrete:`#514B58`,putty:`#938476`,tile:`#B6C3BC`,paper:`#EADFD7`,dusk:`#252D29`,slate:`#514B58`,sage:`#B6C3BC`,plaster:`#938476`}},oa=e=>e instanceof V?e:new V(e);function sa(e=1){let t=e>>>0||1;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ca(e,t,n=[1,1]){let i=document.createElement(`canvas`);i.width=i.height=e,t(i.getContext(`2d`),e);let a=new Fe(i);return a.colorSpace=T,a.wrapS=a.wrapT=r,a.repeat.set(n[0],n[1]),a.anisotropy=8,a}function la(e,t,n,r,i,a=.5,o=1.6){for(let s=0;s<r;s++)e.fillStyle=i[n()*i.length|0],e.globalAlpha=.15+n()*.5,e.beginPath(),e.arc(n()*t,n()*t,a+n()*(o-a),0,Math.PI*2),e.fill();e.globalAlpha=1}var ua={plaster({base:e=Y.n.plaster,stain:t=Y.n.slate,seed:n=3}={}){return ca(512,(r,i)=>{let a=sa(n);r.fillStyle=e,r.fillRect(0,0,i,i),la(r,i,a,2600,[t,`#ffffff`,e],.4,1.3);for(let e=0;e<9;e++){let e=r.createRadialGradient(a()*i,a()*i,4,a()*i,a()*i,90+a()*120);e.addColorStop(0,`rgba(0,0,0,0.05)`),e.addColorStop(1,`rgba(0,0,0,0)`),r.fillStyle=e,r.fillRect(0,0,i,i)}})},tiles({base:e=Y.n.paper,grout:t=Y.n.slate,n=6,vary:r=.06,accent:i=null,accentRate:a=0,seed:o=5}={}){return ca(512,(s,c)=>{let l=sa(o),u=c/n;s.fillStyle=t,s.fillRect(0,0,c,c);let d=new V(e);for(let e=0;e<n;e++)for(let t=0;t<n;t++){let n=d.clone().offsetHSL(0,0,(l()-.5)*r);s.fillStyle=i&&l()<a?i:`#${n.getHexString()}`,s.fillRect(t*u+1.5,e*u+1.5,u-3,u-3);let o=s.createLinearGradient(t*u,e*u,t*u+u,e*u+u);o.addColorStop(0,`rgba(255,255,255,0.10)`),o.addColorStop(1,`rgba(0,0,0,0.10)`),s.fillStyle=o,s.fillRect(t*u+1.5,e*u+1.5,u-3,u-3)}})},terrazzo({base:e=Y.n.sage,chips:t=[Y.n.paper,Y.n.slate,Y.orange.mid,Y.violet.mid],seed:n=7}={}){return ca(512,(r,i)=>{let a=sa(n);r.fillStyle=e,r.fillRect(0,0,i,i),la(r,i,a,1800,t,.8,3.2)})},concrete({base:e=Y.n.slate,seed:t=11}={}){return ca(512,(n,r)=>{let i=sa(t);n.fillStyle=e,n.fillRect(0,0,r,r),la(n,r,i,4200,[`#000000`,`#ffffff`,e],.3,1.2),n.strokeStyle=`rgba(0,0,0,0.18)`,n.lineWidth=2;for(let e=1;e<4;e++)n.beginPath(),n.moveTo(0,e*r/4),n.lineTo(r,e*r/4),n.stroke();for(let e=0;e<14;e++)n.fillStyle=`rgba(0,0,0,${.03+i()*.05})`,n.fillRect(i()*r,0,6+i()*30,r)})},ribbed({base:e=Y.n.slate,n:t=24}={}){return ca(256,(n,r)=>{let i=r/t;for(let a=0;a<t;a++){let t=n.createLinearGradient(a*i,0,a*i+i,0);t.addColorStop(0,`#000`),t.addColorStop(.5,e),t.addColorStop(1,`#000`),n.fillStyle=t,n.fillRect(a*i,0,i+1,r)}n.fillStyle=`rgba(255,255,255,0.04)`,n.fillRect(0,0,r,r)})},wood({base:e=`#7a5a3c`,dark:t=`#3b2a1c`,planks:n=6,seed:r=13}={}){return ca(512,(i,a)=>{let o=sa(r),s=a/n;for(let r=0;r<n;r++){i.fillStyle=`#${new V(e).offsetHSL(0,0,(o()-.5)*.08).getHexString()}`,i.fillRect(0,r*s,a,s),i.strokeStyle=t,i.globalAlpha=.22,i.lineWidth=1;for(let e=0;e<14;e++){let e=r*s+o()*s;i.beginPath(),i.moveTo(0,e),i.bezierCurveTo(a*.3,e+(o()-.5)*6,a*.6,e+(o()-.5)*6,a,e),i.stroke()}i.globalAlpha=.8,i.fillStyle=t,i.fillRect(0,r*s,a,1.5),i.fillRect(o()*a,r*s,1.5,s),i.globalAlpha=1}})},wallpaper({base:e=Y.n.plaster,motif:t=Y.green.mid,seed:n=17}={}){return ca(256,(r,i)=>{let a=sa(n);r.fillStyle=e,r.fillRect(0,0,i,i),r.strokeStyle=t,r.globalAlpha=.35,r.lineWidth=2;for(let e=0;e<4;e++)for(let t=0;t<4;t++){let n=t*64+(e%2?32:0),i=e*64+32;r.beginPath(),r.arc(n,i,14,0,Math.PI*2),r.stroke(),r.beginPath(),r.moveTo(n,i-26),r.lineTo(n,i+26),r.stroke()}r.globalAlpha=1,la(r,i,a,500,[`#000`,`#fff`],.3,1)})},asphalt({base:e=`#2b2733`,seed:t=19}={}){return ca(512,(n,r)=>{let i=sa(t);n.fillStyle=e,n.fillRect(0,0,r,r),la(n,r,i,6e3,[`#000`,`#6a6478`,`#1a1722`],.4,1.4)})},windows({cols:e=8,rows:t=16,lit:n=.28,colors:r=[Y.orange.bright,Y.orange.glow,Y.green.glow,Y.violet.glow],dark:i=`#0b0912`,seed:a=23}={}){return ca(256,(o,s)=>{let c=sa(a);o.fillStyle=i,o.fillRect(0,0,s,s);let l=s/e,u=s/t;for(let i=0;i<t;i++)for(let t=0;t<e;t++)c()>n||(o.fillStyle=r[c()*r.length|0],o.globalAlpha=.35+c()*.65,o.fillRect(t*l+l*.2,i*u+u*.25,l*.6,u*.5));o.globalAlpha=1})}};function X(e={}){return new Lt({color:oa(e.color??`#ffffff`),map:e.map??null,roughness:e.rough??.85,metalness:e.metal??0,emissive:oa(e.emissive??`#000000`),emissiveIntensity:e.emissiveIntensity??1,emissiveMap:e.emissiveMap??null,transparent:!!e.transparent||(e.opacity??1)<1,opacity:e.opacity??1,side:e.side??0})}function da(e,t=2.2,n=null){let r=new W({color:oa(e).clone().multiplyScalar(t),map:n});return r.toneMapped=!0,r}var fa=`"PingFang SC","Hiragino Sans GB","Noto Sans SC","Microsoft YaHei",system-ui,sans-serif`;function pa(e,t={}){let n=t.w??512,r=t.h??256,i=document.createElement(`canvas`);i.width=n,i.height=r;let a=i.getContext(`2d`);t.bg&&(a.fillStyle=t.bg,a.fillRect(0,0,n,r)),t.border&&(a.strokeStyle=t.border,a.lineWidth=6,a.strokeRect(6,6,n-12,r-12));let o=e.map(e=>typeof e==`string`?{text:e}:e),s=(r-o.reduce((e,t)=>e+(t.size??64)*1.25,0))/2;a.textBaseline=`middle`,a.textAlign=t.align===`left`?`left`:`center`;for(let e of o){let r=e.size??64;a.font=`${e.weight??600} ${r}px ${e.font??fa}`,a.fillStyle=e.color??t.color??`#ffffff`,s+=r*.625,a.fillText(e.text,t.align===`left`?t.pad??24:n/2,s,n-2*(t.pad??24)),s+=r*.625}let c=new Fe(i);return c.colorSpace=T,c.anisotropy=8,c}function ma(e,t={}){let n=t.width??1,r=t.height??.5,i=pa(e,{w:512,h:Math.max(64,Math.round(512*r/n)),...t}),a=t.lit?new W({map:i,color:new V(1,1,1).multiplyScalar(t.strength??1.6),transparent:!t.bg}):new Lt({map:i,roughness:.9,transparent:!t.bg}),o=new q(new x(n,r),a);return o.userData.signTexture=i,o}var ha={w:.9,h:2.05,wallT:.24},ga=1.6,_a=new wt(1,1,1),va=new x(1,1),ya=class{constructor(e){this.id=e,this.group=new z,this.group.name=`place:${e}`,this.colliders=[],this.lights=[],this.updaters=[]}add(e){return this.group.add(e),e}collider(e,t,n,r,i){let a={minX:Math.min(e,t),maxX:Math.max(e,t),minZ:Math.min(n,r),maxZ:Math.max(n,r),tag:i,enabled:!0};return this.colliders.push(a),a}box(e){let[t,n,r]=e.size,[i,a,o]=e.pos,s=new q(_a,e.mat);s.scale.set(t,n,r),s.position.set(i,a,o),e.rotY&&(s.rotation.y=e.rotY),s.castShadow=e.shadow??!0,s.receiveShadow=!0,this.group.add(s);let c=a-n/2<1.9&&a+n/2>.25;if(e.collide??c){let n=e.rotY&&Math.abs(Math.sin(e.rotY))>.7,a=(n?r:t)/2,s=(n?t:r)/2;this.collider(i-a,i+a,o-s,o+s,e.tag)}return s}static tiled(e,t,n){let r=e.clone();return r.repeat.set(t,n),r.needsUpdate=!0,r}floor(e,t,n,{y:r=0,cx:i=0,cz:a=0}={}){let o=new q(va,n);return o.rotation.x=-Math.PI/2,o.scale.set(e,t,1),o.position.set(i,r,a),o.receiveShadow=!0,this.add(o)}ceiling(e,t,n,{y:r=2.6,cx:i=0,cz:a=0}={}){let o=new q(va,n);return o.rotation.x=Math.PI/2,o.scale.set(e,t,1),o.position.set(i,r,a),this.add(o)}wall(e,t,n,r,i,a,{t:o=ha.wallT,y0:s=0,collide:c=!0}={}){let l=Math.abs(t-r)<1e-6,u=Math.abs(l?n-e:r-t);return this.box({size:l?[u,i,o]:[o,i,u],pos:[(e+n)/2,s+i/2,(t+r)/2],mat:a,collide:c})}doorWall(e){let t=e.w??ha.w,n=e.doorH??ha.h,r=ha.wallT,[i,a]=e.at,[o,s]=e.span,c=e.h,l=e.facing[0]===`z`,u=l?i:a,d=(t,n,o,s)=>{if(n-t<.001||s-o<.001)return;let c=(t+n)/2,u=n-t;this.box({size:l?[u,s-o,r]:[r,s-o,u],pos:l?[c,(o+s)/2,a]:[i,(o+s)/2,c],mat:e.mat,collide:o<1.9})};d(o,u-t/2,0,c),d(u+t/2,s,0,c);let f=new q(_a,e.mat);f.scale.set(l?t:r,c-n,l?r:t),f.position.set(i,n+(c-n)/2,a),this.group.add(f);let p={"z+":0,"x+":Math.PI/2,"z-":Math.PI,"x-":-Math.PI/2}[e.facing],m=new G(Math.sin(p),0,Math.cos(p));return{position:new G(i,0,a).addScaledVector(m,r/2),yaw:p,w:t,h:n}}point(e,t,n,r={}){let i=new E(oa(e),t,r.distance??9,r.decay??1.8);return i.position.set(...n),r.shadow&&(i.castShadow=!0,i.shadow.mapSize.set(512,512),i.shadow.bias=-.004,i.shadow.radius=4),this.lights.push(i),this.add(i)}spot(e,t,n,r,i={}){let a=new O(oa(e),t,i.distance??12,i.angle??.7,i.penumbra??.6,i.decay??1.6);return a.position.set(...n),a.target.position.set(...r),i.shadow&&(a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.bias=-.0015,a.shadow.radius=5),this.lights.push(a),this.add(a.target),this.add(a)}lamp(e,t,n,r=2.4){let i=new q(_a,da(e,r));return i.scale.set(...t),i.position.set(...n),this.add(i)}sign(e,t={}){let n=ma(e,t);return n.position.set(...t.pos??[0,2,0]),n.rotation.y=t.rotY??0,this.add(n)}onUpdate(e){this.updaters.push(e)}finish(e){let t=this.updaters;return{id:this.id,group:this.group,colliders:this.colliders,lights:this.lights,update(e,n,r){for(let i of t)i(e,n,r)},...e}}},ba=qt({build:()=>Ha}),xa=.7,Sa=2.5,Ca=32.4,wa=3.6,Ta=ha.wallT,Ea=8,Da=18,Oa=-30.6,ka=5,Aa=11,ja=7,Ma=2,Na=2,Pa=`"Kaiti SC","STKaiti","KaiTi",serif`,Fa=(e,t,n)=>`#${new V(e).lerp(new V(t),n).getHexString()}`,Z=(e,t)=>{let n=new V(e);return`rgba(${Math.round(n.r*255)},${Math.round(n.g*255)},${Math.round(n.b*255)},${t})`};function Ia(){let e=Fa(Y.n.tile,Y.n.putty,.18),t=Fa(Y.green.mid,Y.green.deep,.35);return ca(1024,(n,r)=>{let i=sa(41),a=r/wa,o=r/Sa,s=e=>r-e*o;n.fillStyle=e,n.fillRect(0,0,r,r),n.fillStyle=t,n.fillRect(0,s(1.1),r,1.1*o);for(let e=0;e<5200;e++)n.fillStyle=i()<.5?Z(Y.n.ink,.05+i()*.08):Z(Y.n.paper,.04+i()*.07),n.fillRect(i()*r,i()*r,1+i()*2.5,1+i()*2.5);for(let e=0;e<110;e++)n.fillStyle=i()<.6?Z(Y.n.ink,.015+i()*.03):Z(Y.n.paper,.015+i()*.03),n.fillRect(i()*r,0,2+i()*9,r);for(let e=0;e<7;e++){let e=i()*r,t=(.25+i()*.7)*o,a=6+i()*26,s=n.createLinearGradient(0,0,0,t);s.addColorStop(0,Z(Y.n.asphalt,.2)),s.addColorStop(1,Z(Y.n.asphalt,0)),n.fillStyle=s,n.fillRect(e,0,a,t)}for(let e=0;e<16;e++){let e=i()*r,t=s(.15+i()*.9);n.fillStyle=Z(Fa(Y.green.mid,Y.n.tile,.45),.35+i()*.3),n.beginPath(),n.ellipse(e,t,3+i()*10,2+i()*5,i()*3,0,Math.PI*2),n.fill()}n.fillStyle=Y.green.deep,n.fillRect(0,s(1.1)-2,r,6);let c=n.createLinearGradient(0,s(1.36),0,s(.84));c.addColorStop(0,Z(Y.n.asphalt,0)),c.addColorStop(.5,Z(Y.n.asphalt,.26)),c.addColorStop(1,Z(Y.n.asphalt,0)),n.fillStyle=c,n.fillRect(0,s(1.36),r,.52*o);for(let e of[.17,.83]){let t=n.createRadialGradient(e*r,s(1.28),4,e*r,s(1.28),70);t.addColorStop(0,Z(Y.n.ink,.22)),t.addColorStop(1,Z(Y.n.ink,0)),n.fillStyle=t,n.fillRect(e*r-80,s(1.28)-80,160,160)}let l=n.createLinearGradient(0,s(.42),0,s(.1));l.addColorStop(0,Z(Y.n.ink,0)),l.addColorStop(1,Z(Y.n.ink,.3)),n.fillStyle=l,n.fillRect(0,s(.42),r,.32*o),n.fillStyle=Fa(Y.n.concrete,Y.n.ink,.45),n.fillRect(0,s(.1),r,.1*o);let u=n.createLinearGradient(0,0,0,.15*o);u.addColorStop(0,Z(Y.n.ink,.3)),u.addColorStop(1,Z(Y.n.ink,0)),n.fillStyle=u,n.fillRect(0,0,r,.15*o);let d=n.createLinearGradient(0,s(.25),0,s(.1));d.addColorStop(0,Z(Y.n.ink,0)),d.addColorStop(1,Z(Y.n.ink,.25)),n.fillStyle=d,n.fillRect(0,s(.25),r,.15*o);let f=(e,t,r,c,l,u,d)=>{n.save(),n.translate(e*a,s(t)),n.rotate(c),n.scale(a/o,1),n.globalAlpha=.62,n.fillStyle=u,n.strokeStyle=u,n.lineWidth=2,n.textAlign=`center`,n.textBaseline=`middle`;let f=l*5.4,p=l*2.9;n.strokeRect(-f/2,-p/2,f,p),n.font=`700 ${l}px "PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif`,n.fillText(r,0,-l*.62),n.font=`700 ${Math.round(l*.8)}px "PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif`,n.fillText(`电话 135 0000 0000`,0,l*.72,f-8),n.globalAlpha=.86,n.fillStyle=d,n.beginPath(),n.ellipse(l*.95,l*.74,l*1.75,l*.52,-.06,0,Math.PI*2),n.fill(),n.globalAlpha=.25,n.fillStyle=u,n.beginPath(),n.ellipse(l*1.2,l*.8,l*1.5,l*.3,-.06,0,Math.PI*2),n.fill(),n.globalAlpha=.5,n.fillStyle=d;for(let e=0;e<26;e++)n.fillRect(-f/2+i()*f,-p/2+i()*p,1+i()*5,1+i()*2);n.restore()},p=Fa(Y.violet.deep,Y.n.ink,.45);f(1.02,1.66,`疏通管道`,-.05,22,p,e),f(2.58,1.47,`开锁换锁`,.04,22,p,e),f(2.92,1.88,`家电维修`,-.02,20,p,e),f(1.3,1.36,`搬家拉货`,.07,20,p,e),f(1.92,.72,`疏通管道`,.03,22,Fa(Y.n.ink,Y.green.deep,.4),t)})}function La(){return ca(1024,(e,t)=>{let n=sa(53),r=t/1.88,i=Ta*r,a=t-Ta*r,o=.16*r;e.fillStyle=Fa(Y.n.putty,Y.n.asphalt,.38),e.fillRect(0,0,t,t),e.fillStyle=Fa(Y.green.deep,Y.n.putty,.22),e.fillRect(0,0,i+o,t),e.fillRect(a-o,0,t-a+o,t);let s=[Y.n.paper,Y.n.paper,Y.n.paper,Y.n.paper,Y.n.paper,Y.n.concrete,Y.n.concrete,Y.n.concrete,Y.n.concrete,Y.green.mid];for(let r=0;r<5200;r++){e.fillStyle=s[n()*s.length|0],e.globalAlpha=.25+n()*.45;let r=n()*t,i=n()*t,a=.8+n()*2.6;e.beginPath(),e.ellipse(r,i,a,a*(.5+n()*.5),n()*3,0,Math.PI*2),e.fill()}e.globalAlpha=1;let c=e.createLinearGradient(i,0,a,0);c.addColorStop(0,Z(Y.n.paper,0)),c.addColorStop(.5,Z(Y.n.paper,.1)),c.addColorStop(1,Z(Y.n.paper,0)),e.fillStyle=c,e.fillRect(i,0,a-i,t),e.fillStyle=Fa(Y.orange.mid,Y.n.ink,.35),e.fillRect(i+o-1.5,0,3,t),e.fillRect(a-o-1.5,0,3,t),e.fillRect(i+o,0,a-i-2*o,3),e.fillRect(i+o,t/2-1.5,a-i-2*o,3);for(let r=0;r<9;r++){let r=n()*t,i=n()*t,a=30+n()*80,o=e.createRadialGradient(r,i,2,r,i,a);o.addColorStop(0,Z(Y.n.ink,.12)),o.addColorStop(1,Z(Y.n.ink,0)),e.fillStyle=o,e.fillRect(r-a,i-a,a*2,a*2)}let l=.15*r,u=e.createLinearGradient(i,0,i+l,0);u.addColorStop(0,Z(Y.n.ink,.42)),u.addColorStop(1,Z(Y.n.ink,0)),e.fillStyle=u,e.fillRect(i,0,l,t);let d=e.createLinearGradient(a-l,0,a,0);d.addColorStop(0,Z(Y.n.ink,0)),d.addColorStop(1,Z(Y.n.ink,.42)),e.fillStyle=d,e.fillRect(a-l,0,l,t)},[1,2*Ca/1.88])}function Ra(e){return ca(1024,(t,n)=>{let r=sa(67),i=n/ha.w,a=n/ha.h,o=e=>n-e*a;t.fillStyle=e,t.fillRect(0,0,n,n);for(let e=0;e<160;e++)t.fillStyle=r()<.5?Z(Y.n.ink,.03+r()*.05):Z(Y.violet.bright,.02+r()*.035),t.fillRect(r()*n,0,1+r()*5,n);for(let e of[.55,1.45]){let n=.12*i,r=.78*i,a=o(e+.34),s=o(e-.34);t.fillStyle=Z(Y.n.ink,.22),t.fillRect(n,a,r-n,s-a),t.lineWidth=5,t.strokeStyle=Z(Y.n.ink,.55),t.beginPath(),t.moveTo(n,s),t.lineTo(n,a),t.lineTo(r,a),t.stroke(),t.strokeStyle=Z(Y.violet.glow,.22),t.beginPath(),t.moveTo(r,a),t.lineTo(r,s),t.lineTo(n,s),t.stroke();for(let e=n+.045*i;e<r-.02*i;e+=.06*i)t.fillStyle=Z(Y.n.ink,.28),t.fillRect(e,a+14,3,s-a-28),t.fillStyle=Z(Y.violet.glow,.1),t.fillRect(e+3,a+14,2,s-a-28)}t.save(),t.translate(.45*i,o(1.5)),t.scale(1,a/i),t.rotate(Math.PI/4);let s=.115*i;t.fillStyle=Z(Y.violet.bright,.1),t.fillRect(-s,-s,2*s,2*s),t.fillStyle=Z(Y.n.paper,.3),t.fillRect(-s-6,-s-6,30,14),t.fillRect(s-24,s-8,30,14),t.restore();for(let e=0;e<70;e++){t.strokeStyle=Z(Y.n.tile,.05+r()*.1),t.lineWidth=1;let e=(.7+r()*.18)*i,n=o(.86+r()*.32);t.beginPath(),t.moveTo(e,n),t.lineTo(e+(r()-.5)*40,n+(r()-.5)*26),t.stroke()}let c=t.createLinearGradient(0,o(.32),0,n);c.addColorStop(0,Z(Y.n.ink,0)),c.addColorStop(1,Z(Y.n.ink,.5)),t.fillStyle=c,t.fillRect(0,o(.32),n,.32*a),t.strokeStyle=Z(Y.n.ink,.45),t.lineWidth=10,t.strokeRect(0,0,n,n)})}function za(){return ca(256,(e,t)=>{let n=sa(71);e.fillStyle=Fa(Y.n.concrete,Y.violet.deep,.45),e.fillRect(0,0,t,t);for(let r=0;r<2600;r++)e.fillStyle=n()<.5?Z(Y.n.ink,.25):Z(Y.n.putty,.16),e.fillRect(n()*t,n()*t,1,2+n()*3);e.strokeStyle=Z(Y.n.ink,.6),e.lineWidth=10,e.strokeRect(14,14,t-28,t-28);let r=e.createRadialGradient(t/2,t/2,10,t/2,t/2,t*.5);r.addColorStop(0,Z(Y.n.ink,.28)),r.addColorStop(1,Z(Y.n.ink,0)),e.fillStyle=r,e.fillRect(0,0,t,t)})}function Ba(){let e=Fa(Y.n.tile,Y.n.concrete,.35);return ca(256,(t,n)=>{let r=sa(79);t.fillStyle=e,t.fillRect(0,0,n,n);let i=t.createRadialGradient(n/2,n/2,n*.2,n/2,n/2,n*.75);i.addColorStop(0,Z(Y.n.putty,0)),i.addColorStop(1,Z(Y.n.putty,.45)),t.fillStyle=i,t.fillRect(0,0,n,n),t.strokeStyle=Z(Y.n.ink,.55),t.lineWidth=3,t.strokeRect(12,10,n-24,n-20),t.fillStyle=Fa(Y.n.ink,Y.green.deep,.3),t.fillRect(48,40,160,62),t.fillStyle=Z(Y.n.tile,.5),t.fillRect(70,54,116,16),t.fillStyle=Z(Y.n.ink,.8);for(let e=0;e<6;e++)t.fillRect(74+e*19,57,13,10);t.fillStyle=Z(Y.n.tile,.35),t.fillRect(84,82,88,5),t.fillStyle=Z(Y.n.ink,.75),t.textAlign=`center`,t.textBaseline=`middle`,t.font=`700 22px "PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif`,t.fillText(`电表`,n/2,128),t.font=`700 10px "PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif`,t.fillText(`M E T E R`,n/2,146),t.fillStyle=Z(Y.n.paper,.35),t.fillRect(84,164,88,30),t.fillStyle=Z(Y.n.ink,.8),t.beginPath(),t.arc(226,132,5,0,Math.PI*2),t.fill();for(let e=0;e<7;e++){let e=20+r()*(n-40),i=t.createLinearGradient(0,200,0,n);i.addColorStop(0,Z(Y.orange.deep,0)),i.addColorStop(1,Z(Y.orange.deep,.5)),t.fillStyle=i,t.fillRect(e,200,2+r()*5,n-200)}})}function Va(){return ca(128,(e,t)=>{let n=e.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.35,`rgba(255,255,255,0.32)`),n.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=n,e.fillRect(0,0,t,t)})}function Ha(){let e=new ya(`corridor`),t=new wt(1,1,1),n=new l(1,1,1,14),r=new l(1,1,1,14).rotateZ(Math.PI/2),i=new l(1,1,1,14).rotateX(Math.PI/2),o=new j(1,14,10),s=Fa(Y.violet.deep,Y.violet.mid,.28),c={wall:X({map:Ia(),rough:.9}),wallCore:X({color:Fa(Y.n.tile,Y.n.concrete,.45),rough:.92}),floor:X({map:La(),rough:.55}),ceiling:X({map:ya.tiled(ua.plaster({base:Fa(Y.n.tile,Y.n.concrete,.3),stain:Y.n.concrete,seed:31}),1,34),rough:.92}),skirting:X({color:Fa(Y.n.concrete,Y.n.ink,.45),rough:.7}),door:X({map:Ra(s),rough:.5,metal:.25}),frame:X({color:Y.n.dusk,rough:.6}),brass:X({color:Y.orange.mid,rough:.35,metal:.55}),brassDull:X({color:Fa(Y.orange.mid,Y.n.putty,.4),rough:.5,metal:.4}),steel:X({color:Y.n.tile,rough:.35,metal:.55}),steelDark:X({color:Y.n.concrete,rough:.5,metal:.4}),enamel:X({color:Fa(Y.n.paper,Y.n.putty,.4),rough:.3,metal:.1}),meter:X({map:Ba(),rough:.35,metal:.1}),greenPaint:X({color:Y.green.deep,rough:.5,metal:.15}),greenPlastic:X({color:Y.green.mid,rough:.45}),orangeEnamel:X({color:Y.orange.mid,rough:.35,metal:.1}),wood:X({map:ua.wood({base:Fa(Y.orange.deep,Y.orange.mid,.25),dark:Fa(Y.orange.deep,Y.n.ink,.6),planks:3,seed:37}),rough:.6}),woodDark:X({color:Fa(Y.orange.deep,Y.n.ink,.3),rough:.65}),cardboard:X({color:Fa(Y.orange.mid,Y.n.putty,.55),rough:.95}),tape:X({color:Fa(Y.orange.deep,Y.n.putty,.3),rough:.5}),paper:X({color:Fa(Y.n.paper,Y.n.putty,.45),rough:.95}),terracotta:X({color:Fa(Y.orange.deep,Y.orange.mid,.35),rough:.9}),soil:X({color:Fa(Y.orange.deep,Y.n.ink,.6),rough:1}),leaf:X({color:Fa(Y.green.deep,Y.green.mid,.3),rough:.7}),rubber:X({color:Fa(Y.n.ink,Y.n.concrete,.12),rough:.9}),darkGlass:X({color:Fa(Y.n.ink,Y.violet.deep,.3),rough:.25,metal:.2}),concrete:X({color:Fa(Y.n.concrete,Y.n.ink,.35),rough:.95}),violetCloth:X({color:Y.violet.deep,rough:.85}),violetMid:X({color:Fa(Y.violet.mid,Y.violet.deep,.4),rough:.7}),slipperA:X({color:Fa(Y.n.concrete,Y.n.ink,.3),rough:.9}),slipperB:X({color:Fa(Y.green.deep,Y.n.concrete,.3),rough:.9}),jug:X({color:Fa(Y.violet.glow,Y.n.tile,.45),rough:.2,opacity:.5}),mat:X({map:za(),rough:1}),cork:X({color:Fa(Y.orange.deep,Y.n.putty,.35),rough:1}),tubeOn:da(Y.green.glow,2.4),tubeDead:X({color:Fa(Y.n.tile,Y.n.concrete,.6),rough:.4}),tubeFlicker:da(Y.green.glow,2.4),ledGreen:da(Y.green.glow,1.6),bellDot:da(Y.green.bright,.9),orangeGlow:da(Y.orange.glow,2.6),warmStrip:da(Y.orange.glow,3),windowGlass:da(Y.violet.bright,1.15),peephole:new W({color:`#ffffff`})},u=new a,d=(t,n,r)=>{let i=new Te(t,n,r.length);return r.forEach((e,t)=>{u.position.set(e.p[0],e.p[1],e.p[2]),e.s?u.scale.set(e.s[0],e.s[1],e.s[2]):u.scale.set(1,1,1),u.rotation.set(0,e.r??0,0),u.updateMatrix(),i.setMatrixAt(t,u.matrix)}),i.instanceMatrix.needsUpdate=!0,i.frustumCulled=!1,i.receiveShadow=!0,e.add(i)},f=(t,n,r,i)=>e.box({size:t,pos:n,mat:r,collide:!1,rotY:i}),p=(t,n,r,i,a,o)=>{let s=new q(n,r);return s.scale.set(i[0],i[1],i[2]),s.position.set(a[0],a[1],a[2]),o&&s.rotation.set(o[0],o[1],o[2]),(t??e.group).add(s),s},m=new G,h=new G,g=new G(0,1,0),_=(t,r,i,a,o)=>{m.set(r[0],r[1],r[2]),h.set(i[0],i[1],i[2]);let s=new q(n,o),c=m.distanceTo(h);return s.scale.set(a,c,a),s.position.copy(m).add(h).multiplyScalar(.5),s.quaternion.setFromUnitVectors(g,h.sub(m).normalize()),(t??e.group).add(s),s},v=(t,n,r,i,a,o,s,l=0)=>{let u=new ot,d=t===`x`?s>0:s<0,f=d?i:r,p=d?r:i,m=(e,r)=>t===`x`?[n,r,e]:[e,r,n],h=[...m(f,a),...m(p,a),...m(p,o),...m(f,o)],g=e=>(t===`x`?-s:s)*e/wa+l,_=[g(f),a/Sa,g(p),a/Sa,g(p),o/Sa,g(f),o/Sa],v=t===`x`?[s,0,0]:[0,0,s];u.setAttribute(`position`,new ee(h,3)),u.setAttribute(`normal`,new ee([...v,...v,...v,...v],3)),u.setAttribute(`uv`,new ee(_,2)),u.setIndex([0,1,2,0,2,3]);let y=new q(u,c.wall);return y.receiveShadow=!0,e.add(y)},y=e=>e*wa,b=e=>Oa+e*wa,x=e=>e*wa+wa/2,S=e=>e*xa,C=2*(xa+Ta);e.floor(C,2*Ca,c.floor),e.ceiling(C,2*Ca,c.ceiling,{y:Sa});let w=e.doorWall({at:[-(xa+Ta/2),0],facing:`x+`,span:[-32.4,Ca],h:Sa,mat:c.wallCore});v(`x`,-.699,-32.4,-ha.w/2,0,Sa,1),v(`x`,-.699,ha.w/2,Ca,0,Sa,1),v(`x`,-.699,-ha.w/2,ha.w/2,ha.h,Sa,1),e.box({size:[Ta,Sa,2*Ca],pos:[xa+Ta/2,Sa/2,0],mat:c.wallCore,collide:!1}),e.collider(.76,xa+Ta,-32.4,Ca,`wall-opposite`),v(`x`,.699,-32.4,Ca,0,Sa,-1),e.wall(-(xa+Ta),-(Ca+Ta/2),xa+Ta,-(Ca+Ta/2),Sa,c.wallCore),v(`z`,-32.399,-.7,xa,0,Sa,1,.02);let T=Ca+Ta/2;e.box({size:[xa+Ta-.5,Sa,Ta],pos:[-(1.2+Ta)/2,Sa/2,T],mat:c.wallCore}),e.box({size:[xa+Ta-.5,Sa,Ta],pos:[(1.2+Ta)/2,Sa/2,T],mat:c.wallCore}),e.box({size:[1,.9,Ta],pos:[0,.45,T],mat:c.wallCore}),e.box({size:[1,.3999999999999999,Ta],pos:[0,2.3,T],mat:c.wallCore,collide:!1}),v(`z`,32.399,-.7,-.5,0,Sa,-1,.02),v(`z`,32.399,.5,xa,0,Sa,-1,.02),v(`z`,32.399,-.5,.5,0,.9,-1,.02),v(`z`,32.399,-.5,.5,2.1,Sa,-1,.02),f([.012,.1,31.88],[-.694,.05,-16.46],c.skirting),f([.012,.1,31.88],[-.694,.05,16.46],c.skirting),f([.012,.1,2*Ca],[.694,.05,0],c.skirting);let E=[],D=[],O=[],k=[],A=[],M=[],te=[],ne=[],re=[],ie=[],ae=[],N=[],P=[];for(let e of[-1,1])for(let t=-8;t<=Ea;t++){if(e===-1&&t===0)continue;let n=y(t),r=S(e);E.push({p:[r-e*.02,ha.h/2,n],s:[.045,ha.h,ha.w]}),D.push({p:[r,(ha.h+.07)/2,n-.485],s:[.04,ha.h+.07,.07]}),D.push({p:[r,(ha.h+.07)/2,n+.485],s:[.04,ha.h+.07,.07]}),D.push({p:[r,ha.h+.035,n],s:[.04,.07,ha.w+.14]}),O.push({p:[r-e*.08,1,n+e*.36],s:[.035,.035,.035]}),k.push({p:[r-e*.046,1,n+e*.36],s:[.008,.16,.055]}),A.push({p:[r-e*.046,1.5,n],s:[.012,.019,.019]}),M.push({p:[r-e*.047,1.5,n],s:[.013,.011,.011]}),P.push(n),te.push({p:[r-e*.044,1.68,n],s:[.004,.07,.16]}),ne.push({p:[r-e*.009,1.3,n+e*.62],s:[.018,.09,.06]}),re.push({p:[r-e*.019,1.315,n+e*.62],s:[.004,.012,.012]}),ae.push({p:[r-e*.045,1.2,n-e*.68],s:[.09,.24,.2]}),N.push({p:[r-e*.091,1.24,n-e*.68],s:[.003,.045,.11]});let i=e===1&&t===Ma;ie.push({p:[r-e*(i?.33:.29),.006,n+(i?.06:0)],s:[.42,.012,.68],r:i?.16:0})}d(t,c.door,E),d(t,c.frame,D),d(o,c.brass,O),d(t,c.brassDull,k),d(r,c.brass,A),d(t,c.brassDull,te),d(t,c.enamel,ne),d(t,c.bellDot,re),d(t,c.greenPaint,ae),d(t,c.paper,N),d(t,c.mat,ie);let oe=d(r,c.peephole,M),se=P.length,ce=new Float32Array(se),le=new Float32Array(se).fill(-1),ue=new V(Fa(Y.n.ink,Y.violet.deep,.25)),de=new V(Y.violet.glow).multiplyScalar(1.05),F=new V;for(let e=0;e<se;e++)oe.setColorAt(e,ue);oe.instanceColor.needsUpdate=!0;let I=y(ja);p(null,t,c.warmStrip,[.012,.012,.84],[.6499999999999999,.008,I]);let fe=new Ee(new we({map:Va(),color:new V(Y.orange.glow),transparent:!0,opacity:.55,blending:2,depthWrite:!1,fog:!1}));fe.scale.set(1.5,.6,1),fe.position.set(.49999999999999994,.12,I),e.add(fe);let pe=[],me=[],L=[],R=[],he=[],ge=new l(.016,.016,1.2,10).rotateX(Math.PI/2);for(let e=0;e<Da;e++){let t=b(e);pe.push({p:[0,2.48,t],s:[.15,.04,1.3]}),me.push({p:[0,2.45,t-.615],s:[.05,.05,.03]}),me.push({p:[0,2.45,t+.615],s:[.05,.05,.03]}),R.push({p:[.3,2.488,t],s:[.45,.016,.016]}),he.push({p:[.52,2.48,t],s:[.075,.04,.075]}),e!==ka&&e!==Aa&&L.push({p:[0,2.442,t]})}d(t,c.enamel,pe),d(t,c.steelDark,me),d(ge,c.tubeOn,L),d(t,c.steelDark,R),d(t,c.steelDark,he),p(null,ge,c.tubeDead,[1,1,1],[0,2.442,b(ka)]),p(null,ge,c.tubeFlicker,[1,1,1],[0,2.442,b(Aa)]),p(null,i,c.steelDark,[.012,.012,2*Ca],[.52,2.48,0]),p(null,i,c.steelDark,[.01,.01,2*Ca],[.575,2.48,0]);let _e=[];for(let e=-31.5;e<Ca;e+=1.8)_e.push({p:[.5475,2.466,e],s:[.11,.008,.022]});d(t,c.steel,_e);let ve=[],ye=[];for(let e=-4;e<=4;e++)ve.push({p:[-.3,2.484,e*7.2+.4],s:[.055,.032,.055]}),ye.push({p:[-.3,2.466,e*7.2+.43],s:[.006,.004,.006]});d(n,c.enamel,ve),d(t,c.ledGreen,ye);let be=[],xe=[],Se=[];for(let t=-8;t<=6;t+=2){let n=x(t);be.push({p:[.6299999999999999,1.5,n],s:[.14,.7,.5]}),xe.push({p:[.5589999999999999,1.79,n+.19],s:[.004,.012,.012]}),Se.push({p:[.6799999999999999,2.165,n],s:[.012,2.48-1.85,.012]}),e.collider(.5599999999999999,xa,n-.25,n+.25,`meter`)}d(t,c.meter,be),d(t,c.ledGreen,xe),d(n,c.steelDark,Se),f([.08,2.06,.06],[-.54,1.03,-32.37],c.steel),f([.08,2.06,.06],[.34,1.03,-32.37],c.steel),f([.96,.2,.06],[-.1,2.16,-32.37],c.steel),f([.4,2.06,.02],[-.3,1.03,-32.388],c.steelDark),f([.4,2.06,.02],[.1,1.03,-32.388],c.steelDark),f([.008,2.06,.024],[-.1,1.03,-32.388],c.rubber),f([.8,.01,.08],[-.1,.005,-32.36],c.steel),e.sign([{text:`- -`,size:130,color:Y.green.glow,weight:700}],{pos:[-.1,2.16,-32.338],width:.2,height:.08,lit:!0,strength:1.7,bg:Y.n.ink}),f([.54,.18,.05],[-.1,2.38,-32.375],c.steelDark),e.sign([{text:`电梯`,size:72,weight:700},{text:`L I F T`,size:32,weight:500}],{pos:[-.1,2.38,-32.348],width:.5,height:.16,lit:!0,strength:1.35,bg:Y.green.mid,color:Y.n.paper}),f([.1,.24,.015],[.54,1.15,-32.391999999999996],c.steel),p(null,i,c.orangeGlow,[.016,.016,.01],[.54,1.19,-32.379999999999995]),p(null,i,c.steelDark,[.016,.016,.01],[.54,1.11,-32.379999999999995]),e.sign([{text:`＿ 层`,size:150,weight:700},{text:`F L O O R`,size:62,weight:500}],{pos:[.696,1.72,-31.3],rotY:-Math.PI/2,width:.3,height:.2,bg:Y.green.mid,color:Y.n.paper,border:Y.n.paper}),p(null,n,c.steelDark,[.13,.62,.13],[.5,.31,-31.85]),p(null,n,c.concrete,[.115,.02,.115],[.5,.625,-31.85]),e.collider(.37,.7,-31.98,-31.72,`bin`);let Ce=-30.8;f([.012,.68,.98],[-.694,1.55,Ce],c.woodDark),f([.018,.6,.9],[-.689,1.55,Ce],c.cork);let De=Fa(Y.n.paper,Y.n.putty,.25),B=e.sign([{text:`通知`,size:110,font:Pa,weight:700},{text:`本楼道照明`,size:64,font:Pa},{text:`已报修`,size:64,font:Pa},{text:`请耐心等候`,size:64,font:Pa},{text:`N O T I C E`,size:36,weight:500},{text:`物业　　月　　日`,size:40,font:Pa}],{pos:[-.7+.022,1.58,-30.52],rotY:Math.PI/2,width:.21,height:.3,bg:De,color:Y.n.ink});B.rotation.z=.035,e.sign([{text:`失物招领`,size:100,font:Pa,weight:700},{text:`自行车铃`,size:64,font:Pa},{text:`一只`,size:64,font:Pa},{text:`F O U N D`,size:36,weight:500},{text:`请到　　　室认领`,size:44,font:Pa}],{pos:[-.7+.022,1.6,Ce],rotY:Math.PI/2,width:.21,height:.3,bg:De,color:Y.n.ink}),e.sign([{text:`请勿堆放杂物`,size:74,weight:700},{text:`KEEP CORRIDOR CLEAR`,size:30,weight:500}],{pos:[-.7+.022,1.46,-31.07],rotY:Math.PI/2,width:.3,height:.12,bg:Y.green.mid,color:Y.n.paper});let Oe=x(-8);f([.1,.62,.9],[-.7+.05,1.4,Oe],c.greenPaint),e.collider(-.7,-.6,Oe-.45,Oe+.45,`letterboxes`);let H=[],ke=[],Ae=[];for(let e=0;e<3;e++)for(let t=0;t<4;t++){let n=1.2+e*.2,r=Oe-.33+t*.22;H.push({p:[-.598,n,r],s:[.006,.18,.2]}),ke.push({p:[-.594,n+.05,r],s:[.004,.012,.13]}),Ae.push({p:[-.594,n-.03,r],s:[.003,.03,.08]})}d(t,c.steelDark,H),d(t,c.rubber,ke),d(t,c.paper,Ae),p(null,t,c.windowGlass,[1,1.2,.02],[0,1.5,32.589999999999996]);let je=[];for(let e of[-.3,-.1,.1,.3])je.push({p:[e,1.5,32.46],s:[.045,1.2,.09]});for(let e of[1.1,1.3,1.5,1.7,1.9])je.push({p:[0,e,32.46],s:[1,.045,.09]});d(t,c.concrete,je),f([1.12,.04,.14],[0,.88,32.37],c.concrete);{let n=new z;n.position.set(-.4,0,30.95),n.rotation.y=.22,e.add(n),p(n,t,c.wood,[.4,.03,.4],[0,.45,0]);for(let[e,r]of[[-.17,.17],[.17,.17]])p(n,t,c.woodDark,[.035,.44,.035],[e,.22,r]);for(let e of[-.17,.17])p(n,t,c.woodDark,[.035,.92,.035],[e,.46,-.18]);p(n,t,c.wood,[.34,.07,.02],[0,.84,-.18]),p(n,t,c.wood,[.34,.05,.02],[0,.66,-.18]),p(n,t,c.woodDark,[.34,.025,.025],[0,.18,.17]),e.collider(-.64,-.16,30.72,31.18,`chair`)}let U=y(-3);f([.62,.24,.05],[0,2.3,U],c.steelDark),f([.012,.08,.012],[-.24,2.46,U],c.steelDark),f([.012,.08,.012],[.24,2.46,U],c.steelDark);let Me=[{text:`安全出口`,size:80,weight:700},{text:`E X I T`,size:36,weight:500}],Ne={width:.58,height:.2,lit:!0,strength:1.45,bg:Y.green.mid,color:Y.n.paper},Pe=e.sign(Me,{...Ne,pos:[0,2.3,U+.026],rotY:0}),Fe=new q(Pe.geometry,Pe.material);Fe.position.set(0,2.3,U-.026),Fe.rotation.y=Math.PI,e.add(Fe);let Ie=(t,n,r)=>{let i=t*.5599999999999999;f([.28,.6,.02],[i,.3,n-.39],c.wood),f([.28,.6,.02],[i,.3,n+.39],c.wood),f([.28,.018,.76],[i,.1,n],c.wood),f([.28,.018,.76],[i,.35,n],c.wood),f([.28,.02,.8],[i,.6,n],c.wood);for(let[e,a,o]of r){let r=(e===0?.109:.359)+.025;f([.22,.05,.085],[i-t*.02,r,n+a-.052],o),f([.22,.05,.085],[i-t*.02,r,n+a+.052],o)}e.collider(Math.min(i-.14,i+.14),Math.max(i-.14,i+.14),n-.4,n+.4,`shoe-rack`)},Le=new l(.11,.08,.18,12),ze=new Vt(.022,.5,5),Be=(e,t,r,i)=>{p(null,Le,c.terracotta,[1,1,1],[e,t+.09,r]),p(null,n,c.soil,[.1,.01,.1],[e,t+.176,r]);for(let n=0;n<3;n++){let a=i+n*2.1,o=.12+n*.07;p(null,ze,c.leaf,[1,.8+n*.18,1],[e+Math.cos(a)*.03,t+.18+(.8+n*.18)*.25,r+Math.sin(a)*.03],[Math.sin(a)*o,0,-Math.cos(a)*o])}},Ve=-2.2;Ie(1,Ve,[[0,-.2,c.slipperA],[0,.16,c.slipperB],[1,-.05,c.violetCloth]]);{let n=new z;n.position.set(.38,0,x(1)),n.rotation.set(0,.03,-.1),e.add(n);let i=new Re(.31,.02,8,28),a=new Re(.285,.008,6,28);for(let e of[-.52,.52]){p(n,i,c.rubber,[1,1,1],[0,.33,e],[0,Math.PI/2,0]),p(n,a,c.steel,[1,1,1],[0,.33,e],[0,Math.PI/2,0]);for(let r=0;r<3;r++)p(n,t,c.steel,[.004,.57,.004],[0,.33,e],[r*Math.PI/3+.2,0,0]);p(n,r,c.steelDark,[.022,.09,.022],[0,.33,e])}let o=[0,.33,-.52],s=[0,.3,-.08],l=[0,.84,-.22],u=[0,.86,.33],d=[0,.62,.38];_(n,s,l,.016,c.greenPaint),_(n,l,u,.016,c.greenPaint),_(n,s,d,.018,c.greenPaint),_(n,o,s,.011,c.greenPaint),_(n,o,l,.01,c.greenPaint),_(n,u,d,.019,c.greenPaint),_(n,d,[0,.33,.52],.013,c.steel),_(n,u,[0,1,.3],.012,c.steel),p(n,r,c.steel,[.011,.44,.011],[0,1,.3]),p(n,r,c.rubber,[.016,.09,.016],[-.19,1,.3]),p(n,r,c.rubber,[.016,.09,.016],[.19,1,.3]),_(n,l,[0,.9,-.235],.012,c.steel),p(n,t,c.rubber,[.13,.045,.25],[0,.92,-.24]),p(n,t,c.steelDark,[.13,.012,.34],[0,.69,-.6]),_(n,[.05,.69,-.72],[.05,.33,-.52],.006,c.steelDark),_(n,[-.05,.69,-.72],[-.05,.33,-.52],.006,c.steelDark),p(n,r,c.steelDark,[.035,.03,.035],[0,.3,-.08]),_(n,[.04,.3,-.08],[.04,.16,-.02],.008,c.steelDark),p(n,t,c.rubber,[.09,.015,.05],[.085,.16,-.02]),_(n,[-.03,.3,-.14],[-.14,.02,-.26],.007,c.steelDark),p(n,t,c.steelDark,[.26,.17,.2],[0,.8,.5]),e.collider(.36,.7,x(1)-.86,x(1)+.86,`bicycle`)}{let t=x(3),r=new l(.035,.135,.08,14);for(let[e,i]of[[.55,t-.3],[.56,t+.02]])p(null,n,c.jug,[.135,.38,.135],[e,.19,i]),p(null,r,c.jug,[1,1,1],[e,.42,i]),p(null,n,c.violetMid,[.03,.05,.03],[e,.485,i]);f([.26,.24,.32],[.56,.12,t+.45],c.cardboard,.08),f([.262,.004,.05],[.56,.241,t+.45],c.tape,.08),e.collider(.41,.7,t-.45,t+.62,`bottles`)}{let n=x(-3)+.2,r=new l(.15,.19,.4,4,1,!0).rotateY(Math.PI/4);for(let e=0;e<3;e++)p(null,r,c.greenPlastic,[1,1,1],[.54,.2+e*.075,n]),p(null,t,c.greenPlastic,[.215,.02,.215],[.54,.41+e*.075,n]);_(null,[.6,.02,n-.42],[.685,.86,n-.5],.022,c.violetCloth),_(null,[.685,.86,n-.5],[.69,.98,n-.51],.009,c.woodDark),e.collider(.4,.7,n-.55,n+.15,`stools`)}Ie(1,x(-5),[[0,-.22,c.slipperB],[0,.1,c.slipperA],[1,.18,c.slipperA]]),Be(.56,.61,x(-5)+.2,.4);{let t=new z;t.position.set(.6,0,x(-7)),t.rotation.z=-.11,e.add(t);for(let e of[0,-.045])_(t,[e,0,-.34],[e,1.3+e,-.34],.009,c.steel),_(t,[e,0,.34],[e,1.3+e,.34],.009,c.steel);for(let e of[.25,.5,.75,1,1.25])p(t,i,c.steel,[.006,.006,.68],[0,e,0]);for(let e of[.4,.85,1.2])p(t,i,c.steel,[.006,.006,.68],[-.045,e,0]);e.collider(.46,.7,x(-7)-.38,x(-7)+.38,`drying-rack`)}{let t=x(7);f([.3,.3,.42],[.54,.15,t],c.cardboard),f([.302,.004,.05],[.54,.301,t],c.tape),f([.24,.22,.34],[.55,.41,t+.02],c.cardboard,.18),f([.26,.2,.28],[.56,.1,t+.42],c.cardboard,-.1),e.collider(.39,.7,t-.22,t+.58,`boxes`)}let He=x(-2),Ue=-.7+.16;f([.32,.6,.5],[Ue,.38,He],c.wood),f([.34,.02,.54],[Ue,.69,He],c.woodDark);for(let e of[-.13,.13])for(let t of[-.21,.21])f([.035,.08,.035],[Ue+e,.04,He+t],c.woodDark);f([.008,.13,.44],[-.3759999999999999,.585,He],c.woodDark),f([.008,.38,.44],[-.3759999999999999,.3,He],c.woodDark),p(null,o,c.brassDull,[.014,.014,.014],[-.36199999999999993,.585,He]),p(null,o,c.brassDull,[.014,.014,.014],[-.36199999999999993,.4,He+.16]),f([.2,.045,.15],[-.5599999999999999,.7225,He+.17],c.paper,.1),e.collider(-.7,-.3699999999999999,He-.27,He+.27,`cabinet`);{let r=x(-4);e.box({size:[.18,.8,.65],pos:[-.61,1.1,r],mat:c.orangeEnamel}),f([.008,.7,.55],[-.518,1.1,r],c.steelDark),f([.006,.36,.4],[-.7+.187,1,r],c.darkGlass),f([.02,.1,.02],[-.7+.195,1.1,r+.245],c.steel),e.sign([{text:`消火栓`,size:80,weight:700},{text:`FIRE HOSE`,size:36,weight:500}],{pos:[-.512,1.33,r],rotY:Math.PI/2,width:.4,height:.14,bg:Y.orange.mid,color:Y.n.paper});for(let e of[.52,.7])p(null,n,c.orangeEnamel,[.065,.42,.065],[-.6,.21,r+e]),p(null,n,c.steelDark,[.022,.08,.022],[-.6,.46,r+e]),p(null,t,c.rubber,[.03,.02,.1],[-.6,.5,r+e-.03]);e.collider(-.7,-.7+.17,r+.44,r+.78,`extinguishers`)}{let t=x(-6);f([.3,.26,.4],[-.54,.13,t-.1],c.greenPaint),f([.3,.26,.4],[-.53,.39,t-.08],c.greenPaint,.12),f([.26,.02,.36],[-.53,.515,t-.08],c.rubber,.12),p(null,n,c.jug,[.135,.38,.135],[-.55,.19,t+.38]),p(null,n,c.violetMid,[.03,.05,.03],[-.55,.405,t+.38]),e.collider(-.7,-.38,t-.32,t+.52,`crates`)}{let t=x(2);p(null,new l(.15,.12,.26,14),c.greenPlastic,[1,1,1],[-.52,.13,t+.3]),p(null,n,c.rubber,[.138,.006,.138],[-.52,.262,t+.3]),_(null,[-.52,.06,t+.3],[-.675,1.26,t+.14],.012,c.woodDark),_(null,[-.5,.05,t-.3],[-.68,1.32,t-.22],.012,c.woodDark),f([.05,.11,.3],[-.5,.055,t-.3],c.terracotta),f([.02,.24,.24],[-.685,.13,t-.62],c.steelDark),f([.02,.3,.025],[-.685,.4,t-.62],c.steelDark),e.collider(-.7,-.36,t-.76,t+.46,`mop`)}{let t=x(4);f([.26,.22,.34],[-.55,.11,t-.22],c.paper,.06),f([.264,.224,.012],[-.55,.11,t-.22],c.tape,.06),f([.012,.224,.344],[-.55,.11,t-.22],c.tape,.06),f([.26,.025,.26],[-.53,.3,t+.32],c.wood);for(let e of[-.1,.1])for(let n of[-.1,.1])f([.03,.29,.03],[-.53+e,.145,t+.32+n],c.woodDark);e.collider(-.7,-.4,t-.4,t+.46,`papers`)}Ie(-1,x(5),[[0,.2,c.slipperA],[0,-.14,c.violetCloth],[1,.02,c.slipperB]]),f([.2,.06,.26],[-.56,.64,x(5)-.15],c.violetMid,.1);for(let e=0;e<3;e++)Be(-.56,0,x(6)-.3+e*.3,.9+e*1.7);e.collider(-.7,-.44,x(6)-.42,x(6)+.42,`pots`);let We=[e.point(Y.green.glow,0,[0,2.36,b(8)],{distance:9,decay:1.8}),e.point(Y.green.glow,0,[0,2.36,b(9)],{distance:9,decay:1.8}),e.point(Y.green.glow,0,[0,2.36,b(7)],{distance:9,decay:1.8})];e.point(Y.green.bright,3.6,[0,2.14,U],{distance:5,decay:1.8}),e.point(Y.violet.bright,4.8,[0,1.5,32.05],{distance:11,decay:1.6}),e.point(Y.orange.bright,4.2,[.5399999999999999,.06,I],{distance:4.5,decay:1.8});let Ge=new Float32Array(Da).fill(1);Ge[ka]=0;let Ke=c.tubeFlicker.color.clone(),qe=new V(Fa(Y.green.deep,Y.n.tile,.25)),Je=sa(97),Ye=2.5,Xe=0,Ze=!0,Qe=3*wa,$e=Qe/2;return e.onUpdate((e,t,n)=>{let r=n?n.player:void 0,i=!!r&&Number.isFinite(r.z),a=i?Math.max(-32.4,Math.min(Ca,r.z)):0;t>=Ye&&(Xe=t+.08,Ye=t+2+Je()*5);let o=t>=Xe;o!==Ze&&(Ze=o,c.tubeFlicker.color.copy(o?Ke:qe)),Ge[Aa]=o?1:.04;for(let e=0;e<3;e++){let t=e+3*Math.round((a-Oa-e*wa)/Qe);t<0?t+=3:t>=Da&&(t-=3);let n=Oa+t*wa,r=Math.abs(n-a)/$e,i=We[e];i.position.z=n,i.intensity=r>=1?0:Na*(1-r*r)*Ge[t]}let s=Math.min(1,e*5),l=Math.min(1,e*2.2),u=!1;for(let e=0;e<se;e++){let t=0;if(i){let n=Math.abs(P[e]-a);t=n<.7?1:n<2?1-(n-.7)/1.3:0,t*=t}let n=ce[e],r=n+(t-n)*(t>n?s:l);ce[e]=r,Math.abs(r-le[e])>.004&&(le[e]=r,oe.setColorAt(e,F.lerpColors(ue,de,r)),u=!0)}u&&(oe.instanceColor.needsUpdate=!0)}),e.finish({env:{fog:`#1F382B`,fogDensity:.05,background:`#1F382B`,ambient:Y.green.deep,ambientGround:Y.n.ink,ambientIntensity:.45,exposure:.85},door:w,bounds:{minX:-(xa+Ta),maxX:xa+Ta,minZ:-32.4,maxZ:Ca},thingSpots:[{pos:[.5599999999999999,.61,Ve]},{pos:[Ue,.7,He-.12]}],extra:{doorLeafColor:s}})}var Ua=qt({build:()=>Ga}),Wa=2.6;function Ga(){let e=new ya(`home`),t=ua.wood({base:`#8a5a34`,dark:`#3a2313`,planks:8}),n=X({map:ya.tiled(t,2,1),rough:.55}),r=X({map:ya.tiled(t,3,3),rough:.55}),i=ua.plaster({base:`#d9cbbb`,stain:`#bfae9a`}),a=X({map:i,color:`#e6d8c8`,rough:.9}),o=X({map:i,color:`#bdb0a2`,rough:.95}),s=X({color:Y.orange.deep,rough:.6}),c=X({color:Y.orange.mid,map:ua.wood({base:`#9a6234`,planks:3}),rough:.6}),u=X({color:`#6a4424`,map:ua.wood({base:`#7a4c28`,planks:3,seed:31}),rough:.6}),d=X({color:Y.n.paper,rough:.3,metal:.1}),f=X({color:Y.n.tile,rough:.35,metal:.85}),p=X({color:Y.n.ink,rough:.5}),m=X({color:Y.violet.deep,rough:1}),h=X({color:`#b9a999`,rough:1}),g=X({map:ya.tiled(ua.tiles({base:Y.n.tile,grout:Y.n.concrete,n:8}),2,1),rough:.35});e.floor(1.4,3.4,n,{cx:0,cz:1.7}),e.floor(4.8,5.4,r,{cx:-.2,cz:-2.7}),e.ceiling(1.4,3.4,o,{y:Wa,cx:0,cz:1.7}),e.ceiling(4.8,5.4,o,{y:Wa,cx:-.2,cz:-2.7});let _=e.doorWall({at:[0,3.52],facing:`z-`,span:[-.82,.82],h:Wa,mat:a});e.wall(-.82,0,-.82,3.52,Wa,a),e.wall(.82,0,.82,3.52,Wa,a),e.wall(-2.72,.12,-.82,.12,Wa,a),e.wall(.82,.12,2.32,.12,Wa,a),e.wall(-2.72,.12,-2.72,-5.52,Wa,a);let v=e.doorWall({at:[2.32,-.7],facing:`x-`,span:[-5.52,.12],h:Wa,mat:a,w:.7,doorH:2}),y=e.doorWall({at:[.95,-5.52],facing:`z+`,span:[-2.72,2.32],h:Wa,mat:a,w:.8,doorH:2.05});for(let[t,n,r,i]of[[-2.6,-5.4,-2.6,0],[-2.6,-5.4,.5,-5.4],[1.4,-5.4,2.2,-5.4],[2.2,-5.4,2.2,-1.1]]){let a=n===i,o=a?r-t:i-n;e.box({size:a?[o,.1,.02]:[.02,.1,o],pos:[(t+r)/2,.05,(n+i)/2],mat:s,collide:!1,shadow:!1})}let b=-.7+.175,S=2.05;e.box({size:[.35,.04,1.2],pos:[b,.83,S],mat:c}),e.box({size:[.33,.14,1.16],pos:[b,.74,S],mat:u,collide:!1});for(let t of[-.56,.56])for(let n of[-.14,.14])e.box({size:[.035,.81,.035],pos:[b+n,.405,S+t],mat:u,collide:!1});e.collider(-.7,-.35,1.4499999999999997,2.65);let C=[],w=X({color:Y.green.deep,rough:1}),T=X({color:Y.orange.bright,metal:.9,rough:.35});for(let t=0;t<3;t++){let n=2.3899999999999997-t*.3,r=new q(new l(.105,.105,.004,32),w);r.position.set(-.5149999999999999,.852,n),e.add(r);let i=new q(new Re(.108,.005,8,40),T);i.rotation.x=Math.PI/2,i.position.set(-.5149999999999999,.853,n),e.add(i),C.push({pos:[-.5149999999999999,.854,n],pad:r})}let E=new q(new l(.07,.1,.2,20,1,!0),da(Y.orange.glow,1.05));E.material.side=2,E.position.set(b,1.13,1.5499999999999998),e.add(E);let D=new q(new l(.02,.05,.2,12),f);D.position.set(b,.95,1.5499999999999998),e.add(D);let O=e.point(Y.orange.glow,2.4,[-.3649999999999999,1.22,1.5499999999999998],{distance:9,decay:1.5,shadow:!0}),k=new W({color:new V(Y.orange.mid)}),A=new q(new x(.9,.35),k);A.position.set(0,2.275,3.395),A.rotation.y=Math.PI,e.add(A);let j=new q(new x(.9,.35),new W({map:ca(256,(e,t)=>{e.clearRect(0,0,t,t),e.strokeStyle=`rgba(18,15,21,0.55)`,e.lineWidth=1.5;for(let n=-t;n<t*2;n+=20)e.beginPath(),e.moveTo(n,0),e.lineTo(n+t,t),e.stroke(),e.beginPath(),e.moveTo(n+t,0),e.lineTo(n,t),e.stroke()},[3,1]),transparent:!0}));j.position.set(0,2.275,3.39),j.rotation.y=Math.PI,e.add(j);let ee=new W({color:new V(Y.n.ink)}),M=new q(new x(.9,.04),ee);M.position.set(0,2.12,3.388),M.rotation.y=Math.PI,e.add(M);let te=X({color:Y.orange.deep,rough:.6});for(let[t,n,r,i]of[[.98,.04,0,2.47],[.04,.39,-.47,2.275],[.04,.39,.47,2.275]])e.box({size:[t,n,.03],pos:[r,i,3.385],mat:te,collide:!1,shadow:!1});let ne=e.point(Y.orange.mid,.9,[0,2.2,2.9],{distance:5,decay:1.6}),re=pa([{text:``,size:40}],{w:512,h:128,bg:Y.n.ink}),ie=new q(new x(.62,.155),new W({map:re,color:new V(1.5,1.5,1.5)}));ie.position.set(-.7+.022,1.62,2.07),ie.rotation.y=Math.PI/2,e.add(ie),e.box({size:[.02,.185,.65],pos:[-.695,1.62,2.07],mat:p,collide:!1,shadow:!1}),e.box({size:[.28,.03,.8],pos:[.56,.5,.75],mat:c,collide:!1}),e.box({size:[.28,.03,.8],pos:[.56,.22,.75],mat:c,collide:!1});for(let t of[-.38,.38])e.box({size:[.28,.5,.03],pos:[.56,.25,.75+t],mat:u,collide:!1});e.collider(.42,.7,.35,1.15);let ae=X({color:Y.green.mid,rough:1});for(let t of[-.09,.07])e.box({size:[.22,.05,.09],pos:[.56,.26,.6+t],mat:ae,collide:!1,rotY:t>0?.12:0});e.box({size:[.03,.3,.4],pos:[.69,1.9,2.4],mat:d,collide:!1}),e.lamp(Y.orange.glow,[.012,.02,.012],[.69,1.3,1.5],3),e.box({size:[.012,.12,.08],pos:[.695,1.3,1.5],mat:d,collide:!1,shadow:!1}),e.box({size:[.6,.86,2.3],pos:[-2.3,.43,-1.45],mat:u}),e.box({size:[.64,.04,2.34],pos:[-2.3,.88,-1.45],mat:X({color:Y.n.putty,map:ua.terrazzo({base:Y.n.putty}),rough:.5}),collide:!1}),e.box({size:[.02,.6,2.34],pos:[-2.59,1.2,-1.45],mat:g,collide:!1,shadow:!1}),e.box({size:[.42,.012,.5],pos:[-2.3,.905,-.75],mat:p,collide:!1});for(let t of[-.11,.11]){let n=new q(new Re(.07,.008,6,24),f);n.rotation.x=Math.PI/2,n.position.set(-2.3,.915,-.75+t),e.add(n)}e.box({size:[.5,.12,.6],pos:[-2.35,1.72,-.75],mat:f,collide:!1}),e.box({size:[.2,.76,.2],pos:[-2.5,2.2,-.75],mat:f,collide:!1}),e.lamp(Y.orange.glow,[.1,.012,.06],[-2.33,1.655,-.75],3),e.spot(Y.orange.bright,7,[-2.33,1.64,-.75],[-1.9,.6,-1.2],{angle:1.15,penumbra:.9,distance:6,decay:1.4}),e.box({size:[.55,.5,2.3],pos:[-2.32,2.05,-1.45],mat:u,collide:!1}),e.box({size:[.4,.02,.5],pos:[-2.3,.9,-2.2],mat:f,collide:!1});let N=new q(new Re(.07,.01,8,16,Math.PI),f);N.position.set(-2.5,1,-2.2),N.rotation.y=Math.PI/2,e.add(N);let P={x:-2.33,y:.9,z:-1.55};e.box({size:[.36,.28,.5],pos:[P.x,P.y+.14,P.z],mat:d,collide:!1});let oe=new q(new wt(.012,.22,.33),X({color:Y.n.ink,rough:.2,emissive:Y.green.deep,emissiveIntensity:.6}));oe.position.set(P.x+.186,P.y+.14,P.z+.065),e.add(oe);let se=pa([{text:`03:47`,size:84,color:Y.green.glow,font:`ui-monospace,Menlo,monospace`}],{w:256,h:128,bg:Y.n.ink}),ce=new q(new x(.1,.05),new W({map:se,color:new V(2,2,2)}));ce.position.set(P.x+.1815,P.y+.21,P.z-.18),ce.rotation.y=Math.PI/2,e.add(ce);let le={intensity:0},ue=e.doorWall({at:[-2.02,-3.2],facing:`x+`,span:[-3.6,-2.8],h:1.9,mat:d,w:.7,doorH:1.84});e.box({size:[.46,1.9,.8],pos:[-2.37,.95,-3.2],mat:d,collide:!0}),e.box({size:[.7,.03,.82],pos:[-2.25,1.915,-3.2],mat:d,collide:!1});let de=ca(512,(e,t)=>{let n=e.createLinearGradient(0,0,0,t);n.addColorStop(0,Y.violet.deep),n.addColorStop(.55,Y.violet.mid),n.addColorStop(.8,Y.orange.deep),n.addColorStop(1,Y.n.ink),e.fillStyle=n,e.fillRect(0,0,t,t);let r=9,i=()=>(r=r*16807%0x7fffffff)/0x7fffffff;for(let n=0;n<3;n++){let r=-20;for(;r<t;){let a=30+i()*60,o=120+i()*220-n*30;e.fillStyle=[`#2a1a40`,`#1c1230`,`#120F15`][n],e.fillRect(r,t-o,a,o);for(let s=t-o+8;s<t-6;s+=12)for(let t=r+5;t<r+a-6;t+=9)i()>.22+n*.05||(e.fillStyle=i()<.82?Y.orange.glow:i()<.6?Y.green.glow:Y.violet.glow,e.globalAlpha=.35+i()*.6,e.fillRect(t,s,4,5),e.globalAlpha=1);r+=a+i()*14}}});de.wrapS=de.wrapT=Ke;let F=new W({map:de,color:new V(1.25,1.25,1.25)}),I=new q(new x(1.4,1.4),F);I.position.set(-1.2,1.6,-5.395),e.add(I);let fe=X({color:Y.n.concrete,rough:.5,metal:.4});for(let[t,n,r,i]of[[1.5,.05,-1.2,2.32],[1.5,.05,-1.2,.88],[.05,1.45,-1.93,1.6],[.05,1.45,-.47,1.6],[.035,1.4,-1.2,1.6]])e.box({size:[t,n,.05],pos:[r,i,-5.375],mat:fe,collide:!1,shadow:!1});for(let t=0;t<9;t++)e.box({size:[.012,1.4,.012],pos:[-1.84+t*.16,1.6,-5.385],mat:p,collide:!1,shadow:!1});e.box({size:[1.5,.03,.2],pos:[-1.2,.87,-5.3],mat:c,collide:!1});let pe=new q(new x(.75,1.6,12,1),X({color:Y.violet.glow,rough:1,opacity:.4,side:2}));{let e=pe.geometry.attributes.position;for(let t=0;t<e.count;t++)e.setZ(t,Math.sin(e.getX(t)*26)*.025);pe.geometry.computeVertexNormals()}pe.position.set(-1.62,1.58,-5.3),e.add(pe),e.box({size:[1.7,.025,.025],pos:[-1.2,2.4,-5.3],mat:f,collide:!1,shadow:!1}),e.spot(Y.violet.bright,6,[-1.2,1.9,-5.3],[-.6,0,-2.6],{angle:.85,penumbra:.9,distance:9,decay:1.4}),e.box({size:[1.2,.42,.42],pos:[-1.35,.21,-.22],mat:u}),e.box({size:[.5,.42,.4],pos:[-1.35,.63,-.24],mat:X({color:Y.n.concrete,rough:.5}),collide:!1});let me=new W({color:new V(Y.violet.glow)});me.map=ca(128,(e,t)=>{let n=5;for(let r=0;r<t;r+=2)for(let i=0;i<t;i+=2){n=n*16807%0x7fffffff;let t=90+n%150;e.fillStyle=`rgb(${t},${t},${t})`,e.fillRect(i,r,2,2)}},[1,1]);let L=new q(new x(.4,.31),me);L.position.set(-1.35,.64,-.445),L.rotation.y=Math.PI,e.add(L);let R=e.point(Y.violet.glow,1.1,[-1.35,.66,-.8],{distance:5,decay:1.7});e.onUpdate((e,t)=>{let n=.8+.2*Math.sin(t*61)*Math.sin(t*17.3);R.intensity=1.1*n,me.color.set(Y.violet.glow).multiplyScalar(1.4*n),me.map.offset.set(t*13%1,t*7.7%1)}),e.box({size:[1.2,.3,2],pos:[1.6,.17,-2.5],mat:u}),e.box({size:[1.16,.16,1.96],pos:[1.6,.4,-2.5],mat:h,collide:!1}),e.box({size:[1.2,.1,1.2],pos:[1.6,.5,-2.85],mat:m,collide:!1,rotY:.02}),e.box({size:[.6,.1,.36],pos:[1.62,.53,-1.75],mat:h,collide:!1,rotY:-.1}),e.box({size:[1.24,.75,.05],pos:[1.6,.55,-1.48],mat:u,collide:!1}),e.lamp(Y.orange.glow,[.05,.07,.05],[.9,.56,-1.82],1.6),e.point(Y.orange.glow,2.6,[.86,.72,-1.9],{distance:7,decay:1.5}),e.box({size:[.4,.5,.36],pos:[.78,.25,-1.72],mat:c}),e.floor(1.6,1.1,X({color:Y.violet.mid,map:ua.wallpaper({base:Y.violet.deep,motif:Y.orange.mid}),rough:1}),{y:.006,cx:-.5,cz:-2.9}),e.box({size:[.8,.04,.5],pos:[-.5,.4,-2.9],mat:c});for(let t of[-.34,.34])for(let n of[-.2,.2])e.box({size:[.04,.38,.04],pos:[-.5+t,.19,-2.9+n],mat:u,collide:!1});let he=f;for(let t of[-.3,.3])e.box({size:[.015,1,.015],pos:[-.05+t,.5,-4.75],mat:he,collide:!1,rotY:0});for(let t=0;t<5;t++)e.box({size:[.6,.01,.01],pos:[-.05,1,-4.95+t*.1],mat:he,collide:!1,shadow:!1});e.box({size:[.62,.015,.44],pos:[-.05,.99,-4.75],mat:X({color:Y.n.tile,opacity:.25}),collide:!1,shadow:!1}),e.collider(-.38,.28,-4.98,-4.52),e.box({size:[.32,.03,.32],pos:[-2.2,.45,-4.9],mat:X({color:Y.green.mid,rough:.5})});for(let t of[-.12,.12])for(let n of[-.12,.12])e.box({size:[.025,.44,.025],pos:[-2.2+t,.22,-4.9+n],mat:f,collide:!1});e.sign([{text:`　月`,size:60,color:Y.orange.deep},{text:`· · · · · · ·`,size:34,color:Y.n.concrete},{text:`· · · · · · ·`,size:34,color:Y.n.concrete}],{width:.3,height:.42,bg:Y.n.paper,pos:[1.5,1.55,-.004],rotY:Math.PI});let ge=e.sign([{text:`03:47`,size:150,color:Y.green.glow,font:`ui-monospace,Menlo,monospace`}],{width:.3,height:.12,bg:Y.n.ink,lit:!0,strength:1.8,pos:[-1.35,1.25,-.004],rotY:Math.PI});e.onUpdate((e,t)=>{ge.material.color.setScalar(t%1<.5?1.8:1.45)});let _e=e.doorWall({at:[1.5,-4.45],facing:`x-`,span:[-5,-3.9],h:2.1,mat:u,w:.8,doorH:1.9});e.box({size:[.58,2.1,1.1],pos:[1.91,1.05,-4.45],mat:u,collide:!0});let ve=(t,n)=>{let r=new z;r.position.copy(t.position),r.rotation.y=t.yaw;let i=new W({color:new V(n).multiplyScalar(2.4)}),a=.012,o=(e,t,n,a)=>{let o=new q(new x(e,t),i);o.position.set(n,a,.004),r.add(o)};return o(a,t.h,-t.w/2-a,t.h/2),o(a,t.h,t.w/2+a,t.h/2),o(t.w+2*a,a,0,t.h+a),o(t.w,a*1.5,0,.008),r.visible=!1,e.add(r),r};return e.finish({env:{fog:`#2A1D16`,fogDensity:.03,ambient:`#8a5a34`,ambientGround:`#2A1D16`,ambientIntensity:1.1,background:`#2A1D16`},door:_,bounds:{minX:-2.6,maxX:2.2,minZ:-5.4,maxZ:3.4},spawn:{x:.9,z:-2.6,yaw:-2.2},thingSpots:[],extra:{console:{slots:C,readingTex:re,reading:ie},transom:{paneMat:k,stripMat:ee,light:ne},lamp:O,windowMat:F,microwave:{door:oe,light:le,displayTex:se,out:[P.x,P.y+.283,P.z]},spots:{umbrella:[.56,.515,.86],kettle:[-2.28,.9,-1.12],"cup-noodles":[-2.22,.9,-1.95],"single-sock":[-.05,1,-4.74],"goldfish-bowl":[-.5,.42,-2.9],"alarm-clock":[.78,.5,-1.72],"potted-plant":[-2.2,.465,-4.9],radio:[-1.75,.42,-.22]},annex:{"bathroom-door":{anchor:v,seam:ve(v,Y.green.glow),leafColor:`#c9c0b2`,frame:!0},wardrobe:{anchor:_e,seam:ve(_e,Y.violet.glow),leafColor:`#5c3a1f`,frame:!1},fridge:{anchor:ue,seam:ve(ue,Y.orange.glow),leafColor:Y.n.paper,frame:!1},"balcony-door":{anchor:y,seam:ve(y,Y.violet.glow),leafColor:`#4a4650`,frame:!0}}}})}var Ka=qt({build:()=>fo}),qa=2.7,Ja=4.88,Ya=-44.4,Xa=-43.7,Za=.9,Qa=[-1.5,-9.9,-18.3,-26.7,-35.1],$a=8,eo=[-1,1],to=.14,no=`"Kaiti SC","STKaiti","KaiTi",serif`,ro=new wt(1,1,1),io=new l(.5,.5,1,8),ao=new x(1,1);function oo(e,t,n,r,{cast:i=!1}={}){let a=new Te(t,n,r.length),o=new Nt,s=new c,l=new ne,u=new G,d=new G,f=new V;return r.forEach((e,t)=>{u.set(e.p[0],e.p[1],e.p[2]),d.set(e.s[0],e.s[1],e.s[2]),s.setFromEuler(l.set(0,e.ry??0,0)),a.setMatrixAt(t,o.compose(u,s,d)),a.setColorAt(t,f.set(e.c??`#ffffff`))}),a.castShadow=i,a.receiveShadow=!0,e.add(a)}function so(e,t,n,r,i={}){let a=Math.max(64,Math.round(512*r/n)),o=Math.round(a*.46),s=[{text:e,size:o,weight:700,font:i.font}];return t&&s.push({text:t,size:Math.round(o*.45),weight:500}),ma(s,{width:n,height:r,...i})}var co=e=>new q(e.geometry,e.material),lo=[Y.orange.mid,Y.orange.bright,Y.orange.mid,`#D98A4A`,Y.orange.deep,Y.orange.bright,`#C97B38`,Y.orange.mid,Y.orange.bright,Y.n.paper,Y.n.paper,Y.n.tile,Y.n.putty,Y.n.paper,Y.n.tile,Y.green.mid,Y.green.bright,Y.green.mid,Y.green.deep,Y.violet.mid],uo=e=>lo[e()*lo.length|0];function fo(){let e=new ya(`konbini`),t=ua.tiles({base:Y.n.paper,grout:Y.n.putty,n:4,vary:.05,seed:31});t.repeat.set(7.48/1.8,49.76/1.8);let n=ua.tiles({base:Y.n.paper,grout:Y.n.tile,n:4,vary:.03,seed:37});n.repeat.set(7.48/2.4,49.76/2.4);let r=ca(512,(e,t)=>{let n=sa(41);e.fillStyle=Y.n.paper,e.fillRect(0,0,t,t);for(let r=0;r<2200;r++)e.fillStyle=n()<.5?Y.n.putty:Y.orange.glow,e.globalAlpha=.04+n()*.08,e.fillRect(n()*t,n()*t,1+n()*2,1+n()*2);e.globalAlpha=.05,e.fillStyle=Y.n.putty;for(let r=0;r<40;r++)e.fillRect(n()*t,0,2+n()*5,t);e.globalAlpha=1;let r=t*(1-1.35/qa),i=t*(1-.85/qa),a=e.createLinearGradient(0,r,0,i);a.addColorStop(0,`rgba(87,54,25,0)`),a.addColorStop(.5,`rgba(87,54,25,0.16)`),a.addColorStop(1,`rgba(87,54,25,0)`),e.fillStyle=a,e.fillRect(0,r,t,i-r);for(let a=0;a<26;a++)e.fillStyle=`rgba(81,75,88,${.03+n()*.05})`,e.fillRect(n()*t,r+n()*(i-r),20+n()*60,3+n()*8);let o=e.createLinearGradient(0,t-34,0,t);o.addColorStop(0,`rgba(37,45,41,0)`),o.addColorStop(1,`rgba(37,45,41,0.22)`),e.fillStyle=o,e.fillRect(0,t-34,t,34);let s=e.createLinearGradient(0,0,0,28);s.addColorStop(0,`rgba(37,45,41,0.15)`),s.addColorStop(1,`rgba(37,45,41,0)`),e.fillStyle=s,e.fillRect(0,0,t,28)}),i=ua.wood({base:Y.orange.mid,dark:Y.orange.deep,planks:4,seed:43}),a=ua.asphalt({base:`#241a36`,seed:47});a.repeat.set(3,4);let o=ua.windows({cols:6,rows:5,lit:.26,colors:[Y.violet.bright,Y.violet.glow,Y.violet.mid,Y.green.mid],dark:`#150f22`,seed:53});o.repeat.set(2,1);let s=ca(256,(e,t)=>{e.fillStyle=Y.orange.bright,e.fillRect(0,0,t,t),e.fillStyle=Y.n.paper,e.fillRect(34,22,t-68,t-44),e.fillStyle=Y.orange.mid,e.fillRect(34,22,10,t-44),e.save(),e.scale(1,6.67),e.font=`700 27px "PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=Y.n.ink,e.fillText(`¥3.47`,t/2+5,t/2/6.67+1),e.restore()},[3,1]),c=ca(128,(e,t)=>{let n=e.createRadialGradient(t/2,t/2,2,t/2,t/2,t/2);n.addColorStop(0,`rgba(255,255,255,0.9)`),n.addColorStop(.6,`rgba(255,255,255,0.35)`),n.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=n,e.fillRect(0,0,t,t)}),l={emissive:Y.orange.glow,emissiveIntensity:to},u=X({map:t,emissiveMap:t,rough:.34,...l}),d=X({map:n,emissiveMap:n,rough:.9,...l,emissiveIntensity:to*1.2}),f=e=>{let t=ya.tiled(r,e,1);return X({map:t,emissiveMap:t,rough:.9,...l,emissiveIntensity:to*.85})},p=f(49.76/qa),m=f(3.05/qa),h=f(.2),g=X({color:Y.n.paper,rough:.9,...l,emissiveIntensity:to*.6}),_=X({color:Y.n.paper,rough:.32,metal:.1,...l,emissiveIntensity:to*.7}),v=X({color:`#ffffff`,rough:.36,metal:.1,...l,emissiveIntensity:to*.5}),y=X({color:`#ffffff`,rough:.55,...l,emissiveIntensity:to*.5}),b=X({color:`#ffffff`,rough:.3,metal:.35,emissive:Y.green.glow,emissiveIntensity:.1}),x=X({map:i,rough:.6}),S=X({color:Y.orange.deep,rough:.6}),C=X({color:Y.n.tile,rough:.35,metal:.85}),w=X({color:Y.n.concrete,rough:.42,metal:.6}),T=X({color:Y.n.asphalt,rough:.6,metal:.1}),E=X({color:Y.n.ink,rough:.25,metal:.2}),D=X({color:Y.n.putty,rough:.7}),O=X({color:Y.green.mid,rough:.55}),k=X({color:Y.green.deep,rough:.8}),A=X({color:Y.orange.bright,rough:.45}),ee=X({color:Y.violet.mid,rough:.8}),M=X({color:Y.n.paper,rough:.85}),te=X({color:Y.n.tile,rough:.06,opacity:.13});te.depthWrite=!1;let ne=X({color:Y.green.glow,rough:.06,opacity:.1});ne.depthWrite=!1;let re=X({color:Y.orange.deep,rough:.08}),ie=da(Y.orange.glow,2.1),ae=da(Y.orange.glow,.5),N=da(Y.green.glow,.95),P=da(Y.green.glow,2.2),oe=da(Y.violet.bright,1.7),se=da(Y.violet.glow,2.4),ce=da(Y.n.paper,1.25,s),le=new W({map:c,color:new V(Y.n.concrete),transparent:!0,opacity:.3,depthWrite:!1}),ue=X({color:Y.n.putty,rough:.03,metal:.2,opacity:.55,map:c});ue.depthWrite=!1;let de=new W({map:c,color:new V(Y.n.paper),transparent:!0,opacity:.12,depthWrite:!1,side:2}),F=(t,n,r,i={})=>e.box({size:t,pos:n,mat:r,collide:!1,shadow:i.shadow??!1,rotY:i.rotY}),I=(t,n,r,i,a)=>{let o=new q(t,n);return o.position.set(r[0],r[1],r[2]),o.scale.set(i[0],i[1],i[2]),a&&o.rotation.set(a[0],a[1],a[2]),o.receiveShadow=!0,e.add(o)},fe=(t,n,r=0)=>(t.position.set(n[0],n[1],n[2]),t.rotation.y=r,e.add(t)),pe=-19.76,me=49.76;e.floor(7.48,me,u,{cz:pe}),e.ceiling(7.48,me,d,{y:qa,cz:pe});let L=e.doorWall({at:[0,5],facing:`z-`,span:[-3.5,3.5],h:qa,mat:m});e.wall(3.62,5.12,3.62,-44.64,qa,p),e.wall(-3.74,-44.52,3.74,-44.52,qa,m),e.wall(-3.62,-44.64,-3.62,-2,qa,p),e.wall(-3.62,-2,-3.62,2,.6,g),e.wall(-3.62,2,-3.62,2.4,qa,h),e.wall(-3.62,4.4,-3.62,5.12,qa,h),e.wall(-3.62,-2,-3.62,2,.4,g,{y0:2.3,collide:!1}),e.wall(-3.62,2.4,-3.62,4.4,.4,g,{y0:2.3,collide:!1}),e.collider(-3.76,-3.5,-2,5.12,`shopfront`),F([.02,1.7,4],[-3.56,1.45,0],te),F([.07,.05,4],[-3.56,.625,0],w),F([.07,.05,4],[-3.56,2.275,0],w);for(let e of[-1.975,-.67,.67,1.975])F([.07,1.7,.05],[-3.56,1.45,e],w);F([.2,.03,4],[-3.46,.615,0],D),F([.02,2.3,2],[-3.56,1.15,3.4],te);for(let e of[2.43,3.37,3.43,4.37])F([.06,2.3,.05],[-3.56,1.15,e],w);F([.06,.06,2],[-3.56,2.27,3.4],w),F([.06,.1,2],[-3.56,.05,3.4],w),F([.025,.07,1.9],[-3.545,1.02,3.4],X({color:Y.orange.bright,rough:.5,opacity:.7})),F([.05,.3,.03],[-3.52,1.1,3.33],C),F([.05,.3,.03],[-3.52,1.1,3.47],C),F([1,.012,1.7],[-2.95,.006,3.4],k),F([.07,.07,.16],[-3.46,2.24,3.4],T);let R=e.lamp(Y.green.glow,[.012,.012,.012],[-3.422,2.24,3.36],2.6);fe(so(`出口`,`EXIT`,.5,.22,{lit:!0,bg:Y.green.mid,color:Y.n.paper,strength:1.7}),[-3.495,2.5,2.75],Math.PI/2),F([3.05,.1,.02],[-1.975,.05,4.87],w),F([3.05,.1,.02],[1.975,.05,4.87],w);let he=da(`#4a3668`,.55,a),ge=da(Y.violet.deep,.55);e.floor(6.8,8.7,he,{y:-.04,cx:-7.14,cz:.7}),I(ao,da(Y.n.paper,.75,o),[-10.5,3.5,.7],[8.7,7,1],[0,Math.PI/2,0]),I(ao,ge,[-7.14,3.5,-3.6],[6.8,7,1]),I(ao,ge,[-7.14,3.5,5],[6.8,7,1],[0,Math.PI,0]),I(ao,da(Y.violet.deep,.4),[-7.14,7,.7],[6.8,8.7,1],[Math.PI/2,0,0]),F([.14,.012,8.7],[-6.6,-.03,.7],da(Y.violet.mid,.5)),F([1.6,.16,8.7],[-9.7,.04,.7],da(`#2a1d40`,.7)),F([6.8,.5,.2],[-7.14,2.9,-3.5],da(`#1c1330`,.8)),fe(ma([{text:`招待所`,size:110,weight:700,color:Y.violet.glow},{text:`GUEST HOUSE`,size:46,weight:500,color:Y.violet.bright}],{width:1.5,height:.75,lit:!0,bg:Y.n.ink,strength:2}),[-10.44,3.3,-.6],Math.PI/2),I(ao,new W({map:c,color:new V(Y.violet.bright),transparent:!0,opacity:.35,depthWrite:!1}),[-7.6,-.03,-.6],[3.4,1.5,1],[-Math.PI/2,0,0]);let _e=[],ve=0;for(let e=0;e<20;e++){let t=3.4-2.4*e;e===6?ve=t:_e.push({p:[0,2.688,t],s:[6,.02,.6]})}oo(e,ro,ie,_e),I(ro,ae,[0,2.688,ve],[6,.02,.6]);let ye=new V(Y.orange.glow);I(new j(.09,12,6,0,Math.PI*2,Math.PI/2,Math.PI/2),E,[1.55,qa,2.2],[1,1,1]),e.lamp(Y.orange.bright,[.02,.1,42.4],[-3.49,2.53,-23.2],1.25),e.lamp(Y.orange.bright,[.02,.1,49.2],[3.49,2.53,-19.76],1.25),e.lamp(Y.green.bright,[.02,.03,42.4],[-3.49,2.44,-23.2],.9),e.lamp(Y.green.bright,[.02,.03,49.2],[3.49,2.44,-19.76],.9);let be=[],xe=[],Se=[],Ce=[],we=Y.n.paper,Te=Y.n.tile,Ee=Y.n.concrete,De=[.15,.4625,.7625,1.0625];eo.forEach((t,n)=>{Qa.forEach((r,i)=>{for(let e=0;e<$a;e++){let i=r-Za*e-Za/2;be.push({p:[t,.075,i],s:[.9,.15,Za],c:Ee}),be.push({p:[t,.75,i],s:[.03,1.2,Za],c:Te});for(let e of[.45,.75,1.05])be.push({p:[t,e,i],s:[.88,.025,.89],c:we});be.push({p:[t,1.35,i],s:[.3,.03,Za],c:we});for(let r of[-1,1])De.forEach((a,o)=>{xe.push({p:[t+r*.448,o===0?.125:a-.0125,i],s:[.012,.045,Za]});let s=sa(1e3+n*101+e*37+o*7+(r+1)*3),c=uo(s),l=.13+s()*.12,u=.17+s()*.03;for(let e=0;e<4;e++)Se.push({p:[t+r*.27,a+l/2,i+.3375-e*.225],s:[.3,l,u],c:s()<.15?uo(s):c})})}(n!==1||i!==0)&&be.push({p:[t,.675,r+.012],s:[.9,1.35,.025],c:Y.orange.mid}),be.push({p:[t,.675,r-Za*$a-.012],s:[.9,1.35,.025],c:Y.orange.mid}),e.collider(t-.45,t+.45,r-Za*$a-.03,r+.03,`gondola`)})});let B=[.15,.5125,.8625,1.2125,1.5625],Oe=-1.3;for(let e=0;e<47;e++){let t=Oe-Za*e-Za/2;be.push({p:[3.275,.075,t],s:[.45,.15,Za],c:Ee});for(let e of[.5,.85,1.2,1.55])be.push({p:[3.275,e,t],s:[.44,.025,.89],c:we});be.push({p:[3.065,.95,t+Za/2],s:[.03,1.9,.03],c:Te}),B.forEach((n,r)=>{xe.push({p:[3.044,r===0?.125:n-.0125,t],s:[.012,.045,Za]});let i=sa(5e3+e%$a*41+r*13),a=uo(i),o=.14+i()*.14,s=.17+i()*.03;for(let e=0;e<4;e++)Se.push({p:[3.25,n+o/2,t+.3375-e*.225],s:[.3,o,s],c:i()<.15?uo(i):a})})}let H=47*Za,ke=Oe-H/2;F([.02,1.9,H],[3.49,.95,ke],_),F([.46,.06,H],[3.27,1.93,ke],_),F([.04,.3,H],[3.07,2.11,ke],x),F([.03,1.9,.45],[3.275,.95,-1.2850000000000001],_),e.collider(3.05,3.5,Xa,-1.27,`wall-shelves`);let Ae=43*Za,je=-5-Ae/2,U=[.27,.62,.97,1.32,1.67],Me=[];for(let e=0;e<=43;e++)Me.push({p:[-2.93,1.125,-5-Za*e],s:[.035,1.75,.035]});for(let e=0;e<43;e++){let t=-5-Za*e;be.push({p:[-2.912,1.1,t-.09],s:[.02,.4,.02],c:Te}),U.forEach((n,r)=>{be.push({p:[-3.2,n,t-Za/2],s:[.5,.02,.86],c:we});let i=sa(9e3+e%$a*29+r*11),a=i()<.4?.21:.12,o=uo(i),s=uo(i);for(let e=0;e<6;e++)Ce.push({p:[-3.03,n+.01+a/2,t-.1-.14*e],s:[.066,a,.066],c:e<3?o:s}),Ce.push({p:[-3.14,n+.01+a/2,t-.1-.14*e],s:[.066,a,.066],c:e<3?o:s})})}F([.57,.35,Ae],[-3.215,2.175,je],_),F([.57,.25,Ae],[-3.215,.125,je],T),F([.57,2,.04],[-3.215,1,-4.98],_),I(ao,N,[-3.46,1.125,je],[Ae,1.75,1],[0,Math.PI/2,0]),F([.01,1.75,Ae],[-2.94,1.125,je],ne),e.lamp(Y.green.glow,[.03,.03,Ae],[-2.93,1.99,je],1.6),e.lamp(Y.green.glow,[.03,.03,Ae],[-2.93,.265,je],1.2),oo(e,ro,P,Me),e.collider(-3.5,-2.91,Xa,-4.96,`fridges`);let Ne=so(`冷饮`,`COLD DRINKS`,1.4,.26,{lit:!0,bg:Y.green.mid,color:Y.n.paper,strength:1.4});for(let e=0;e<5;e++)fe(e?co(Ne):Ne,[-2.925,2.175,-6.8-8.4*e],Math.PI/2);F([7,.3,.7],[0,.15,-44.05],_),F([7,.35,.7],[0,2.175,-44.05],_),I(ao,da(Y.green.glow,1.5),[0,1.15,-44.36],[7,1.7,1]),e.lamp(Y.green.glow,[6.8,.03,.06],[0,1.985,-43.76],3),[.3,.65,1,1.35,1.7].forEach((e,t)=>{be.push({p:[0,e,-44.08],s:[7,.025,.52],c:we});for(let t=0;t<7;t++)xe.push({p:[-2.7+t*.9,e-.012,-43.814],s:[.9,.045,.012]});for(let n=0;n<34;n++){let r=sa(13e3+t*17+(n>>2)*5),i=uo(r),a=.12+r()*.13;Se.push({p:[-3.3+n*.2,e+.0125+a/2,-44],s:[.17,a,.3],c:i})}}),e.collider(-3.5,3.5,Ya,Xa,`chiller`),fe(ma([{text:`二十四小时营业`,size:44,weight:700,color:Y.violet.glow},{text:`OPEN 24H`,size:20,weight:500,color:Y.violet.bright}],{width:2.6,height:.3,lit:!0,bg:Y.n.ink,strength:2.6}),[0,2.52,-43.69]),fe(so(`保质期至：今日 03:47`,`BEST BEFORE: TODAY 03:47`,1.6,.22,{bg:Y.orange.mid,color:Y.n.paper}),[-1.9,2.175,-43.695]);let Pe=[so(`零食`,`SNACKS`,.9,.32,{lit:!0,bg:Y.orange.mid,color:Y.n.paper,strength:1.5}),so(`饮料`,`DRINKS`,.9,.32,{lit:!0,bg:Y.orange.mid,color:Y.n.paper,strength:1.5})];eo.forEach((e,t)=>{Qa.forEach((n,r)=>{let i=n-.25;fe(r?co(Pe[t]):Pe[t],[e,2.2,i+.021]),be.push({p:[e,2.2,i],s:[.94,.36,.04],c:Y.orange.deep}),be.push({p:[e-.4,2.54,i],s:[.012,.32,.012],c:Ee}),be.push({p:[e+.4,2.54,i],s:[.012,.32,.012],c:Ee}),be.push({p:[e,2.027,i+.021],s:[.94,.014,.004],c:Y.green.bright})})});for(let e=0;e<5;e++)be.push({p:[0,2.685,-.2-9.6*e],s:[.6,.03,.6],c:Te});let Fe=so(`促销`,`SALE ¥3.47`,.3,.4,{bg:Y.orange.bright,color:Y.n.ink}),Ie=X({color:Y.n.tile,rough:.6}),Le=[],Re=0;for(let t of eo)for(let n of[-3.5,-5.3,-7.1]){let r=new z;r.position.set(t,2.6900000000000004,n);let i=Re?co(Fe):Fe;i.position.set(0,-.62,.002);let a=co(Fe);a.position.set(0,-.62,-.002),a.rotation.y=Math.PI;let o=new q(ro,Ie);o.scale.set(.004,.42,.004),o.position.set(0,-.21,0),r.add(i,a,o),e.add(r),t>0&&n===-5.3?(r.rotation.z=.24,r.rotation.y=.5):Le.push(r),Re++}e.box({size:[.94,2,.05],pos:[1,1,-1.475],mat:S}),e.box({size:[.9,.8,.36],pos:[1,.4,-1.27],mat:x}),e.box({size:[.94,.05,.42],pos:[1,.825,-1.26],mat:_,collide:!1}),F([.94,.045,.012],[1,.8,-1.045],ce),F([.94,.03,.02],[1,1.985,-1.44],O),e.box({size:[.7,.55,.6],pos:[-1,.275,-1.14],mat:w}),F([.012,.3,.012],[-1,.72,-1.4],C),fe(co(Fe),[-1,1.02,-1.39]),F([.32,.42,.01],[-1,1.02,-1.397],A);{let e=sa(77);for(let t=0;t<14;t++)Se.push({p:[-1.26+e()*.52,.56+e()*.08,-1.36+e()*.44],s:[.16,.07,.11],c:uo(e),ry:e()*3})}e.box({size:[.6,.86,4],pos:[2.15,.43,1.4],mat:x}),F([.66,.04,4.04],[2.15,.88,1.4],D,{shadow:!0}),F([.012,.06,4],[1.846,.74,1.4],O),F([.012,.1,4],[1.846,.05,1.4],T),e.box({size:[1.05,.9,.6],pos:[2.975,.45,-.3],mat:x}),e.box({size:[.6,.04,1.48],pos:[2.15,.88,4.14],mat:D}),e.box({size:[.04,.74,1.4],pos:[1.9,.47,4.14],mat:x}),e.box({size:[.45,.9,4.6],pos:[3.275,.45,2.3],mat:S}),F([.3,.09,.34],[2.17,.945,1.2],T),I(ro,T,[2.25,1.12,1.2],[.03,.22,.28],[0,0,-.3]),I(ro,da(Y.green.bright,.9),[2.268,1.125,1.2],[.004,.18,.24],[0,0,-.3]),F([.02,.22,.02],[1.98,1.01,1.02],T),F([.04,.08,.2],[1.98,1.15,1.02],T),fe(ma([{text:`¥ 3.47`,size:120,weight:700,color:Y.green.glow,font:`"Courier New",monospace`}],{width:.17,height:.06,lit:!0,bg:Y.n.ink,strength:2.4,h:180}),[1.958,1.15,1.02],-Math.PI/2),F([.12,.08,.14],[2.3,.94,.86],T),I(ro,M,[2.28,1,.86],[.002,.1,.07],[0,0,.5]),F([.2,.014,.14],[2.02,.907,.78],T),F([.28,.12,.2],[2.2,.96,-.32],A),F([.5,.06,.7],[2.15,.93,2.9],C),F([.48,.46,.68],[2.15,1.19,2.9],te),F([.46,.012,.66],[2.15,1.17,2.9],C),F([.52,.07,.72],[2.15,1.455,2.9],S,{shadow:!0});for(let[e,t]of[[-.24,-.34],[-.24,.34],[.24,-.34],[.24,.34]])F([.02,.46,.02],[2.15+e,1.19,2.9+t],C);e.lamp(Y.orange.glow,[.3,.02,.5],[2.15,1.412,2.9],3.2);{let e=sa(91);for(let t=0;t<9;t++){let n=t>4;Se.push({p:[2.02+t%3*.13,(n?1.176:.96)+.025,2.66+t*7%5*.12],s:[.09,.05,.07],c:e()<.5?Y.orange.mid:Y.orange.deep})}}fe(so(`热食`,`HOT FOOD ¥3.47`,.7,.07,{lit:!0,bg:Y.orange.mid,color:Y.n.paper,strength:1.4,h:96}),[1.888,1.455,2.9],-Math.PI/2);let ze=ma([{text:`本柜食品保质期至`,size:46,weight:500,font:no,color:Y.n.ink},{text:`今日 03:47`,size:84,weight:700,font:no,color:Y.n.ink},{text:`BEST BEFORE TODAY 03:47`,size:26,weight:500,color:Y.n.concrete}],{width:.32,height:.2,bg:Y.n.paper});ze.rotation.z=.03,fe(ze,[1.838,.56,2.9],-Math.PI/2),F([.004,.03,.07],[1.838,.665,2.78],X({color:Y.n.putty,opacity:.6})),F([.004,.03,.07],[1.838,.665,3.02],X({color:Y.n.putty,opacity:.6})),F([.36,.13,.32],[2.15,.965,2.05],C),F([.32,.01,.28],[2.15,1.027,2.05],re),F([.32,.02,.008],[2.15,1.03,2.05],C),F([.008,.02,.28],[2.15,1.03,2.05],C),F([.2,.012,.32],[2.3,1.04,2.05],C,{rotY:.12});{let e=sa(93);for(let t=0;t<7;t++)Se.push({p:[2.03+e()*.16,1.07,1.93+e()*.24],s:[.006,.12,.006],c:Y.n.putty})}let Be=[];for(let e=0;e<3;e++)Be.push(I(ao,de,[2.1+e*.04,1.15,2+e*.05],[.16,.22,1],[0,-Math.PI/2+e*.6,0]));fe(so(`收银台`,`CASHIER`,1.2,.3,{lit:!0,bg:Y.orange.mid,color:Y.n.paper,strength:1.5}),[1.83,2.25,1.4],-Math.PI/2),F([.04,.34,1.24],[1.852,2.25,1.4],S),F([.012,.28,.012],[1.852,2.56,.9],w),F([.012,.28,.012],[1.852,2.56,1.9],w),F([.1,1,3.8],[3.44,1.65,2.3],T);for(let e=0;e<6;e++){be.push({p:[3.37,1.2+e*.16,2.3],s:[.06,.012,3.8],c:Ee});for(let t=0;t<41;t++)Se.push({p:[3.378,1.272+e*.16,.5+t*.09],s:[.022,.13,.075],c:(e+t)%2?we:`#E2D6CD`})}fe(ma([{text:`便利店`,size:58,weight:700,color:Y.n.paper},{text:`24H CONVENIENCE STORE`,size:24,weight:500,color:Y.n.paper}],{width:2.4,height:.22,lit:!0,bg:Y.orange.mid,strength:1.4,h:110}),[3.485,2.29,2.3],-Math.PI/2),F([.3,.5,.34],[3.22,1.15,.5],T),e.lamp(Y.green.glow,[.008,.022,.022],[3.068,1.3,.42],2.6),e.lamp(Y.orange.glow,[.008,.022,.022],[3.068,1.3,.5],2.4),e.lamp(Y.orange.glow,[.008,.022,.022],[3.068,1.3,.58],2.4),I(io,M,[3.12,.95,.5],[.07,.09,.07]),F([.3,.26,.46],[3.22,1.03,3.95],_),F([.006,.2,.3],[3.067,1.03,3.89],E),e.lamp(Y.green.glow,[.006,.03,.08],[3.067,1.1,4.12],2.2),F([.03,1.15,3.8],[-3.47,.575,0],w),[.25,.55,.85].forEach((e,t)=>{let n=-3.3+t*-.045;be.push({p:[n,e,0],s:[.3-t*.06,.02,3.8],c:Ee}),be.push({p:[n+.15-t*.03,e+.04,0],s:[.012,.08,3.8],c:Ee});let r=sa(300+t);for(let t=0;t<15;t++)Se.push({p:[n+.06,e+.15,-1.72+t*.245],s:[.02,.28,.21],c:uo(r)})}),e.collider(-3.5,-3.12,-1.9,1.9,`magazines`),e.box({size:[.3,.45,.3],pos:[-3.27,.225,2.2],mat:w}),I(io,ee,[-3.3,.55,2.15],[.035,.8,.035],[.08,0,.05]),I(io,k,[-3.22,.55,2.25],[.035,.8,.035],[-.07,0,-.06]),I(io,M,[-3.25,.52,2.18],[.03,.75,.03],[.02,0,-.1]);for(let e=0;e<5;e++)Se.push({p:[-3.15,.13+e*.07,4.6],s:[.44,.24,.3],c:e%2?Y.orange.bright:`#E0883A`});e.collider(-3.4,-2.92,4.43,4.77,`baskets`),e.box({size:[.4,.75,.32],pos:[-2.3,.375,4.7],mat:k}),F([.3,.02,.06],[-2.3,.62,4.535],E),I(ro,A,[-.15,.3,-9.23],[.3,.62,.015],[-.22,0,0]),I(ro,A,[-.15,.3,-9.37],[.3,.62,.015],[.22,0,0]);let Ve=so(`小心地滑`,`CAUTION WET FLOOR`,.26,.4,{bg:Y.orange.bright,color:Y.n.ink});Ve.rotation.x=-.22,fe(Ve,[-.15,.32,-9.218]),e.collider(-.3,0,-9.42,-9.18,`wet-sign`),I(ao,ue,[.5,.004,-9.3],[1.5,.9,1],[-Math.PI/2,0,.3]),e.box({size:[.55,1.6,.6],pos:[-3.225,.8,-3.1],mat:w}),F([.012,.26,.34],[-2.945,1.22,-3.1],oe),F([.05,.03,.3],[-2.93,.98,-3.1],T),e.lamp(Y.green.glow,[.01,.012,.08],[-2.945,.86,-3.1],2.2),fe(so(`自助取款`,`ATM`,.5,.16,{lit:!0,bg:Y.violet.mid,color:Y.n.paper,strength:1.3}),[-2.944,1.5,-3.1],Math.PI/2),e.box({size:[.6,.95,.8],pos:[-3.2,.475,-4.2],mat:_}),F([.62,.05,.82],[-3.2,.975,-4.2],D,{shadow:!0}),I(ro,T,[-2.93,.9,-3.95],[.02,.12,.22],[0,0,.5]),I(ro,oe,[-2.918,.905,-3.95],[.004,.08,.14],[0,0,.5]),F([.3,.02,.4],[-2.8,.55,-4.25],_),F([.2,.004,.28],[-2.8,.563,-4.25],M),fe(so(`复印`,`COPY ¥3.47`,.5,.2,{bg:Y.orange.mid,color:Y.n.paper}),[-3.495,1.55,-4.2],Math.PI/2),F([.1,.12,.5],[-3.15,2.4,3.4],T);let He=e.lamp(Y.violet.glow,[.03,.03,.44],[-3.15,2.36,3.4],2.4);He.material=se,F([.008,.24,.008],[-3.15,2.58,3.2],w),F([.008,.24,.008],[-3.15,2.58,3.6],w);let Ue=(e,t,n,r)=>I(ao,le,[e,.003,t],[n,r,1],[-Math.PI/2,0,0]);Ue(0,-12,.95,34),Ue(.4,2.2,2.6,5),Ue(-2.6,3.4,1.6,2.2),Ue(1.5,1.2,.9,1.6),oo(e,ro,v,be,{cast:!0}),oo(e,ro,ce,xe),oo(e,ro,y,Se),oo(e,io,b,Ce),e.spot(Y.orange.glow,20,[0,2.6500000000000004,1],[0,0,.4],{angle:1.2,penumbra:.7,distance:13,shadow:!0}),e.point(Y.orange.glow,16,[0,2.5500000000000003,-6.2],{distance:14}),e.point(Y.green.glow,7,[-2.8,1.4,-7.7],{distance:9}),e.spot(Y.orange.bright,7,[2.15,1.4,2.9],[2.15,.9,2.9],{angle:.7,penumbra:.5,distance:4});let We=e.point(Y.violet.bright,3.6,[-3.15,2.33,3.4],{distance:6});e.point(Y.green.bright,2.2,[1.93,1.15,1.02],{distance:3.5});let Ge=new V(Y.violet.glow);return e.onUpdate((e,t)=>{let n=Math.sin(t*1.3)*Math.sin(t*7.1+1.7)>.86?1.5:.32+.05*Math.sin(t*31);ae.color.copy(ye).multiplyScalar(n);let r=1+.06*Math.sin(t*47)+(Math.sin(t*2.3)>.97?-.35:0);se.color.copy(Ge).multiplyScalar(2.4*r),We.intensity=3.6*r,R.visible=t%2.4<2.2;for(let e=0;e<Le.length;e++)Le[e].rotation.z=Math.sin(t*.7+e*1.9)*.035;for(let e=0;e<Be.length;e++){let n=(t*.22+e/3)%1;Be[e].position.y=1.1+n*.42;let r=.12+n*.16;Be[e].scale.set(r,r*1.5,1)}de.opacity=.1+.03*Math.sin(t*.9)}),e.finish({env:{fog:`#694D35`,fogDensity:.02,ambient:`#AE6729`,ambientGround:`#573619`,ambientIntensity:.5,background:`#694D35`},door:L,bounds:{minX:-3.5,maxX:3.5,minZ:Ya,maxZ:Ja},thingSpots:[{pos:[2.12,.9,.2]},{pos:[-3.15,1,-4.3]}],wish:{signPos:[1,1.6,-1.445],signRotY:0,spot:[1,.85,-1.24]},resident:{pos:[.9,0,1.2],yaw:Math.PI/2}})}var po=qt({build:()=>bo}),mo=`"Kaiti SC","STKaiti","KaiTi",serif`;function ho(){return ca(512,(e,t)=>{let n=sa(41),r=t/15;e.fillStyle=Y.n.concrete,e.fillRect(0,0,t,t);let i=new V(Y.n.tile),a=new V,o=n()*15*15|0;for(let t=0;t<15;t++)for(let s=0;s<15;s++){let c=n()<.025;a.copy(i).offsetHSL(0,0,(n()-.5)*.03+(c?-.06:0)),e.fillStyle=t*15+s===o?Y.n.asphalt:`#${a.getHexString()}`,e.fillRect(s*r+1,t*r+1,r-2,r-2);let l=e.createLinearGradient(s*r,t*r,s*r+r,t*r+r);l.addColorStop(0,`rgba(234,223,215,0.16)`),l.addColorStop(1,`rgba(18,15,21,0.10)`),e.fillStyle=l,e.fillRect(s*r+1,t*r+1,r-2,r-2)}let s=e.createLinearGradient(0,t*.1,0,t*.44);s.addColorStop(0,`rgba(37,45,41,0)`),s.addColorStop(.5,`rgba(37,45,41,0.16)`),s.addColorStop(1,`rgba(37,45,41,0)`),e.fillStyle=s,e.fillRect(0,t*.1,t,t*.34);let c=e.createLinearGradient(0,t*.82,0,t);c.addColorStop(0,`rgba(37,45,41,0)`),c.addColorStop(1,`rgba(37,45,41,0.38)`),e.fillStyle=c,e.fillRect(0,t*.82,t,t*.18);for(let r=0;r<7;r++)e.fillStyle=`rgba(37,45,41,${.04+n()*.05})`,e.fillRect(n()*t,t*(.2+n()*.3),3+n()*8,t)})}function go(e){return ca(512,(e,t)=>{let n=sa(77);e.fillStyle=Y.n.putty,e.fillRect(0,0,t,t);let r=[Y.n.paper,Y.n.paper,Y.n.paper,Y.n.paper,Y.n.paper,Y.n.concrete,Y.n.concrete,Y.n.concrete,Y.n.concrete,Y.green.mid];for(let i=0;i<3200;i++)e.fillStyle=r[n()*r.length|0],e.globalAlpha=.25+n()*.5,e.beginPath(),e.arc(n()*t,n()*t,.6+n()*1.6,0,Math.PI*2),e.fill();e.globalAlpha=1;for(let r=0;r<10;r++){let r=e.createRadialGradient(n()*t,n()*t,2,n()*t,n()*t,60+n()*90);r.addColorStop(0,`rgba(37,45,41,0.07)`),r.addColorStop(1,`rgba(37,45,41,0)`),e.fillStyle=r,e.fillRect(0,0,t,t)}e.fillStyle=Y.orange.mid,e.globalAlpha=.75;for(let n of[0,t/2])e.fillRect(n,0,2.5,t),e.fillRect(0,n,t,2.5);e.globalAlpha=.25,e.fillStyle=Y.n.ink;for(let n of[0,t/2])e.fillRect(n+2.5,0,1.5,t),e.fillRect(0,n+2.5,t,1.5);e.globalAlpha=1},e)}function _o(){return ca(128,(e,t)=>{e.clearRect(0,0,t,t),e.strokeStyle=Y.n.tile,e.lineWidth=5;for(let n=0;n<=4;n++){let r=n*t/4;e.beginPath(),e.moveTo(r,0),e.lineTo(r,t),e.stroke(),e.beginPath(),e.moveTo(0,r),e.lineTo(t,r),e.stroke()}},[3,2])}function vo(){return ca(256,(e,t)=>{let n=sa(9);e.fillStyle=Y.orange.deep,e.fillRect(0,0,t,t);let r=[Y.orange.glow,Y.orange.bright,Y.n.paper,Y.orange.mid];for(let i=0;i<5;i++){let a=10+i*49;e.fillStyle=Y.orange.glow,e.globalAlpha=.5,e.fillRect(8,a+40,t-16,4);for(let t=0;t<6;t++)e.globalAlpha=.75+n()*.25,e.fillStyle=r[i%r.length],e.fillRect(16+t*39,a+8,26,32),e.fillRect(24+t*39,a,10,9),e.fillStyle=Y.orange.deep,e.globalAlpha=.6,e.fillRect(19+t*39,a+18,20,10)}e.globalAlpha=1})}function yo(){let e=new s;e.moveTo(-.06,.12),e.lineTo(.012,.12),e.lineTo(.016,-.005),e.quadraticCurveTo(.07,-.012,.105,-.035),e.quadraticCurveTo(.135,-.075,.095,-.095),e.lineTo(-.02,-.1),e.quadraticCurveTo(-.068,-.095,-.064,-.04),e.lineTo(-.06,.12);let t=new b(e,{depth:.024,bevelEnabled:!1,curveSegments:5});return t.translate(0,0,-.012),t.rotateY(Math.PI/2),t}function bo(){let e=new ya(`laundromat`),t=2.8,n=-1.4,r=1.5,i=.65,o=-1.2,s=-.2,c=.86,u=new wt(1,1,1),d=new l(1,1,1,18),f=new lt(1,24),p=new a,m=ua.plaster({base:Y.n.paper,stain:Y.n.putty,seed:31}),h=X({map:ya.tiled(m,14,1.4),rough:.9}),g=X({map:ya.tiled(m,6,1.4),rough:.9}),_=X({map:ya.tiled(m,2.5,1.4),rough:.9}),v=X({color:Y.n.paper,rough:.9}),y=ho(),b=new Map,S=e=>{let t=Math.round(e*10);return b.has(t)||b.set(t,X({map:ya.tiled(y,e/1.5,1),rough:.35})),b.get(t)},C=X({map:go([6.24/1.8,28.24/1.8]),rough:.5}),w=X({map:ua.tiles({base:Y.n.tile,grout:Y.n.concrete,n:3,vary:.03,seed:8}),rough:.95});w.map.repeat.set(6.24/1.8,28.24/1.8);let T=X({color:Y.n.tile,rough:.3,metal:.1}),E=X({color:Y.n.paper,rough:.35,metal:.05}),D=X({color:Y.n.tile,rough:.35,metal:.9}),O=X({color:Y.n.concrete,rough:.6,metal:.2}),k=X({color:Y.n.asphalt,rough:.8}),A=X({color:Y.green.mid,rough:.55}),j=X({color:Y.green.deep,rough:.6}),ee=X({map:ua.wood({base:Y.orange.mid,dark:Y.orange.deep,planks:3,seed:4}),rough:.6}),M=X({color:Y.n.putty,rough:.7}),te=X({color:Y.n.paper,rough:1}),ne=X({color:Y.green.mid,rough:1}),re=X({color:Y.orange.deep,rough:.35,metal:.1}),ie=X({color:Y.n.tile,rough:.15,opacity:.2}),ae=X({color:Y.n.tile,rough:.1,opacity:.16});ae.depthWrite=!1;let N=X({map:_o(),rough:.4,metal:.7,transparent:!0,side:2});N.alphaTest=.4,N.transparent=!1;let P=X({color:Y.n.asphalt,rough:.9,opacity:.14});P.depthWrite=!1,P.polygonOffset=!0,P.polygonOffsetFactor=-2,P.polygonOffsetUnits=-2;let oe=ua.ribbed({base:Y.n.concrete,n:20});oe.center.set(.5,.5),oe.rotation=Math.PI/2,oe.repeat.set(2,2);let se=X({map:oe,rough:.4,metal:.8}),ce=X({map:ua.asphalt({base:Y.n.asphalt}),rough:.95});ce.map.repeat.set(2,8);let le=X({map:ua.concrete({base:Y.n.asphalt,seed:12}),rough:.95});le.map.repeat.set(6,1);let ue=da(Y.green.glow,2.3),de=da(Y.green.glow,1.7),F=da(Y.orange.glow,1.9,vo()),I=da(Y.n.paper,1.15),fe=new V(Y.violet.glow).multiplyScalar(1.8),pe=da(Y.violet.glow,1.8),me=new W({color:`#ffffff`}),L=(t,n,r,i={})=>e.box({size:t,pos:n,mat:r,collide:!1,shadow:!1,...i}),R=(t,n,r,i,a=e.group)=>{let o=new q(t,n);return o.scale.set(r[0],r[1],r[2]),o.position.set(i[0],i[1],i[2]),a.add(o),o},he=(t,n,r)=>{let i=new Te(t,n,r);return i.frustumCulled=!1,e.add(i)},ge=(e,t,n,r,i,a=1,o=1,s=1,c=0,l=0,u=0)=>{p.position.set(n,r,i),p.scale.set(a,o,s),p.rotation.set(c,l,u),p.updateMatrix(),e.setMatrixAt(t,p.matrix)},_e=3.12,ve=-28.12;e.floor(6.24,28.24,C,{cx:0,cz:-14}),e.ceiling(6.24,28.24,w,{y:t,cx:0,cz:-14}),e.wall(-3.12,.12,-3.12,-28.240000000000002,t,h),e.wall(_e,.12,_e,-11,t,g),e.wall(_e,-16,_e,-28.240000000000002,t,g),e.wall(-3.12,ve,_e,ve,t,_);let ye=e.doorWall({at:[n,0],facing:`z-`,span:[-3.12,_e],h:t,mat:_}),be=-.12,xe=(e,t,n)=>{let i=Math.abs(t-n),a=(t+n)/2,o=Math.sign(e);L([.03,r,i],[e-o*.015,r/2,a],S(i)),L([.04,.035,i],[e-o*.02,1.5175,a],A)},Se=(e,t,n,i)=>{let a=Math.abs(t-n),o=(t+n)/2;L([a,r,.03],[o,r/2,e+i*.015],S(a)),L([a,.035,.04],[o,1.5175,e+i*.02],A)};xe(3,be,-11),xe(3,-16,-28),xe(-3,be,o),xe(-3,o-40*i,-28),Se(-28,-3,3,1),Se(be,-3,-1.93,-1),Se(be,-.8699999999999999,3,-1);let Ce=n,we=e=>-2.4-2.4*e,Ee=he(u,O,22),De=he(u,ue,21),B=0;for(let e=0;e<11;e++)for(let[t,n]of[[0,Ce],[1,1]])ge(Ee,e*2+t,n,2.788,we(e),.38,.03,1.28),t===0&&e===6?L([.3,.02,1.2],[n,2.77,we(e)],O):ge(De,B++,n,2.77,we(e),.3,.02,1.2);for(let e of[-7.2,-16.8,-24])L([.55,.02,.55],[-.2,2.79,e],O);let Oe=new z;Oe.position.set(-.15,0,-3.6),e.add(Oe),R(d,O,[.018,.3,.018],[0,2.65,0],Oe),R(d,E,[.09,.09,.09],[0,2.4699999999999998,0],Oe);let H=new z;H.position.set(0,2.46,0),Oe.add(H);for(let e=0;e<3;e++){let t=new z;t.rotation.y=e*Math.PI*2/3,H.add(t);let n=R(u,E,[.5,.008,.13],[.34,0,0],t);n.rotation.x=.16}let ke=.93,Ae=[.1,1.05],je=[.5,1.45];L([.75,2,40*i-.02],[-2.625,1,-14.2],O),e.collider(-3.1,-2.1700000000000004,-27.2,o,`machines`),L([.8,.45,40*i],[-2.5800000000000005,2.225,-14.2],A);let U=R(d,D,[.13,27.98,.13],[-2.62,2.63,-14]);U.rotation.x=Math.PI/2;let Me=he(u,O,10);for(let e=0;e<10;e++)ge(Me,e,-2.62,2.63,-2-e*2.6,.3,.3,.03);let Ne=he(u,T,80),Pe=he(u,O,80),Fe=he(u,de,80),Ie=he(d,D,80),Le=he(new Re(.2,.034,10,28),D,80),ze=he(f,me,80),Be=he(f,ae,80),Ve=he(u,E,40),He=he(yo(),te,80);Ne.castShadow=!0,Ne.receiveShadow=!0;let Ue=new Float32Array(240),We=new V(Y.orange.bright).multiplyScalar(.95),Ge=new V(Y.orange.mid).multiplyScalar(.55);for(let e=0;e<40;e++){let t=o-i/2-e*i;for(let n=0;n<2;n++){let r=e*2+n,i=Ae[n],a=je[n];ge(Ne,r,-2.5900000000000003,i+ke/2,t,.78,ke,.63),ge(Pe,r,-2.196,i+ke-.07,t,.012,.1,.5700000000000001),ge(Fe,r,-2.189,i+ke-.07,t+.17,.006,.034,.11),ge(Ie,r,-2.1780000000000004,i+ke-.07,t-.17,.03,.03,.03,0,0,Math.PI/2),ge(Le,r,-2.16,a,t,1,1,1,0,Math.PI/2,0),ge(ze,r,-2.196,a,t,.19,.19,1,0,Math.PI/2,0),ge(Be,r,-2.1300000000000003,a,t,.19,.19,1,0,Math.PI/2,0),ze.setColorAt(r,n?We:Ge),Ue[r*3]=-2.1660000000000004,Ue[r*3+1]=a,Ue[r*3+2]=t,ge(He,r,Ue[r*3],a,t)}ge(Ve,e,-2.1660000000000004,2.2,t,.006,.09,.14)}He.instanceMatrix.setUsage(Qe);let Ke=ma([{text:`烘干 ↑ 洗衣 ↓`,size:78,weight:700},{text:`D R Y  ·  W A S H`,size:34,weight:500}],{width:1.2,height:.3,lit:!0,strength:1.35,bg:Y.green.deep,color:Y.n.paper});for(let t of[-4.45,-14.2,-23.95]){let n=new q(Ke.geometry,Ke.material);n.position.set(-2.164,2.225,t),n.rotation.y=Math.PI/2,e.add(n)}e.floor(.5,40*i,P,{y:.004,cx:-1.9200000000000002,cz:-14.2}),e.floor(.9,1.5,P,{y:.005,cx:-1.7000000000000002,cz:-12.4});for(let e of[-7,-20])L([.18,.006,.18],[-1.85,.003,e],k);R(d,O,[.19,.62,.19],[-2.62,.31,-.62]),R(d,k,[.175,.02,.175],[-2.62,.625,-.62]),e.collider(-2.82,-2.42,-.82,-.42,`bin`),[-4,-7.5,-11,-14.5,-18,-21.5].forEach((t,n)=>{let r=new z;r.position.set(s+(n===3?.09:0),0,t-.9),n===3&&(r.rotation.y=.075),e.add(r);let i=R(u,ee,[.8,.03,1.8],[0,.845,0],r);i.castShadow=!0,i.receiveShadow=!0,R(u,M,[.82,.022,1.82],[0,.826,0],r);for(let e of[-1,1])for(let t of[-1,1])R(u,D,[.035,.815,.035],[e*.34,.4075,t*.82],r);R(u,D,[.03,.03,1.62],[0,.22,0],r),e.collider(-.62,.21999999999999997+(n===3?.16:0),t-1.82,t+.02,`table`)});let qe=-9.3,Je=.4;e.box({size:[1.1,1.6999999999999997,Je],pos:[s,1.95,qe-Je/2],mat:v,collide:!1}),e.box({size:[1.12,1.1,.42000000000000004],pos:[s,.55,qe-Je/2],mat:A}),L([1.1400000000000001,.1,.44],[s,.05,qe-Je/2],O),L([.025,1.5999999999999999,.025],[.09999999999999998,2,-9.713000000000001],D),L([.09,.09,.02],[.09999999999999998,1.2,-9.711],E),L([.3,.05,.24],[-.30000000000000004,.885,-12.3],te,{rotY:.12}),L([.29,.045,.23],[-.30000000000000004,.9325,-12.3],ne,{rotY:.05}),L([.28,.04,.22],[-.29000000000000004,.975,-12.3],te,{rotY:.2}),L([.5,.2,.36],[-.15000000000000002,.96,-18.6],j,{rotY:-.2}),L([.44,.02,.3],[-.15000000000000002,1.06,-18.6],te,{rotY:-.2}),R(d,E,[.035,.09,.035],[0,.905,-22.1]);let Ye=[-3.2,-6,-8.8,-17,-19.8,-22.6],Xe=2.56,Ze=he(u,A,Ye.length*4),$e=he(u,A,Ye.length*4);Ze.castShadow=!0,Ye.forEach((t,n)=>{for(let e=0;e<4;e++){let r=t-.25-.5*e;ge(Ze,n*4+e,Xe,.435,r,.42,.05,.44),ge($e,n*4+e,2.795,.66,r,.045,.42,.44,0,0,-.16)}L([.07,.06,2],[2.58,.38,t-1],D);for(let e of[.3,1.7])L([.05,.35,.05],[2.58,.175,t-e],D),L([.36,.015,.1],[2.58,.0075,t-e],D);e.collider(2.33,3,t-2,t,`chairs`)});let et=-5.6;L([.36,.3,.5],[2.74,.17,et],N),L([.3,.1,.4],[2.74,.08,et],te,{rotY:.1}),L([.2,.08,.22],[2.72,.16,-5.54],ne,{rotY:-.3}),e.collider(2.54,3,-5.869999999999999,-5.33,`basket`),e.sign([{text:`失物招领`,size:84,weight:700},{text:`L O S T  &  F O U N D`,size:36,weight:500}],{width:.5,height:.2,bg:Y.green.mid,color:Y.n.paper,pos:[2.966,.92,et],rotY:-Math.PI/2});let tt=R(d,O,[.17,.04,.17],[2.98,2.15,et]);tt.rotation.z=Math.PI/2;let nt=R(f,I,[.15,.15,1],[2.958,2.15,et]);nt.rotation.y=-Math.PI/2,L([.006,.11,.01],[2.954,2.205,et],k),L([.006,.012,.075],[2.954,2.15,-5.563],k),L([.03,1.06,.76],[2.955,1.75,-2],O),e.sign([{text:`使用须知`,size:88,weight:700},{text:`L A U N D R Y   R U L E S`,size:30,weight:500},{text:` `,size:20},{text:`一、衣物请自行看管`,size:40,weight:500},{text:`二、洗衣前请清空口袋`,size:40,weight:500},{text:`三、烘干结束请及时取走`,size:40,weight:500},{text:`四、请勿洗涤鞋类`,size:40,weight:500},{text:`五、本店不设找零`,size:40,weight:500},{text:` `,size:20},{text:`袜子请成双带走`,size:44,font:mo,weight:400}],{width:.7,height:1,bg:Y.n.paper,color:Y.n.ink,align:`left`,pad:36,pos:[2.938,1.75,-2],rotY:-Math.PI/2}),L([.1,.46,.34],[2.95,1.95,-.75],O),L([.025,.6199999999999997,.025],[2.987,2.49,-.75],D),e.box({size:[.45,.22,.6],pos:[2.745,.78,-25.6],mat:E}),L([.36,.02,.5],[2.745,.885,-25.6],k),L([.04,.67,.04],[2.75,.335,-25.6],D),L([.14,.03,.03],[2.9,1.08,-25.6],D);let rt=-13.5;e.wall(_e,-11,_e,-16,.5,g),e.wall(_e,-11,_e,-16,.3,g,{y0:2.5,collide:!1});let it=ya.tiled(y,5/1.5,1/3);L([.03,.5,5],[2.985,.25,rt],X({map:it,rough:.35})),L([.34,.04,5],[3.0900000000000003,.52,rt],M),L([.016,1.96,5],[_e,1.52,rt],ie);for(let e=0;e<=4;e++)L([.07,1.96,.06],[_e,1.52,-11-e*5/4],D);L([.07,.05,5],[_e,2.02,rt],D),L([.04,1.55,5.6],[3.42,2.05,rt],se),L([.07,.07,5.6],[3.42,1.26,rt],D),e.floor(3,18,ce,{y:-.02,cx:4.62,cz:rt}),L([.2,3.4,18],[6.12,1.7,rt],le),L([3,3.4,.2],[4.62,1.7,-4.5],le),L([3,3.4,.2],[4.62,1.7,-22.5],le),e.ceiling(3,18,k,{y:3.4,cx:4.62,cz:rt}),L([.25,.14,18],[4.12,.05,rt],O);let at=[2.98,2.1,rt],ot=e.sign([{text:`自助洗衣`,size:70,weight:700},{text:`L A U N D R Y   2 4 H`,size:31,weight:500}],{width:1.6,height:.4,lit:!0,strength:2.1,color:Y.violet.glow,pos:at,rotY:-Math.PI/2});ot.scale.x=-1,ot.material.side=2;for(let e of[-.2,.2])L([.015,.015,1.7],[at[0]+.02,at[1]+e,at[2]],O);L([.06,.1,.22],[at[0]+.03,at[1]+.31,at[2]-.7],O);let st=-6.5;L([1.56,.44,.07],[n,2.44,st],O),e.sign([{text:`自助洗衣`,size:76,weight:700},{text:`S E L F - S E R V I C E   L A U N D R Y`,size:30,weight:500}],{width:1.5,height:.38,lit:!0,strength:1.45,bg:Y.green.mid,color:Y.n.paper,pos:[n,2.44,-6.463],rotY:0}),L([1.5,.012,.002],[n,2.275,-6.461],X({color:Y.orange.bright,rough:.6}));for(let e of[-.6,.6])L([.015,.13999999999999968,.015],[n+e,2.73,st],D);let ct=(t,n,r)=>{let i=new z;i.position.set(t,0,n),i.rotation.y=r,e.add(i),R(u,N,[.5,.42,.72],[0,.56,0],i),R(u,D,[.54,.025,.76],[0,.34,0],i);for(let e of[-1,1]){R(u,D,[.02,.02,.76],[e*.26,.78,0],i);for(let t of[-1,1]){R(u,D,[.022,t>0?1.62:.7,.022],[e*.26,.1+(t>0?.81:.35),t*.37],i);let n=R(d,k,[.045,.03,.045],[e*.26,.045,t*.37],i);n.rotation.z=Math.PI/2}}for(let e of[-1,1])R(u,D,[.54,.02,.02],[0,.78,e*.37],i);R(u,D,[.54,.022,.022],[0,1.7,.37],i),e.collider(t-.4,t+.4,n-.4,n+.4,`cart`)};ct(-1.78,-10.7,.12),ct(1.6,-13.6,-.5),ct(.95,-20.6,1.35),e.box({size:[.95,1.86,.72],pos:[n,.93,-27.63],mat:re});let G=-27.268;R(u,F,[.62,1.12,.006],[-1.52,1.12,G]),e.sign([{text:`洗衣液`,size:60,weight:700},{text:`D E T E R G E N T`,size:27,weight:500}],{width:.86,height:.16,lit:!0,strength:1.7,bg:Y.orange.mid,color:Y.n.paper,pos:[n,1.76,-27.266000000000002],rotY:0}),L([.2,1.12,.008],[-1.0699999999999998,1.12,G],k),L([.1,.04,.006],[-1.0699999999999998,1.5,-27.262],de),L([.03,.07,.01],[-1.0699999999999998,1.3,-27.262],D),L([.7,.2,.01],[n,.36,G],k);let ut=.6;e.box({size:[.5,.75,.22],pos:[ut,1.2,-27.86],mat:T}),L([.2,.012,.006],[ut,1.38,-27.747],de),L([.3,.1,.07],[ut,.92,-27.72],D),L([.36,.16,.004],[ut,1.15,-27.748],k),e.sign([{text:`兑币`,size:96,weight:700},{text:`C H A N G E`,size:42,weight:500}],{width:.5,height:.22,lit:!0,strength:1.3,bg:Y.green.mid,color:Y.n.paper,pos:[ut,1.76,-27.988],rotY:0});let dt=[2.55,2.25,-27.55],ft=-Math.PI/4,pt=Math.sin(ft),mt=Math.cos(ft);L([.52,.42,.44],dt,O,{rotY:ft});let ht=R(new x(1,1),pe,[.4,.3,1],[dt[0]+pt*.224,dt[1],dt[2]+mt*.224]);ht.rotation.y=ft,L([.3,.03,.3],[2.75,2.03,-27.75],D,{rotY:ft}),L([.04,.77,.04],[2.86,2.415,-27.86],D),e.spot(Y.green.glow,16,[Ce,2.7399999999999998,we(1)],[Ce,0,we(1)-.6],{angle:1.1,penumbra:.85,distance:16,decay:1.5,shadow:!0}),e.point(Y.green.glow,13,[1,2.7199999999999998,we(4)],{distance:20,decay:1.5}),e.point(Y.orange.glow,6.5,[-2.06,je[1],o-i/2-12*i],{distance:7,decay:1.8}),e.point(Y.orange.bright,4,[-1.52,1.2,-27.148],{distance:7,decay:1.8});let gt=e.point(Y.violet.bright,4.2,[at[0]-.1,at[1],at[2]],{distance:7,decay:1.8}),K=e.point(Y.violet.glow,2.4,[dt[0]+pt*.3,dt[1],dt[2]+mt*.3],{distance:5,decay:1.8});e.onUpdate((e,t)=>{let n=t*.8;p.scale.set(1,1,1),p.rotation.set(n,0,0);for(let e=0;e<80;e++)p.position.set(Ue[e*3],Ue[e*3+1],Ue[e*3+2]),p.updateMatrix(),He.setMatrixAt(e,p.matrix);He.instanceMatrix.needsUpdate=!0,H.rotation.y=t*.9;let r=.78+.14*Math.sin(t*7.3)*Math.sin(t*2.1)+.08*Math.sin(t*23+Math.sin(t*1.3)*4);pe.color.copy(fe).multiplyScalar(r),K.intensity=2.4*r,gt.intensity=4.2*(1+.035*Math.sin(t*41))});let _t=[s,c,-8.92],vt=[1.4,0,-7];return e.finish({env:{fog:`#2D523E`,fogDensity:.03,ambient:Y.green.mid,ambientGround:Y.green.deep,ambientIntensity:.5,background:`#2D523E`},door:ye,bounds:{minX:-3,maxX:3,minZ:-28,maxZ:0},thingSpots:[{pos:[s,c,-4.9]},{pos:[Xe,.46,-9.55]}],wish:{signPos:[s,1.55,-9.288],signRotY:0,spot:_t},resident:{pos:vt,yaw:Math.atan2(_t[0]-vt[0],_t[2]-vt[2])}})}var xo=qt({build:()=>Yo}),So=-2.5,Co=2.5,wo=3,To=-66,Eo=-140,Do=3.2,Oo=-1.1,ko=69,Ao=-31.5,jo=`"Kaiti SC","STKaiti","KaiTi",serif`,Mo=`"Menlo","Consolas","Courier New",monospace`,No=`"PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif`;function Po(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`),e,t);let i=new Fe(r);return i.colorSpace=T,i.anisotropy=8,i}function Fo(e,t=1.5){return new W({map:e,color:new V(1,1,1).multiplyScalar(t)})}function Io(){return ca(512,(e,t)=>{let n=sa(41),r=e=>t*(1-e/Do);e.fillStyle=`#9aa39f`,e.fillRect(0,0,t,t);for(let i=0;i<60;i++)e.fillStyle=`rgba(${n()<.5?`18,15,21`:`234,223,215`},${.02+n()*.04})`,e.fillRect(n()*t,0,2+n()*10,r(1.1));for(let i=0;i<2200;i++)e.fillStyle=n()<.5?`rgba(18,15,21,0.10)`:`rgba(234,223,215,0.08)`,e.fillRect(n()*t,n()*r(1.1),1+n()*2,1+n()*2);let i=t/32,a=new V(`#4a2d6e`);e.fillStyle=Y.n.ink,e.fillRect(0,r(1.1),t,t-r(1.1));for(let t=0;t<11;t++)for(let o=0;o<32;o++){let s=a.clone().offsetHSL(0,0,(n()-.5)*.05+(n()<.025?-.06:0));n()<.006||(e.fillStyle=`#${s.getHexString()}`,e.fillRect(o*i+1,r(1.1)+t*i+1,i-2,i-2),e.fillStyle=`rgba(201,153,255,0.10)`,e.fillRect(o*i+1,r(1.1)+t*i+1,i-2,2))}e.fillStyle=`#c9c0ba`,e.fillRect(0,r(1.16),t,r(1.1)-r(1.16));let o=e.createLinearGradient(0,r(1.4),0,r(.8));o.addColorStop(0,`rgba(18,15,21,0)`),o.addColorStop(.5,`rgba(18,15,21,0.30)`),o.addColorStop(1,`rgba(18,15,21,0)`),e.fillStyle=o,e.fillRect(0,r(1.4),t,r(.8)-r(1.4)),o=e.createLinearGradient(0,r(.35),0,t),o.addColorStop(0,`rgba(18,15,21,0)`),o.addColorStop(1,`rgba(18,15,21,0.55)`),e.fillStyle=o,e.fillRect(0,r(.35),t,t-r(.35)),o=e.createLinearGradient(0,0,0,r(2.7)),o.addColorStop(0,`rgba(18,15,21,0.40)`),o.addColorStop(1,`rgba(18,15,21,0)`),e.fillStyle=o,e.fillRect(0,0,t,r(2.7));for(let i=0;i<7;i++){let i=n()*t,a=40+n()*140;o=e.createLinearGradient(0,r(2.8),0,r(2.8)+a),o.addColorStop(0,`rgba(18,15,21,0.22)`),o.addColorStop(1,`rgba(18,15,21,0)`),e.fillStyle=o,e.fillRect(i,r(2.8),2+n()*5,a)}e.fillStyle=`rgba(18,15,21,0.35)`,e.fillRect(0,0,3,r(1.16))})}function Lo(){return ca(512,(e,t)=>{let n=sa(53);e.fillStyle=`#4b4553`,e.fillRect(0,0,t,t);for(let r=0;r<4200;r++)e.fillStyle=n()<.55?`rgba(18,15,21,0.16)`:`rgba(182,195,188,0.07)`,e.fillRect(n()*t,n()*t,1+n()*2.5,1+n()*2.5);for(let r=0;r<22;r++){let r=n()*t,i=80+n()*300,a=e.createLinearGradient(0,0,0,i);a.addColorStop(0,`rgba(18,15,21,0.30)`),a.addColorStop(1,`rgba(18,15,21,0)`),e.fillStyle=a,e.fillRect(r,0,3+n()*14,i)}let r=e.createLinearGradient(0,t*.62,0,t);r.addColorStop(0,`rgba(18,15,21,0)`),r.addColorStop(1,`rgba(18,15,21,0.65)`),e.fillStyle=r,e.fillRect(0,t*.62,t,t*.38),e.fillStyle=`rgba(18,15,21,0.4)`,e.fillRect(0,0,3,t),e.fillRect(0,t*.33,t,2),e.fillRect(0,t*.66,t,2),e.fillStyle=`rgba(18,15,21,0.22)`,e.fillRect(t*.55,t*.4,t*.2,t*.16)})}function Ro(){return ca(512,(e,t)=>{let n=sa(67),r=t/4,i=new V(`#5d5766`);e.fillStyle=`#2a2630`,e.fillRect(0,0,t,t);for(let t=0;t<4;t++)for(let a=0;a<4;a++)e.fillStyle=`#${i.clone().offsetHSL(0,0,(n()-.5)*.045-(n()<.08?.05:0)).getHexString()}`,e.fillRect(a*r+1.5,t*r+1.5,r-3,r-3);for(let r=0;r<5200;r++)e.fillStyle=n()<.5?`rgba(18,15,21,0.14)`:`rgba(234,223,215,0.07)`,e.fillRect(n()*t,n()*t,1+n()*2,1+n()*2);for(let r=0;r<9;r++){let r=n()*t,i=n()*t,a=6+n()*34,o=e.createRadialGradient(r,i,1,r,i,a);o.addColorStop(0,`rgba(18,15,21,0.22)`),o.addColorStop(1,`rgba(18,15,21,0)`),e.fillStyle=o,e.fillRect(r-a,i-a,a*2,a*2)}})}function zo(){return ca(128,(e,t)=>{let n=sa(71);e.fillStyle=`#8a5424`,e.fillRect(0,0,t,t);let r=t/8;for(let t=0;t<8;t++)for(let i=0;i<8;i++){let a=i*r+r/2,o=t*r+r/2;e.fillStyle=`rgba(18,15,21,0.35)`,e.beginPath(),e.arc(a+1,o+1.5,r*.3,0,6.3),e.fill(),e.fillStyle=n()<.12?`#93602f`:`#b8743a`,e.beginPath(),e.arc(a,o,r*.27,0,6.3),e.fill()}e.fillStyle=`rgba(18,15,21,0.35)`,e.fillRect(0,0,t,1.5),e.fillRect(0,0,1.5,t);for(let r=0;r<160;r++)e.fillStyle=`rgba(18,15,21,0.18)`,e.fillRect(n()*t,n()*t,2,2)})}function Bo(){return Po(64,8,(e,t,n)=>{let r=e.createLinearGradient(0,0,t,0);r.addColorStop(0,`rgba(18,15,21,0.75)`),r.addColorStop(1,`rgba(18,15,21,0)`),e.fillStyle=r,e.fillRect(0,0,t,n)})}function Vo(){return Po(8,256,(e,t,n)=>{let r=e.createLinearGradient(0,n,0,0);r.addColorStop(0,`#9a62da`),r.addColorStop(.12,`#7a4ab0`),r.addColorStop(.3,`#4f3176`),r.addColorStop(.6,`#2f1e44`),r.addColorStop(1,`#221630`),e.fillStyle=r,e.fillRect(0,0,t,n)})}function Ho(){return Po(1024,320,(e,t,n)=>{e.fillStyle=Y.n.ink,e.fillRect(0,0,t,n),e.textBaseline=`middle`,e.textAlign=`left`,e.fillStyle=Y.violet.bright,e.font=`700 34px ${No}`,e.fillText(`开往`,40,44),e.fillText(`时刻`,620,44),e.fillText(`站台`,860,44),e.font=`600 16px ${No}`,e.fillText(`T O`,122,48),e.fillText(`T I M E`,702,48),e.fillText(`P L A T`,942,48),e.fillRect(40,76,t-80,3),e.fillStyle=Y.violet.glow,e.font=`700 54px ${Mo}`;for(let t=0;t<3;t++){let n=126+t*68;e.fillText(`— — — — —`,40,n),e.fillText(`--:--`,620,n),e.fillText(`-`,890,n)}e.fillStyle=`rgba(18,15,21,0.42)`;for(let r=0;r<t;r+=6)e.fillRect(r,84,2,n);for(let r=84;r<n;r+=6)e.fillRect(0,r,t,2);e.fillStyle=Y.n.ink,e.fillRect(700,236,22,44)})}function Uo(){return Po(1024,224,(e,t,n)=>{e.fillStyle=Y.violet.deep,e.fillRect(0,0,t,n),e.fillStyle=Y.green.bright,e.fillRect(0,n-22,t,8),e.fillStyle=`#d9cfc8`,e.fillRect(312,44,400,84),e.fillStyle=`rgba(49,28,74,0.10)`,e.fillRect(312,44,400,84),e.fillStyle=`#b9aeb0`,e.fillRect(402,146,220,22),e.fillStyle=Y.n.paper,e.textBaseline=`middle`,e.font=`700 64px ${No}`,e.textAlign=`left`,e.fillText(`←`,36,88),e.textAlign=`right`,e.fillText(`→`,t-36,88),e.fillStyle=`#b9aeb0`,e.fillRect(116,70,150,34),e.fillRect(t-266,70,150,34),e.fillStyle=Y.n.paper,e.font=`600 20px ${No}`,e.textAlign=`left`,e.fillText(`上一站  P R E V I O U S`,40,150),e.textAlign=`right`,e.fillText(`下一站  N E X T`,t-40,150),e.fillStyle=`rgba(234,223,215,0.10)`,e.fillRect(t-240,0,240,60)})}function Wo(){return Po(256,112,(e,t,n)=>{e.fillStyle=Y.n.ink,e.fillRect(0,0,t,n),e.fillStyle=Y.green.glow,e.font=`700 78px ${Mo}`,e.textBaseline=`middle`,e.textAlign=`right`,e.fillText(`00`,t/2-12,n/2+4),e.textAlign=`left`,e.fillText(`14`,t/2+12,n/2+4)})}function Go(){return Po(256,448,(e,t,n)=>{e.fillStyle=Y.orange.deep,e.fillRect(0,0,t,n);for(let n=0;n<4;n++){let r=18+n*108;e.fillStyle=`#7a4a20`,e.fillRect(8,r,t-16,92);for(let t=0;t<6;t++)e.fillStyle=n===2&&t===4?`#6a421f`:Y.orange.bright,e.fillRect(18+t*38,r+8,28,62),e.fillStyle=Y.orange.glow,e.fillRect(18+t*38,r+26,28,16),e.fillStyle=Y.n.paper,e.fillRect(20+t*38,r+76,24,10)}})}function Ko(){return Po(128,192,(e,t,n)=>{let r=e.createLinearGradient(0,0,t,n);r.addColorStop(0,`#b9a6cf`),r.addColorStop(.55,`#8d74ad`),r.addColorStop(1,`#4a3566`),e.fillStyle=r,e.fillRect(0,0,t,n),e.fillStyle=`rgba(234,223,215,0.35)`,e.fillRect(14,20,100,16),e.fillRect(14,44,64,8),e.fillStyle=`rgba(18,15,21,0.25)`,e.fillRect(14,120,100,52),e.fillStyle=`rgba(234,223,215,0.30)`,e.fillRect(t-44,0,44,40)})}function qo(e){return Po(64,64,(t,n,r)=>{t.fillStyle=Y.violet.deep,t.fillRect(0,0,n,r),t.strokeStyle=`#c9c0ba`,t.lineWidth=3,t.strokeRect(3,3,n-6,r-6),t.fillStyle=Y.n.paper,t.font=`700 36px ${No}`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(String(e).padStart(2,`0`),n/2,r/2+2)})}function Jo(e,t,n,r){return Po(e,t,e=>{for(let i of n){let n=e.createRadialGradient(i,t/2,0,i,t/2,r);n.addColorStop(0,`rgba(255,179,112,1)`),n.addColorStop(.25,`rgba(240,147,66,0.75)`),n.addColorStop(.6,`rgba(240,147,66,0.18)`),n.addColorStop(1,`rgba(240,147,66,0)`),e.fillStyle=n,e.fillRect(i-r,0,r*2,t)}})}function Yo(){let e=new ya(`platform`),t=new wt(1,1,1),n=new x(1,1),r=(t,n,r,i=!1)=>e.box({size:t,pos:n,mat:r,collide:!1,shadow:i}),i=(n,r,i)=>{let a=new q(t,i);return a.scale.set(...n),a.position.set(...r),e.add(a)},o=(t,r,i,a,o)=>{let s=new q(n,o);return s.scale.set(t,r,1),s.position.set(...i),s.rotation.y=a,e.add(s)},s=(n,r,i)=>{let o=new Te(t,r,i.length),s=new a;return s.scale.set(...n),i.forEach((e,t)=>{s.position.set(e[0],e[1],e[2]),s.updateMatrix(),o.setMatrixAt(t,s.matrix)}),o.instanceMatrix.needsUpdate=!0,o.receiveShadow=!0,e.add(o)},c=Io(),u=X({map:ya.tiled(c,ko/Do,1),rough:.8}),d=X({map:ya.tiled(c,.75,1),rough:.8}),f=X({map:ya.tiled(ua.concrete({base:`#4b4553`,seed:29}),2,5),rough:.95}),p=X({map:ya.tiled(Lo(),143/3.7,1),rough:.95}),m=X({map:ya.tiled(Ro(),2.5,ko/2),rough:.62}),h=X({map:ya.tiled(zo(),1,ko/.4),rough:.75}),g=X({color:`#cfc5be`,rough:.8}),_=X({color:`#3a3541`,rough:.95}),v=X({color:`#7d7166`,rough:.9}),y=X({map:ya.tiled(ua.asphalt({base:`#262b2a`,seed:31}),2,70),rough:1}),b=X({color:`#3b3640`,rough:.95}),S=X({color:`#8f9a95`,rough:.3,metal:.85}),C=X({color:Y.n.concrete,rough:.5,metal:.6}),w=X({color:`#98a39e`,rough:.4,metal:.5}),T=X({color:`#1b1720`,rough:.9}),E=X({color:`#221d29`,rough:1}),D=X({map:ya.tiled(ua.ribbed({base:`#4a4454`}),6,1),rough:.6,metal:.3}),O=X({color:`#3f3550`,rough:.6,metal:.3}),k=X({color:`#4b2f6e`,rough:.55,metal:.1}),A=X({color:`#45404d`,rough:.95}),ee=X({color:Y.green.mid,rough:.4,metal:.1}),M=X({color:Y.green.deep,rough:.5}),te=X({color:`#d8cdc5`,rough:.95}),ne=X({color:`#2a2233`,rough:.25,metal:.2}),re=ua.ribbed({base:`#6d6875`,n:24});re.center.set(.5,.5),re.rotation=Math.PI/2,re.repeat.set(2,1);let ie=X({map:re,rough:.4,metal:.7}),ae=new W({map:Bo(),transparent:!0,depthWrite:!1}),N=X({color:`#17121d`,rough:1,emissive:`#ffffff`,emissiveIntensity:.9,emissiveMap:ua.windows({cols:7,rows:9,lit:.13,colors:[Y.violet.glow,Y.violet.bright,Y.green.glow],dark:`#000000`,seed:37})}),P=da(Y.green.glow,2.3),oe=da(`#4d5a55`,1),se=da(Y.violet.mid,1.55),ce=da(Y.green.mid,.8),le=da(Y.green.glow,2.4),ue=da(Y.orange.glow,3),de=new W({map:Vo()}),F=da(`#221630`,1),I=Fo(Ho(),1.7),fe=Fo(Wo(),1.6),pe=Fo(Uo(),1.05),me=Fo(Go(),1.2),L=X({map:Ko(),rough:.9});r([5.24,1.09,69.24],[-.12,-.555,Ao],_),e.floor(5,ko,m,{cx:0,cz:Ao}),e.floor(.4,ko,h,{y:.006,cx:1.95,cz:Ao}),e.floor(.12,ko,g,{y:.006,cx:2.36,cz:Ao}),r([.14,.1,ko],[2.5,-.06,Ao],v);{let t=e.floor(.45,ko,ae,{y:.004,cx:-2.275,cz:Ao});t.renderOrder=1}e.collider(2.3,3.3,-66.2,3.1,`platform-edge`),e.wall(-2.62,3.12,-2.62,-66.12,3.5,u);let R=e.doorWall({at:[.5,wo],facing:`z-`,span:[-2.74,Co],h:Do,mat:d});r([5.2,15.1,.24],[5.1,6.45,wo],f),e.box({size:[5.24,14,.3],pos:[-.12,7,-66.15],mat:f}),r([5.2,10.6,.3],[5.1,8.7,-66.15],f),r([1.8,4.5,.3],[6.8,1.15,-66.15],f),r([5.3,.25,.42],[5.1,3.5,-66.1],A),r([.24,3.7,143.2],[6.0200000000000005,.75,-68.5],p),r([.36,.1,ko],[6,2.65,Ao],v),r([.3,.22,143],[5.75,-.9900000000000001,-68.5],b),r([5.54,.3,69.24],[.03,3.35,Ao],D),r([.14,.14,ko],[-.9,3.1300000000000003,Ao],O),r([.14,.14,ko],[1.9,3.1300000000000003,Ao],O),r([.05,.05,ko],[-2.46,2.85,Ao],C),r([.03,.1,ko],[-2.485,.05,Ao],A),e.floor(3.7,143.3,y,{y:Oo,cx:4.25,cz:-68.5}),r([.07,.15,141.4],[3.48,-.93,-69.3],S),r([.07,.15,141.4],[4.92,-.93,-69.3],S);{let e=[];for(let t=1.2;t>Eo;t-=.65)e.push([4.2,-1.05,t]);s([2.4,.1,.24],b,e)}r([.14,1,.14],[3.48,-.6000000000000001,1.75],C),r([.14,1,.14],[4.92,-.6000000000000001,1.75],C),r([2.3,.26,.2],[4.2,-.15000000000000013,1.7],te),r([.5,.27,.21],[3.6,-.15000000000000013,1.7],T),r([.5,.27,.21],[4.8,-.15000000000000013,1.7],T),r([.3,.01,.21],[3.9,-1.088,-7.3],te).rotation.y=.5,r([.2,.01,.14],[5.3,-1.088,-19.6],te).rotation.y=-.9,r([.26,.01,.18],[3.1,-1.088,-34.2],te).rotation.y=1.2;let he=-103;r([.24,4.5,74],[2.62,1.15,he],E),r([4,.3,74],[4.3,3.55,he],E),r([.24,.9,74],[6.0200000000000005,3,-103.2],E);{let e=[],t=[],n=[];for(let r=-69;r>Eo;r-=6)e.push([2.83,1.15,r]),t.push([5.82,1.15,r]),n.push([4.32,3.3,r]);s([.18,4.5,.3],E,e),s([.18,4.5,.3],E,t),s([3.2,.2,.3],E,n)}r([.04,.04,74],[5.86,1.9,he],C);let ge=new we({map:Jo(256,64,[64,192],30),color:new V(1.5,1.5,1.5),transparent:!0,depthWrite:!1,fog:!1,sizeAttenuation:!1,blending:2}),_e=new Ee(ge);_e.scale.set(.056,.014,1),_e.position.set(4.2,0,-96),e.add(_e),o(69.4,13,[7.6,7.5,Ao],-Math.PI/2,de),e.ceiling(5.4,69.4,F,{y:14,cx:5.1,cz:Ao}),[[-4,6.5,7],[-13,9.5,5],[-21.5,5.6,9],[-33,8.2,8],[-42,6.2,6],[-51,10,9],[-61,7.2,7]].forEach(([e,t,n])=>r([.6,t,n],[7.05,t/2,e],N));for(let e=-6;e>To;e-=12)r([.14,2.7,.14],[6.0200000000000005,3.95,e],O),r([1.9,.07,.07],[5.07,5.05,e],O);r([.025,.025,ko],[4.2,4.6,Ao],T),r([.02,.02,ko],[4.2,5,Ao],T);for(let e=-3;e>To;e-=6)r([.08,1.42,2.72],[5.86,1.45,e],T),i([.02,1.26,2.56],[5.8100000000000005,1.45,e],se);let ve=-.9,ye=.9,be=1;for(let t=-6;t>-65;t-=6,be++)e.box({size:[.28,3.06,.28],pos:[ve,1.53,t],mat:k}),r([.42,.14,.42],[ve,.07,t],A),r([.3,.08,.3],[ve,1.1,t],ee),o(.2,.2,[ve,2.15,t+.143],0,X({map:qo(be),rough:.6}));for(let e=0;e>-65;e-=6)r([5.3,.2,.18],[.15,3.1,e],O),r([.16,.06,1.32],[ye,2.97,e],w),i([.05,.05,1.2],[ye,2.915,e],e===-30?oe:P);r([1.72,.62,.14],[.9,2.6,-3],T),o(1.6,.5,[.9,2.6,-2.928],0,I),o(1.6,.5,[.9,2.6,-3.072],Math.PI,I),r([.03,.3,.03],[.3,3.05,-3],C),r([.03,.3,.03],[1.5,3.05,-3],C);let xe=e.spot(Y.violet.glow,11,[.9,2.3,-3.1],[-.5,0,-7.6],{angle:1.05,penumbra:.75,distance:14,shadow:!0});e.point(Y.green.glow,3.6,[ye,2.8400000000000003,0],{distance:10}),e.point(Y.green.glow,3.2,[ye,2.8400000000000003,-6],{distance:10});{let t=-3.8;r([.05,2,2.2],[-2.47,1.3,t],ie),r([.07,.07,2.2],[-2.46,.32,t],C),i([.02,.28,2.2],[-2.488,.14,t],ce),r([.1,2.34,.1],[-2.45,1.17,-4.949999999999999],C),r([.1,2.34,.1],[-2.45,1.17,-2.65],C),r([.16,.22,2.4],[-2.42,2.41,t],C),r([.86,.34,.08],[-2.0300000000000002,2.72,t],M);let n=[{text:`出口`,size:100,weight:700},{text:`E X I T`,size:44,weight:600}],a={width:.8,height:.3,lit:!0,strength:1.5,bg:Y.green.mid,color:Y.n.paper},o=e.sign(n,{...a,pos:[-2.0300000000000002,2.72,-3.758],rotY:0}),s=new q(o.geometry,o.material);s.position.set(-2.0300000000000002,2.72,-3.8419999999999996),s.rotation.y=Math.PI,e.add(s),e.point(Y.green.bright,2.2,[-2,2.48,t],{distance:7})}{let t=-7.6;e.box({size:[.36,.05,3.6],pos:[-2.32,.895,-8.55],mat:w});for(let e of[-6.95,-8.55,-10.15])r([.3,.22,.04],[-2.35,.76,e],C);r([.04,1,1.4],[-2.48,1.55,t],ne),r([.03,.82,1.3],[-2.455,1.62,t],ie),r([.07,.06,1.52],[-2.465,2.08,t],w),r([.07,.06,1.52],[-2.465,1.02,t],w),r([.07,1.06,.06],[-2.465,1.55,-8.33],w),r([.07,1.06,.06],[-2.465,1.55,-6.869999999999999],w),r([.2,.012,.3],[-2.3,.926,-7.1499999999999995],C),e.sign([{text:`售票`,size:64,weight:700},{text:`T I C K E T S`,size:28,weight:600}],{width:1.4,height:.36,lit:!0,strength:.95,bg:Y.violet.deep,color:Y.n.paper,pos:[-2.488,2.36,t],rotY:Math.PI/2});let n=e.sign([{text:`本窗口暂停服务`,size:58,font:jo,color:Y.n.ink},{text:`末班车已开出`,size:46,font:jo,color:Y.n.ink}],{width:.36,height:.24,bg:`#d8cdc5`,pos:[-2.435,1.5,-7.8],rotY:Math.PI/2});n.rotation.z=.05}let Se=e=>{let n=(n,r,i)=>{let a=new q(t,i);a.scale.set(...n),a.position.set(...r),a.castShadow=!1,a.receiveShadow=!0,e.add(a)};n([.08,.08,1.62],[0,.36,0],C),n([.3,.34,.06],[0,.17,-.62],C),n([.3,.34,.06],[0,.17,.62],C);for(let e of[-.53,0,.53])n([.44,.05,.47],[.02,.43,e],ee),n([.04,.36,.47],[-.2,.7,e],ee)};for(let t of[-15,-27,-39,-51]){let n=new z;n.position.set(-2.12,0,t),t===-39&&(n.rotation.y=-.11,n.position.x+=.07),Se(n),e.add(n),e.collider(So,-1.8,t-.86,t+.86,`bench`)}{let t=new q(new l(.04,.03,.1,12),te);t.position.set(-2.0700000000000003,.505,-27.5),e.add(t),r([.28,.02,.2],[-2.08,.465,-50.5],te).rotation.y=.3}for(let e of[-15,-51])r([.05,.62,2.7],[-2.475,2.2,e],T),o(2.6,.56,[-2.448,2.2,e],Math.PI/2,pe);for(let e of[-27,-39])r([.03,1.1,.78],[-2.485,1.9,e],w),o(.7,1.02,[-2.468,1.9,e],Math.PI/2,L);for(let e=-12;e>To;e-=12)r([.08,.2,.16],[-2.46,2.72,e],C);for(let e=-9;e>To;e-=12)r([.3,.012,.3],[-1.6,.006,e],T);{let t=-1.72;e.box({size:[.76,1.85,.96],pos:[-2.1,.925,-21],mat:X({color:`#6b4426`,rough:.35,metal:.1})}),o(.58,1.02,[-1.714,1.2,-21.14],Math.PI/2,me),r([.02,1.1,.24],[t,1.2,-20.67],T),i([.012,.05,.12],[-1.708,1.45,-20.67],le),r([.03,.2,.6],[t,.38,-21.14],T),e.sign([{text:`饮料`,size:84,weight:700},{text:`D R I N K S`,size:36,weight:600}],{width:.9,height:.3,lit:!0,strength:1.15,bg:Y.orange.mid,color:Y.n.paper,pos:[-1.714,1.68,-21],rotY:Math.PI/2})}let Ce=[];{let e=.1,t=2.58;r([.72,.34,.16],[e,t,-27],T),o(.64,.28,[e,t,-26.918],0,fe),o(.64,.28,[e,t,-27.082],Math.PI,fe),r([.03,.45,.03],[e,2.975,-27],C);for(let n of[.084,-.084])for(let r of[.045,-.045])Ce.push(i([.022,.022,.004],[e,t+r,-27+n],le))}for(let e of[-12,-24,-36,-48,-60])r([.2,.2,.26],[-.3,2.9000000000000004,e],A);r([.12,.12,.22],[1.9,3,-1.2],T),r([.12,.12,.22],[1.9,3,-43.2],T),r([.2,.36,.05],[ve,1.42,-17.835],ee),i([.03,.03,.01],[ve,1.52,-17.805],le);{let t=new q(new l(.2,.18,.72,16),C);t.position.set(ve,.36,-24.55),t.receiveShadow=!0,e.add(t);let n=new q(new l(.205,.205,.1,16),M);n.position.set(ve,.6,-24.55),e.add(n),e.collider(-1.1,-.7,-24.75,-24.35,`bin`)}{let t=e.sign([{text:`请在线后候车`,size:64,weight:700},{text:`W A I T   B E H I N D   T H E   L I N E`,size:26,weight:600}],{width:1.6,height:.4,color:`#cfc5be`,pos:[1,.007,-8.5]});t.rotation.set(-Math.PI/2,0,-Math.PI/2),t.material.opacity=.55;let n=new q(t.geometry,t.material);n.position.set(1,.007,-44.5),n.rotation.copy(t.rotation),e.add(n)}{let t=new q(new j(.42,24,10,0,Math.PI*2,0,.75),X({color:`#aab5b0`,rough:.12,metal:.95,emissive:Y.violet.deep,emissiveIntensity:.5}));t.rotation.set(Math.PI/2+.25,0,0),t.position.set(1.7,2.3,-62.9),e.add(t);let n=new q(new l(.3,.3,.03,20),T);n.rotation.set(Math.PI/2+.25,0,0),n.position.set(1.7,2.228,-62.615),e.add(n),r([.03,.95,.03],[1.7,2.72,-62.64],C)}r([.92,2.05,.04],[-1.2,1.025,-65.98],C),r([.03,.12,.05],[-.86,1,-65.95],w),e.sign([{text:`员工通道`,size:80,weight:700},{text:`S T A F F   O N L Y`,size:34,weight:600}],{width:.6,height:.2,bg:Y.violet.deep,color:Y.n.paper,pos:[-1.2,1.6,-65.958]}),e.sign([{text:`站台尽头`,size:92,weight:700},{text:`E N D   O F   P L A T F O R M`,size:34,weight:600}],{width:1.4,height:.42,lit:!0,strength:.9,bg:Y.violet.mid,color:Y.n.paper,pos:[.9,2.2,-65.988]}),r([.06,.06,.55],[5,4.12,-65.73],C),r([.3,.1,.46],[5,4.04,-65.5],T),i([.22,.03,.32],[5,3.98,-65.5],ue);let De=new we({map:Jo(128,128,[64],62),transparent:!0,depthWrite:!1,fog:!1,blending:2,opacity:.85}),B=new Ee(De);B.scale.set(2.6,2.6,1),B.position.set(5,3.95,-65.45),e.add(B),e.spot(Y.orange.bright,7,[5,3.95,-65.5],[3.6,Oo,-60.5],{angle:Math.PI/6,penumbra:.7,distance:16});let Oe=I.color.clone(),H=oe.color.clone(),ke=P.color.clone(),Ae=xe.intensity;return e.onUpdate((e,t)=>{let n=Math.sin(t*13.1)*Math.sin(t*.73)>.93?.82:1,r=(.97+.03*Math.sin(t*47))*n;I.color.copy(Oe).multiplyScalar(r),xe.intensity=Ae*r;let i=Math.sin(t*.61)*Math.sin(t*9.7+Math.sin(t*2.3)*3)>.9?.22:0;oe.color.copy(H).lerp(ke,i);let a=t%1<.5;for(let e=0;e<Ce.length;e++)Ce[e].visible=a;ge.opacity=.9+.07*Math.sin(t*1.7)*Math.sin(t*.31),De.opacity=.82+.04*Math.sin(t*.9)}),e.finish({env:{fog:`#221630`,fogDensity:.028,ambient:`#311C4A`,ambientGround:`#1a1226`,ambientIntensity:1.5,background:`#221630`,exposure:.9,sky:{color:`#A467E9`,intensity:1,from:[10,2.1,-2]}},door:R,bounds:{minX:So,maxX:2.3,minZ:To,maxZ:2.88},thingSpots:[{pos:[-2.3,.932,-7.15]},{pos:[-2.1,.455,-15]}],wish:{signPos:[-2.488,1.55,-9.6],signRotY:Math.PI/2,spot:[-2.3,.92,-9.6]},resident:{pos:[.3,0,-11.2],yaw:Math.atan2(-2.6,1.6)}})}var Xo=qt({build:()=>rs}),Zo=9,Qo=13,$o=-32,es=`#3F255E`,ts=.016,ns=`"Kaiti SC","STKaiti","KaiTi",serif`;function rs(){let e=new ya(`rooftop`),t=sa(968),n=new wt(1,1,1),r=new l(.5,.5,1,20),i=new Vt(.5,1,20),o=new Vt(.5,1,5),s=new l(.5,.36,1,12),c=new lt(.5,20),u=new G(0,1,0),d=new G,f=new G,p=new G,m=new a,h=(t,n,r,i={})=>e.box({size:t,pos:n,mat:r,collide:!1,...i}),g=(t,n,r,i={})=>e.box({size:t,pos:n,mat:r,collide:!0,...i}),_=(t,n,i,a,o=null,s=r)=>{let c=new q(s,a);return c.scale.set(t*2,n,t*2),c.position.set(...i),o&&c.rotation.set(...o),c.castShadow=!0,c.receiveShadow=!0,e.add(c)},v=(t,i,a,o,s=!1)=>{d.set(...t),f.set(...i),p.subVectors(f,d);let c=p.length(),l=new q(s?r:n,o);return l.scale.set(a,c,a),l.position.copy(d).addScaledVector(p,.5),l.quaternion.setFromUnitVectors(u,p.normalize()),l.castShadow=a>.02,l.receiveShadow=!0,e.add(l)},y=(t,n,r,i=!1)=>{let a=new Te(t,n,r.length);return r.forEach((e,t)=>{m.position.set(...e.p),m.rotation.set(...e.r??[0,0,0]),m.scale.set(...e.s??[1,1,1]),m.updateMatrix(),a.setMatrixAt(t,m.matrix)}),a.instanceMatrix.needsUpdate=!0,a.castShadow=i,a.receiveShadow=i,a.frustumCulled=!1,e.add(a)},b=ua.concrete({base:`#4c4654`,seed:41}),S=X({map:ya.tiled(b,4.5,6.5),rough:.95}),C=X({map:ya.tiled(b,13,.55),color:`#cfc6cf`,rough:.95}),w=X({map:ya.tiled(b,8,.55),color:`#cfc6cf`,rough:.95}),T=X({color:`#7d7068`,rough:.9}),E=X({map:ya.tiled(ua.asphalt({base:`#231f2b`,seed:43}),3,1),rough:1}),D=X({map:ua.plaster({base:`#8a7c72`,stain:`#4a4350`,seed:47}),rough:.9}),O=X({color:`#5a5360`,rough:.95}),k=X({color:Y.n.concrete,rough:.5,metal:.45}),A=X({color:`#2c2833`,rough:.6,metal:.4}),ee=ua.ribbed({base:Y.n.tile,n:24});ee.rotation=Math.PI/2,ee.repeat.set(2,2);let M=X({map:ee,color:`#e6ece8`,rough:.38,metal:.35}),te=X({color:`#8f9a95`,rough:.4,metal:.35}),ne=X({map:ua.ribbed({base:`#5b5464`,n:32}),rough:.6,metal:.3}),re=X({color:`#c9bfb6`,rough:.4,metal:.1}),ie=X({color:Y.orange.deep,rough:.95}),ae=X({color:`#6a5340`,rough:.8}),N=X({color:Y.n.putty,rough:.7}),P=X({color:Y.orange.mid,rough:.45}),oe=X({color:Y.violet.mid,rough:.45}),se=X({color:`#b9b0aa`,rough:1}),ce=X({color:`#2a211c`,rough:1}),le=X({color:Y.green.mid,rough:.8}),ue=X({color:Y.violet.deep,rough:.15,metal:.2}),de=X({color:Y.n.tile,rough:.15,opacity:.45}),F=X({color:Y.n.ink,rough:.7}),I=X({color:Y.n.ink,rough:.06,metal:.2,opacity:.72}),fe=X({color:Y.n.ink,rough:1,opacity:.35}),pe=[X({color:`#d8cdc6`,rough:.95,side:2}),X({color:`#7a55a6`,rough:.95,side:2}),X({color:`#a9b5ae`,rough:.95,side:2}),X({color:Y.orange.mid,rough:.95,side:2})],me=ca(512,(e,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,Y.n.ink),r.addColorStop(.2,`#1c1230`),r.addColorStop(.34,Y.violet.deep),r.addColorStop(.435,`#5b3688`),r.addColorStop(.468,`#77627a`),r.addColorStop(.492,`#a5642c`),r.addColorStop(.5,`#8a5630`),r.addColorStop(.512,es),r.addColorStop(1,es),e.fillStyle=r,e.fillRect(0,0,n,n),e.save(),e.beginPath(),e.rect(0,0,n,n*.5),e.clip();for(let t of[0,n]){let r=e.createRadialGradient(t,n*.49,2,t,n*.49,n*.2);r.addColorStop(0,`rgba(240,147,66,0.55)`),r.addColorStop(.45,`rgba(174,103,41,0.22)`),r.addColorStop(1,`rgba(174,103,41,0)`),e.fillStyle=r,e.fillRect(t-n*.25,0,n*.5,n*.5)}for(let r=0;r<7;r++)e.fillStyle=`rgba(18,15,21,${.1+t()*.12})`,e.fillRect(0,n*(.3+t()*.17),n,1+t()*4);e.restore()},[1,1]),L=new q(new j(185,40,24),new W({map:me,side:1,fog:!1,depthWrite:!1}));L.renderOrder=-10,L.frustumCulled=!1,e.add(L),e.floor(560,560,X({color:`#1b1922`,rough:1}),{y:$o}),h([18.24,32,26.24],[0,$o/2-.02,0],X({color:`#3a3346`,rough:.95}),{shadow:!1});let R=Y.orange,he=[R.bright,R.glow,R.bright,R.mid,R.bright,R.glow,R.bright,R.glow,R.bright,R.bright,R.glow,R.bright,R.mid,R.bright,R.glow,R.bright,R.bright,Y.green.glow,Y.green.glow,Y.violet.glow],ge=ua.windows({cols:8,rows:16,lit:.3,colors:he,dark:`#07060b`,seed:61}),z=ua.windows({cols:8,rows:16,lit:.38,colors:he,dark:`#07060b`,seed:67}),_e=(e,t,n)=>X({color:`#3a3346`,rough:.9,emissive:`#ffffff`,emissiveMap:ya.tiled(e,t,n),emissiveIntensity:1.5}),ve=_e(ge,3,.6),ye=_e(z,3,1),be=_e(ge,3,1.5),xe=X({color:`#221d2b`,rough:1}),Se=X({color:`#3d3549`,rough:.9,emissive:`#ffffff`,emissiveMap:ca(512,(e,t)=>{let n=sa(347),r=t/4,i=t/6;e.fillStyle=`#050408`,e.fillRect(0,0,t,t);for(let t=0;t<6;t++)for(let a=0;a<4;a++){let o=a*r+16,s=t*i+14;if(n()>.44){e.fillStyle=n()<.3?`#1a1626`:`#0d0b14`,e.fillRect(o,s,96,58);continue}let c=e.createLinearGradient(0,s,0,s+58);c.addColorStop(0,`#7a4a1f`),c.addColorStop(1,Y.orange.mid),e.fillStyle=c,e.fillRect(o,s,96,58);let l=e.createRadialGradient(o+30,s+22,2,o+30,s+22,44);l.addColorStop(0,`rgba(255,179,112,0.95)`),l.addColorStop(1,`rgba(255,179,112,0)`),e.fillStyle=l,e.fillRect(o,s,96,58),e.fillStyle=`#1e1410`,e.fillRect(o+12,s+40,62,5),e.fillRect(o+15,s+45,3,13),e.fillRect(o+68,s+45,3,13),e.fillRect(o+29,s+28,2.5,12),e.fillStyle=Y.orange.glow,e.beginPath(),e.moveTo(o+21,s+29),e.lineTo(o+39,s+29),e.lineTo(o+35,s+16),e.lineTo(o+25,s+16),e.closePath(),e.fill(),e.fillStyle=`#0b0912`,e.fillRect(o+80,s,2.5,58)}},[5,13/6]),emissiveIntensity:1.5}),Ce=new l(Math.SQRT1_2,Math.SQRT1_2,1,4,1,!0).rotateY(Math.PI/4).toNonIndexed();Ce.computeVertexNormals();let we=new Set([`1,-1`,`-1,-1`,`1,0`,`-1,0`,`1,1`]),Ee={short:[],mid:[],tall:[]},De=[],B=[],Oe=[],H=(e,n,r,i,a,o)=>{let s=a-$o;(s<40?Ee.short:s<62?Ee.mid:Ee.tall).push({p:[e,$o+s/2,n],s:[r,s,i]}),De.push({p:[e,a-.24,n],s:[r-.05,.5,i-.05]}),o&&(B.push({p:[e+(t()-.5)*r*.5,a+1.3,n+(t()-.5)*i*.5],s:[4,2.6,5]}),Oe.push({p:[e+(t()-.5)*r*.6,a+2.2,n+(t()-.5)*i*.6],s:[2.4,2.4,2.4]}))};for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(n),Math.abs(r));if(i===0)continue;if(we.has(`${n},${r}`)){let t=new q(Ce,Se);t.scale.set(16,41.6,16),t.position.set(n*34,-11.2,r*36),e.add(t),De.push({p:[n*34,9.360000000000001,r*36],s:[15.95,.5,15.95]}),B.push({p:[n*34-3,10.900000000000002,r*36+2],s:[4,2.6,5]}),Oe.push({p:[n*34+4,11.8,r*36-3],s:[2.4,2.4,2.4]});continue}let a=i>1?4:0,o=n*34+(t()-.5)*a,s=r*36+(t()-.5)*a,c=18+t()*5,l=20+t()*6,u;u=i===1?n===0&&r===-1?-13:-19+t()*10:i===2?-6+t()*26:i===3?4+t()*34:14+t()*46,H(o,s,c,l,u,i<=2),i>=2&&t()<.35&&H(o+(t()-.5)*6,s+(t()-.5)*6,c*.5,l*.5,u+8+t()*14,!1)}y(Ce,ve,Ee.short),y(Ce,ye,Ee.mid),y(Ce,be,Ee.tall),y(n,xe,De),y(n,xe,B),y(r,X({color:`#6d7572`,rough:.45,metal:.3}),Oe);let ke=ca(128,(e,t)=>{e.fillStyle=`#000`,e.fillRect(0,0,t,t);let n=e.createRadialGradient(t/2,t/2,1,t/2,t/2,t/2);n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.35,`rgba(255,255,255,0.45)`),n.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=n,e.fillRect(0,0,t,t)}),Ae=new V(Y.orange.bright).multiplyScalar(1.5),je=new W({map:ke,color:Ae.clone(),blending:2,transparent:!0,depthWrite:!1,fog:!1}),U=[];for(let e of[-51,-17,17,51])for(let t=-126;t<=126;t+=18)U.push({p:[e,-31.7,t],s:[11,11,1],r:[-Math.PI/2,0,0]});for(let e of[-54,-18,18,54])for(let t=-119;t<=119;t+=17)U.push({p:[t+8.5,-31.7,e],s:[11,11,1],r:[-Math.PI/2,0,0]});let Me=y(new x(1,1),je,U),Ne=new V;U.forEach((e,t)=>{let n=Math.hypot(e.p[0],e.p[1],e.p[2]);Me.setColorAt(t,Ne.setScalar(Math.exp(-((ts*n)**2))))});let Pe=new q(new x(300,300),new W({map:ke,color:new V(Y.orange.mid).multiplyScalar(.3),blending:2,transparent:!0,depthWrite:!1,fog:!1}));Pe.rotation.x=-Math.PI/2,Pe.position.set(24,-11,0),e.add(Pe),e.floor(18,26,S),e.floor(3.2,2,E,{y:.006,cx:-1.1,cz:-6.6}),e.floor(2.4,1.4,E,{y:.006,cx:.7,cz:2.6}),e.floor(1.6,4,E,{y:.006,cx:6.6,cz:9.6}),y(n,ie,[{p:[-2.55,.035,-7.45],s:[.24,.06,.115],r:[0,.3,0]},{p:[.35,.035,-7.4],s:[.24,.06,.115],r:[0,-.2,0]},{p:[-2.5,.035,-5.75],s:[.24,.06,.115],r:[0,1.2,0]},{p:[.3,.035,-5.8],s:[.24,.06,.115],r:[0,.1,0]},{p:[-.35,.035,3.15],s:[.24,.06,.115],r:[0,.5,0]},{p:[1.75,.035,2.05],s:[.24,.06,.115],r:[0,-.4,0]},{p:[5.95,.035,7.8],s:[.24,.06,.115],r:[0,.9,0]},{p:[7.25,.035,11.4],s:[.24,.06,.115],r:[0,.2,0]}],!0);let Fe=1.05;e.wall(-9,-13,Zo,-13,Fe,w),e.wall(-9,-13,-9,Qo,Fe,C),e.wall(Zo,-13,Zo,Qo,Fe,C),e.wall(-9,Qo,-2.2,Qo,Fe,w),e.wall(2.2,Qo,Zo,Qo,Fe,w),h([18.34,.05,.34],[0,1.075,-13],T),h([.34,.05,26.34],[-9,1.075,0],T),h([.34,.05,26.34],[Zo,1.075,0],T),h([6.97,.05,.34],[-5.685,1.075,Qo],T),h([6.97,.05,.34],[5.685,1.075,Qo],T),h([17.76,.24,.02],[0,.12,-12.87],E,{shadow:!1}),h([.02,.24,25.76],[-8.87,.12,0],E,{shadow:!1}),h([.02,.24,25.76],[8.87,.12,0],E,{shadow:!1}),h([6.68,.24,.02],[-5.54,.12,12.87],E,{shadow:!1}),h([6.68,.24,.02],[5.54,.12,12.87],E,{shadow:!1});let Ie=1.2;v([-9,Ie,-13],[Zo,Ie,-13],.012,A,!0),v([-9,Ie,-13],[-9,Ie,Qo],.012,A,!0),v([Zo,Ie,-13],[Zo,Ie,Qo],.012,A,!0),v([-9,Ie,Qo],[-2.3,Ie,Qo],.012,A,!0),v([2.3,Ie,Qo],[Zo,Ie,Qo],.012,A,!0);let Le=[];for(let e=-8.5;e<Zo;e+=1)Le.push({p:[e,1.15,-13],s:[.014,.1,.014]}),Math.abs(e)>2.4&&Le.push({p:[e,1.15,Qo],s:[.014,.1,.014]});for(let e=-12.5;e<Qo;e+=1)Le.push({p:[-9,1.15,e],s:[.014,.1,.014]},{p:[Zo,1.15,e],s:[.014,.1,.014]});y(n,A,Le),y(n,F,[{p:[-8.875,.09,-8.2],s:[.02,.12,.3]},{p:[-8.875,.09,4.7],s:[.02,.12,.3]},{p:[8.875,.09,-5.9],s:[.02,.12,.3]},{p:[8.875,.09,4.4],s:[.02,.12,.3]},{p:[-3.4,.09,-12.875],s:[.3,.12,.02]}]);let ze=2.4,Be=e.doorWall({at:[0,10],facing:`z-`,span:[-2.2,2.2],h:ze,mat:D});g([4.4,ze,3],[0,ze/2,11.63],D),h([4.7,.16,3.5],[0,2.48,11.6],O),h([4.7,.05,2.2],[0,2.4299999999999997,8.9],ne),h([4.7,.08,.05],[0,2.3649999999999998,7.83],A),g([.05,2.405,.05],[-2.25,ze/2,7.85],A),g([.05,2.405,.05],[2.25,ze/2,7.85],A),h([1.74,.28,.014],[-1.33,.14,9.872],E,{shadow:!1}),h([1.74,.28,.014],[1.33,.14,9.872],E,{shadow:!1}),h([.32,.17,.05],[0,2.26,9.86],A,{shadow:!1}),e.lamp(Y.orange.glow,[.24,.1,.07],[0,2.26,9.815],2.8),e.spot(Y.orange.glow,9,[0,2.24,9.74],[0,0,5.4],{angle:1.15,penumbra:.85,distance:17,decay:1.6,shadow:!0}),v([.16,2.26,9.865],[1.95,2.26,9.865],.02,k,!0),v([1.95,2.26,9.865],[1.95,0,9.865],.02,k,!0),h([.42,.3,.03],[-1.55,1.95,9.865],ne,{shadow:!1}),e.sign([{text:`天台门`,size:96,font:ns,weight:500},{text:`请随手关好`,size:78,font:ns,weight:500}],{width:.42,height:.3,bg:`#cfc4bb`,color:Y.n.ink,pos:[1.38,1.45,9.872],rotY:Math.PI}),v([-1.3,2.56,12],[-1.3,3.15,12],.04,k,!0);let Ve=new q(new j(.55,20,8,0,Math.PI*2,0,.85),X({color:Y.n.tile,rough:.5,metal:.2,side:2}));Ve.position.set(-1.3,3.3,12),Ve.rotation.set(Math.PI-.9,.6,0),Ve.castShadow=!0,e.add(Ve),v([-2.8,0,10.7],[-2.24,2.75,10.95],.03,N,!0),v([-2.95,0,11],[-2.24,2.9,11.2],.03,N,!0),v([-2.75,0,11.35],[-2.24,2.6,11.4],.028,N,!0),_(.15,.28,[-2.75,.14,12.2],oe,null,s),v([-3.2,.02,12.5],[-2.26,1.35,12.7],.025,ae,!0),h([.26,.05,.12],[-3.2,.03,12.5],re,{rotY:.4}),g([.5,.3,.24],[-3.9,.15,12.6],ie),e.collider(-3.05,-2.2,10.5,12.4,`nook`);let He=[],Ue=[],We=[],Ge=[],Ke=[],qe=[],Je=-8.45;for(let n=0;n<8;n++){let r=n===5,i=r?.24:0,a=Je+(r?.16:0),o=8.6-n*2.6,s=(e,t)=>[a+e*Math.cos(i)+t*Math.sin(i),o-e*Math.sin(i)+t*Math.cos(i)];He.push({p:[a,.46,o],s:[.34,.62,.86],r:[0,i,0]});let[c,l]=s(.175,-.12);Ue.push({p:[c,.47,l],s:[.5,.02,.5],r:[0,i,Math.PI/2]});let[u,d]=s(.173,.34);We.push({p:[u,.69,d],s:[.012,.012,.03],r:[0,i,0]});for(let e of[-.3,.3]){let[t,n]=s(0,e);Ge.push({p:[t,.075,n],s:[.32,.15,.06],r:[0,i,0]})}Ke.push({p:[-8.8,.8,o+.36],s:[.025,.22,.025]}),qe.push({p:[a+.42,.005,o+.2],s:[.5+t()*.5,.35+t()*.3,1],r:[-Math.PI/2,0,t()*3]}),e.collider(a-.22,a+.22,o-.46,o+.46,`ac`)}y(n,re,He,!0),y(r,F,Ue),y(n,da(Y.green.glow,2.6),We),y(n,A,Ge),y(n,re,Ke),y(c,fe,qe),v([-8.84,.92,9.6],[-8.84,.92,-10.2],.035,re,!0);let Ye=1.96,Xe=-7.5,Ze=-2.4,Qe=1.8;for(let e of[Xe,Ze])g([.06,2,.06],[e,1,Qe],k),h([.36,.24,.36],[e,.12,Qe],O),h([.05,.05,2.8],[e,1.985,Qe],k);for(let e of[.6,1.8,3])v([Xe,Ye,e],[Ze,Ye,e],.012,F,!0);let $e=new x(1,1,10,6);$e.translate(0,-.5,0);{let e=$e.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),r=e.getY(t);e.setZ(t,(Math.sin(n*11)*.035+Math.sin(n*23+1)*.012)*-r)}$e.computeVertexNormals()}let et=[],tt=(t,n,r,i,a,o)=>{let s=new q($e,a);s.position.set(t,1.955,n),s.scale.set(r,i,1),s.castShadow=!0,s.receiveShadow=!0,e.add(s),et.push({mesh:s,phase:o,amp:.035+1.5/i*.02})};tt(-6.2,.6,2.2,1.5,pe[0],0),tt(-3.9,.6,1.6,1.45,pe[1],1.7),tt(-5,1.8,2,1.5,pe[2],3.1),tt(-3.35,1.8,.6,.9,pe[3],4.4),e.collider(-7.3,-3.1,.55,.65,`sheet`),e.collider(-6,-3.05,1.75,1.85,`sheet`);let nt=[];for(let[e,t]of[[-7.2,.6],[-6.2,.6],[-5.2,.6],[-4.6,.6],[-3.2,.6],[-5.9,1.8],[-4.1,1.8],[-3.55,1.8],[-3.15,1.8]])nt.push({p:[e,Ye,t],s:[.012,.075,.022]});for(let e=0;e<7;e++)nt.push({p:[-6.3+e*.42,1.95,3],s:[.012,.075,.022],r:[0,0,(t()-.5)*.5]});y(n,ae,nt),h([1,.56,.03],[Ze,1.5,1.85],ae),g([.2,.77,.5],[-2.82,.385,2.5],ie),g([.2,.77,.5],[-1.98,.385,2.5],ie),g([1.15,.08,.55],[Ze,.81,2.5],O),_(.22,.13,[-2.42,.065,2.52],P,null,s);let rt=[];for(let t of[-6.4,-9.8]){for(let e=0;e<14;e++)rt.push({p:[-6.8100000000000005+e*.14,.84,t+.05],s:[.058,1.69,.058],r:[-.877,0,0]});_(.2,2.1,[-5.9,1.45,t-.66],te,[0,0,Math.PI/2]);for(let e of[-6.9,-4.9])v([e,.19,t+.75],[e,1.24,t-.6],.04,k),v([e,0,t-.62],[e,1.3,t-.62],.04,k);v([-6.9,.2,t+.75],[-4.9,.2,t+.75],.04,k),v([-6.9,.1,t-.62],[-4.9,1.2,t-.62],.03,k),e.collider(-7,-4.800000000000001,t-.9,t+.85,`solar`)}y(r,ue,rt,!0);let it=[],at=[],ot=[];for(let t=0;t<8;t++){let n=6-t*2.4;it.push({p:[2.6,.38,n],s:[.14,.76,.14]}),at.push({p:[2.6,.8,n],s:[.26,.12,.26]}),ot.push({p:[2.6,.04,n],s:[.32,.08,.32]}),e.collider(2.5,2.7,n-.1,n+.1,`vent`)}y(r,k,it,!0),y(i,A,at,!0),y(n,O,ot);let st=5.4,ct=[];for(let t of[-3.4,-8.4]){for(let e of[-1.05,1.05])for(let n of[-1.05,1.05])h([.1,1.42,.1],[st+e,.71,t+n],k);h([2.4,.1,2.4],[st,1.45,t],A),v([4.3500000000000005,.1,t+1.05],[6.45,1.35,t+1.05],.035,k),v([6.45,.1,t+1.05],[4.3500000000000005,1.35,t+1.05],.035,k),v([4.3500000000000005,.1,t-1.05],[4.3500000000000005,1.35,t+1.05],.035,k),v([4.3500000000000005,.1,t+1.05],[4.3500000000000005,1.35,t-1.05],.035,k),_(1.1,2.3,[st,2.65,t],M),_(1.13,.32,[st,3.96,t],te,null,i),_(1.115,.05,[st,1.56,t],te),_(1.115,.05,[st,3.78,t],te);for(let e of[-.2,.2])v([st+e,.25,t+1.16],[st+e,3.95,t+1.16],.03,k);for(let e=0;e<12;e++)ct.push({p:[st,.5+e*.3,t+1.16],s:[.4,.02,.02]});v([4.3500000000000005,1.64,t],[3.9,1.64,t],.07,k,!0),v([3.9,1.675,t],[3.9,.12,t],.07,k,!0),e.collider(3.82,6.6000000000000005,t-1.2,t+1.25,`tank`)}y(n,k,ct),v([3.9,.12,-8.4],[3.9,.12,10.6],.07,k,!0),v([3.9,.12,10.6],[2.2,.12,10.6],.07,k,!0);let ut=[];for(let e=-7.2;e<=9.6;e+=2.4)ut.push({p:[3.9,.04,e],s:[.22,.08,.14]});y(n,O,ut);let dt=new q(new Re(.075,.012,8,20),P);dt.position.set(3.82,1,-3.4),dt.rotation.y=Math.PI/2,e.add(dt),h([.1,.1,.1],[3.9,1,-3.4],A),h([.3,.4,.12],[4.3500000000000005,1.3,-2.24],re),e.lamp(Y.green.glow,[.03,.03,.012],[4.2700000000000005,1.42,-2.176],3),h([.03,.03,.012],[4.3500000000000005,1.42,-2.176],F,{shadow:!1}),h([.12,.06,.012],[4.3500000000000005,1.25,-2.176],F,{shadow:!1}),v([4.3500000000000005,1.1,-2.22],[4.3500000000000005,0,-2.22],.02,F,!0),e.point(Y.green.bright,3,[4.300000000000001,1.38,-2.02],{distance:5.5,decay:1.8});let ft=new q(c,I);ft.rotation.x=-Math.PI/2,ft.scale.set(2.1,1.3,1),ft.position.set(4.3,.007,-1.45),ft.receiveShadow=!0,e.add(ft);let pt=-12.5;for(let t of[-4.2,-1.2,1.8])v([t,0,pt],[t,4.35,pt],.06,A),v([t,3.9,pt],[t,.3,-10.7],.045,A),g([.42,.3,.42],[t,.15,-10.7],O),e.collider(t-.08,t+.08,-12.58,-10.7,`stay`);for(let e of[2.78,3.5,4.22])v([-4.45,e,pt],[2.05,e,pt],.045,A);v([-4.2,.3,pt],[-1.2,2.78,pt],.03,A),v([1.8,.3,pt],[-1.2,2.78,pt],.03,A);let mt=[`社`,`旅`,`安`,`晚`],ht=[];mt.forEach((t,n)=>{let r=n===1,i=ma([{text:t,size:400,weight:700,color:r?`#4a3d5e`:Y.violet.glow}],{width:1.25,height:1.25,lit:!0,strength:r?.5:2.1});i.material.side=2,i.scale.x=-1,i.position.set(-3.3+n*1.4,3.5,-12.62),e.add(i),ht.push(i.material)}),h([.34,.26,.2],[-4.2,.6,-12.36],A),v([-4.2,.73,-12.36],[-3.6,2.78,-12.47],.015,F,!0),e.point(Y.violet.glow,7,[-1.2,3.5,-12.25],{distance:16,decay:1.8});let gt=7.9,K=-11.9;g([.5,.3,.5],[gt,.15,K],O),v([gt,.3,K],[gt,6,K],.07,k,!0),v([7.2,5.1,K],[8.5,5.1,K],.03,k),v([gt,4.3,-12.450000000000001],[gt,4.3,-11.3],.03,k);let _t=[];for(let e=0;e<6;e++)_t.push({p:[7.25+e*.24,5.1,K],s:[.012,.012,.62-e*.05]});for(let e=0;e<5;e++)_t.push({p:[gt,4.3,-12.4+e*.26],s:[.56-e*.05,.012,.012]});y(n,k,_t),v([gt,4.7,K],[8.95,1.1,-9.2],.012,F,!0),v([gt,4.7,K],[5.6,1.1,-12.95],.012,F,!0),v([gt,4.7,K],[8.95,1.1,-12.95],.012,F,!0);let vt=new V(Y.orange.bright),yt=da(Y.orange.bright,2.8),bt=new q(new j(.075,12,8),yt);bt.position.set(gt,6.08,K),e.add(bt),h([.12,.03,.12],[gt,6,K],A,{shadow:!1});let xt=e.point(Y.orange.bright,3.6,[gt,6.1,K],{distance:14,decay:1.8});e.spot(Y.orange.bright,6.5,[10.6,.5,-2.5],[3.5,3,-5],{angle:1,penumbra:1,distance:18,decay:1.4});let St=8.66,Ct=6.9;h([.4,.035,1.5],[St,.8825,Ct],ae),h([.4,.035,1.5],[St,.45,Ct],ae);for(let e of[-.18,.18])for(let t of[-.72,.72])h([.03,.9,.03],[St+e,.45,Ct+t],A);e.collider(8.46,8.88,6.15,7.65,`shelf`);let Tt=[],Et=(e,n,r,i,a)=>{_(i,i*1.5,[e,n+i*.75,r],a,null,s);for(let a=0;a<4;a++){let a=.16+t()*.12;Tt.push({p:[e+(t()-.5)*i,n+i*1.5+a/2-.02,r+(t()-.5)*i],s:[.03,a,.03],r:[(t()-.5)*.4,0,(t()-.5)*.4]})}};Et(St,.9,7.15,.09,ie),Et(8.68,.9,7.45,.075,ie),Et(St,.4675,6.45,.1,ie),Et(8.63,.4675,6.85,.085,oe),Et(8.68,.4675,7.3,.1,ie);let Dt=[],Ot=[];for(let e=0;e<4;e++){let n=3.3+e*.85;Dt.push({p:[n,.15,12.55],s:[.7,.3,.42]}),Ot.push({p:[n,.295,12.55],s:[.62,.02,.34]});for(let e=0;e<6;e++){let r=.2+t()*.14;Tt.push({p:[n-.25+e*.1,.3+r/2,12.55+(t()-.5)*.22],s:[.035,r,.035],r:[(t()-.5)*.3,0,(t()-.5)*.3]})}}y(n,se,Dt,!0),y(n,ce,Ot),y(o,le,Tt),e.collider(2.9,6.25,12.3,Qo,`planters`),_(.11,.24,[7,.12,12.4],X({color:Y.green.deep,rough:.5})),v([7.08,.12,12.4],[7.36,.3,12.34],.03,X({color:Y.green.deep,rough:.5}),!0);let kt=[7.75,2.5],At=.55;h([.3,.03,.3],[kt[0],.435,kt[1]],P,{rotY:At});for(let[e,t]of[[-.12,-.12],[.12,-.12],[-.12,.12],[.12,.12]]){let n=kt[0]+e*Math.cos(At)+t*Math.sin(At),r=kt[1]-e*Math.sin(At)+t*Math.cos(At);v([kt[0]+(n-kt[0])*1.25,0,kt[1]+(r-kt[1])*1.25],[n,.42,r],.03,P)}e.collider(kt[0]-.2,kt[0]+.2,kt[1]-.2,kt[1]+.2,`stool`),_(.04,.1,[kt[0]+.03,.5,kt[1]-.02],de),_(.034,.03,[kt[0]+.03,.466,kt[1]-.02],ce),_(.042,.085,[8.98,1.1425,2.9],re);let jt=ht[2],Mt=jt.color.clone();return e.onUpdate((e,t)=>{for(let e=0;e<et.length;e++){let n=et[e];n.mesh.rotation.x=n.amp*Math.sin(t*.7+n.phase)+n.amp*.4*Math.sin(t*1.9+n.phase*2.3),n.mesh.rotation.y=.012*Math.sin(t*.45+n.phase)}let n=t%3,r=n<1?Math.min(1,n/.08):Math.max(0,1-(n-1)/.25);xt.intensity=3.6*r,yt.color.copy(vt).multiplyScalar(.25+2.6*r);let i=Math.sin(t*31)*Math.sin(t*7.3)>.82?.55:1;jt.color.copy(Mt).multiplyScalar(i),je.color.copy(Ae).multiplyScalar(1+.06*Math.sin(t*.5))}),e.finish({env:{fog:es,fogDensity:ts,ambient:Y.violet.mid,ambientGround:Y.orange.deep,ambientIntensity:1.5,background:es,sky:{color:Y.violet.bright,intensity:2.2,from:[-58,15.5,6]},exposure:.85},door:Be,bounds:{minX:-9,maxX:Zo,minZ:-13,maxZ:Qo},thingSpots:[{pos:[8.64,.9,6.42]},{pos:[Je,.77,6]}],wish:{signPos:[Ze,1.5,1.8800000000000001],signRotY:0,spot:[Ze,.85,2.5]},resident:{pos:[-5,0,3.9],yaw:Math.PI}})}var is=qt({build:()=>os}),as=new G(0,0,-24);function os(){let e=new ya(`unnamed`),t=ca(1024,(e,t)=>{e.fillStyle=Y.n.putty,e.fillRect(0,0,t,t);let n=3,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff;for(let n=0;n<9e3;n++)e.fillStyle=r()<.5?Y.n.concrete:Y.n.tile,e.globalAlpha=.12+r()*.2,e.fillRect(r()*t,r()*t,1+r()*2,1+r()*2);e.globalAlpha=.5,e.strokeStyle=Y.n.concrete,e.lineWidth=1.6;let i=t/2,a=t/2;for(let n=0;n<72;n++){let r=n/72*Math.PI*2;e.beginPath(),e.moveTo(i+Math.cos(r)*14,a+Math.sin(r)*14),e.lineTo(i+Math.cos(r)*t,a+Math.sin(r)*t),e.stroke()}for(let n=14;n<t*.75;n*=1.16)e.beginPath(),e.arc(i,a,n,0,Math.PI*2),e.stroke();e.globalAlpha=1});t.wrapS=t.wrapT=Ke,e.floor(180,180,X({map:t,rough:.9}),{cx:as.x,cz:as.z});let n=X({map:ua.plaster({base:`#d9cbbb`,stain:Y.orange.deep}),color:`#e6d8c8`,rough:.9}),r=e.doorWall({at:[0,.12],facing:`z-`,span:[-.85,.85],h:2.5,mat:n});e.box({size:[1.7,.1,.02],pos:[0,.05,-.01],mat:X({color:Y.orange.deep}),collide:!1,shadow:!1}),e.point(Y.orange.glow,3.5,[0,1.9,-.7],{distance:6,decay:1.8}),e.lamp(Y.orange.glow,[.5,.03,.03],[0,2.25,-.02],2.2);let i=X({color:Y.n.concrete,rough:.5,metal:.6}),a=da(Y.n.paper,.55),o=new l(.06,.09,4.5,10),s=new wt(.7,.08,.22),c=[];for(let e=-4;e<=4;e++)for(let t=-7;t<=2;t++){let n=e*9+4.5,r=t*9-3;Math.hypot(n-as.x,r-as.z)<7||c.push([n,r])}let u=new Te(o,i,c.length),d=new Te(s,a,c.length),f=new Nt;c.forEach(([t,n],r)=>{u.setMatrixAt(r,f.makeTranslation(t,2.25,n)),d.setMatrixAt(r,f.makeTranslation(t,4.5,n)),e.collider(t-.1,t+.1,n-.1,n+.1)}),e.add(u),e.add(d);let p=[[-4.5,-12,Y.orange],[4.5,-12,Y.green],[-4.5,-30,Y.violet]].map(([t,n,r],i)=>(e.lamp(r.glow,[.74,.1,.26],[t,4.5,n],2.6),e.spot(r.bright,300,[t,4.45,n],[as.x,5,as.z],{angle:1,penumbra:.7,distance:60,decay:1.5,shadow:i===0}))),m=e.point(Y.violet.glow,7,[as.x,.6,as.z+5],{distance:30,decay:1.6}),h=X({color:Y.n.asphalt,rough:.7});for(let t=0;t<9;t++){let n=t/9*Math.PI*2+.3,r=as.x+Math.cos(n)*14,i=as.z+Math.sin(n)*14,a=new z;a.position.set(r,0,i),a.rotation.y=Math.atan2(as.x-r,as.z-i)+(t===4?2.4:0);let o=new q(new wt(1.5,.06,.4),h);o.position.y=.45;let s=new q(new wt(1.5,.4,.05),h);s.position.set(0,.7,-.2);let c=new q(new wt(.06,.45,.36),h);c.position.set(-.65,.225,0);let l=c.clone();l.position.x=.65,a.add(o,s,c,l),a.traverse(e=>{e.castShadow=!0}),e.add(a),e.collider(r-.6,r+.6,i-.6,i+.6)}e.box({size:[.07,2.6,.07],pos:[3.2,1.3,-5],mat:i}),e.lamp(Y.n.paper,[.5,.5,.04],[3.2,2.35,-5],.7);let g=new z;g.position.copy(as),e.add(g);let _=e.collider(as.x-4,as.x+4,as.z-4,as.z+4),v=null;function y(e,t=`violet`){g.clear();let n=e.clone(!0);n.position.set(0,0,0),n.rotation.set(0,.6,0),n.scale.setScalar(1);let r=new mt().setFromObject(n),i=r.getSize(new G),a=14/Math.max(i.y,i.x*.6,i.z*.6,.01);n.scale.setScalar(a),n.position.y=-r.min.y*a,n.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0,e.frustumCulled=!1)}),g.add(n);let o=Math.max(i.x,i.z)*a*.5+.4;_.minX=as.x-o,_.maxX=as.x+o,_.minZ=as.z-o,_.maxZ=as.z+o,m.color.set(Y[t]?.glow??Y.violet.glow),v=n}return e.onUpdate(e=>{v&&(v.rotation.y+=e*.02)}),e.finish({env:{fog:`#726867`,fogDensity:.034,ambient:`#B6C3BC`,ambientGround:`#514B58`,ambientIntensity:.6,background:`#726867`,sky:{color:Y.violet.glow,intensity:.28,from:[4,30,6]}},door:r,bounds:{minX:-34,maxX:34,minZ:-62,maxZ:12},thingSpots:[],extra:{setThing:y,hued:p}})}var ss={places:[{id:`home`,nameZh:`家，03:47`,nameEn:`Home, 03:47`,hue:`orange`,describe:`A small city apartment at 3:47 in the night, one tungsten lamp, a humming fridge, an unmade bed, a quiet place to rest.`,describeZh:`凌晨三点四十七分的小公寓，一盏钨丝灯，冰箱嗡嗡响，床没有铺，是休息的地方。`,arrivalLineZh:`03:47。家里只有冰箱在响。`,arrivalLineEn:`03:47. Only the fridge is making a sound.`},{id:`corridor`,nameZh:`没有门牌的楼道`,nameEn:`The Corridor Without Numbers`,hue:`green`,describe:`An apartment building corridor late at night with identical locked doors and no door numbers, neighbours' shoes and parked bicycles, a stairwell and a green exit sign.`,describeZh:`深夜的居民楼楼道，一模一样上了锁的门，没有门牌，邻居的鞋和自行车，楼梯间，绿色的安全出口灯。`,arrivalLineZh:`每扇门都一样，没有门牌。`,arrivalLineEn:`Every door is the same. None has a number.`},{id:`laundromat`,nameZh:`凌晨三点的自助洗衣房`,nameEn:`The 3 a.m. Laundromat`,hue:`green`,describe:`A self-service laundromat at three in the morning, rows of washing machines and dryers with round glass doors turning, wet clothes, detergent smell, plastic chairs under fluorescent tubes, nobody waiting.`,describeZh:`凌晨三点的自助洗衣房，一排排滚筒洗衣机和烘干机在转，湿衣服，洗衣粉的味道，日光灯下的塑料椅，没有人在等。`,arrivalLineZh:`滚筒空转着，没有人等。`,arrivalLineEn:`The drums turn. Nobody is waiting.`},{id:`platform`,nameZh:`末班车开走以后的站台`,nameEn:`The Platform After the Last Train`,hue:`orange`,describe:`An empty railway station platform just after the last train has left, a timetable board, a clock, cold benches, rails in the rain under sodium lamps, the daily commute and waiting.`,describeZh:`末班车刚开走的空站台，时刻表，站钟，冰凉的长椅，钠灯下淋着雨的铁轨，每天的通勤和等待。`,arrivalLineZh:`末班车刚走，灯还亮着。`,arrivalLineEn:`The last train has gone. The lamps are still on.`},{id:`konbini`,nameZh:`不打烊的便利店`,nameEn:`The Shop That Never Closes`,hue:`violet`,describe:`A twenty-four hour convenience store at night, bright shelves of instant noodles, snacks and packaged food, a drinks fridge, a hot food counter, a neon sign, late night errands.`,describeZh:`夜里二十四小时营业的便利店，货架上摆满泡面、零食和包装食品，饮料冷柜，热食柜台，霓虹招牌，深夜出来买东西。`,arrivalLineZh:`欢迎光临。没有人说话。`,arrivalLineEn:`A chime says welcome. Nobody speaks.`},{id:`rooftop`,nameZh:`水箱天台`,nameEn:`The Water-Tank Rooftop`,hue:`violet`,describe:`The flat rooftop of an apartment block before dawn, a big water tank, television antennas, empty clotheslines in the wind, plants in old basins, the open sky and the city far below, a place to be alone.`,describeZh:`天亮以前的居民楼天台，大水箱，电视天线，风里空着的晾衣绳，旧盆里种的菜，开阔的天和脚下很远的城市，一个人待着的地方。`,arrivalLineZh:`水箱在响，城市在下面。`,arrivalLineEn:`The tank ticks. The city is underneath.`},{id:`unnamed`,nameZh:`还没有名字的地方`,nameEn:`The Place Not Yet Named`,hue:`violet`,describe:`A wide empty plaza in fog with no signs and no buildings, where one unfamiliar object stands as tall as a tower.`,describeZh:`雾里一片空旷的广场，没有招牌，没有楼，只有一样说不清的东西立在那里，像楼一样高。`,arrivalLineZh:`这里还没有人来得及命名。`,arrivalLineEn:`Nobody has had time to name this yet.`}],things:[{id:`keys`,nameZh:`钥匙`,nameEn:`Keys`,foundIn:`home`,caption:`A bunch of house keys on a worn ring, the jingle of leaving home and of coming back past the neighbours' doors.`,captionZh:`一串磨旧了的家门钥匙，出门和回家路过邻居门口时都会响。`,keywords:[`keys`,`front door`,`lock`,`neighbours`,`stairwell`,`going out`,`jingle`],prompt:`A single bunch of three worn brass house keys on a scratched steel key ring, plain light grey background, photoreal product shot, slightly worn, soft studio light with a hint of orange rim light`,affinity:{corridor:.82,laundromat:.1,platform:.3,konbini:.15,rooftop:.22}},{id:`umbrella`,nameZh:`伞`,nameEn:`Umbrella`,foundIn:`home`,caption:`A folded black umbrella still damp from rain, the thing you hold while waiting outdoors for something to arrive.`,captionZh:`一把收起来的黑伞，还带着雨水，是在外面等什么的时候拿在手里的东西。`,keywords:[`umbrella`,`rain`,`waiting`,`outdoors`,`commute`,`wet`,`sky`],prompt:`A single folded black umbrella with a curved wooden handle, fabric slightly damp and faded, plain light grey background, photoreal product shot, slightly worn, soft studio light with a hint of violet rim light`,affinity:{corridor:.34,laundromat:.12,platform:.52,konbini:.28,rooftop:.46}},{id:`kettle`,nameZh:`水壶`,nameEn:`Kettle`,foundIn:`home`,caption:`A small electric kettle with limescale inside, hot water for the morning before the commute or for a late instant meal.`,captionZh:`一只结了水垢的小电水壶，早上出门前烧水，或者夜里泡一碗面。`,keywords:[`kettle`,`hot water`,`steam`,`morning`,`tea`,`boiling`,`warm`],prompt:`A single small stainless steel electric kettle with a black handle, a few water stains and scratches, plain light grey background, photoreal product shot, slightly worn, soft studio light with a hint of orange rim light`,affinity:{corridor:.18,laundromat:.14,platform:.4,konbini:.36,rooftop:.16}},{id:`single-sock`,nameZh:`单只袜子`,nameEn:`Single Sock`,foundIn:`home`,caption:`One grey sock whose pair was lost in the wash, laundry that is still waiting to be finished.`,captionZh:`一只灰袜子，另一只洗丢了，是一件还没洗完的事。`,keywords:[`sock`,`laundry`,`washing machine`,`lost pair`,`clothes`,`chores`],prompt:`A single grey cotton ankle sock lying flat, slightly pilled and stretched, plain light grey background, photoreal product shot, slightly worn, soft studio light with a hint of green rim light`,affinity:{corridor:.12,laundromat:.88,platform:.1,konbini:.08,rooftop:.3}},{id:`goldfish-bowl`,nameZh:`金鱼缸`,nameEn:`Goldfish Bowl`,foundIn:`home`,caption:`A round glass bowl of water with one goldfish circling in it, a small living thing behind curved glass.`,captionZh:`一只圆玻璃缸，一条金鱼在水里绕圈，弧形玻璃后面一个小小的活物。`,keywords:[`goldfish`,`glass bowl`,`water`,`alive`,`circling`,`round glass`,`pet`],prompt:`A single round glass fishbowl filled with water with one small orange goldfish inside, faint limescale line on the glass, plain light grey background, photoreal product shot, slightly worn, soft studio light with a hint of orange rim light`,affinity:{corridor:.15,laundromat:.34,platform:.12,konbini:.2,rooftop:.38}},{id:`alarm-clock`,nameZh:`闹钟`,nameEn:`Alarm Clock`,foundIn:`home`,caption:`A twin-bell wind-up alarm clock set for the first train, loud ticking, the fear of being late.`,captionZh:`一只双铃发条闹钟，定在头班车的时间，走得很响，怕迟到。`,keywords:[`alarm clock`,`time`,`ticking`,`ringing`,`timetable`,`late`,`commute`],prompt:`A single small twin-bell wind-up alarm clock with a cream dial, chipped green enamel paint, plain light grey background, photoreal product shot, slightly worn, soft studio light with a hint of green rim light`,affinity:{corridor:.2,laundromat:.22,platform:.66,konbini:.18,rooftop:.14}},{id:`cup-noodles`,nameZh:`杯面`,nameEn:`Cup Noodles`,foundIn:`home`,caption:`An unopened cup of instant noodles bought from a convenience store, a three-minute dinner for one.`,captionZh:`一杯没拆封的泡面，便利店买的，一个人三分钟的晚饭。`,keywords:[`instant noodles`,`convenience store`,`snack`,`late night`,`hot water`,`packaged food`,`dinner`],prompt:`A single sealed paper cup of instant noodles with a foil lid and a plain faded label, slightly dented, plain light grey background, photoreal product shot, slightly worn, soft studio light with a hint of orange rim light`,affinity:{corridor:.14,laundromat:.16,platform:.26,konbini:.86,rooftop:.2}},{id:`potted-plant`,nameZh:`盆栽`,nameEn:`Potted Plant`,foundIn:`home`,caption:`A leggy green houseplant in a terracotta pot, leaning toward wherever there is open sky and light.`,captionZh:`一盆长得有点歪的绿植，种在陶盆里，朝着有天有光的方向。`,keywords:[`houseplant`,`leaves`,`pot`,`sunlight`,`growing`,`open air`,`alive`],prompt:`A single leggy green pothos houseplant in a chipped terracotta pot, a few yellowing leaves, plain light grey background, photoreal product shot, slightly worn, soft studio light with a hint of green rim light`,affinity:{corridor:.36,laundromat:.08,platform:.1,konbini:.16,rooftop:.58}},{id:`radio`,nameZh:`收音机`,nameEn:`Radio`,foundIn:`home`,caption:`A small transistor radio with a bent antenna, a night broadcast and a far-off voice for someone alone.`,captionZh:`一台天线有点弯的小半导体收音机，夜间广播，很远的人声，给一个人听。`,keywords:[`radio`,`antenna`,`broadcast`,`voice`,`music`,`night`,`signal`,`static`],prompt:`A single small vintage transistor radio with a bent telescopic antenna and a cloth speaker grille, scuffed plastic case, plain light grey background, photoreal product shot, slightly worn, soft studio light with a hint of violet rim light`,affinity:{corridor:.3,laundromat:.32,platform:.36,konbini:.24,rooftop:.44}},{id:`bicycle-bell`,nameZh:`车铃`,nameEn:`Bicycle Bell`,foundIn:`corridor`,caption:`A chrome bicycle bell that has come off a neighbour's bike parked in the hallway, one bright ring on the way to work.`,captionZh:`一只镀铬车铃，从邻居停在楼道里的自行车上掉下来的，上班路上清脆的一声。`,keywords:[`bicycle bell`,`ring`,`neighbour`,`hallway`,`bike`,`commute`,`chrome`],prompt:`A single round chrome bicycle bell with a thumb lever and a steel clamp, light rust spots, plain light grey background, photoreal product shot, slightly worn, soft studio light with a hint of green rim light`,affinity:{corridor:.58,laundromat:.1,platform:.4,konbini:.14,rooftop:.18}},{id:`damp-shirt`,nameZh:`湿衬衫`,nameEn:`Damp Shirt`,foundIn:`laundromat`,caption:`A damp white shirt left behind in a washing machine, washed but never hung out, belonging to nobody yet.`,captionZh:`一件忘在洗衣机里的湿白衬衫，洗好了，没人晾，暂时不属于谁。`,keywords:[`shirt`,`wet laundry`,`washing machine`,`forgotten`,`clothesline`,`drying`,`clothes`],prompt:`A single damp wrinkled white cotton button shirt loosely folded, slightly greyed collar, plain light grey background, photoreal product shot, slightly worn, soft studio light with a hint of green rim light`,affinity:{corridor:.12,laundromat:.84,platform:.1,konbini:.08,rooftop:.48}},{id:`train-ticket`,nameZh:`车票`,nameEn:`Train Ticket`,foundIn:`platform`,caption:`A paper ticket for the last train, punched once and never used, a departure that happened without you.`,captionZh:`一张末班车的纸车票，检过一次，没有用上，车自己开走了。`,keywords:[`train ticket`,`last train`,`station`,`departure`,`journey`,`platform`,`missed`],prompt:`A single small rectangular paper train ticket with faded print and one punched hole, creased corner, plain light grey background, photoreal product shot, slightly worn, soft studio light with a hint of orange rim light`,affinity:{corridor:.16,laundromat:.08,platform:.92,konbini:.22,rooftop:.1}},{id:`canned-coffee`,nameZh:`热罐装咖啡`,nameEn:`Hot Canned Coffee`,foundIn:`konbini`,caption:`A can of coffee from the heated shelf of a convenience store, hot in both hands on a cold wait.`,captionZh:`便利店加热柜里的一罐咖啡，冷天等车的时候两只手捧着，是烫的。`,keywords:[`canned coffee`,`hot drink`,`convenience store`,`warm hands`,`cold night`,`waiting`,`can`],prompt:`A single small steel can of coffee with a plain brown and cream label, slightly dented, faint condensation, plain light grey background, photoreal product shot, slightly worn, soft studio light with a hint of orange rim light`,affinity:{corridor:.12,laundromat:.14,platform:.44,konbini:.8,rooftop:.24}},{id:`spring-onions`,nameZh:`一盆小葱`,nameEn:`Basin of Spring Onions`,foundIn:`rooftop`,caption:`A chipped enamel basin of spring onions somebody grows on the rooftop, a few cut for supper, the rest still growing.`,captionZh:`一只掉了瓷的搪瓷盆，有人在天台上种的小葱，剪了几根下锅，剩下的还在长。`,keywords:[`spring onions`,`enamel basin`,`rooftop garden`,`growing`,`vegetable`,`soil`,`alive`],prompt:`A single chipped white enamel basin filled with soil and growing green spring onions, a few stalks cut short, plain light grey background, photoreal product shot, slightly worn, soft studio light with a hint of violet rim light`,affinity:{corridor:.22,laundromat:.06,platform:.06,konbini:.46,rooftop:.6}}],pairs:[{things:[`umbrella`,`goldfish-bowl`],place:`rooftop`,bonus:.4,readingZh:`把雨还给天`,readingEn:`Giving the rain back to the sky`},{things:[`umbrella`,`kettle`],place:`platform`,bonus:.3,readingZh:`等雨的站台`,readingEn:`A platform waiting for rain`},{things:[`single-sock`,`alarm-clock`],place:`laundromat`,bonus:.3,readingZh:`三点整，另一只还在转`,readingEn:`Three o'clock. The other one is still turning.`},{things:[`kettle`,`cup-noodles`],place:`konbini`,bonus:.25,readingZh:`等三分钟，就算一顿`,readingEn:`Wait three minutes. That counts as dinner.`},{things:[`radio`,`potted-plant`],place:`rooftop`,bonus:.3,readingZh:`给叶子听的天气预报`,readingEn:`A weather forecast, for the leaves`},{things:[`keys`,`radio`],place:`corridor`,bonus:.3,readingZh:`隔壁在听同一个台`,readingEn:`Next door is tuned to the same station`},{things:[`goldfish-bowl`,`single-sock`],place:`laundromat`,bonus:.3,readingZh:`鱼以为那是另一口缸`,readingEn:`The fish takes the drum for another bowl`},{things:[`alarm-clock`,`train-ticket`],place:`platform`,bonus:.25,readingZh:`闹钟响时，车已开走`,readingEn:`When it rang, the train had already left`},{things:[`cup-noodles`,`goldfish-bowl`],place:`konbini`,bonus:.3,readingZh:`有保质期的海`,readingEn:`A sea with a best-before date`},{things:[`keys`,`umbrella`],place:`corridor`,bonus:.25,readingZh:`有人刚到家，伞还在滴`,readingEn:`Someone just got home. The umbrella still drips.`}],wishes:[{place:`laundromat`,signZh:`这里缺一点会响的东西`,signEn:`What is missing here: something that makes a sound`,query:`An object that makes a clear sound of its own: something that rings, jingles, ticks, plays music or speaks.`,threshold:.5,fit:{keys:.56,umbrella:.12,kettle:.44,"single-sock":.04,"goldfish-bowl":.1,"alarm-clock":.88,"cup-noodles":.08,"potted-plant":.05,radio:.92,"bicycle-bell":.86,"damp-shirt":.05,"train-ticket":.06,"canned-coffee":.2,"spring-onions":.04},grantedLineZh:`有声音了。浴室门后，多出一间。`,grantedLineEn:`There is a sound now. Behind your bathroom door, one more room.`,resident:{motionQuery:`a person sitting on a bench, slowly nodding their head in time to music`,lineZh:`有人坐下来，跟着拍子点头`},annexVia:`bathroom-door`},{place:`platform`,signZh:`这里缺一点暖的东西`,signEn:`What is missing here: something warm`,query:`An object that is hot or gives warmth: a hot drink, hot food or boiling water to warm cold hands while waiting.`,threshold:.55,fit:{keys:.08,umbrella:.1,kettle:.88,"single-sock":.46,"goldfish-bowl":.08,"alarm-clock":.06,"cup-noodles":.8,"potted-plant":.12,radio:.22,"bicycle-bell":.05,"damp-shirt":.18,"train-ticket":.06,"canned-coffee":.86,"spring-onions":.1},grantedLineZh:`暖了一点。衣柜深处，有风。`,grantedLineEn:`A little warmer. There is a draught at the back of your wardrobe.`,resident:{motionQuery:`a person standing still, holding a hot cup in both hands and blowing on it`,lineZh:`有人捧着什么，慢慢吹气`},annexVia:`wardrobe`},{place:`konbini`,signZh:`这里缺一样活的东西`,signEn:`What is missing here: something alive`,query:`A living thing that grows or breathes and needs looking after, such as a plant or a small animal, not packaged goods.`,threshold:.6,fit:{keys:.04,umbrella:.05,kettle:.06,"single-sock":.05,"goldfish-bowl":.92,"alarm-clock":.16,"cup-noodles":.1,"potted-plant":.88,radio:.12,"bicycle-bell":.05,"damp-shirt":.06,"train-ticket":.04,"canned-coffee":.06,"spring-onions":.84},grantedLineZh:`有东西在呼吸。冰箱的灯换了颜色。`,grantedLineEn:`Something here is breathing. The light in your fridge has changed colour.`,resident:{motionQuery:`a person crouching down to look closely at something on a low shelf`,lineZh:`有人蹲在货架前，看了很久`},annexVia:`fridge`},{place:`rooftop`,signZh:`这里缺一件要晾的东西`,signEn:`What is missing here: something to hang out to dry`,query:`Something wet or freshly washed that needs to be hung up on a clothesline to dry in the wind.`,threshold:.65,fit:{keys:.08,umbrella:.68,kettle:.06,"single-sock":.9,"goldfish-bowl":.14,"alarm-clock":.05,"cup-noodles":.05,"potted-plant":.2,radio:.06,"bicycle-bell":.05,"damp-shirt":.94,"train-ticket":.1,"canned-coffee":.05,"spring-onions":.16},grantedLineZh:`风有事做了。阳台门外，不再是阳台。`,grantedLineEn:`The wind has something to do. Beyond your balcony door, no longer a balcony.`,resident:{motionQuery:`a person standing on tiptoe, reaching up to hang clothes on a clothesline`,lineZh:`有人踮脚，把什么挂上去`},annexVia:`balcony-door`}],lines:{intro:[{zh:`03:47。睡不着。`,en:`03:47. Can't sleep.`},{zh:`钥匙在玄关台上，和平时一样。`,en:`The keys are on the console, as always.`},{zh:`门在读这个房间。`,en:`The door is reading the room.`},{zh:`换一样东西放上去。`,en:`Leave something else there.`}],emptyConsole:{zh:`台上什么也没有。门只读到了家。`,en:`Nothing on the console. The door reads only home.`},ending:[{zh:`家还是那么大。`,en:`The flat is no bigger than it was.`},{zh:`只是每扇门后面，都多了一点意思。`,en:`But behind each door there is a little more meaning.`},{zh:`03:48。`,en:`03:48.`}],goals:{pick:{zh:`走到「{thing}」旁边，按空格拿起来。`,en:`Walk up to the {thingEn} and press Space to pick it up.`},"to-console":{zh:`把「{thing}」放到大门旁的玄关台上：走过去，按空格。门会读它。`,en:`Leave it on the console by the front door: walk there, press Space. The door will read it.`},open:{zh:`门读出来了：今晚它通向「{dest}」。走到大门前，按空格开门。`,en:`The door has read it: tonight it leads to {destEn}. Walk to the front door and press Space.`},walk:{zh:`门开了，对面是「{dest}」。直接走进去。`,en:`The door is open onto {destEn}. Walk through.`},"no-wish":{zh:`这个地方什么也不缺。从门回家，换一样东西放上玄关台。`,en:`Nothing is missing here. Go back through the door and leave something else on the console.`},"wish-read":{zh:`这里缺一样东西。走到发光的牌子前看看缺什么。`,en:`Something is missing here. Walk up to the glowing sign to see what.`},"fetch-away":{zh:`这里缺{wish}。从门回家，拿一件合适的带过来。`,en:`This place lacks something. Go home through the door and bring back a thing that fits.`},fetch:{zh:`「{place}」缺{wish}。试试「{thing}」：走过去按空格拿起来。`,en:`{placeEn} lacks something. Try the {thingEn}: walk up to it and press Space.`},carry:{zh:`拿着「{thing}」去大门（现在通向「{dest}」），按空格开门。`,en:`Take it to the front door (now leading to {destEn}) and press Space to open it.`},"carry-walk":{zh:`拿着「{thing}」走进门，对面是「{dest}」。`,en:`Carry it through the door to {destEn}.`},offer:{zh:`走到发光的牌子前，按空格，把「{thing}」给这个地方。`,en:`Walk up to the glowing sign and press Space to offer what you hold.`},"granted-here":{zh:`这里有人了！从门回家，去找下一个地方。`,en:`Someone is here now. Go home and find the next place.`},explore:{zh:`还有 {n} 个地方。门通向哪里，取决于玄关台上放了什么：换上别的东西，去看看新地方缺什么。`,en:`{n} places to go. Where the door leads depends on what is on the console: change it and see what the next place lacks.`},done:{zh:`四个地方都有人了。按 P 留一张明信片。`,en:`All four places have someone. Press P for a postcard.`},swap:{zh:`走到玄关台上的「{other}」前按空格，把手里的「{thing}」换上去。门会重新读。`,en:`Walk up to the {otherEn} on the console and press Space to swap it for what you hold. The door will read again.`},drop:{zh:`「{thing}」不像是{wish}。按 Q 把它放下，换一件试试。`,en:`That does not seem to be what {destEn} lacks. Press Q to put it down and try another.`},"pick-next":{zh:`去下一个地方：先拿起「{thing}」，把它放上玄关台，门就会通向别处。`,en:`On to the next place: pick up the {thingEn} and leave it on the console; the door will lead somewhere else.`},"close-first":{zh:`玄关台变了，但门还开着通向原来的地方。走到大门前按空格关上，它会重新读。`,en:`The console has changed but the door is still open onto the old place. Walk to it and press Space to close it; it will read again.`}},hints:[{id:`pick-up`,zh:`拿起来。`,en:`Pick it up.`},{id:`console`,zh:`放在玄关台上。`,en:`Leave it on the console.`},{id:`transom`,zh:`看门上的气窗。`,en:`Look at the window above the door.`},{id:`open-door`,zh:`开门。`,en:`Open the door.`},{id:`near-tie`,zh:`门拿不定主意。再放一样。`,en:`The door cannot decide. Leave one more thing.`},{id:`carry-through`,zh:`手里的东西可以带过去。`,en:`What is in your hand can come with you.`},{id:`wish-sign`,zh:`这里在等一样东西。`,en:`This place is waiting for something.`},{id:`wish-near`,zh:`差一点。它几乎就是了。`,en:`Close. It is almost that.`},{id:`wish-far`,zh:`它放在这里，没有什么发生。`,en:`It sits here. Nothing happens.`},{id:`secret-reading`,zh:`门读出了别的意思。`,en:`The door has read something else into it.`},{id:`annexed`,zh:`家里有一扇门不一样了。`,en:`One door at home is no longer the same.`},{id:`microwave`,zh:`微波炉可以把一个念头热成一样东西。`,en:`The microwave can heat a thought into a thing.`},{id:`unnamed`,zh:`门读不懂。它还是开了。`,en:`The door cannot read it. It opens anyway.`},{id:`postcard`,zh:`留一张明信片。`,en:`Keep a postcard.`}]},tuning:{consoleSlots:3,nearTieMargin:.12,unnamedThreshold:.35,carryDistance:.9,reach:2.4}},cs={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},ls=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},us=new tt(-1,1,1,-1,0,1),ds=new class extends ot{constructor(){super(),this.setAttribute(`position`,new ee([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new ee([0,2,0,0,2,0],2))}},fs=class{constructor(e){this._mesh=new q(ds,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,us)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},ps=class extends ls{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Wt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Xe.clone(e.uniforms),this.material=new Wt({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new fs(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},ms=class extends ls{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},hs=class extends ls{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},gs=class{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){let t=e.getSize(new K);this._width=t.width,this._height=t.height,n=new Mt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Se}),n.texture.name=`EffectComposer.rt1`}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ps(cs),this.copyPass.material.blending=0,this.timer=new t}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}ms!==void 0&&(r instanceof ms?n=!0:r instanceof hs&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new K);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},_s=class extends ls{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new V}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},vs={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new V(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},ys=class e extends ls{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new K(256,256):new K(e.x,e.y),this.clearColor=new V(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Mt(i,a,{type:Se,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new Mt(i,a,{type:Se,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new Mt(i,a,{type:Se,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=vs;this.highPassUniforms=Xe.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Wt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new K(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Xe.clone(cs.uniforms),this.blendMaterial=new Wt({uniforms:this.copyUniforms,vertexShader:cs.vertexShader,fragmentShader:cs.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new V,this._oldClearAlpha=1,this._basic=new W,this._fsQuad=new fs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new K(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new Wt({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new K(.5,.5)},direction:{value:new K(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Wt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};ys.BlurDirectionX=new K(1,0),ys.BlurDirectionY=new K(0,1);var bs={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},xs=class extends ls{constructor(){super(),this.isOutputPass=!0,this.uniforms=Xe.clone(bs.uniforms),this.material=new _({name:bs.name,uniforms:this.uniforms,vertexShader:bs.vertexShader,fragmentShader:bs.fragmentShader}),this._fsQuad=new fs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},jt.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Ss=400,Cs=new Nt().makeRotationY(Math.PI),ws=new Nt,Ts=new Nt,Es=new G,Ds=new G,Os=new o,ks=new mt,As={uniforms:{map:{value:null},res:{value:new K(1,1)},tint:{value:new V(1,1,1)},mixAmt:{value:0}},vertexShader:`void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`
    uniform sampler2D map; uniform vec2 res; uniform vec3 tint; uniform float mixAmt;
    void main(){
      vec3 c = texture2D(map, gl_FragCoord.xy / res).rgb;
      gl_FragColor = vec4(mix(c, tint, mixAmt), 1.0);
    }`},js={uniforms:{tDiffuse:{value:null},time:{value:0},grain:{value:.055},vignette:{value:.42},fringe:{value:.0016},lift:{value:new V(`#0b0714`)}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`
    uniform sampler2D tDiffuse; uniform float time, grain, vignette, fringe; uniform vec3 lift; varying vec2 vUv;
    float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    void main(){
      vec2 d = vUv - 0.5; float r2 = dot(d, d);
      vec2 off = d * r2 * fringe * 8.0 + d * fringe;
      vec3 c = vec3(texture2D(tDiffuse, vUv + off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - off).b);
      c += lift * (1.0 - smoothstep(0.0, 0.6, dot(c, vec3(0.33))));
      c *= 1.0 - vignette * smoothstep(0.12, 0.62, r2);
      float n = hash(vUv * vec2(1920.0, 1080.0) + fract(time) * 91.7) - 0.5;
      c += n * grain * (0.6 + 0.8 * (1.0 - dot(c, vec3(0.33))));
      gl_FragColor = vec4(max(c, 0.0), 1.0);
    }`},Ms=class{constructor(e){this.id=e.id,this.place=e.place,this.w=e.anchor.w,this.h=e.anchor.h,this.swing=e.swing??-1.9,this.open=0,this.wantOpen=!1,this.link=null,this.locked=!1,this.leafless=!!e.leafless,this.frame=new a,this.frame.position.copy(e.anchor.position),this.frame.rotation.y=e.anchor.yaw,e.place.group.add(this.frame),this.material=new Wt({uniforms:Xe.clone(As.uniforms),vertexShader:As.vertexShader,fragmentShader:As.fragmentShader}),this.material.uniforms.tint.value.set(Y.n.ink),this.material.uniforms.mixAmt.value=1,this.surface=new q(new x(this.w+.02,this.h+.02),this.material),this.surface.position.set(0,this.h/2,-ha.wallT+.015),this.surface.frustumCulled=!1,this.frame.add(this.surface),(e.frame??!0)&&this.#e(),this.leafless?this.pivot=new a:this.#t(e.leafColor);let t=new G(Math.sin(e.anchor.yaw),0,Math.cos(e.anchor.yaw)),n=e.anchor.position.clone().addScaledVector(t,-ha.wallT/2),r=Math.abs(t.z)>.5?this.w/2:ha.wallT/2,i=Math.abs(t.z)>.5?ha.wallT/2:this.w/2;this.blocker={minX:n.x-r,maxX:n.x+r,minZ:n.z-i,maxZ:n.z+i,tag:`door:${this.id}`,enabled:!0},e.place.colliders.push(this.blocker);let o=n.clone().addScaledVector(t,-.6);e.place.colliders.push({minX:o.x-r-.3,maxX:o.x+r+.3,minZ:o.z-i-.3,maxZ:o.z+i+.3,tag:`door-stop`,enabled:!0}),this.targets=[],this.flip=0,this.hasView=!1}#e(){let e=X({color:Y.n.dusk,rough:.6}),t=.07,n=ha.wallT+.04,r=(t,r,i,a)=>{let o=new q(new wt(t,r,n),e);o.position.set(i,a,-ha.wallT/2),o.castShadow=!0,this.frame.add(o)};r(t,this.h+t,-this.w/2-t/2,(this.h+t)/2),r(t,this.h+t,this.w/2+t/2,(this.h+t)/2),r(this.w+2*t,t,0,this.h+t/2)}#t(e=`#5a4a3e`){this.pivot=new a,this.pivot.position.set(-this.w/2,0,.02);let t=new q(new wt(this.w,this.h,.045),X({color:e,rough:.55}));t.position.set(this.w/2,this.h/2,0),t.castShadow=!0,t.receiveShadow=!0;let n=X({color:new V(e).multiplyScalar(.8),rough:.6});for(let e of[.55,1.45]){let t=new q(new wt(this.w-.24,.68,.012),n);t.position.set(this.w/2,e,.025),this.pivot.add(t)}let r=new q(new j(.035,16,12),X({color:Y.orange.mid,metal:.9,rough:.3}));r.position.set(this.w-.09,1,.06),this.pivot.add(t,r),this.leaf=t,this.frame.add(this.pivot)}get handles(){if(this.leafless)return[this.surface];let e=[];return this.pivot.traverse(t=>{t.isMesh&&e.push(t)}),e}update(e){if(this.leafless){this.open=this.link?this.link.open:0,this.blocker.enabled=this.open<.55;return}let t=this.wantOpen&&!this.locked?1:0,n=t>this.open?1.6:2.6;this.open=Ge.clamp(this.open+Math.sign(t-this.open)*n*e,0,1);let r=this.open*this.open*(3-2*this.open);this.pivot.rotation.y=this.swing*r,this.blocker.enabled=this.open<.55||!this.link}toLocal(e,t){return this.frame.worldToLocal(t.copy(e))}},Ns=class e{constructor(e){this.renderer=new aa({canvas:e,antialias:!1,powerPreference:`high-performance`,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=2,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.05,this.renderer.localClippingEnabled=!1,this.scene=new F,this.scene.fog=new Ut(Y.n.ink,.03),this.scene.background=new V(Y.n.ink),this.ambient=new S(`#ffffff`,`#000000`,.4),this.scene.add(this.ambient),this.sky=new n(`#ffffff`,0),this.scene.add(this.sky,this.sky.target),this.camera=new ae(68,1,.05,260),this.camera.rotation.order=`YXZ`,this.scene.add(this.camera),this.vcam=this.camera.clone(),this.vcam.matrixAutoUpdate=!1,this.handGroup=new z,this.camera.add(this.handGroup),this.places=new Map,this.doorways=[],this.current=null,this.clip=new ce,this.time=0,this.maxPortalsPerFrame=2;let t=new K;this.renderer.getDrawingBufferSize(t);let r=new Mt(t.x,t.y,{type:Se,samples:4});this.composer=new gs(this.renderer,r),this.renderPass=new _s(this.scene,this.camera),this.bloom=new ys(new K(t.x,t.y),.38,.7,.9),this.haze=new ps(js),this.composer.addPass(this.renderPass),this.composer.addPass(this.bloom),this.composer.addPass(this.haze),this.composer.addPass(new xs),this.resize(),window.addEventListener(`resize`,()=>this.resize())}resize(){let e=window.innerWidth,t=window.innerHeight;this.renderer.setSize(e,t,!1),this.composer.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix();let n=this.renderer.getDrawingBufferSize(new K);this.bufferSize=n;for(let e of this.doorways)this.#e(e)}setPixelRatio(e){this.renderer.setPixelRatio(e),this.composer.setPixelRatio(e),this.resize()}#e(e){let t=this.bufferSize;for(let n of e.targets)n.setSize(Math.round(t.x*.8),Math.round(t.y*.8)),n.texture.type=Se}addPlace(e){let t=this.places.size;return e.origin=new G(t%4*Ss,0,Math.floor(t/4)*Ss),e.group.position.copy(e.origin),e.group.visible=!1,e.group.updateMatrixWorld(!0),this.scene.add(e.group),this.places.set(e.id,e),e}addDoorway(e){let t=new Ms(e);return t.targets=[0,1].map(()=>new Mt(4,4,{type:Se,samples:0})),this.#e(t),this.doorways.push(t),e.place.group.updateMatrixWorld(!0),t}setCurrent(e){this.current=this.places.get(e)}#t(e){let t=e.env;this.scene.fog.color.set(t.fog),this.scene.fog.density=t.fogDensity,this.scene.background.set(t.background??t.fog),this.ambient.color.set(t.ambient),this.ambient.groundColor.set(t.ambientGround??t.fog),this.ambient.intensity=t.ambientIntensity,t.sky?(this.sky.color.set(t.sky.color),this.sky.intensity=t.sky.intensity,this.sky.target.position.copy(e.origin),this.sky.position.copy(e.origin).add(Es.set(...t.sky.from)),this.sky.target.updateMatrixWorld(),this.sky.updateMatrixWorld()):this.sky.intensity=0}#n(e){for(let t of this.places.values())t.group.visible=t===e}static through(e,t,n,r){return Ts.copy(e.frame.matrixWorld).invert(),r.copy(t.frame.matrixWorld).multiply(Cs).multiply(Ts).multiply(n)}#r(t){let n=t.link;e.through(t,n,this.camera.matrixWorld,this.vcam.matrixWorld),this.vcam.matrixWorldInverse.copy(this.vcam.matrixWorld).invert(),this.vcam.projectionMatrix.copy(this.camera.projectionMatrix),this.vcam.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),Es.set(0,0,1).transformDirection(n.frame.matrixWorld),n.frame.getWorldPosition(Ds),this.clip.setFromNormalAndCoplanarPoint(Es,Ds),this.clip.constant+=.02,this.renderer.clippingPlanes=[this.clip],this.#n(n.place),this.#t(n.place),this.handGroup.visible=!1;let r=t.targets[t.flip];n.place===t.place&&(t.material.uniforms.map.value=t.targets[1-t.flip].texture),this.renderer.setRenderTarget(r),this.renderer.render(this.scene,this.vcam),this.renderer.setRenderTarget(null),this.renderer.clippingPlanes=[],t.material.uniforms.map.value=r.texture,t.flip=1-t.flip,t.hasView=!0,this.handGroup.visible=!0}update(e){this.time+=e;for(let t of this.doorways)t.update(e);for(let t of this.places.values())t.update?.(e,this.time,this.state)}render(){let e=this.current;if(!e)return;this.camera.updateMatrixWorld(!0),ws.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse),Os.setFromProjectionMatrix(ws);let t=[];for(let n of this.doorways){if(n.place!==e)continue;let r=n.material.uniforms;r.res.value.copy(this.bufferSize);let i=n.link&&n.open>.01;r.mixAmt.value=i&&n.hasView?0:1,i?(n.toLocal(this.camera.position,Es),Es.z<-.3||(ks.setFromObject(n.surface),Os.intersectsBox(ks)&&t.push([Es.lengthSq(),n]))):n.hasView=!1}t.sort((e,t)=>e[0]-t[0]);for(let e=0;e<Math.min(this.maxPortalsPerFrame,t.length);e++)this.#r(t[e][1]);this.#n(e),this.#t(e),this.haze.uniforms.time.value=this.time,this.renderer.toneMappingExposure+=((e.env.exposure??1)*1.05-this.renderer.toneMappingExposure)*.08,this.composer.render()}inDoorway(e){for(let t of this.doorways){if(t.place!==this.current||!t.link||t.open<.55)continue;let n=t.toLocal(e,Es);if(Math.abs(n.x)<t.w/2&&n.z<.5&&n.z>-.45)return!0}return!1}crossing(e,t){for(let n of this.doorways){if(n.place!==this.current||!n.link||n.open<.55)continue;let r=n.toLocal(e,Es).z,i=n.toLocal(t,Ds);if(r>0&&i.z<=0&&Math.abs(i.x)<n.w/2+.05){let e=n.link,t=new G(-i.x,i.y,Math.max(.02,-i.z+.02));return e.frame.localToWorld(t),{from:n,to:e,position:t,dyaw:e.frame.rotation.y+Math.PI-n.frame.rotation.y}}}return null}},Ps=.3,Fs=new G,Is=new G,Ls=class{constructor(e,t,n){this.world=e,this.dom=t,this.tuning=n,this.position=new G,this.yaw=0,this.pitch=0,this.velocity=new G,this.keys=new Set,this.locked=!1,this.mouseLook=!1,this.enabled=!0,this.bob=0,this.onCross=null,this.stride=0,this.onStep=null,document.addEventListener(`keydown`,e=>{e.repeat||this.keys.add(e.code)}),document.addEventListener(`keyup`,e=>this.keys.delete(e.code)),window.addEventListener(`blur`,()=>this.keys.clear()),document.addEventListener(`pointerlockchange`,()=>{this.locked=document.pointerLockElement===t,this.locked||this.keys.clear()}),document.addEventListener(`mousemove`,e=>{this.locked&&this.enabled&&this.look(e.movementX,e.movementY)})}look(e,t){let n=this.tuning.sensitivity;this.yaw-=e*n,this.pitch=Ge.clamp(this.pitch-t*n,-1.45,1.45)}lock(){try{this.dom.requestPointerLock?.()?.catch?.(()=>{})}catch{}}place(e,t,n,r){this.position.set(e.origin.x+t,0,e.origin.z+n),this.yaw=r,this.pitch=0,this.velocity.set(0,0,0),this.world.setCurrent(e.id),this.syncCamera()}#e(e){let t=this.world.current,n=t.origin,r=e.x-n.x,i=e.z-n.z,a=this.world.inDoorway(e),o=a?.2:Ps;for(let e=0;e<2;e++)for(let e of t.colliders){if(e.enabled===!1)continue;let t=Math.max(e.minX,Math.min(r,e.maxX)),n=Math.max(e.minZ,Math.min(i,e.maxZ)),a=r-t,s=i-n,c=a*a+s*s;if(!(c>=o*o)){if(c>1e-9){let e=Math.sqrt(c);r=t+a/e*o,i=n+s/e*o}else{let t=r-e.minX,n=e.maxX-r,a=i-e.minZ,s=e.maxZ-i,c=Math.min(t,n,a,s);c===t?r=e.minX-o:c===n?r=e.maxX+o:i=c===a?e.minZ-o:e.maxZ+o}}}let s=t.bounds;s&&!a&&(r=Math.max(s.minX+Ps,Math.min(r,s.maxX-Ps)),i=Math.max(s.minZ+Ps,Math.min(i,s.maxZ-Ps))),e.x=r+n.x,e.z=i+n.z}update(e){let t=this.keys,n=this.tuning,r=0,i=0;if(this.enabled){r=(t.has(`KeyW`)||t.has(`ArrowUp`)?1:0)-(t.has(`KeyS`)||t.has(`ArrowDown`)?1:0),i=+!!t.has(`KeyD`)-!!t.has(`KeyA`);let a=+!!t.has(`ArrowLeft`)-!!t.has(`ArrowRight`);a&&(this.yaw+=a*(n.turn??2.1)*e),!this.locked&&(a||r||i)&&(this.pitch+=(0-this.pitch)*(1-Math.exp(-e*4)))}let a=t.has(`ShiftLeft`)||t.has(`ShiftRight`)?n.run:n.walk,o=Math.hypot(r,i)||1,s=Math.sin(this.yaw),c=Math.cos(this.yaw),l=(-s*r+c*i)/o*a,u=(-c*r-s*i)/o*a,d=1-Math.exp(-e*11);this.velocity.x+=(l-this.velocity.x)*d,this.velocity.z+=(u-this.velocity.z)*d,Fs.copy(this.position),Is.copy(this.position).addScaledVector(this.velocity,e);let f=this.world.crossing(Fs,Is);if(f){this.position.copy(f.position),this.position.y=0,this.yaw+=f.dyaw;let e=Math.cos(f.dyaw),t=Math.sin(f.dyaw),n=this.velocity.x,r=this.velocity.z;this.velocity.x=n*e+r*t,this.velocity.z=-n*t+r*e,this.world.setCurrent(f.to.place.id),this.onCross?.(f.from,f.to)}else this.#e(Is),this.position.copy(Is);let p=Math.hypot(this.position.x-Fs.x,this.position.z-Fs.z);!f&&p<2&&(this.stride+=p,this.bob+=p*3.3,this.stride>.72&&(this.stride=0,this.onStep?.())),this.syncCamera()}syncCamera(){let e=this.world.camera;e.position.set(this.position.x,ga+Math.sin(this.bob)*.018,this.position.z),e.rotation.set(this.pitch,this.yaw,0,`YXZ`),e.updateMatrixWorld(!0)}get local(){let e=this.world.current.origin;return{x:this.position.x-e.x,z:this.position.z-e.z}}},Rs=e=>document.getElementById(e),zs=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);function Bs(){let e={dot:Rs(`dot`),prompt:Rs(`prompt`),goal:Rs(`goal`),way:Rs(`way`),aim:Rs(`aim`),startMouse:Rs(`start-mouse`),reading:Rs(`reading`),line:Rs(`line`),wishes:Rs(`wishes`),v2:Rs(`v2`),title:Rs(`title`),start:Rs(`start`),mode:Rs(`mode`),microwave:Rs(`microwave`),thought:Rs(`thought`),chips:Rs(`thought-chips`),mwGo:Rs(`mw-go`),mwCancel:Rs(`mw-cancel`),mwNote:Rs(`mw-note`),postcard:Rs(`postcard`),pcImg:Rs(`postcard-img`),pcClose:Rs(`pc-close`),pcSave:Rs(`pc-save`)},t=[],n=0,r=!1,i=``;function a(){let i=t.shift();i?(r=!0,e.line.querySelector(`.zh`).textContent=i.zh??``,e.line.querySelector(`.en`).textContent=i.en??``,e.line.classList.add(`on`),clearTimeout(n),n=setTimeout(()=>{e.line.classList.remove(`on`),n=setTimeout(a,650)},i.ms??Math.max(2600,(i.zh?.length??8)*260))):(r=!1,e.line.classList.remove(`on`))}return{el:e,say(e,{now:i=!1}={}){let o=Array.isArray(e)?e:[e];i&&(t.length=0,clearTimeout(n),r=!1),t.push(...o.filter(Boolean)),r||a()},goal(t,n=[]){let r=t?t.zh+`|`+n.map(e=>e.place+(e.granted?`1`:`0`)).join(`,`):``;if(r===e.goal.dataset.key)return;let i=(t?t.zh:``)!==e.goal.dataset.text;if(e.goal.dataset.key=r,e.goal.dataset.text=t?t.zh:``,e.goal.classList.toggle(`on`,!!t),!t)return;let a=n.length?`<div class="known">${n.map(e=>`<div class="${e.granted?`ok`:``}"><b>${e.granted?`✓`:`◇`} ${zs(e.place)}</b> 缺${zs(e.wish)}</div>`).join(``)}</div>`:``;e.goal.innerHTML=`<div class="tag">现在要做 · NOW</div><div class="zh">${zs(t.zh)}</div><div class="en">${zs(t.en??``)}</div>${a}`,i&&(e.goal.classList.remove(`flash`),e.goal.offsetWidth,e.goal.classList.add(`flash`))},way(t){if(e.way.classList.toggle(`on`,!!t),!t)return;let n=t.dist>1.4?` · ${Math.round(t.dist)} 米`:``;t.side?(e.way.className=`on side ${t.side}`,e.way.style.left=``,e.way.style.top=``,e.way.innerHTML=t.side===`left`?`<i>◀</i> 往左转 · ${zs(t.label)}${n}`:`${zs(t.label)}${n} · 往右转 <i>▶</i>`):(e.way.className=`on`,e.way.style.left=`${t.x}px`,e.way.style.top=`${t.y}px`,e.way.innerHTML=`<span>${zs(t.label)}${n}</span><i>◆</i>`)},aim(t){e.aim.classList.toggle(`on`,!!t),t&&(e.aim.style.left=`${t.x}px`,e.aim.style.top=`${t.y}px`)},prompt(t){let n=t?`${t.zh}|${t.en}|${t.key}`:``;n!==i&&(i=n,e.dot.classList.toggle(`hot`,!!t),e.prompt.classList.toggle(`on`,!!t),t&&(e.prompt.innerHTML=`${t.key===!1?``:`<kbd>${zs(t.key??`空格`)}</kbd>`}${zs(t.zh)}<small>${zs(t.en??``)}</small>`))},reading(t){if(!t){e.reading.classList.remove(`on`);return}let n=t.words.length?t.words.map(e=>`<b>${zs(e.zh)}</b>`).join(`<span class="arrow">＋</span>`):`<span style="opacity:.6">（空）</span>`,r=Math.max(.01,...t.bars.map(e=>e.score));e.reading.innerHTML=`
        <div class="sentence">${n}<span class="arrow">→</span><span class="h-${t.dest.hue}">${zs(t.dest.nameZh)}</span></div>
        ${t.poem?`<div class="poem h-${t.dest.hue}">「${zs(t.poem)}」</div>`:``}
        <div class="bars">${t.bars.map(e=>`<div class="bar h-${e.hue} ${e.top?`top`:``}"><span>${zs(e.nameZh)}</span><i style="width:${Math.round(e.score/r*100)}%"></i><em>${e.score.toFixed(2)}</em></div>`).join(``)}</div>
        <div class="src">${zs(t.source)}</div>`,e.reading.classList.add(`on`)},wishes(t){e.wishes.innerHTML=t.map(e=>`<i class="h-${e.hue} ${e.granted?`on`:``}"></i>`).join(``)+`<span style="color:var(--paper);opacity:.7;margin-left:4px">${t.filter(e=>e.granted).length} / ${t.length}</span>`},v2(t,n){let r={live:`实时 LIVE`,baked:`已烘焙 BAKED`,local:`本地替身 LOCAL`}[t],i=n.slice(-4).map(e=>{let t=e.status===`running`?`${Math.round((e.progress||0)*100)}%…`:e.status===`failed`?`失败`:`${e.ms}ms`;return`<div class="row ${e.status}">${zs(e.endpoint)} · ${zs(e.zh)} · ${t}${e.note?` · ${zs(e.note)}`:``}</div>`}).join(``);e.v2.innerHTML=`<div class="head">V2FUN · <b>${r}</b></div>${i}`},title:{show(t){e.mode.textContent=t,e.title.classList.add(`on`)},hide(){e.title.classList.remove(`on`)},onStart(t){e.start.addEventListener(`click`,()=>{e.start.blur(),t(!1)}),e.startMouse.addEventListener(`click`,()=>{e.startMouse.blur(),t(!0)}),setTimeout(()=>e.start.focus(),50)}},microwave:{ask({note:t,suggestions:n}){return new Promise(r=>{e.mwNote.textContent=t,e.thought.value=``,e.chips.innerHTML=n.map(e=>`<button type="button">${zs(e)}</button>`).join(``),e.microwave.classList.add(`on`),setTimeout(()=>e.thought.focus(),30);let i=t=>{e.microwave.classList.remove(`on`),e.mwGo.removeEventListener(`click`,a),e.mwCancel.removeEventListener(`click`,o),e.thought.removeEventListener(`keydown`,s),e.chips.removeEventListener(`click`,c),r(t)},a=()=>{let t=e.thought.value.trim();t&&i(t)},o=()=>i(null),s=e=>{e.stopPropagation(),e.key===`Enter`&&a(),e.key===`Escape`&&o()},c=t=>{t.target.tagName===`BUTTON`&&(e.thought.value=t.target.textContent,e.thought.focus())};e.mwGo.addEventListener(`click`,a),e.mwCancel.addEventListener(`click`,o),e.thought.addEventListener(`keydown`,s),e.chips.addEventListener(`click`,c)})}},postcard:{show(t,n){e.pcImg.src=t,e.pcSave.href=t,e.postcard.classList.add(`on`);let r=()=>{e.postcard.classList.remove(`on`),e.pcClose.removeEventListener(`click`,r),n?.()};e.pcClose.addEventListener(`click`,r)},get open(){return e.postcard.classList.contains(`on`)}},get modal(){return e.title.classList.contains(`on`)||e.microwave.classList.contains(`on`)||e.postcard.classList.contains(`on`)}}}var Vs={rootHz:100,masterGain:.8,reverb:{seconds:2.8,preDelay:.012,returnGain:.9},fade:{normal:1.5,immediate:.15},door:{leakGain:.5,lowpassMin:250,lowpassRange:1400},places:{home:{level:1,send:.12},corridor:{level:1,send:.35},laundromat:{level:1,send:.22},platform:{level:1,send:.6},konbini:{level:1,send:.1},rooftop:{level:1,send:.18},unnamed:{level:1,send:.7}},events:{clockTick:1,clockStutter:[7,13],fridgeOn:[40,70],fridgeOff:[25,50],radio:[5,13],lift:[30,70],flicker:[8,22],drip:[9,25],railRing:[12,30],paChime:[35,75],train:[50,110],doorChime:[40,100],gust:[10,25],tankKnock:[15,40],beacon:2}},Hs=e=>Vs.rootHz*2**(e/12),Us={orange:{chord:[0,7,14,19,26],read:[31,38],secret:[31,38,45]},green:{chord:[2,7,12,18,26],read:[36,38],secret:[36,38,42]},violet:{chord:[0,7,10,15,26],read:[31,39],secret:[26,31,39]}},Ws={wood:{thud:95,thudLevel:.09,type:`lowpass`,f:420,q:1.2,level:.1,decay:.07},tile:{thud:130,thudLevel:.04,type:`bandpass`,f:1900,q:1.5,level:.06,decay:.04},concrete:{thud:110,thudLevel:.05,type:`bandpass`,f:750,q:.8,level:.09,decay:.06},lino:{thud:120,thudLevel:.045,type:`bandpass`,f:1100,q:.9,level:.05,decay:.05}},Gs=[[26,22,19],[19,22,26],[26,24],[22,19,21],[31,26,27]],Ks=[[24,27],[26,31],[22,24],[19,26]],qs=[1730,2410,3120,4050],Js=[`home`,`corridor`,`laundromat`,`platform`,`konbini`,`rooftop`,`unnamed`],Ys=Object.freeze({}),Xs=(e,t)=>e+Math.random()*(t-e),Zs=e=>Xs(e[0],e[1]);function Qs(e={}){let t=e&&e.AudioContext||typeof globalThis<`u`&&(globalThis.AudioContext||globalThis.webkitAudioContext)||null,n=null,r=!1,i=!1,a=!1,o=null,s=0,c=null,l=null,u=null,d=null,f=null,p=null,m=null,h=0,g={},_=[];function v(e){let t=n.createGain();return t.gain.value=e,t}function y(e,t,r){let i=n.createBiquadFilter();return i.type=e,i.frequency.value=t,r!==void 0&&(i.Q.value=r),i}function b(e){if(typeof n.createStereoPanner!=`function`)return v(1);let t=n.createStereoPanner();return t.pan.value=e,t}function x(){for(let e=0;e<arguments.length-1;e++)arguments[e].connect(arguments[e+1]);return arguments[arguments.length-1]}function S(e,t,r){let i=n.createOscillator();return i.type=e,i.frequency.value=t,r&&(i.detune.value=r),i.start(),i}function C(e){let t=n.createBufferSource();return t.buffer=e===`brown`?p:f,t.loop=!0,t.start(0,Math.random()*t.buffer.duration),t}function w(e,t,n){let r=S(`sine`,e);return x(r,v(t)).connect(n),r}function T(e,t,n){let r=n;for(let e=3;e<arguments.length;e++)r=x(r,arguments[e]);let i=v(t);return x(r,i,e),i}function E(e,t,n,r,i){e.setValueAtTime(0,t),e.linearRampToValueAtTime(n,t+r),e.setTargetAtTime(0,t+r,i/5)}function D(e,t,n,r,i,a){e.cancelScheduledValues(t),e.setValueAtTime(0,t),e.linearRampToValueAtTime(n,t+r),e.setValueAtTime(n,t+r+i),e.linearRampToValueAtTime(0,t+r+i+a)}function O(e,t){let r=t.a||.005,i=n.createOscillator();i.type=t.type||`sine`,i.frequency.setValueAtTime(t.f,t.t),t.f2&&i.frequency.exponentialRampToValueAtTime(t.f2,t.t+(t.glide||t.d)),t.detune&&(i.detune.value=t.detune);let a=v(0);return a.gain.setValueAtTime(0,t.t),a.gain.linearRampToValueAtTime(t.level,t.t+r),a.gain.setTargetAtTime(0,t.t+r,t.d/6),x(i,a,e),i.start(t.t),i.stop(t.t+r+t.d+.05),i.onended=()=>a.disconnect(),i}function k(e,t){let r=t.a||.002,i=n.createBufferSource();i.buffer=t.kind===`brown`?p:f,i.loop=!0;let a=y(t.type||`bandpass`,t.f,t.q===void 0?1:t.q);a.frequency.setValueAtTime(t.f,t.t),t.f2&&a.frequency.exponentialRampToValueAtTime(t.f2,t.t+r+t.d);let o=v(0);o.gain.setValueAtTime(0,t.t),o.gain.linearRampToValueAtTime(t.level,t.t+r),o.gain.setTargetAtTime(0,t.t+r,t.d/6),x(i,a,o,e),i.start(t.t,Math.random()*(i.buffer.duration-.1)),i.stop(t.t+r+t.d+.05),i.onended=()=>o.disconnect()}function A(e,t,n,r,i){O(e,{f:t,t:n,a:.012,d:i,level:r}),O(e,{f:t,t:n,a:.012,d:i,level:r*.6,detune:7}),O(e,{f:t*2.76,t:n,a:.004,d:i*.45,level:r*.18}),O(e,{f:t*5.4,t:n,a:.002,d:i*.2,level:r*.06})}function j(e,t,n,r,i){O(e,{f:t,t:n,a:.004,d:i,level:r}),O(e,{f:t*2,t:n,a:.004,d:i*.7,level:r*.35}),O(e,{f:t*2.4,t:n,a:.003,d:i*.45,level:r*.18}),O(e,{f:t*3,t:n,a:.003,d:i*.35,level:r*.12}),O(e,{f:t*4.5,t:n,a:.002,d:i*.2,level:r*.06})}function ee(e,t,n){let r=typeof e.volume==`number`?e.volume:1,i=v(1);return x(i,v(t*r),l),n>0&&x(i,v(n*r),u),i}function M(e,t){let n=v(1);return T(n,t,S(`sawtooth`,100),y(`highpass`,1500,.7),y(`bandpass`,3200,.8)),T(n,t*1.5,S(`sine`,100)),n.connect(e),n}function te(e,t,n){t.gain.setValueAtTime(.25,n),t.gain.setValueAtTime(1,n+.05),t.gain.setValueAtTime(.4,n+.11),t.gain.setValueAtTime(1,n+.14),k(e,{type:`bandpass`,f:4200,q:3,t:n,d:.02,level:.012})}function ne(e){let t=n.sampleRate,r=Math.floor(t*4),i=4096,a=n.createBuffer(1,r,t),o=a.getChannelData(0),s=new Float32Array(r+i),c=0,l=0;for(let t=0;t<r+i;t++){let n=Math.random()*2-1;e===`brown`?(c=(c+.02*n)/1.02,s[t]=c):s[t]=n,Math.abs(s[t])>l&&(l=Math.abs(s[t]))}let u=l>0?.95/l:1;for(let e=0;e<r;e++){let t=e<i?e/i:1;o[e]=(s[e]*t+(e<i?s[r+e]*(1-t):0))*u}return a}function re(){let e=n.sampleRate,t=Math.floor(e*Vs.reverb.seconds),r=Math.floor(e*Vs.reverb.preDelay),i=n.createBuffer(2,t,e);for(let n=0;n<2;n++){let a=i.getChannelData(n),o=0;for(let n=r;n<t;n++){let i=(n-r)/(t-r),s=9e3*.11**i,c=1-Math.exp(-2*Math.PI*s/e);o+=c*(Math.random()*2-1-o);let l=Math.min(1,(n-r)/(e*.005));a[n]=o*l*Math.exp(-6.9*i)}}return i}function ie(){f=ne(`white`),p=ne(`brown`);let e=n.createDynamicsCompressor();e.threshold.value=-10,e.knee.value=8,e.ratio.value=12,e.attack.value=.004,e.release.value=.25,l=e,d=v(+!a),x(e,v(Vs.masterGain),d,n.destination);let t=n.createConvolver();t.buffer=re(),u=v(1),x(u,t,v(Vs.reverb.returnGain),l)}let ae={home(e){let t=Vs.events,r=v(1);T(r,.035,S(`sine`,50)),T(r,.02,S(`sine`,100)),T(r,.006,S(`triangle`,150)),T(r,.03,C(`brown`),y(`bandpass`,190,2)),r.connect(e),w(.06,.03,T(e,.1,C(`brown`),y(`lowpass`,300,.5)).gain);let i=T(e,0,C(`white`),y(`bandpass`,2600,4)),a=b(.3);i.disconnect(),x(i,a,e);let o=.5,s=9,c=!0,l=Zs(t.fridgeOn);return function(a){let u=n.currentTime+.02;o-=a,o<=0&&(o+=t.clockTick,o<0&&(o=t.clockTick),E(i.gain,u,.022,.001,.03),--s<=0&&(s=Math.round(Zs(t.clockStutter)),E(i.gain,u+.13,.012,.001,.03))),l-=a,l<=0&&(c=!c,l=Zs(c?t.fridgeOn:t.fridgeOff),r.gain.setTargetAtTime(c?1:.04,u,.5),c||k(e,{kind:`brown`,type:`lowpass`,f:160,t:u+.4,d:.25,level:.05}))}},corridor(e){let t=Vs.events,r=M(e,.011);T(e,.05,C(`brown`),y(`lowpass`,240,.5));let i=y(`lowpass`,520,.7);x(i,b(-.4),v(.6),e);let a=T(i,0,C(`white`),y(`bandpass`,1500,1.5)),o=S(`triangle`,Hs(24)),s=T(i,0,o),c=v(0);T(c,1,S(`sawtooth`,33),y(`lowpass`,120,.7)),T(c,.5,C(`white`),y(`bandpass`,430,14)),x(c,b(.5),e);let l=Xs(2,6),u=Xs(10,30),d=Zs(t.flicker);return function(i){let f=n.currentTime+.03;if(l-=i,l<=0){l=Zs(t.radio);let e=f;if(Math.random()<.45){let t=Ks[Math.random()*Ks.length|0],n=3+(Math.random()*4|0);for(let r=0;r<n;r++)o.frequency.setValueAtTime(Hs(t[Math.random()<.5?0:1]),e),E(s.gain,e,.05,.02,.4),e+=Math.random()<.3?.56:.28}else{let t=4+(Math.random()*6|0);for(let n=0;n<t;n++)E(a.gain,e,Xs(.05,.12),.015,Xs(.08,.16)),e+=Xs(.12,.26)}}u-=i,u<=0&&(u=Zs(t.lift),D(c.gain,f,.05,1.8,Xs(2,5),2.2)),d-=i,d<=0&&(d=Zs(t.flicker),te(e,r,f))}},laundromat(e){let t=Vs.events,r=[.83,.91,1.02,1.1],i=new Float32Array([.1,.55,.3,.8]);for(let t=0;t<r.length;t++){let n=b(-.75+t*.5);n.connect(e);let i=T(n,.05,C(`brown`),y(`lowpass`,250+t*35,.6));w(r[t],.04,i.gain);let a=T(n,.006,C(`white`),y(`bandpass`,850+t*90,.8));w(r[t]*2,.005,a.gain)}let a=v(0);T(a,1,S(`sine`,62)),T(a,.6,C(`brown`),y(`lowpass`,180,.7)),a.connect(e);let o=S(`sawtooth`,148);w(5.3,1.5,o.frequency),T(e,.011,o,y(`lowpass`,500,.7)),T(e,.009,C(`white`),y(`bandpass`,1100,.9));let s=M(e,.009),c=Zs(t.drip),l=Zs(t.flicker);return function(o){let u=n.currentTime+.02;for(let e=0;e<r.length;e++)i[e]+=o*r[e],i[e]>=1&&(i[e]-=Math.floor(i[e]),E(a.gain,u,.035,.01,.16));if(c-=o,c<=0){c=Zs(t.drip);let n=Xs(1100,1700);O(e,{f:n,f2:n*.55,glide:.05,t:u,a:.002,d:.09,level:.02}),O(e,{f:n*1.5,t:u+.06,a:.002,d:.06,level:.008})}l-=o,l<=0&&(l=Zs(t.flicker),te(e,s,u))}},platform(e){let t=Vs.events;w(.045,.07,T(e,.2,C(`brown`),y(`lowpass`,180,.5)).gain),w(.08,.015,T(e,.03,C(`brown`),y(`bandpass`,480,.6)).gain),T(e,.05,C(`white`),y(`bandpass`,Hs(0),9)),w(.03,.02,T(e,.028,C(`white`),y(`bandpass`,Hs(7),11)).gain),T(e,.018,S(`sine`,50));let r=T(e,0,C(`brown`),y(`lowpass`,90,.7)),i=Xs(4,12),a=Xs(12,30),o=Xs(20,60);return function(s){let c=n.currentTime+.03;if(i-=s,i<=0){i=Zs(t.railRing);let n=Xs(.96,1.04);for(let t=0;t<3;t++)O(e,{f:qs[Math.random()*qs.length|0]*n,t:c+t*Xs(.02,.09),a:.004,d:Xs(2,3.5),level:Xs(.004,.009)})}if(a-=s,a<=0){a=Zs(t.paChime);let n=Gs[Math.random()*Gs.length|0];k(e,{type:`bandpass`,f:2400,q:.7,t:c,a:.08,d:n.length*.7+.8,level:.004});for(let t=0;t<n.length;t++){let r=c+.25+t*.72;O(e,{f:Hs(n[t]),t:r,a:.01,d:2.2,level:.026}),O(e,{f:Hs(n[t])*2,type:`triangle`,t:r,a:.01,d:.9,level:.005})}}o-=s,o<=0&&(o=Zs(t.train),D(r.gain,c,.24,6,1.5,9))}},konbini(e){let t=Vs.events,r=v(1);T(r,.03,S(`sine`,50)),T(r,.028,S(`sine`,100));let i=y(`lowpass`,320,.7);x(S(`sawtooth`,99.5),i),x(S(`sawtooth`,100.4),i),x(i,v(.02),r),T(r,.08,C(`brown`),y(`bandpass`,240,.8)),w(.03,.22,r.gain),r.connect(e),T(e,.004,C(`white`),y(`highpass`,4500,.5)),T(e,.01,S(`sine`,Hs(12))),T(e,.005,S(`sine`,Hs(24))),w(.05,.003,T(e,.004,S(`triangle`,Hs(19))).gain);let a=M(e,.012),o=Xs(15,40),s=Zs(t.flicker)*2;return function(r){let i=n.currentTime+.03;o-=r,o<=0&&(o=Zs(t.doorChime),j(e,Hs(40),i,.03,1.4),j(e,Hs(36),i+.46,.03,1.9)),s-=r,s<=0&&(s=Zs(t.flicker)*2,te(e,a,i))}},rooftop(e){let t=Vs.events,r=y(`bandpass`,380,.9),i=T(e,.06,C(`white`),r);w(.07,160,r.frequency),w(.19,70,r.frequency),w(.05,.03,i.gain),w(.13,.015,i.gain);let a=y(`bandpass`,1250,9),o=T(e,.006,C(`white`),a);w(.11,220,a.frequency),w(.09,.006,o.gain);let s=T(e,0,C(`brown`),y(`lowpass`,520,.5)),c=v(.22),l=n.createDelay(.1);l.delayTime.value=1/Hs(0);let u=v(.86);x(C(`brown`),y(`bandpass`,Hs(0),1.5),c,l),x(l,y(`lowpass`,1200,.5),u,l),x(l,v(.05),b(-.45),e),T(e,.17,C(`brown`),y(`lowpass`,140,.5)),w(.04,.006,T(e,.009,S(`sine`,Hs(-5))).gain);let d=T(e,0,S(`sine`,Hs(48))),f=T(e,0,C(`brown`),y(`lowpass`,110,.7)),p=Xs(4,12),m=Zs(t.tankKnock),h=1,g=Xs(30,80);return function(e){let r=n.currentTime+.03;p-=e,p<=0&&(p=Zs(t.gust),D(s.gain,r,Xs(.06,.12),Xs(1.5,3),.5,Xs(3,5))),m-=e,m<=0&&(m=Zs(t.tankKnock),k(c,{kind:`brown`,type:`lowpass`,f:400,t:r,d:.05,level:.5})),h-=e,h<=0&&(h+=t.beacon,h<0&&(h=t.beacon),E(d.gain,r,.005,.01,.12)),g-=e,g<=0&&(g=Zs(t.train),D(f.gain,r,.12,7,1,10))}},unnamed(e){let t=[0,7,14,15,18,26,31];for(let n=0;n<t.length;n++){let r=n<3?.016:.007,i=v(r);x(S(`sine`,Hs(t[n]),-3),i),x(S(`sine`,Hs(t[n]),3),i),x(i,b((n%3-1)*.5),e),w(.011+n*.0047,n%2?-r:r,i.gain)}return T(e,.03,C(`brown`),y(`lowpass`,200,.5)),null}};function N(e){if(e in g)return g[e];if(g[e]=null,!ae[e])return null;try{let t=Vs.places[e],n=v(1),r=v(0),i=y(`lowpass`,Vs.door.lowpassMin,.5),a=v(0);x(n,r,l),x(r,v(t.send),u),x(n,i,a,l);let o={id:e,cfg:t,main:r,leakLP:i,leak:a,tick:null,audible:!1,leakShown:-1};o.tick=ae[e](n),g[e]=o,_.push(o)}catch{g[e]=null}return g[e]}function P(e,t){let r=n.currentTime,i=e/3;for(let e=0;e<_.length;e++){let n=_[e],a=n.id===o,l=n.id===c&&!a?s:0;t&&(n.main.gain.cancelScheduledValues(r),n.main.gain.setTargetAtTime(a?n.cfg.level:0,r,i)),(t||Math.abs(l-n.leakShown)>.004)&&(n.leakShown=l,n.leak.gain.setTargetAtTime(l*Vs.door.leakGain*n.cfg.level,r,t?i:.04),n.leakLP.frequency.setTargetAtTime(Vs.door.lowpassMin+Vs.door.lowpassRange*l,r,.04)),n.audible=a||l>.01}}function oe(e){return Us[e.hue]||Us.orange}function se(){if(m)return m;let e=v(0),t=v(1);return T(t,.03,S(`sine`,50)),T(t,.03,S(`sine`,100)),T(t,.012,S(`sawtooth`,100),y(`lowpass`,400,.7)),T(t,.03,C(`white`),y(`bandpass`,600,.7)),w(.4,.12,t.gain),x(t,e,l),m=e,e}function ce(e,t){if(!e&&!m)return;let n=se();n.gain.cancelScheduledValues(t),n.gain.setTargetAtTime(+!!e,t,e?.12:.06)}let le={step(e,t){let n=Ws[e.surface]||Ws.wood,r=ee(e,1,.12);h=1-h;let i=Xs(.88,1.12)*(h?1.04:.97),a=Xs(.7,1);O(r,{f:n.thud*i,f2:n.thud*i*.6,t,a:.004,d:.09,level:n.thudLevel*a}),k(r,{type:n.type,f:n.f*i,q:n.q,t,a:.003,d:n.decay,level:n.level*a}),k(r,{type:n.type,f:n.f*i*1.3,q:n.q,t:t+Xs(.04,.07),a:.004,d:n.decay*.8,level:n.level*a*.45})},pick(e,t){let n=ee(e,1,.15);O(n,{f:Hs(26),f2:Hs(31),glide:.07,t,a:.006,d:.14,level:.05}),k(n,{type:`bandpass`,f:2600,q:1.2,t,d:.03,level:.03})},place(e,t){let n=ee(e,1,.15);O(n,{f:165,f2:92,glide:.08,t,a:.004,d:.14,level:.09}),k(n,{type:`lowpass`,f:700,q:.7,t,d:.05,level:.06}),O(n,{f:Hs(24),t:t+.01,a:.004,d:.1,level:.015})},"door-open"(e,t){let r=ee(e,1,.25);k(r,{type:`bandpass`,f:2200,q:2,t,d:.02,level:.07}),k(r,{type:`bandpass`,f:1300,q:2,t:t+.07,d:.03,level:.06}),O(r,{f:140,f2:90,glide:.05,t:t+.07,a:.003,d:.08,level:.05});let i=y(`bandpass`,850,9);i.frequency.setValueAtTime(700,t+.15),i.frequency.linearRampToValueAtTime(1150,t+.9),x(i,v(.6),r);let a=O(i,{type:`sawtooth`,f:84,f2:132,glide:.75,t:t+.15,a:.2,d:.75,level:.07}),o=n.createOscillator();o.frequency.value=11,x(o,v(6),a.frequency),o.start(t+.15),o.stop(t+1.2)},"door-close"(e,t){let n=ee(e,1,.3);O(n,{f:86,f2:50,glide:.15,t,a:.006,d:.3,level:.16}),k(n,{kind:`brown`,type:`lowpass`,f:320,q:.6,t,a:.004,d:.14,level:.14}),k(n,{type:`bandpass`,f:1500,q:2,t:t+.03,d:.025,level:.03})},reading(e,t){let n=oe(e),r=ee(e,.8,.5);A(r,Hs(n.read[0]),t,.04,.9),A(r,Hs(n.read[1]),t+.16,.045,1.3)},"reading-confirm"(e,t){let n=oe(e),r=ee(e,.8,.5);A(r,Hs(n.read[0]),t,.03,1.1),A(r,Hs(n.read[1]),t+.03,.03,1.2),A(r,Hs(n.read[1]+12),t+.09,.022,1.5),O(r,{f:Hs(n.chord[0]+12),t,a:.03,d:1.2,level:.035}),O(r,{f:Hs(n.chord[1]+12),t,a:.03,d:1.2,level:.025})},"reading-secret"(e,t){let n=oe(e),r=ee(e,.7,.75);for(let e=0;e<n.chord.length;e++)O(r,{f:Hs(n.chord[e]+12),t,a:1.3,d:1.8,level:.012,detune:e%2?6:-6});A(r,Hs(n.secret[0]),t+.1,.035,1.6),A(r,Hs(n.secret[1]),t+.52,.035,1.8),A(r,Hs(n.secret[2]),t+1.08,.04,2.6),O(r,{f:Hs(n.secret[2]+12),t:t+1.3,a:.5,d:2,level:.01,detune:-28})},cross(e,t){let r=ee(e,1,.3),i=n.createBufferSource();i.buffer=f,i.loop=!0;let a=y(`bandpass`,300,.9);a.frequency.setValueAtTime(280,t),a.frequency.exponentialRampToValueAtTime(1700,t+.28),a.frequency.exponentialRampToValueAtTime(220,t+.75);let o=v(0);o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(.11,t+.26),o.gain.setTargetAtTime(0,t+.3,.12),x(i,a,o,r),i.start(t,Math.random()*3),i.stop(t+1.1),O(r,{f:62,f2:38,glide:.5,t,a:.2,d:.6,level:.12}),O(r,{f:900,f2:210,glide:.04,t:t+.3,a:.002,d:.06,level:.04})},"wish-far"(e,t){let n=ee(e,1,0);O(n,{f:112,f2:84,glide:.1,t,a:.008,d:.16,level:.09}),k(n,{kind:`brown`,type:`lowpass`,f:260,q:.5,t,a:.005,d:.09,level:.07})},"wish-near"(e,t){let n=ee(e,.8,.45);A(n,Hs(31),t,.035,.8),A(n,Hs(38),t+.2,.035,1.4),O(n,{f:Hs(19),t,a:.08,d:1.2,level:.02})},"wish-granted"(e,t){let n=ee(e,.85,.6),r=y(`lowpass`,400,.6);r.frequency.setValueAtTime(380,t),r.frequency.exponentialRampToValueAtTime(2600,t+1.5),r.connect(n);let i=[0,7,12,16,19,26];for(let e=0;e<i.length;e++){let n=t+e*.05;O(r,{type:`triangle`,f:Hs(i[e]),t:n,a:1.2,d:2.4,level:.034,detune:-5}),O(r,{f:Hs(i[e]),t:n,a:1.2,d:2.4,level:.03,detune:5})}O(n,{f:50,t,a:1,d:2.2,level:.05}),j(n,Hs(36),t+1.15,.06,2.6),j(n,Hs(43),t+1.45,.022,2.2)},annex(e,t){let n=y(`lowpass`,900,.5);n.connect(ee(e,.3,.95)),O(n,{f:74,f2:48,glide:.2,t,a:.005,d:.35,level:.22}),k(n,{type:`bandpass`,f:520,q:5,t,d:.18,level:.25}),k(n,{type:`bandpass`,f:1400,q:2,t:t+.09,d:.03,level:.1});let r=ee(e,.25,.9);O(r,{f:Hs(19),t:t+.35,a:.25,d:2.4,level:.035}),O(r,{f:Hs(26),t:t+.5,a:.3,d:2.6,level:.028})},"microwave-start"(e,t){let n=ee(e,1,.1);O(n,{f:Hs(48),t,a:.004,d:.12,level:.035}),O(n,{f:120,f2:80,glide:.06,t:t+.14,a:.004,d:.1,level:.06}),k(n,{type:`bandpass`,f:1100,q:1.5,t:t+.14,d:.03,level:.04}),e.loop!==!1&&ce(!0,t+.18)},"microwave-loop-stop"(e,t){ce(!1,t)},"microwave-ding"(e,t){ce(!1,t);let n=ee(e,.9,.35);j(n,Hs(48),t+.12,.05,1.8),k(n,{type:`bandpass`,f:3e3,q:2,t:t+.12,d:.015,level:.02})},postcard(e,t){let n=ee(e,1,.12);k(n,{type:`highpass`,f:3e3,q:.7,t,d:.012,level:.07}),O(n,{f:180,f2:110,glide:.03,t,a:.002,d:.05,level:.05}),k(n,{type:`highpass`,f:2400,q:.7,t:t+.07,d:.018,level:.05});for(let e=0;e<3;e++)k(n,{type:`bandpass`,f:2600+e*700,f2:4800,q:.8,t:t+.24+e*.09,a:.02,d:.12,level:.03})},ui(e,t){O(ee(e,1,0),{f:Hs(43),t,a:.002,d:.035,level:.03})}};return{start(){if(!i)try{if(!n){if(!t){i=!0;return}n=new t,ie(),r=!0,o&&N(o),c&&s>0&&N(c),P(Vs.fade.normal,!0)}if(n.state===`suspended`&&typeof n.resume==`function`){let e=n.resume();e&&typeof e.catch==`function`&&e.catch(()=>{})}}catch{i=!0,r=!1,n=null}},setPlace(e,t){if(!(Js.indexOf(e)<0||e===o)&&(o=e,r))try{N(e),P(t&&t.immediate?Vs.fade.immediate:Vs.fade.normal,!0)}catch{}},setDoorOpen(e,t){let n=e>0?e<1?e:1:0,i=Js.indexOf(t)>=0?t:c;if(n===s&&i===c)return;let a=i!==c;if(s=n,c=i,r)try{if(n>0&&i&&N(i),a)for(let e=0;e<_.length;e++)_[e].leakShown=-1;P(Vs.fade.immediate,!1)}catch{}},sfx(e,t){if(r&&Object.prototype.hasOwnProperty.call(le,e))try{le[e](t||Ys,n.currentTime+.005)}catch{}},setMuted(e){if(a=!!e,r)try{d.gain.setTargetAtTime(+!a,n.currentTime,.03)}catch{}},get muted(){return a},update(e){if(!r||n.state!==`running`||!(e>0))return;let t=e>.25?.25:e;try{for(let e=0;e<_.length;e++){let n=_[e];n.audible&&n.tick&&n.tick(t)}}catch{}}}}var $s=`/api/v2fun`,ec=e=>`${$s}/__asset?uri=${encodeURIComponent(e)}`,tc={rank:{endpoint:`texts/rankings`,zh:`读空气`,en:`reading`},generateImage:{endpoint:`images/generations`,zh:`念头成像`,en:`thought → image`},mesh:{endpoint:`3d_models/meshes`,zh:`图像成形`,en:`image → 3D`},convert:{endpoint:`3d_models/conversions`,zh:`转为 GLB`,en:`to GLB`},caption:{endpoint:`images/captions`,zh:`认出它`,en:`captioning`},motion:{endpoint:`motions/retrievals`,zh:`找一个动作`,en:`motion search`}};function nc({onLog:e,fetch:t,sleep:n,config:r}={}){let i=t??((...e)=>fetch(...e)),a=n??(e=>new Promise(t=>setTimeout(t,e))),o={pollMs:1500,timeoutMs:42e4,...r},s={mode:`local`,baked:null},c=[];function l(t,n=``){let r={cap:t,...tc[t],mode:s.mode,status:`running`,note:n,startedAt:Date.now(),ms:0,progress:0};return c.push(r),e?.(r),r}function u(t,n,r){t.status=n,r!==void 0&&(t.note=r),t.ms=Date.now()-t.startedAt,e?.(t)}async function d(t,n,r){let s=await i(`${$s}/${n}`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify(r)});if(!s.ok)throw Error(`${n} → HTTP ${s.status}`);let c=await s.json(),l=Date.now()+o.timeoutMs;for(;c.status===`QUEUED`||c.status===`PROCESSING`;){if(Date.now()>l)throw Error(`${n} timed out`);await a(o.pollMs);let r=await i(`${$s}/${n}/${c.task_uuid}`);if(!r.ok)throw Error(`${n} poll → HTTP ${r.status}`);c=await r.json(),typeof c.progress==`number`&&(t.progress=c.progress,e?.(t))}if(c.status!==`COMPLETED`)throw Error(c.error||`${n} ${c.status}`);return c}return{log:c,state:s,get live(){return s.mode===`live`},async init(){try{let e=await i(`./baked/manifest.json`);e.ok&&(s.baked=await e.json(),s.mode=`baked`)}catch{}try{let e=await i(`${$s}/__status`);e.ok&&(await e.json()).hasKey&&(s.mode=`live`)}catch{}return s},async rank(e,t){let n=l(`rank`,e.slice(0,60));try{let r=await d(n,tc.rank.endpoint,{query:e,candidates:t,top_n:t.length}),i=Array.isArray(r.metadata)?r.metadata:r.metadata?.results??[],a=r.result.map((e,n)=>{let r=i[n]??{};return{text:e,index:r.index??r.original_index??t.indexOf(e),score:r.relevance_score??r.score??r.relevance??1-n/t.length}});return u(n,`done`),a}catch(e){throw u(n,`failed`,String(e.message).slice(0,100)),e}},async generateImage(e,t={}){let n=l(`generateImage`,e.slice(0,60));try{let r=await d(n,tc.generateImage.endpoint,{prompt:e,size:t.size??`1024x1024`,background:t.background??`opaque`,...t.model?{model:t.model}:{}});return u(n,`done`),{uri:r.result[0],url:ec(r.result[0])}}catch(e){throw u(n,`failed`,String(e.message).slice(0,100)),e}},async imageTo3D(e){let t=l(`mesh`);try{let n=(await d(t,tc.mesh.endpoint,{input_image:e,model:`flash`,with_texture:!0})).result[0];if(u(t,`done`),!/\.glb($|\?)/i.test(n)){let e=l(`convert`);try{n=(await d(e,tc.convert.endpoint,{input_model:n,output_format:`glb`})).result[0],u(e,`done`)}catch(t){throw u(e,`failed`,String(t.message).slice(0,100)),t}}return{uri:n,url:ec(n)}}catch(e){throw t.status===`running`&&u(t,`failed`,String(e.message).slice(0,100)),e}},async caption(e,t=`English`){let n=l(`caption`);try{let r=await d(n,tc.caption.endpoint,{input_image:e,language:t});return u(n,`done`),{caption:r.metadata?.description||(typeof r.result==`string`?r.result:r.result?.[0])||``,keywords:r.metadata?.keywords??[]}}catch(e){throw u(n,`failed`,String(e.message).slice(0,100)),e}},async searchMotions(e){let t=l(`motion`,e.slice(0,60));try{let n=await d(t,tc.motion.endpoint,{text_prompt:e});return u(t,`done`),n.result.map(e=>({uri:e,url:ec(e)}))}catch(e){throw u(t,`failed`,String(e.message).slice(0,100)),e}},note(e,t){let n=l(e,t);return u(n,`done`),n}}}function rc(e,t=1e-4){t=Math.max(t,2**-52);let n={},r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=0,s=Object.keys(e.attributes),c=[],l=new Map,u=[],d=[`getX`,`getY`,`getZ`,`getW`],f=t*.5,p=10**Math.log10(1/t),m=f*p;for(let t=0;t<a;t++){let i=r?r.getX(t):t,a=``;for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),o=r.itemSize;for(let e=0;e<o;e++)a+=`${Math.trunc(r[d[e]](i)*p+m)},`}a in n?u.push(n[a]):(c.push(i),n[a]=o,u.push(o),o++)}let h=e.clone();for(let t in e.attributes)h.setAttribute(t,ac(e.attributes[t],c,l));for(let t in e.morphAttributes)h.morphAttributes[t]=e.morphAttributes[t].map(e=>ac(e,c,l));return h.setIndex(u),h}function ic(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function ac(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute),o.setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}function oc(e){let t=new Map,n=new Map,r=e.clone();return sc(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function sc(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)sc(e.children[r],t.children[r],n)}var cc=class extends _t{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new hc(e)}),this.register(function(e){return new gc(e)}),this.register(function(e){return new _c(e)}),this.register(function(e){return new Ec(e)}),this.register(function(e){return new Dc(e)}),this.register(function(e){return new Oc(e)}),this.register(function(e){return new yc(e)}),this.register(function(e){return new bc(e)}),this.register(function(e){return new xc(e)}),this.register(function(e){return new Sc(e)}),this.register(function(e){return new mc(e)}),this.register(function(e){return new Cc(e)}),this.register(function(e){return new vc(e)}),this.register(function(e){return new Tc(e)}),this.register(function(e){return new wc(e)}),this.register(function(e){return new fc(e)}),this.register(function(e){return new kc(e,dc.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new kc(e,dc.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Ac(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=ut.extractUrlBase(e);a=ut.resolveURL(t,this.path)}else a=ut.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new w(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===jc){try{a[dc.KHR_BINARY_GLTF]=new Pc(e)}catch(e){r&&r(e);return}i=JSON.parse(a[dc.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new ol(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case dc.KHR_MATERIALS_UNLIT:a[t]=new pc;break;case dc.KHR_DRACO_MESH_COMPRESSION:a[t]=new Fc(i,this.dracoLoader);break;case dc.KHR_TEXTURE_TRANSFORM:a[t]=new Ic;break;case dc.KHR_MESH_QUANTIZATION:a[t]=new Lc;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function lc(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function uc(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var dc={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},fc=class{constructor(e){this.parser=e,this.name=dc.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,r=`light:`+e,i=t.cache.get(r);if(i)return i;let a=t.json,o=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],s,c=new V(0xffffff);o.color!==void 0&&c.setRGB(o.color[0],o.color[1],o.color[2],Le);let l=o.range===void 0?0:o.range;switch(o.type){case`directional`:s=new n(c),s.target.position.set(0,0,-1),s.add(s.target);break;case`point`:s=new E(c),s.distance=l;break;case`spot`:s=new O(c),s.distance=l,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle===void 0?0:o.spot.innerConeAngle,o.spot.outerConeAngle=o.spot.outerConeAngle===void 0?Math.PI/4:o.spot.outerConeAngle,s.angle=o.spot.outerConeAngle,s.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,s.target.position.set(0,0,-1),s.add(s.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+o.type)}return s.position.set(0,0,0),Qc(s,o),o.intensity!==void 0&&(s.intensity=o.intensity),s.name=t.createUniqueName(o.name||`light_`+e),i=Promise.resolve(s),t.cache.add(r,i),i}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},pc=class{constructor(){this.name=dc.KHR_MATERIALS_UNLIT}getMaterialType(){return W}extendParams(e,t,n){let r=[];e.color=new V(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],Le),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,T))}return Promise.all(r)}},mc=class{constructor(e){this.parser=e,this.name=dc.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=uc(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},hc=class{constructor(e){this.parser=e,this.name=dc.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return uc(this.parser,e,this.name)===null?null:d}extendMaterialParams(e,t){let n=uc(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new K(e,e)}return Promise.all(r)}},gc=class{constructor(e){this.parser=e,this.name=dc.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return uc(this.parser,e,this.name)===null?null:d}extendMaterialParams(e,t){let n=uc(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},_c=class{constructor(e){this.parser=e,this.name=dc.KHR_MATERIALS_DISPERSION}getMaterialType(e){return uc(this.parser,e,this.name)===null?null:d}extendMaterialParams(e,t){let n=uc(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},vc=class{constructor(e){this.parser=e,this.name=dc.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return uc(this.parser,e,this.name)===null?null:d}extendMaterialParams(e,t){let n=uc(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},yc=class{constructor(e){this.parser=e,this.name=dc.KHR_MATERIALS_SHEEN}getMaterialType(e){return uc(this.parser,e,this.name)===null?null:d}extendMaterialParams(e,t){let n=uc(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new V(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],Le)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,T)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},bc=class{constructor(e){this.parser=e,this.name=dc.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return uc(this.parser,e,this.name)===null?null:d}extendMaterialParams(e,t){let n=uc(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},xc=class{constructor(e){this.parser=e,this.name=dc.KHR_MATERIALS_VOLUME}getMaterialType(e){return uc(this.parser,e,this.name)===null?null:d}extendMaterialParams(e,t){let n=uc(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new V().setRGB(i[0],i[1],i[2],Le),Promise.all(r)}},Sc=class{constructor(e){this.parser=e,this.name=dc.KHR_MATERIALS_IOR}getMaterialType(e){return uc(this.parser,e,this.name)===null?null:d}extendMaterialParams(e,t){let n=uc(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Cc=class{constructor(e){this.parser=e,this.name=dc.KHR_MATERIALS_SPECULAR}getMaterialType(e){return uc(this.parser,e,this.name)===null?null:d}extendMaterialParams(e,t){let n=uc(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new V().setRGB(i[0],i[1],i[2],Le),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,T)),Promise.all(r)}},wc=class{constructor(e){this.parser=e,this.name=dc.EXT_MATERIALS_BUMP}getMaterialType(e){return uc(this.parser,e,this.name)===null?null:d}extendMaterialParams(e,t){let n=uc(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},Tc=class{constructor(e){this.parser=e,this.name=dc.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return uc(this.parser,e,this.name)===null?null:d}extendMaterialParams(e,t){let n=uc(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},Ec=class{constructor(e){this.parser=e,this.name=dc.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},Dc=class{constructor(e){this.parser=e,this.name=dc.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Oc=class{constructor(e){this.parser=e,this.name=dc.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},kc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},Ac=class{constructor(e){this.name=dc.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==Vc.TRIANGLES&&e.mode!==Vc.TRIANGLE_STRIP&&e.mode!==Vc.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,o=[],s={};for(let e in i)o.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(s[e]=t,s[e])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new Nt,n=new G,o=new c,l=new G(1,1,1),u=new Te(e.geometry,e.material,r);for(let e=0;e<r;e++)s.TRANSLATION&&n.fromBufferAttribute(s.TRANSLATION,e),s.ROTATION&&o.fromBufferAttribute(s.ROTATION,e),s.SCALE&&l.fromBufferAttribute(s.SCALE,e),u.setMatrixAt(e,t.compose(n,o,l));let d=null;for(let e in s)if(e===`_COLOR_0`){let t=s[e];u.instanceColor=new D(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(d===null){let e=u.geometry;d=new ot,d.name=e.name;for(let t in e.attributes)d.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)d.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&d.setIndex(e.index),d.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)d.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(d.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(d.boundingSphere=e.boundingSphere.clone()),d.drawRange.start=e.drawRange.start,d.drawRange.count=e.drawRange.count,d.userData=Object.assign({},e.userData),u.geometry=d}let t=s[e];d.setAttribute(e,new D(t.array,t.itemSize,t.normalized))}a.prototype.copy.call(u,e),this.parser.assignFinalMaterial(u),i.push(u)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},jc=`glTF`,Mc=12,Nc={JSON:0x4e4f534a,BIN:5130562},Pc=class{constructor(e){this.name=dc.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Mc),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==jc)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-Mc,i=new DataView(e,Mc),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===Nc.JSON){let r=new Uint8Array(e,Mc+a,t);this.content=n.decode(r)}else if(r===Nc.BIN){let n=Mc+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},Fc=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=dc.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=Kc[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=Kc[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=Hc[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,Le,n)})})}},Ic=class{constructor(){this.name=dc.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Lc=class{constructor(){this.name=dc.KHR_MESH_QUANTIZATION}},Rc=class extends e{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},zc=new c,Bc=class extends Rc{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return zc.fromArray(i).normalize().toArray(i),i}},Vc={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Hc={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Uc={9728:y,9729:Pe,9984:oe,9985:At,9986:h,9987:ct},Wc={33071:Ke,33648:ge,10497:r},Gc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Kc={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},qc={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},Jc={CUBICSPLINE:void 0,LINEAR:Ot,STEP:ze},Yc={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function Xc(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Lt({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function Zc(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function Qc(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function $c(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function el(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function tl(e){let t,n=e.extensions&&e.extensions[dc.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+nl(n.attributes):e.indices+`:`+nl(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+nl(e.targets[n]);return t}function nl(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function rl(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function il(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var al=new Nt,ol=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new lc,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new ue(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new vt(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new w(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return Zc(i,a,r),Qc(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dc.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(ut.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=Gc[r.type],t=Hc[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new Ne(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=Gc[r.type],o=Hc[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new De(f,u/s),t.cache.add(n,c)),p=new le(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new Ne(f,a,d);if(r.sparse!==void 0){let t=Gc.SCALAR,n=Hc[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new Ne(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=Uc[n.magFilter]||1006,t.minFilter=Uc[n.minFilter]||1008,t.wrapS=Wc[n.wrapS]||1e3,t.wrapT=Wc[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new B(e);t.needsUpdate=!0,n(t)}),t.load(ut.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),Qc(e,a),e.userData.mimeType=a.mimeType||il(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[dc.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[dc.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[dc.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new I,Je.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new je,Je.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return Lt}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[dc.KHR_MATERIALS_UNLIT]){let e=r[dc.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new V(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],Le),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,T)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||Yc.OPAQUE;if(l===Yc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===Yc.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==W&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new K(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==W&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==W){let e=i.emissiveFactor;o.emissive=new V().setRGB(e[0],e[1],e[2],Le)}return i.emissiveTexture!==void 0&&a!==W&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,T)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),Qc(n,i),t.associations.set(n,{materials:e}),i.extensions&&Zc(r,n,i),n})}createUniqueName(e){let t=Gt.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[dc.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return cl(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=tl(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[dc.KHR_DRACO_MESH_COMPRESSION]?i(o):cl(new ot,o,t),o.mode===Vc.TRIANGLE_STRIP?e=e.then(e=>ic(e,1)):o.mode===Vc.TRIANGLE_FAN&&(e=e.then(e=>ic(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?Xc(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===Vc.TRIANGLES||u.mode===Vc.TRIANGLE_STRIP||u.mode===Vc.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new Ce(l,f):new q(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===Vc.LINES)d=new Et(l,f);else if(u.mode===Vc.LINE_STRIP)d=new Ze(l,f);else if(u.mode===Vc.LINE_LOOP)d=new ht(l,f);else if(u.mode===Vc.POINTS)d=new te(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&el(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),Qc(d,i),u.extensions&&Zc(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&Zc(r,c[0],i),c[0];let l=new z;i.extensions&&Zc(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new ae(Ge.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new tt(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Qc(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new Nt;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new _e(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new dt(i,void 0,l);return Qc(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,al)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new G().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],o=i.name?r.createUniqueName(i.name):``,s=[],c=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return c&&s.push(c),i.camera!==void 0&&s.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){s.push(e)}),this.nodeCache[e]=Promise.all(s).then(function(t){let s;if(s=i.isBone===!0?new ke:t.length>1?new z:t.length===1?t[0]:new a,s!==t[0])for(let e=0,n=t.length;e<n;e++)s.add(t[e]);if(i.name&&(s.userData.name=i.name,s.name=o),Qc(s,i),i.extensions&&Zc(n,s,i),i.matrix!==void 0){let e=new Nt;e.fromArray(i.matrix),s.applyMatrix4(e)}else i.translation!==void 0&&s.position.fromArray(i.translation),i.rotation!==void 0&&s.quaternion.fromArray(i.rotation),i.scale!==void 0&&s.scale.fromArray(i.scale);if(!r.associations.has(s))r.associations.set(s,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(s);r.associations.set(s,{...e})}return r.associations.get(s).nodes=e,s}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new z;n.name&&(i.name=r.createUniqueName(n.name)),Qc(i,n),n.extensions&&Zc(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(oc(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof Je||e instanceof B)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function c(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}qc[i.path]===qc.weights?(c(e),e.isGroup&&e.children.forEach(c)):s.push(o);let l;switch(qc[i.path]){case qc.weights:l=at;break;case qc.rotation:l=xe;break;case qc.translation:case qc.scale:l=We;break;default:l=n.itemSize===1?at:We}let u=r.interpolation===void 0?Ot:Jc[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new l(s[e]+`.`+qc[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=rl(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof xe?Bc:Rc)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function sl(e,t,n){let r=t.attributes,i=new mt;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new G(t[0],t[1],t[2]),new G(a[0],a[1],a[2])),e.normalized){let t=rl(Hc[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new G,t=new G;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=rl(Hc[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new C;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function cl(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=Kc[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return jt.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${jt.workingColorSpace}" not supported.`),Qc(e,t),sl(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:$c(e,t.targets,n)})}var ll=[`corridor`,`laundromat`,`platform`,`konbini`,`rooftop`];function ul(e,t){if(!e.length)return{destination:`home`,ranked:[],pair:null,nearTie:!1,empty:!0};let n=new Set(e.map(e=>e.id)),r=Object.fromEntries(ll.map(e=>[e,0]));for(let t of e)for(let e of ll)r[e]+=t.affinity?.[e]??0;let i=null;for(let e of t.pairs)e.things.every(e=>n.has(e))&&(r[e.place]+=e.bonus,(!i||e.bonus>i.bonus)&&(i=e));let a=ll.map(e=>({place:e,score:r[e]})).sort((e,t)=>t.score-e.score),[o,s]=a;i&&i.place!==o.place&&(i=null);let c=o.score-s.score<t.tuning.nearTieMargin;return{destination:o.score/e.length<t.tuning.unnamedThreshold&&!i?`unnamed`:o.place,ranked:a,pair:i,nearTie:c,empty:!1}}function dl(e,t,n=.1){let r=e.fit?.[t.place]??t.fit[e.id]??0;return{score:r,verdict:r>=t.threshold?`granted`:r>=t.threshold-n?`near`:`far`}}function fl(e,t){let n=new Set(String(e).toLowerCase().split(/[^a-z一-鿿]+/).filter(e=>e.length>1)),r=e=>{let t=0;for(let r of n)e.includes(r)&&t++;return t},i=null,a=0;for(let e of t.things){let t=r(`${e.nameEn} ${e.nameZh} ${e.caption} ${e.keywords.join(` `)}`.toLowerCase());t>a&&(a=t,i=e)}let o={},s={};for(let e of ll){let n=t.places.find(t=>t.id===e),a=Math.min(.5,r(`${n.describe} ${n.describeZh} ${n.nameZh}`.toLowerCase())*.25);o[e]=Math.max(a,i?i.affinity[e]*.8:.08)}for(let e of t.wishes)s[e.place]=i?(e.fit[i.id]??0)*.9:.1;return{affinity:o,fit:s,nearest:i?.id??null}}var pl=`"PingFang SC","Hiragino Sans GB","Noto Sans SC","Microsoft YaHei",system-ui,sans-serif`,ml=Math.PI/2,Q={steel:`#A7AEAA`,chrome:`#C2CAC5`,darkSteel:`#5A5661`,brass:`#A8813F`,brassWorn:`#8F7440`,wood:`#7A4E26`,plastic:`#221E27`,fabric:`#2A2632`,cream:`#DDD0BD`,paper:Y.n.paper,ink:Y.n.ink,terracotta:`#A45F35`,soil:`#3A2A1E`,leaf:`#3F8A58`,leafDark:`#2A6644`,leafYellow:`#B39A4C`,fish:`#F08A32`,enamel:`#E2DAD0`,sock:`#8E8C92`,shirt:`#DAD6CE`};function $(e,t,n,r=0,i=0,a=0,o=0,s=0,c=0){let l=new q(t,n);return l.position.set(r,i,a),l.rotation.set(o,s,c),e.add(l),l}function hl(e,t=32,n=!1){let r=e.map(([e,t])=>new K(e,t));if(n){r=new yt(r).getPoints(e.length*5);for(let e of r)e.x=Math.max(e.x,0)}return new pt(r,t)}var gl=(e,t,n,r=24,i=!1)=>new l(e,t,n,r,1,i),_l=(e,t=16,n=12)=>new j(e,t,n);function vl(e,t,n=24,r=10){let i=new gt(e.map(e=>new G(e[0],e[1],e[2])));return new Dt(i,n,t,r,!1)}function yl(e,t,n,r){let i=Math.min(r,e/2-1e-4,t/2-1e-4,n/2-1e-4),a=e/2-i,o=t/2-i,c=new s;c.moveTo(-a,-o),c.lineTo(a,-o),c.lineTo(a,o),c.lineTo(-a,o),c.closePath();let l=new b(c,{depth:n-2*i,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelSegments:3,curveSegments:4});return l.center(),l}function bl(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`),e,t);let i=new Fe(r);return i.colorSpace=T,i.anisotropy=8,i}function xl(e,t,n,r,i,a=.6,o=2.2){let s=sa(n);for(let n=0;n<r;n++)e.fillStyle=i[s()*i.length|0],e.globalAlpha=.25+s()*.5,e.beginPath(),e.arc(s()*t,s()*t,a+s()*(o-a),0,Math.PI*2),e.fill();e.globalAlpha=1}var Sl=(e,t=.35,n=.75)=>X({color:e,rough:t,metal:n});function Cl(e=`#CFE0D8`,t=.22){return new d({color:e,roughness:.06,metalness:0,clearcoat:1,clearcoatRoughness:.08,transparent:!0,opacity:t,depthWrite:!1,side:2})}function wl(e,t){let n=new z;n.name=`thing:${t}`,n.add(e),e.updateMatrixWorld(!0);let r=new mt().setFromObject(e,!0);e.position.set(-(r.min.x+r.max.x)/2,-r.min.y,-(r.min.z+r.max.z)/2),n.traverse(e=>{e.isMesh&&(e.castShadow=!0)});let i=e=>Math.round(e*1e3)/1e3;return n.userData.size={w:i(r.max.x-r.min.x),h:i(r.max.y-r.min.y),d:i(r.max.z-r.min.z)},n.userData.thingId=t,n}function Tl(e,t,n=!1){let r=sa(t),i=n?.0124:.011,a=.33,o=new s;if(n)o.absarc(0,0,i,0,Math.PI*2,!1);else{o.absarc(0,0,i,-ml+a,Math.PI*1.5-a,!1),o.lineTo(-.0035,-e+.005),o.lineTo(-.001,-e),o.lineTo(.0035,-e+.003);for(let t=-e+.006;t<-.017;t+=.003)o.lineTo(.0012+r()*.002,t),o.lineTo(.0035,t+.0015);o.lineTo(.0035,-.0104)}let c=new re;return c.absarc(0,.004,n?.0034:.003,0,Math.PI*2,!0),o.holes.push(c),o}function El(){let e=new z,t=Sl(Q.steel,.4,.8),n=-.012,r=.014;$(e,new Re(r,.0011,8,40),t,0,.0045,n,ml,0,0),[{ang:-.55,len:.047,m:Sl(Q.brass,.42),y:0},{ang:.05,len:.052,m:Sl(Q.brassWorn,.5,.7),y:.0021},{ang:.62,len:.044,m:Sl(Q.steel,.45,.8),y:.0042}].forEach((t,i)=>{let a=new z;a.position.set(r*Math.sin(t.ang),t.y,n+r*Math.cos(t.ang)),a.rotation.y=t.ang,e.add(a),$(a,new b(Tl(t.len,31+i),{depth:.002,bevelEnabled:!1,curveSegments:20}),t.m,0,0,.004,-ml,0,0),i===1&&$(a,new b(Tl(0,1,!0),{depth:.0032,bevelEnabled:!1,curveSegments:24}),X({color:Y.green.mid,rough:.7}),0,-6e-4,.004,-ml,0,0)});let i=new z,a=Math.PI+.45;i.position.set(r*Math.sin(a),0,n+r*Math.cos(a)),i.rotation.y=a,e.add(i),$(i,new Re(.0035,7e-4,6,20),t,0,.0045,.003,ml,0,0),$(i,new Re(.0035,7e-4,6,20),t,0,.0045,.0085,0,ml,0),$(i,yl(.024,.04,.003,.0012),X({color:Y.orange.mid,rough:.45,metal:.05}),0,.0015,.031,-ml,0,0);let o=pa([{text:`家`,size:84,color:Q.ink}],{w:128,h:160,bg:Q.paper});return $(i,new x(.017,.022),X({map:o,rough:.9}),0,.0031,.033,-ml,0,0),$(i,new Re(.0022,6e-4,6,16),Sl(Q.brass,.4),0,.0031,.0155,ml,0,0),e}function Dl(){let e=new z,t=new z;t.rotation.z=-ml,e.add(t);let n=X({color:Q.fabric,rough:.58}),r=Sl(Q.steel,.4,.8),i=X({color:Q.wood,rough:.5}),a=hl([[.004,-.37],[.01,-.36],[.014,-.25],[.019,-.1],[.024,.03],[.028,.12],[.027,.16],[.018,.185],[.008,.2]],40,!0),o=a.attributes.position;for(let e=0;e<o.count;e++){let t=o.getX(e),n=o.getY(e),r=o.getZ(e),i=1+.09*Math.cos(8*Math.atan2(r,t)+n*9);o.setXYZ(e,t*i,n,r*i)}a.computeVertexNormals(),$(t,a,n),$(t,gl(.0035,.0045,.06,12),r,0,-.39,0),$(t,gl(.005,.005,.008,12),X({color:Q.plastic,rough:.5}),0,-.416,0),$(t,gl(.0262,.0252,.018,24,!0),X({color:`#35303F`,rough:.7}),0,.04,0),$(t,_l(.004,10,8),Sl(Q.chrome,.3),0,.04,.0265);for(let e=0;e<6;e++){let n=e/6*Math.PI*2+.3;$(t,_l(.003,8,6),r,Math.cos(n)*.027,.168,Math.sin(n)*.027)}$(t,gl(.004,.004,.09,10),r,0,.235,0),$(t,gl(.013,.012,.012,16),Sl(Q.brass,.4),0,.272,0);let s=[[0,.27,0],[0,.32,0],[0,.36,0]];for(let e=15;e<=200;e+=15){let t=e*Math.PI/180;s.push([0,.375+.035*Math.sin(t),.035-.035*Math.cos(t)])}$(t,vl(s,.011,48,12),i);let c=s[s.length-1];return $(t,_l(.011,12,10),i,c[0],c[1],c[2]),e}function Ol(){let e=new z,t=Sl(Q.steel,.32,.8),n=X({color:Q.plastic,rough:.5});return $(e,gl(.076,.078,.018,36),n,0,.009,0),$(e,hl([[.071,.018],[.073,.03],[.071,.08],[.064,.14],[.057,.185],[.055,.19]],40,!0),t),$(e,new Re(.055,.002,8,40),t,0,.19,0,ml,0,0),$(e,hl([[.055,.19],[.05,.198],[.03,.204],[0,.206]],40,!0),Sl(Q.chrome,.28,.8)),$(e,gl(.009,.012,.014,16),n,0,.213,0),$(e,gl(.01,.02,.045,16),t,.062,.17,0,0,0,-.9),$(e,vl([[-.055,.185,0],[-.085,.19,0],[-.108,.165,0],[-.11,.1,0],[-.095,.05,0],[-.068,.04,0]],.009,32,10),n),$(e,new wt(.03,.014,.022),n,-.06,.186,0),$(e,new wt(.012,.06,.004),X({color:Y.green.deep,rough:.2,opacity:.75}),0,.085,.0685),$(e,new wt(.02,.012,.016),n,-.078,.034,0),$(e,_l(.003,8,6),da(Y.orange.glow,2),-.089,.034,0),$(e,gl(.0736,.0738,.006,40,!0),X({color:Q.paper,rough:.9,opacity:.3}),0,.036,0),e}function kl(){let e=new z,t=new z;t.scale.y=.36,e.add(t);let n=X({map:ca(128,(e,t)=>{e.fillStyle=Q.sock,e.fillRect(0,0,t,t),e.fillStyle=`rgba(37,45,41,0.22)`;for(let n=0;n<16;n++)e.fillRect(0,n*8,t,2);xl(e,t,41,260,[Q.paper,Y.n.concrete],.4,1.1)},[10,6]),rough:.95}),r=X({color:`#6B6971`,rough:.95}),i=X({color:Y.green.mid,rough:.95}),a=.036;return $(t,vl([[0,0,-.14],[0,0,-.05],[.012,0,-.005],[.045,0,.022],[.1,0,.03],[.135,0,.03]],a,40,16),n),$(t,gl(.039,.039,.034,24,!0),r,0,0,-.125,ml,0,0),$(t,new lt(.036,24),X({color:`#4A4850`,rough:1}),0,0,-.1415,0,Math.PI,0),$(t,gl(.0372,.0372,.007,24,!0),i,0,0,-.098,ml,0,0),$(t,gl(.0372,.0372,.004,24,!0),i,0,0,-.087,ml,0,0),$(t,_l(a,20,14),r,.135,0,.03).scale.set(1.15,1.02,1.02),$(t,_l(.034,18,12),r,-.004,0,.012).scale.set(1,1.04,1),$(t,new wt(.012,.004,.006),X({color:Q.paper,rough:.9}),.036,0,-.118),e}function Al(){let e=new z,t=$(e,hl([[0,0],[.05,0],[.075,.012],[.1,.045],[.11,.09],[.1,.135],[.082,.165],[.07,.18],[.074,.19]],48,!0),Cl(`#D3E4DC`,.2));t.renderOrder=3,$(e,new Re(.074,.003,8,48),Cl(`#D3E4DC`,.45),0,.19,0,ml,0,0).renderOrder=3;let n=new d({color:`#9FCDB8`,roughness:.05,transparent:!0,opacity:.26,depthWrite:!1}),r=new yt([[.048,.004],[.072,.015],[.096,.047],[.106,.09],[.097,.135]].map(e=>new K(e[0],e[1]))).getPoints(20);$(e,new pt([new K(0,.004),...r,new K(0,.135)],48),n).renderOrder=1;let i=$(e,new lt(.097,48),X({color:`#C4E3D5`,rough:.1,opacity:.35,side:2}),0,.1352,0,-ml,0,0);i.material.depthWrite=!1,i.renderOrder=2,$(e,new Re(.0995,.0012,6,48),X({color:Q.paper,rough:.9,opacity:.55}),0,.137,0,ml,0,0);let a=ca(128,(e,t)=>{e.fillStyle=Y.n.putty,e.fillRect(0,0,t,t),xl(e,t,5,500,[Q.paper,Y.n.concrete,Y.orange.mid,Y.n.tile],1.5,4)},[3,2]),o=$(e,_l(.07,28,12),X({map:a,rough:.9}),0,.016,0);o.scale.y=.2;let c=[[.03,.01,.009,Y.n.concrete],[-.02,-.035,.007,Y.n.tile],[-.04,.02,.008,Y.n.putty]];for(let[t,n,r,i]of c)$(e,_l(r,10,8),X({color:i,rough:.7}),t,.03,n).scale.y=.7;let l=X({color:Q.leaf,rough:.6});$(e,vl([[-.035,.028,-.02],[-.03,.06,-.025],[-.04,.09,-.018],[-.034,.118,-.026]],.0025,16,6),l),$(e,vl([[-.03,.028,-.03],[-.04,.05,-.036],[-.032,.075,-.04],[-.042,.097,-.036]],.002,16,6),X({color:Q.leafDark,rough:.6}));let u=new z;e.add(u);let f=X({color:Q.fish,rough:.4,emissive:Y.orange.deep,emissiveIntensity:.35}),p=X({color:Y.orange.glow,rough:.5,opacity:.85,side:2,emissive:Y.orange.deep,emissiveIntensity:.3});$(u,_l(.014,18,14),f).scale.set(2,1,.75);let m=new z;m.position.x=-.025,u.add(m);let h=new s;h.moveTo(.003,0),h.lineTo(-.024,.017),h.lineTo(-.017,0),h.lineTo(-.024,-.017),h.closePath(),$(m,new be(h),p);let g=new s;g.moveTo(-.012,.011),g.lineTo(.01,.012),g.lineTo(-.015,.025),g.closePath(),$(u,new be(g),p);let _=X({color:Q.ink,rough:.2});$(u,_l(.0022,8,6),_,.019,.003,.0078),$(u,_l(.0022,8,6),_,.019,.003,-.0078);let v=$(u,new lt(.007,10),p,.006,-.006,.0105,.9,0,-.5),y=$(u,new lt(.007,10),p,.006,-.006,-.0105,-.9,0,-.5),b=(e,t)=>{let n=t*.55;u.position.set(Math.cos(n)*.05,.078+Math.sin(t*.9)*.014,Math.sin(n)*.05),u.rotation.y=-(n+ml)+Math.sin(t*6)*.08,m.rotation.y=Math.sin(t*6)*.55,v.rotation.x=.9+Math.sin(t*9)*.3,y.rotation.x=-.9-Math.sin(t*9)*.3};return b(0,0),e.userData.swim=b,e}function jl(){let e=new z,t=.044,n=.055999999999999994,r=X({color:`#3F8262`,rough:.35,metal:.15}),i=Sl(Q.chrome,.28,.8),a=Sl(Q.brass,.4),o=ca(256,(e,t)=>{let n=t/2;e.fillStyle=`#E4D8C4`,e.fillRect(0,0,t,t),e.fillStyle=Q.ink;for(let r=0;r<60;r++)e.save(),e.translate(n,n),e.rotate(r/60*Math.PI*2),r%5==0?e.fillRect(-1.5,-t*.47,3,9):e.fillRect(-.6,-t*.47,1.2,5),e.restore();e.font=`600 ${Math.round(t*.105)}px ${pl}`,e.textAlign=`center`,e.textBaseline=`middle`;for(let r=1;r<=12;r++){let i=r/12*Math.PI*2;e.fillText(String(r),n+Math.sin(i)*t*.36,n-Math.cos(i)*t*.36)}let r=(t,r,i,a,o=8)=>{e.save(),e.translate(n,n),e.rotate(t*Math.PI*2),e.fillStyle=a,e.fillRect(-i/2,-r,i,r+o),e.restore()};r(5.5/12,t*.17,2.5,Y.orange.mid,0),r((3+47/60)/12,t*.24,7,Q.ink),r(47/60,t*.37,4.5,Q.ink,12),e.fillStyle=Y.n.concrete,e.beginPath(),e.arc(n,n,6,0,Math.PI*2),e.fill()});$(e,gl(t,t,.04,40),r,0,n,0,ml,0,0),$(e,gl(.039999999999999994,.039999999999999994,.004,32),Sl(Q.darkSteel,.5,.6),0,n,-.021,ml,0,0),$(e,new Re(t,.004,10,48),i,0,n,.02),$(e,new lt(.040999999999999995,40),X({map:o,rough:.8}),0,n,.0206),$(e,new lt(.041999999999999996,40),Cl(`#DCE8E2`,.14),0,n,.0236),$(e,new wt(.014,.006,.008),a,.014,.04599999999999999,-.027),$(e,gl(.004,.004,.008,10),a,-.017,.06799999999999999,-.026,ml,0,0);let s=new j(.018,24,10,0,Math.PI*2,0,ml),c=Sl(Q.chrome,.26,.8);c.side=2;for(let r of[-1,1]){let o=.55*r,l=new z;l.position.set(Math.sin(o)*t,n+Math.cos(o)*t,0),l.rotation.z=-o,e.add(l),$(l,gl(.003,.003,.014,8),i,0,.007,0),$(l,s,c,0,.012,0),$(l,_l(.004,10,8),a,0,.032,0),$(e,gl(.003,.003,.0173,8),i,.0294*r,.01235,0,0,0,.559*r),$(e,_l(.005,10,8),i,.034*r,.005,0)}let l=$(e,new Re(.0397,.0025,8,28,Math.PI),i,0,.12079999999999999,0);return l.scale.y=.6,$(e,gl(.0015,.0015,.016,6),i,0,.10799999999999998,0),$(e,gl(.004,.004,.012,10),a,0,.11699999999999999,0,0,0,ml),e}function Ml(){let e=new z,t=bl(1024,384,(e,t,n)=>{e.fillStyle=`#E3D6C4`,e.fillRect(0,0,t,n),e.fillStyle=Y.orange.mid,e.fillRect(0,0,t,58),e.fillStyle=Y.orange.deep,e.fillRect(0,n-52,t,52),e.fillStyle=Y.green.mid,e.fillRect(0,58,t,8),e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=Y.orange.mid,e.font=`800 150px ${pl}`,e.fillText(`杯面`,t/2,170),e.fillStyle=Q.ink,e.font=`600 40px ${pl}`,e.fillText(`CUP NOODLES`,t/2,268),e.fillStyle=Y.n.concrete,e.font=`500 30px ${pl}`,e.fillText(`三分钟 · 一人份`,t/2,308),e.fillStyle=`rgba(81,75,88,0.55)`;for(let t of[40,800])for(let n=0;n<9;n++)e.fillRect(t,96+n*22,130+n*37%60,5);e.fillStyle=`rgba(234,223,215,0.16)`,e.fillRect(0,0,t,n)}),n=e=>.035+.013*(e-.004)/.1;$(e,gl(.035,.034,.004,40),X({color:Q.cream,rough:.8}),0,.002,0),$(e,gl(.048,.035,.1,48,!0),X({map:t,rough:.75}),0,.054,0,0,Math.PI,0),$(e,new Re(n(.086)+4e-4,.0011,6,48),X({color:Q.cream,rough:.75}),0,.086,0,ml,0,0),$(e,new Re(.048,.0022,8,48),X({color:Q.cream,rough:.7}),0,.103,0,ml,0,0);let r=Sl(`#B9BDB6`,.5,.7);$(e,gl(.0495,.0495,.002,48),r,0,.1055,0),$(e,gl(.0502,.0496,.006,48,!0),r,0,.1025,0);let i=pa([{text:`杯面`,size:92,color:Y.orange.mid,weight:800},{text:`请沿此处撕开`,size:26,color:Y.n.concrete}],{w:256,h:256,bg:`#D9D2C6`});$(e,new lt(.044,40),X({map:i,rough:.55,metal:.3}),0,.1067,0,-ml,0,0),$(e,new wt(.018,.001,.014),r,.056,.1075,0,0,0,.3);let a=pa([{text:`特价`,size:40,color:Q.ink,weight:800}],{w:128,h:64,bg:Y.orange.bright});return $(e,new l(n(.056)+4e-4,n(.036)+4e-4,.02,10,1,!0,.62,.5),X({map:a,rough:.6}),0,.046,0),e}function Nl(){let e=new z,t=X({color:Q.terracotta,rough:.92,side:2});$(e,hl([[0,0],[.055,0],[.062,.004],[.066,.012],[.062,.012],[.056,.006],[0,.006]],40),t),$(e,hl([[0,.006],[.044,.006],[.046,.008],[.062,.092],[.066,.094],[.068,.112],[.062,.112],[.06,.098]],40),t);let n=ca(128,(e,t)=>{e.fillStyle=Q.soil,e.fillRect(0,0,t,t),xl(e,t,9,420,[Y.n.ink,Y.orange.deep,Y.n.putty],.8,2.6)});$(e,new lt(.061,32),X({map:n,rough:1}),0,.102,0,-ml,0,0),$(e,_l(.006,8,6),X({color:`#C48A62`,rough:.95}),.05,.108,.044).scale.set(1.4,.8,.7);let r=new s;r.moveTo(0,0),r.bezierCurveTo(.03,-.006,.03,.035,0,.056),r.bezierCurveTo(-.03,.035,-.03,-.006,0,0);let i=new be(r,10),a=i.attributes.position;for(let e=0;e<a.count;e++){let t=a.getX(e),n=a.getY(e);a.setZ(e,7*t*t-2.5*n*n)}i.computeVertexNormals();let o=[Q.leaf,Q.leafDark,`#4C9566`,Q.leafYellow].map(e=>X({color:e,rough:.55,side:2})),c=X({color:`#5E8A4E`,rough:.7}),l=[[[0,.1,0],[.01,.18,.01],[.05,.27,0],[.11,.34,-.01]],[[.01,.1,.015],[0,.16,.04],[.04,.22,.07],[.1,.25,.085]],[[-.01,.1,-.01],[-.02,.17,-.03],[.02,.25,-.06],[.08,.3,-.07]],[[.015,.1,-.005],[.06,.14,0],[.1,.135,.01],[.13,.11,.015]],[[-.015,.1,.005],[-.04,.15,.01],[-.05,.21,0],[-.03,.27,-.01]]],u=sa(77),d=new G,f=0;return l.forEach((t,n)=>{let r=new gt(t.map(e=>new G(e[0],e[1],e[2])));$(e,new Dt(r,20,.0022,6,!1),c);let a=n===0?[.3,.5,.75,1]:[.45,.72,1];for(let t of a){r.getPoint(t,d);let n=f===4||f===11,a=$(e,i,o[n?3:f%3],d.x,d.y,d.z);a.rotation.order=`YXZ`,a.rotation.y=(t===1?ml:0)+(u()-.5)*2.4+(f%2?1.2:-1.2)*(t===1?.2:1),a.rotation.x=1.1+u()*.6,a.scale.setScalar((n?.75:.8)+u()*.3),f++}}),e}function Pl(){let e=new z,t=X({color:`#4A3A5E`,rough:.55,metal:.05}),n=Sl(Q.chrome,.3,.8),r=X({color:Q.plastic,rough:.45});$(e,yl(.17,.1,.046,.006),t,0,.053,0);for(let t of[-1,1])$(e,new wt(.02,.003,.03),r,.06*t,.0015,0);$(e,new wt(.158,.088,.002),X({color:`#CFC3B2`,rough:.5}),0,.053,.0228);let i=ca(64,(e,t)=>{e.fillStyle=Y.n.putty,e.fillRect(0,0,t,t),e.fillStyle=`rgba(18,15,21,0.45)`;for(let n=0;n<8;n++)e.fillRect(n*8,0,2,t),e.fillRect(0,n*8,t,2);e.fillStyle=`rgba(174,103,41,0.25)`;for(let n=0;n<8;n+=2)e.fillRect(0,n*8+3,t,2)},[7,6]);$(e,new wt(.088,.074,.0016),X({map:i,rough:1}),-.03,.053,.0242),$(e,new wt(.002,.08,.002),n,.018,.053,.0244);let a=bl(256,80,(e,t,n)=>{e.fillStyle=`#2C6A48`,e.fillRect(0,0,t,n),e.fillStyle=`#F4FFF8`;for(let t=0;t<=24;t++)e.fillRect(12+t*9.6,t%4==0?40:52,2,t%4==0?30:18);e.font=`600 22px ${pl}`,e.textAlign=`center`,e.textBaseline=`middle`,[`54`,`70`,`90`,`120`,`160`].forEach((t,n)=>e.fillText(t,30+n*49,20))});$(e,new wt(.052,.016,.002),X({color:Q.ink,rough:.3,emissive:Y.green.glow,emissiveMap:a,emissiveIntensity:2.2}),.05,.078,.0244),$(e,new wt(.001,.014,.001),X({color:Y.orange.bright,emissive:Y.orange.bright,emissiveIntensity:1.2}),.058,.078,.0258);for(let t of[.036,.064])$(e,gl(.011,.011,.008,24),r,t,.046,.0272,ml,0,0),$(e,gl(.007,.007,.002,20),n,t,.046,.0318,ml,0,0);$(e,new wt(.02,.006,.004),r,.05,.022,.0252),$(e,new wt(.03,.007,.001),Sl(Q.brass,.4),-.03,.0135,.0245),$(e,gl(.005,.005,.006,12),n,-.07,.105,-.012);let o=new z;o.position.set(-.07,.106,-.012),o.rotation.set(-.1,0,-.5),e.add(o),$(o,gl(.0026,.0026,.08,8),n,0,.04,0);let s=new z;return s.position.y=.08,s.rotation.z=.75,o.add(s),$(s,gl(.002,.002,.07,8),n,0,.035,0),$(s,gl(.0014,.0014,.055,8),n,0,.0975,0),$(s,_l(.003,8,6),n,0,.127,0),e}function Fl(){let e=new z,t=Sl(Q.chrome,.22,.85);t.side=2;let n=Sl(Q.steel,.45,.8),r=X({color:Q.plastic,rough:.5});$(e,new Re(.0125,.002,8,32),n,0,.0145,0),$(e,new wt(.006,.008,.008),n,-.0155,.0145,0),$(e,gl(.0018,.0018,.012,8),n,-.0165,.0145,0),$(e,gl(.003,.003,.003,6),n,-.0165,.009,0),$(e,new wt(.014,.006,.012),r,0,.031,0),$(e,gl(.025,.024,.007,32),r,0,.0365,0);let i=.038;$(e,hl([[.029,0],[.0295,.004],[.028,.012],[.023,.021],[.014,.027],[.004,.0297],[0,.03]],40,!0),t,0,i,0),$(e,new Re(.029,.0012,6,40),t,0,.0388,0,ml,0,0),$(e,gl(.005,.0055,.003,12),Sl(Q.brass,.4),0,.069,0);let a=new z;a.rotation.y=.5,e.add(a),$(a,new wt(.022,.003,.006),n,.034,.0365,0),$(a,gl(.007,.007,.003,16),r,.047,.0365,0);let o=X({color:Y.orange.deep,rough:.95});for(let[t,n,r,a]of[[.9,.0275,.013,.0024],[2.7,.0235,.021,.002],[4.4,.0288,.008,.0022]])$(e,_l(a,8,6),o,Math.cos(t)*n,i+r,Math.sin(t)*n);return e}var Il=(e,t)=>.005*Math.sin(e*38+1)*Math.cos(t*27)+.003*Math.sin(t*61+e*17);function Ll(e,t,n){let r=new wt(e,t,n,28,2,22),i=r.attributes.position;for(let r=0;r<i.count;r++){let a=i.getX(r),o=i.getY(r),s=i.getZ(r);if(o<=0)continue;let c=Math.max(Math.abs(a)/(e/2),Math.abs(s)/(n/2));i.setY(r,o+Il(a,s)*(1-c**8)-t*.4*c**6)}return r.computeVertexNormals(),r}function Rl(e,t,n,r,i,a){let o=new wt(e,t,n,4,1,20);o.translate(r,i,a);let s=o.attributes.position;for(let e=0;e<s.count;e++)s.setY(e,s.getY(e)+Il(s.getX(e),s.getZ(e)));return o.computeVertexNormals(),o}function zl(){let e=new z,t=X({map:ca(256,(e,t)=>{e.fillStyle=Q.shirt,e.fillRect(0,0,t,t),xl(e,t,23,26,[Y.n.tile,`#C2C4C4`],14,44),xl(e,t,24,300,[Q.paper,Y.n.tile],.4,1)}),rough:.62}),n=X({color:`#C8C3BB`,rough:.68}),r=X({color:`#C9BEB0`,rough:.3});$(e,Ll(.27,.03,.21),t,0,.015,0),$(e,Ll(.255,.028,.195),t,0,.042,0),$(e,Rl(.022,.002,.15,0,.0568,.02),n);for(let t of[-.03,.01,.05,.085])$(e,gl(.005,.005,.002,14),r,0,.0588+Il(0,t),t);$(e,Rl(.05,.0015,.055,.058,.056600000000000004,.005),n);let i=$(e,new Re(.04,.009,10,24,Math.PI),n,0,.062,-.052,-ml,0,0);i.scale.z=.7;for(let t of[-1,1])$(e,new wt(.05,.004,.028),n,.03*t,.065,-.044,0,.35*t,-.12*t);$(e,new wt(.016,.001,.008),X({color:Y.green.mid,rough:.8}),0,.06,-.07);let a=new z;return a.position.set(.01,.059000000000000004,.068),a.rotation.y=.18,e.add(a),$(a,Ll(.2,.014,.06),t),$(a,yl(.03,.016,.062,.003),n,-.088,.001,0),$(a,gl(.0045,.0045,.002,12),r,-.088,.0095,.016),e}function Bl(){let e=new z,t=(e,t,n)=>{e.globalCompositeOperation=`destination-out`,e.beginPath(),e.arc(t,222,20,0,Math.PI*2),e.fill(),e.beginPath(),n===`right`?(e.moveTo(624,0),e.lineTo(720,0),e.lineTo(720,96)):(e.moveTo(96,0),e.lineTo(0,0),e.lineTo(0,96)),e.closePath(),e.fill(),e.globalCompositeOperation=`source-over`},n=bl(720,400,e=>{e.fillStyle=`#E4D4BA`,e.fillRect(0,0,720,400),e.strokeStyle=`rgba(174,103,41,0.13)`,e.lineWidth=2;for(let t=0;t<16;t++)e.beginPath(),e.moveTo(0,80+t*22),e.bezierCurveTo(216,60+t*22,432,104+t*22,720,80+t*22),e.stroke();e.fillStyle=Y.orange.mid,e.fillRect(0,0,720,74),e.textBaseline=`middle`,e.textAlign=`left`,e.fillStyle=Q.paper,e.font=`700 42px ${pl}`,e.fillText(`末班车  LAST TRAIN`,28,39),e.fillStyle=Q.ink,e.font=`800 124px ${pl}`,e.fillText(`23:58`,26,168),e.font=`600 40px ${pl}`,e.fillText(`开`,372,190),e.font=`600 36px ${pl}`,e.fillText(`单程票 · 当日当次有效`,28,272),e.fillStyle=Y.n.concrete,e.font=`500 26px ${pl}`,e.fillText(`ONE WAY · THIS TRAIN ONLY`,28,320),e.fillText(`No. 0347`,28,362),e.fillStyle=`rgba(234,223,215,0.14)`,e.fillRect(0,0,720,400),t(e,640,`right`)}),r=bl(720,400,e=>{e.fillStyle=`#D8C7AC`,e.fillRect(0,0,720,400),e.fillStyle=Y.orange.deep,e.fillRect(0,150,720,110),e.fillStyle=Y.n.concrete,e.font=`500 26px ${pl}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`请妥善保管车票`,360,330),t(e,80,`left`)}),i=Sl(Q.darkSteel,.5,.6),a=Sl(Q.brass,.4);$(e,gl(.015,.016,.004,28),i,0,.002,0),$(e,new Re(.015,8e-4,6,28),a,0,.004,0,ml,0,0),$(e,gl(.0013,.0013,.014,8),a,0,.011,0);let o=new z;o.position.y=.016,o.rotation.x=-.2,e.add(o);let c=e=>{let t=X({map:e,rough:.88});return t.alphaTest=.5,t},l=new x(.09,.05);$(o,l,c(n),0,.025,0),$(o,l,c(r),0,.025,0,0,Math.PI,0);let u=new s;return u.moveTo(.033,.05),u.lineTo(.033,.038),u.lineTo(.045,.038),u.closePath(),$(o,new be(u),X({color:`#D3C2A6`,rough:.9,side:2}),0,0,6e-4,.12,0,0),$(o,new wt(.012,.007,.0012),a,0,.003,.0012),$(o,new wt(.012,.007,.0012),a,0,.003,-.0012),$(o,new Re(.002,7e-4,6,14),i,0,-.0012,0,0,ml,0),e}function Vl(){let e=new z,t=bl(768,512,(e,t,n)=>{e.fillStyle=Y.orange.deep,e.fillRect(0,0,t,n),e.fillStyle=`#E3D3BC`,e.fillRect(0,150,t,230),e.fillStyle=Y.orange.mid,e.fillRect(0,140,t,10),e.fillRect(0,380,t,10),e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=Y.orange.deep,e.font=`800 132px ${pl}`,e.fillText(`咖啡`,t/2,248),e.font=`600 36px ${pl}`,e.fillText(`COFFEE · 微糖`,t/2,344),e.fillStyle=Y.orange.bright,e.beginPath(),e.arc(t/2,72,44,0,Math.PI*2),e.fill(),e.fillStyle=Q.paper,e.font=`800 52px ${pl}`,e.fillText(`热`,t/2,74),e.font=`500 28px ${pl}`,e.fillText(`185 g`,t/2,446),e.fillStyle=`rgba(227,211,188,0.5)`;for(let t=0;t<8;t++)e.fillRect(40,180+t*22,110+t*29%50,5)}),n=Sl(Q.steel,.35,.8);n.side=2,$(e,gl(.026,.0235,.006,40),n,0,.003,0),$(e,new Re(.0235,.0012,6,40),n,0,.0012,0,ml,0,0),$(e,gl(.026,.026,.092,48,!0),X({map:t,rough:.42,metal:.3}),0,.052,0,0,Math.PI,0),$(e,gl(.0235,.026,.006,40,!0),n,0,.101,0),$(e,new Re(.0235,.0012,6,40),n,0,.104,0,ml,0,0),$(e,gl(.0232,.0232,.001,40),Sl(Q.chrome,.4,.8),0,.1022,0);let r=Sl(Q.chrome,.3,.8);return $(e,new Re(.0046,.0012,6,20),r,0,.1033,.006,ml,0,0).scale.z=.45,$(e,new wt(.007,8e-4,.007),r,0,.1032,-5e-4),$(e,_l(.0016,8,6),r,0,.1034,-.002),$(e,new Re(.0068,3e-4,4,24),Sl(Q.darkSteel,.5,.6),0,.1028,-.011,ml,0,0).scale.y=1.25,e}function Hl(){let e=new z;$(e,hl([[0,0],[.07,0],[.076,.004],[.104,.064],[.112,.068],[.113,.071],[.106,.069],[.1,.06]],48),X({color:Q.enamel,rough:.3,metal:.1,side:2})),$(e,new Re(.1125,.003,8,48),X({color:Y.violet.deep,rough:.3,metal:.1}),0,.0698,0,ml,0,0);let t=ca(128,(e,t)=>{e.fillStyle=Q.soil,e.fillRect(0,0,t,t),xl(e,t,13,460,[Y.n.ink,Y.orange.deep,Y.n.putty],.8,2.8)},[2,2]);$(e,gl(.1,.099,.004,40),X({map:t,rough:1}),0,.056,0);let n=X({color:`#2E2A33`,rough:.85}),r=X({color:Y.orange.deep,rough:.95});$(e,_l(.006,8,6),n,Math.cos(.7)*.0915,.04,Math.sin(.7)*.0915),$(e,_l(.0045,8,6),r,Math.cos(2.9)*.0845,.025,Math.sin(2.9)*.0845),$(e,_l(.005,8,6),n,Math.cos(4.6)*.1115,.0705,Math.sin(4.6)*.1115);let i=X({color:`#D8D9C4`,rough:.6}),a=[`#4F9A62`,`#3F8A58`,`#5AA56A`].map(e=>X({color:e,rough:.55})),o=X({color:`#9DBF8A`,rough:.6,side:2}),s=gl(.0046,.0058,.03,10),c=gl(.0042,.0052,.034,10,!0),l=sa(11);for(let t=0;t<14;t++){let n=t/14*Math.PI*2+l()*.5,r=.018+t*5%7*.0095,u=new z;if(u.position.set(Math.cos(n)*r,.058,Math.sin(n)*r),u.rotation.set((l()-.5)*.24,l()*6.28,(l()-.5)*.24),e.add(u),t%4==3||t===13){$(u,c,o,0,.017,0);continue}let d=.12+l()*.07;if($(u,s,i,0,.015,0),$(u,gl(.0012,.0045,d,8),a[t%3],0,.03+d/2,0),t%2==0||t===5){let e=new z;e.position.y=.03,e.rotation.z=(t%4?1:-1)*(.24+l()*.16),u.add(e),$(e,gl(.001,.0036,d*.72,8),a[(t+1)%3],0,d*.36,0)}}return e}var Ul={keys:El,umbrella:Dl,kettle:Ol,"single-sock":kl,"goldfish-bowl":Al,"alarm-clock":jl,"cup-noodles":Ml,"potted-plant":Nl,radio:Pl,"bicycle-bell":Fl,"damp-shirt":zl,"train-ticket":Bl,"canned-coffee":Vl,"spring-onions":Hl};Object.keys(Ul);function Wl(e){let t=Ul[e];if(!t)return Gl(Y.violet.bright);let n=t(),r=wl(n,e);return n.userData.swim&&(r.userData.update=n.userData.swim),r}function Gl(e=Y.violet.bright){let t=new z,n=new V(e),r=n.clone().lerp(new V(Y.n.putty),.2);$(t,hl([[0,0],[.06,0],[.085,.006],[.095,.012],[.094,.014],[.083,.009],[0,.007]],48),X({color:Q.enamel,rough:.35,metal:.05})),$(t,new Re(.0945,.0012,6,48),X({color:r.clone().lerp(new V(Y.n.ink),.45),rough:.4}),0,.013,0,ml,0,0);let i=(e,t)=>{let n=new A(1,4);n.deleteAttribute(`normal`),n.deleteAttribute(`uv`),n=rc(n,1e-4);let r=n.attributes.position;for(let n=0;n<r.count;n++){let i=r.getX(n),a=r.getY(n),o=r.getZ(n),s=e*(1+.16*Math.sin(i*4+t)*Math.cos(a*3.7+t*2)+.1*Math.sin(o*6.1+i*2+t));r.setXYZ(n,i*s,a*s,o*s)}return n.computeVertexNormals(),n},a=X({color:r,rough:.55,emissive:n,emissiveIntensity:.12});$(t,i(.042,1.3),a,0,.042,0).scale.y=.85,$(t,i(.017,4.1),a,.045,.021,.022).scale.y=.8,$(t,i(.013,7.7),X({color:r.clone().offsetHSL(0,-.05,.08),rough:.6}),-.03,.018,.045);let o=new V(Y.n.paper).lerp(n,.25);$(t,hl([[.082,.012],[.082,.05],[.078,.085],[.06,.115],[.03,.132],[0,.136]],48,!0),Cl(o,.2)).renderOrder=2,$(t,new Re(.082,.0022,8,48),Cl(o,.5),0,.0135,0,ml,0,0).renderOrder=2,$(t,gl(.004,.005,.008,12),Cl(o,.55),0,.139,0).renderOrder=2,$(t,_l(.011,16,12),Cl(o,.6),0,.152,0).renderOrder=2,$(t,vl([[0,.142,0],[.03,.134,.022],[.055,.118,.04],[.064,.1,.047]],6e-4,16,5),X({color:Y.n.putty,rough:.9}));let s=pa([{text:`?`,size:48,color:Q.ink}],{w:96,h:64,bg:Q.paper});return $(t,new x(.03,.02),X({map:s,rough:.9,side:2}),.068,.09,.05,0,.9,.15),wl(t,`unknown`)}var Kl={ankle:.06,toeLever:.13,shank:.42,thigh:.42,hipHalf:.09,spine:.24,chest:.28,shoulderHalf:.19,shoulderDrop:.04,upperArm:.28,foreArm:.25,hand:.09,foot:.17,headUp:.165,headRx:.092,headRy:.115,headRz:.1},ql={pelvis:.09,spine:.085,chest:.09,shoulders:.06,neck:.045,thigh:.075,shank:.058,foot:.045,upperArm:.052,foreArm:.046,hand:.045},Jl={opacity:.55,gain:1.6,core:.45,rim:1.25,shimmer:.02,decalSize:1.2,decalOpacity:.25,appearSeconds:1.2,appearScaleFrom:.82,smoothing:14,maxDt:.1},Yl=1.8,Xl=Object.freeze({"nod-on-bench":Yl*4,"warm-hands":8,"crouch-look":8,"hang-clothes":8,idle:6}),Zl={laundromat:`nod-on-bench`,platform:`warm-hands`,konbini:`crouch-look`,rooftop:`hang-clothes`},Ql=Object.freeze(`pelvisX.pelvisY.pelvisZ.pelvisYaw.pelvisRoll.spineX.spineZ.chestX.chestY.headX.headY.headZ.lShoulderX.lShoulderZ.lElbowX.lElbowZ.rShoulderX.rShoulderZ.rElbowX.rElbowZ.lHipX.lHipZ.lKneeX.lAnkleX.rHipX.rHipZ.rKneeX.rAnkleX`.split(`.`)),$l=Math.PI*2;function eu(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*r*(r*(r*6-15)+10)}function tu(e,t,n,r,i){return eu(t,n,e)*(1-eu(r,i,e))}function nu(e,t,n,r){let i=e+n+r;return Kl.thigh*Math.cos(e)*Math.cos(t)+Kl.shank*Math.cos(e+n)*Math.cos(t)+Kl.ankle+Kl.toeLever*Math.sin(Math.max(0,Math.min(1.2,i)))}function ru(e,t,n){e.pelvisX=t,e.pelvisRoll=n;let r=-t/(Kl.thigh+Kl.shank)-n;e.lHipZ=r,e.rHipZ=r,e.spineZ=-n*1.2}function iu(e,t){let n=Math.sin($l*t);ru(e,.028*n,.03*n),e.lKneeX=.09+.06*n,e.rKneeX=.09-.06*n,e.lHipX=-e.lKneeX/2,e.rHipX=-e.rKneeX/2,e.spineX=.02,e.chestX=.03+.012*Math.sin($l*2*t),e.headX=.04,e.headY=.14*Math.sin($l*t+1.1),e.lShoulderX=.04+.02*n,e.rShoulderX=.04-.02*n,e.lShoulderZ=.09,e.rShoulderZ=-.09,e.lElbowX=-.16,e.rElbowX=-.16}function au(e,t,n){let r=n/Yl-Math.floor(n/Yl),i=.5-.5*Math.cos($l*r),a=1+.25*Math.sin($l*t),o=-(Math.PI/2+.05);e.lHipX=o,e.rHipX=o,e.lKneeX=-o,e.rKneeX=-o,e.lHipZ=.07,e.rHipZ=-.07,e.pelvisZ=-Kl.thigh,e.spineX=.1+.02*i,e.spineZ=.03*Math.sin($l*2*t),e.chestX=.1+.03*i*a,e.headX=.06+.17*i*i*a,e.headY=.1*Math.sin($l*t),e.headZ=.05*Math.sin($l*2*t+.6),e.lShoulderX=-.42,e.rShoulderX=-.42,e.lShoulderZ=.04,e.rShoulderZ=-.04,e.lElbowX=-.95,e.rElbowX=-.95-.06*i;let s=.5+.5*Math.cos($l*r);e.rAnkleX=-.34*s*s,e.lAnkleX=0}function ou(e,t){let n=Math.sin($l*t),r=tu(t,.1,.18,.3,.38)+tu(t,.6,.68,.8,.88);ru(e,.03*n,.03*n),e.lKneeX=.08+.05*n,e.rKneeX=.08-.05*n,e.lHipX=-e.lKneeX/2,e.rHipX=-e.rKneeX/2,e.spineX=.06+.03*r,e.chestX=.08+.05*r,e.headX=.1+.22*r,e.headY=.05*Math.sin($l*t+.8);let i=.08*r+.015*Math.sin($l*2*t);e.lShoulderX=-.78-i,e.rShoulderX=-.78-i,e.lShoulderZ=.02,e.rShoulderZ=-.02,e.lElbowX=-2,e.rElbowX=-2,e.lElbowZ=-.6,e.rElbowZ=.6}function su(e,t){let n=tu(t,.15,.32,.5,.68),r=Math.sin($l*t),i=-2-.02*r,a=2.4+.03*r;e.lHipX=i,e.rHipX=i,e.lKneeX=a,e.rKneeX=a,e.lHipZ=.16,e.rHipZ=-.16,e.lAnkleX=.45-(i+a),e.rAnkleX=e.lAnkleX,e.pelvisZ=-.2+.03*n,e.spineX=.35,e.chestX=.25+.08*n,e.headX=-.25+.06*Math.sin($l*t+2),e.headY=.16*Math.sin($l*t+Math.PI/2),e.headZ=.22*Math.sin($l*t),e.lShoulderX=-1.1,e.lShoulderZ=.1,e.lElbowX=-.9,e.lElbowZ=-.25,e.rShoulderX=-1.1-.75*n,e.rShoulderZ=-.1,e.rElbowX=-.9+.75*n,e.rElbowZ=.25*(1-n)}function cu(e,t){let n=tu(t,.02,.1,.14,.22),r=tu(t,.26,.36,.5,.58)+tu(t,.64,.74,.88,.97),i=tu(t,.28,.39,.5,.59)+tu(t,.66,.77,.88,.98),a=Math.sin($l*8*t),o=.06+.55*n;e.lKneeX=o,e.rKneeX=o,e.lHipX=-o/2,e.rHipX=-o/2,e.lAnkleX=-o/2+.55*r,e.rAnkleX=e.lAnkleX,e.pelvisZ=-.1*n,e.spineX=.02+.6*n-.06*r,e.chestX=.03+.4*n-.05*r,e.headX=.03+.15*n-.35*r,e.headY=.08*Math.sin($l*t),e.lShoulderX=.05-2.95*r-1.35*n,e.rShoulderX=.05-2.95*i-1.35*n,e.lShoulderZ=.08+.1*r,e.rShoulderZ=-.08-.1*i,e.lElbowX=-.15-.1*r*(1+a)-.15*n,e.rElbowX=-.15-.1*i*(1-a)-.15*n}function lu(e,t,n){let r=Object.prototype.hasOwnProperty.call(Xl,e)?e:`idle`,i=Xl[r],a=Number.isFinite(t)?t:0,o=a/i-Math.floor(a/i);for(let e=0;e<Ql.length;e++)n[Ql[e]]=0;return n.period=i,n.lAnkleX=NaN,n.rAnkleX=NaN,r===`nod-on-bench`?au(n,o,a-Math.floor(a/i)*i):r===`warm-hands`?ou(n,o):r===`crouch-look`?su(n,o):r===`hang-clothes`?cu(n,o):iu(n,o),Number.isNaN(n.lAnkleX)&&(n.lAnkleX=-(n.lHipX+n.lKneeX)),Number.isNaN(n.rAnkleX)&&(n.rAnkleX=-(n.rHipX+n.rKneeX)),n.pelvisY=Math.max(nu(n.lHipX,n.lHipZ+n.pelvisRoll,n.lKneeX,n.lAnkleX),nu(n.rHipX,n.rHipZ+n.pelvisRoll,n.rKneeX,n.rAnkleX)),n}var uu=`
uniform float uTime;
uniform float uShimmer;
varying vec3 vN;
varying vec3 vV;
varying float vShimmer;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vN = normalize(normalMatrix * normal);
  vV = normalize(-mv.xyz);
  vec4 w = modelMatrix * vec4(position, 1.0);
  vShimmer = 1.0 + uShimmer * sin(uTime * 7.3 + w.y * 23.0 + w.x * 11.0);
  gl_Position = projectionMatrix * mv;
}`,du=`
uniform vec3 uColor;
uniform float uOpacity;
uniform float uCore;
uniform float uRim;
varying vec3 vN;
varying vec3 vV;
varying float vShimmer;
void main() {
  float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.0);
  gl_FragColor = vec4(uColor * (uCore + uRim * f) * vShimmer, uOpacity);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function fu(e){return new Wt({uniforms:{uColor:{value:new V(e).multiplyScalar(Jl.gain)},uOpacity:{value:0},uCore:{value:Jl.core},uRim:{value:Jl.rim},uTime:{value:0},uShimmer:{value:Jl.shimmer}},vertexShader:uu,fragmentShader:du,transparent:!0,blending:2,depthWrite:!1,fog:!1})}function pu(e){let t=new W({color:new V(e),transparent:!0,opacity:0,blending:2,depthWrite:!1,fog:!1});if(typeof document<`u`){let e=document.createElement(`canvas`);e.width=e.height=128;let n=e.getContext(`2d`);if(n){let r=n.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,`rgba(255,255,255,1)`),r.addColorStop(.35,`rgba(255,255,255,0.45)`),r.addColorStop(1,`rgba(255,255,255,0)`),n.fillStyle=r,n.fillRect(0,0,128,128);let i=new Fe(e);i.colorSpace=T,t.map=i}}let n=new q(new lt(Jl.decalSize/2,32),t);return n.rotation.x=-Math.PI/2,n.position.y=.012,n.renderOrder=1,n.name=`floor-decal`,n}function mu(e,t,n,r,i){let o=new a;return o.name=e,o.position.set(n,r,i),t.add(o),o}function hu(e,t){return new Be(e,Math.max(.001,t-e*2),4,10)}function gu(e,t,n,r,i,a){let o=new q(hu(r,i+r*2),n);return o.name=e,a===`down`?o.position.y=-i/2:a===`up`?o.position.y=i/2:a===`fwd`?o.rotation.x=Math.PI/2:a===`side`&&(o.rotation.z=Math.PI/2),t.add(o),o}function _u(e){let t=Kl,n=ql,r=new z;r.name=`rig`;let i={};i.pelvis=mu(`pelvis`,r,0,t.ankle+t.shank+t.thigh,0),gu(`pelvis-mesh`,i.pelvis,e,n.pelvis,t.hipHalf*2-.02,`side`),i.spine=mu(`spine`,i.pelvis,0,0,0),gu(`spine-mesh`,i.spine,e,n.spine,t.spine,`up`),i.chest=mu(`chest`,i.spine,0,t.spine,0),gu(`chest-mesh`,i.chest,e,n.chest,t.chest-n.chest,`up`);let a=gu(`shoulders-mesh`,i.chest,e,n.shoulders,t.shoulderHalf*2,`side`);a.position.y=t.chest-t.shoulderDrop,i.head=mu(`neck`,i.chest,0,t.chest,0),gu(`neck-mesh`,i.head,e,n.neck,.07,`up`);let o=new q(new j(1,16,12),e);o.name=`head`,o.scale.set(t.headRx,t.headRy,t.headRz),o.position.y=t.headUp,i.head.add(o);for(let[r,a]of[[`l`,1],[`r`,-1]]){let o=mu(`${r}-shoulder`,i.chest,a*t.shoulderHalf,t.chest-t.shoulderDrop,0);gu(`${r}-upperarm`,o,e,n.upperArm,t.upperArm,`down`);let s=mu(`${r}-elbow`,o,0,-t.upperArm,0);gu(`${r}-forearm`,s,e,n.foreArm,t.foreArm,`down`);let c=gu(`hand-${r}`,s,e,n.hand,t.hand-n.hand,`down`);c.position.y=-t.foreArm-(t.hand-n.hand)/2;let l=mu(`${r}-hip`,i.pelvis,a*t.hipHalf,0,0);gu(`${r}-thigh`,l,e,n.thigh,t.thigh,`down`);let u=mu(`${r}-knee`,l,0,-t.thigh,0);gu(`${r}-shank`,u,e,n.shank,t.shank,`down`);let d=mu(`${r}-ankle`,u,0,-t.shank,0);gu(`foot-${r}`,d,e,n.foot,t.foot-n.foot*2,`fwd`).position.set(0,n.foot-t.ankle,(t.foot-n.foot*2)/2+.01),i[`${r}Shoulder`]=o,i[`${r}Elbow`]=s,i[`${r}Hip`]=l,i[`${r}Knee`]=u,i[`${r}Ankle`]=d}return{root:r,j:i}}function vu(e,t){e.pelvis.position.set(t.pelvisX,t.pelvisY,t.pelvisZ),e.pelvis.rotation.set(0,t.pelvisYaw,t.pelvisRoll),e.spine.rotation.set(t.spineX,0,t.spineZ),e.chest.rotation.set(t.chestX,t.chestY,0),e.head.rotation.set(t.headX,t.headY,t.headZ),e.lShoulder.rotation.set(t.lShoulderX,0,t.lShoulderZ),e.rShoulder.rotation.set(t.rShoulderX,0,t.rShoulderZ),e.lElbow.rotation.set(t.lElbowX,0,t.lElbowZ),e.rElbow.rotation.set(t.rElbowX,0,t.rElbowZ),e.lHip.rotation.set(t.lHipX,0,t.lHipZ),e.rHip.rotation.set(t.rHipX,0,t.rHipZ),e.lKnee.rotation.x=t.lKneeX,e.rKnee.rotation.x=t.rKneeX,e.lAnkle.rotation.x=t.lAnkleX,e.rAnkle.rotation.x=t.rAnkleX}var yu=[`thumb`,`index`,`middle`,`ring`,`pinky`,`finger`],bu=(e,t)=>t.some(t=>e.includes(t));function xu(e){let t=e.toLowerCase();if(t.includes(`left`))return`l`;if(t.includes(`right`))return`r`;let n=/^([lr])[_\-.\s:]/.exec(t)||/[_\-.\s:]([lr])$/.exec(t);return n?n[1]:(n=/^([LR])[A-Z]/.exec(e)||/^([lr])(shoulder|elbow|wrist|hip|knee|ankle|arm|forearm|hand|upleg|leg|foot|thigh|shin|collar|toe)/.exec(t),n?n[1].toLowerCase():``)}var Su={Shoulder:[e=>e.includes(`arm`)&&!e.includes(`forearm`)&&!e.includes(`lowerarm`),e=>e.includes(`shoulder`)],Elbow:[e=>e.includes(`forearm`)||e.includes(`lowerarm`)||e.includes(`elbow`)],Wrist:[e=>(e.includes(`hand`)||e.includes(`wrist`))&&!bu(e,yu)],Hip:[e=>e.includes(`upleg`)||e.includes(`upperleg`)||e.includes(`thigh`),e=>e.includes(`hip`)],Knee:[e=>e.includes(`knee`)||e.includes(`lowerleg`)||e.includes(`shin`)||e.includes(`calf`),e=>e.includes(`leg`)&&!e.includes(`upleg`)&&!e.includes(`upperleg`)],Ankle:[e=>(e.includes(`foot`)||e.includes(`ankle`))&&!e.includes(`toe`)],Toe:[e=>e.includes(`toe`)]},Cu=[`hips`,`chest`,`head`,`lShoulder`,`lElbow`,`lWrist`,`rShoulder`,`rElbow`,`rWrist`,`lHip`,`lKnee`,`lAnkle`,`rHip`,`rKnee`,`rAnkle`],wu=9;function Tu(e){let t={},n=[];for(let t of e){if(!t||typeof t.name!=`string`||!t.name)continue;let e=t.name.toLowerCase();e===`endsite`||e.endsWith(`_end`)||e.endsWith(`end`)||n.push({b:t,n:e,side:xu(t.name)})}for(let e of[`l`,`r`])for(let r of Object.keys(Su))for(let i of Su[r]){let a=n.find(t=>t.side===e&&i(t.n));if(a){t[e+r]=a.b;break}}let r=n.filter(e=>e.side===``),i=r.find(e=>e.n.includes(`hips`)||e.n.includes(`pelvis`))||r.find(e=>e.n.includes(`hip`));i&&(t.hips=i.b);let a=r.filter(e=>e.n.includes(`spine`)||e.n.includes(`chest`));a.length&&(t.chest=a[a.length-1].b);let o=r.find(e=>e.n.includes(`head`));o&&(t.head=o.b);let s=r.find(e=>e.n.includes(`neck`));s&&(t.neck=s.b);let c=0;for(let e of Cu)t[e]&&c++;return{map:t,count:c}}var Eu=new G(0,1,0),Du=new G,Ou=new G,ku=new G,Au=new G;function ju(e,t){let n=e.skeleton.bones,{map:r,count:i}=Tu(n);if(i<wu)return null;let o=n[0],s=o;o.parent||(s=new a,s.skeleton=e.skeleton,s.add(o));let c=new xt(s);c.clipAction(e.clip).play(),c.update(0),s.updateMatrixWorld(!0);let l=(e,t)=>r[e]?t.setFromMatrixPosition(r[e].matrixWorld):null,u=(e,t)=>l(e,Du)&&l(t,Ou)?Du.distanceTo(Ou):0,d=[u(`lHip`,`lKnee`)+u(`lKnee`,`lAnkle`),u(`rHip`,`rKnee`)+u(`rKnee`,`rAnkle`)].filter(e=>e>1e-6),f=d.length?d.reduce((e,t)=>e+t,0)/d.length:0,p=r.neck?`neck`:`head`,m=r.hips&&r.chest?u(`hips`,`chest`)+u(`chest`,p):u(`hips`,p),h=(f>0?Kl.thigh+Kl.shank:0)+(m>0?Kl.spine+Kl.chest:0),g=f+m;if(!(g>1e-6)||!Number.isFinite(g))return null;let _=h/g,v=new z;v.name=`mocap`;let y=[],b=(e,n,i,a,o=0)=>{if(!r[n]||!r[i])return;let s=new q(hu(a,1),t);s.name=e,v.add(s),y.push({mesh:s,a:n,b:i,radius:a,extend:o})},x=ql;b(`pelvis-mesh`,`lHip`,`rHip`,x.pelvis),b(`spine-mesh`,`hips`,`chest`,x.spine),b(`chest-mesh`,`chest`,p,x.chest),b(`shoulders-mesh`,`lShoulder`,`rShoulder`,x.shoulders);for(let e of[`l`,`r`])b(`${e}-upperarm`,`${e}Shoulder`,`${e}Elbow`,x.upperArm),b(`${e}-forearm`,`${e}Elbow`,`${e}Wrist`,x.foreArm,Kl.hand),b(`${e}-thigh`,`${e}Hip`,`${e}Knee`,x.thigh),b(`${e}-shank`,`${e}Knee`,`${e}Ankle`,x.shank),b(`foot-${e}`,`${e}Ankle`,`${e}Toe`,x.foot);let S=null;r.head&&(S=new q(new j(1,16,12),t),S.name=`head`,S.scale.set(Kl.headRx,Kl.headRy,Kl.headRz),v.add(S));let C=r.neck?`neck`:r.chest?`chest`:`hips`,w=r.hips||o,T=0,E=0,D=0,O=(e,t)=>(t.setFromMatrixPosition(r[e].matrixWorld),t.set((t.x-T)*_,(t.y-D)*_+Kl.ankle,(t.z-E)*_),t);function k(e){c.update(e),s.updateMatrixWorld(!0),Du.setFromMatrixPosition(w.matrixWorld),T=Du.x,E=Du.z;let t=1/0;r.lAnkle&&(t=Math.min(t,r.lAnkle.matrixWorld.elements[13])),r.rAnkle&&(t=Math.min(t,r.rAnkle.matrixWorld.elements[13])),Number.isFinite(t)||(t=Du.y-(Kl.thigh+Kl.shank)/_),D=t;for(let e=0;e<y.length;e++){let t=y[e];O(t.a,Du),O(t.b,Ou),ku.subVectors(Ou,Du);let n=ku.length();if(!(n>1e-5)||!Number.isFinite(n)){t.mesh.visible=!1;continue}t.mesh.visible=!0,ku.multiplyScalar(1/n);let r=n+t.extend;t.mesh.position.copy(Du).addScaledVector(ku,r/2),t.mesh.quaternion.setFromUnitVectors(Eu,ku),t.mesh.scale.set(1,r+t.radius*2,1)}if(S){O(`head`,Du),O(C,Ou),Au.subVectors(Du,Ou);let e=Au.length();e>1e-5&&Number.isFinite(e)&&(Au.multiplyScalar(1/e),S.position.copy(Du).addScaledVector(Au,Kl.headRy),S.quaternion.setFromUnitVectors(Eu,Au))}}return k(0),{root:v,update:k}}function Mu(e={}){let t=Object.prototype.hasOwnProperty.call(Xl,e.motion)?e.motion:`idle`,n=e.color??`#FFB370`,r=new z;r.name=`resident:${t}`,r.visible=!1;let i=fu(n),a=pu(n);r.add(a);let o=new z;o.name=`body`,r.add(o);let s=_u(i);o.add(s.root);let c=lu(t,0,{}),l=lu(t,0,{});vu(s.j,l);let u=null,d=0,f=!1,p=!1;function m(e){d=e;let t=1-(1-e)*(1-e)*(1-e);i.uniforms.uOpacity.value=Jl.opacity*e,a.material.opacity=Jl.decalOpacity*e,o.scale.setScalar(Jl.appearScaleFrom+(1-Jl.appearScaleFrom)*t)}return m(0),{group:r,get visible(){return r.visible},update(e,n){let r=Number.isFinite(e)?Math.min(Math.max(e,0),Jl.maxDt):0,a=Number.isFinite(n)?n:0;if(i.uniforms.uTime.value=a,f){let e=Math.min(1,d+r/Jl.appearSeconds);m(e),e>=1&&(f=!1)}if(u){u.update(r);return}lu(t,a,c);let o=p?1-Math.exp(-r*Jl.smoothing):1;p=!0;for(let e=0;e<Ql.length;e++){let t=Ql[e];l[t]+=(c[t]-l[t])*o}vu(s.j,l)},appear(){r.visible=!0,f=!0,m(0)},setClip(e){try{if(!e||!e.clip||!e.skeleton||!Array.isArray(e.skeleton.bones)||!e.skeleton.bones.length)return!1;let t=ju(e,i);return t?(u&&o.remove(u.root),u=t,s.root.visible=!1,o.add(u.root),!0):!1}catch{return!1}}}}var Nu=`modulepreload`,Pu=function(e,t){return new URL(e,t).href},Fu={},Iu={},Lu=function(e){return e.pathname.endsWith(`.css`)},Ru=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},zu=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Pu(t,n);let r=s(t),i=Lu(r);return Ru(Fu,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?Iu[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:Nu,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete Iu[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(Iu[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Bu={home:`violet`,corridor:`violet`,laundromat:`orange`,platform:`green`,konbini:`green`,rooftop:`orange`,unnamed:null},Vu={home:`wood`,corridor:`concrete`,laundromat:`tile`,platform:`tile`,konbini:`lino`,rooftop:`concrete`,unnamed:`concrete`},Hu={"bathroom-door":{zh:`浴室的门。里面只是浴室。`,en:`The bathroom door. Only a bathroom behind it.`},wardrobe:{zh:`衣柜。里面只有衣服。`,en:`The wardrobe. Only clothes inside.`},fridge:{zh:`冰箱在响。它还只是冰箱。`,en:`The fridge hums. It is still only a fridge.`},"balcony-door":{zh:`阳台门卡住了。`,en:`The balcony door is stuck.`}},Uu=`"Kaiti SC","STKaiti","KaiTi",serif`,Wu=new G(.3,-.3,-.7),Gu=new G;function Ku({world:e,player:t,hud:n,audio:r,v2:i,content:a}){let o=Object.fromEntries(a.places.map(e=>[e.id,e])),s=a.tuning,c=e.places.get(`home`),u={started:!1,held:null,granted:new Set,visited:new Set,hinted:new Set,touchedConsole:!1,seen:new Set,reading:null,readingToken:0,readingShownUntil:0,pendingLink:void 0,ended:!1,made:0,heating:!1},d=e.addDoorway({id:`front`,place:c,anchor:c.door,leafColor:`#4b3a33`}),f={};for(let t of e.places.values())t.id!==`home`&&(f[t.id]=e.addDoorway({id:`door:${t.id}`,place:t,anchor:t.door,leafless:!0}));let m={};for(let t of a.wishes){let n=c.extra.annex[t.annexVia],r=e.addDoorway({id:t.annexVia,place:c,anchor:n.anchor,leafColor:n.leafColor,frame:n.frame,swing:t.annexVia===`fridge`?1.9:-1.9});r.locked=!0,m[t.place]={doorway:r,seam:n.seam,via:t.annexVia}}let h=[],g=new W({visible:!1}),_=new l(.2,.2,.36,10),v=new wt(.8,.7,.8);function y(e,t,n,r){let i=new q(t===`wish`?v:_,g);i.position.set(r[0],r[1]+(t===`wish`?.3:.17),r[2]),e.group.add(i);let a={place:e,kind:t,index:n,pos:r,thing:null,hit:i};return i.userData.act={type:`spot`,spot:a},h.push(a),a}let b=c.extra.console.slots.map((e,t)=>y(c,`slot`,t,e.pos)),x=Object.fromEntries(Object.entries(c.extra.spots).map(([e,t],n)=>[e,y(c,`spot`,n,t)])),S={};for(let t of e.places.values())t.id!==`home`&&(S[t.id]=(t.thingSpots??[]).map((e,n)=>y(t,`spot`,n,e.pos)));let C=[];function w(e,t){let n=new z;n.add(t);let r=t.userData.size??new mt().setFromObject(t).getSize(new G),i=Math.max(r.w??r.x,r.h??r.y,r.d??r.z,.05),a={id:e.id,def:e,root:n,model:t,spot:null,placeId:null,affinity:e.affinity,fit:e.fit,handScale:Math.min(1,.2/i),nameZh:e.nameZh,nameEn:e.nameEn},o=r.w??r.x,s=r.h??r.y,c=r.d??r.z,l=new q(new wt(Math.max(o,.2),Math.max(s,.16),Math.max(c,.2)),g);return l.position.y=Math.max(s,.16)/2,n.add(l),n.userData.act={type:`thing`,thing:a},C.push(a),a}function T(t,n,r){let i=n?n.place:e.current;i.group.add(t.root),t.root.scale.setScalar(1),t.root.rotation.set(0,t.root.userData.yaw??0,0),n?(t.root.position.set(...n.pos),n.thing=t):t.root.position.copy(r),t.spot=n??null,t.placeId=i.id,u.held===t&&(u.held=null)}function E(t){t.spot&&(t.spot.thing=null),t.spot=null,t.placeId=null,e.handGroup.add(t.root),t.root.position.copy(Wu),t.root.rotation.set(.1,-.5,.05),t.root.scale.setScalar(t.handScale),u.held=t}for(let e of a.things){let t=w(e,Wl(e.id));t.root.userData.yaw=e.id===`umbrella`?Math.PI/2:C.length*1.7%6.28;let n=e.id===`keys`?b[0]:e.foundIn===`home`?x[e.id]:S[e.foundIn]?.[0];n?T(t,n):console.warn(`no spot for`,e.id)}let D={};for(let t of a.wishes){let n=e.places.get(t.place);if(!n?.wish)continue;let r=o[t.place],i=e=>ma(e?[{text:t.grantedLineZh,size:46,font:Uu,color:Y.n.ink}]:[{text:t.signZh,size:54,font:Uu,color:Y.n.ink},{text:t.signEn,size:22,color:Y.n.concrete}],{width:.9,height:.45,bg:e?Y[r.hue].glow:Y.n.paper,lit:!0,strength:e?1.05:1.15,border:Y[Bu[t.place]??`orange`].bright}),a=i(!1);a.position.set(...n.wish.signPos),a.rotation.y=n.wish.signRotY??0,n.group.add(a);let s=y(n,`wish`,0,n.wish.spot);a.userData.act={type:`spot`,spot:s};let c=Mu({motion:Zl[t.place]??`idle`,color:Y[Bu[t.place]??`violet`].glow});if(c.group.position.set(...n.resident?.pos??[0,0,0]),c.group.rotation.y=n.resident?.yaw??0,n.group.add(c.group),Zl[t.place]===`nod-on-bench`){let e=new q(new wt(.7,.44,.38),new Lt({color:Y.n.asphalt,roughness:.8}));e.position.set(0,.22,-.42),e.castShadow=!0;let t=new z;t.position.copy(c.group.position),t.rotation.y=c.group.rotation.y,t.add(e),n.group.add(t);let r=t.localToWorld(new G(0,0,-.42)).sub(n.group.position);n.colliders.push({minX:r.x-.4,maxX:r.x+.4,minZ:r.z-.4,maxZ:r.z+.4,enabled:!0})}D[t.place]={def:t,place:n,board:a,spot:s,resident:c,mk:i}}let O=()=>n.wishes(a.wishes.map(e=>({hue:o[e.place].hue,granted:u.granted.has(e.place)})));O();function k(e){if(u.hinted.has(e))return;let t=a.lines.hints.find(t=>t.id===e);t&&(u.hinted.add(e),n.say(t))}function A(e){let t=e.def;u.granted.add(t.place);let a=e.mk(!0);e.board.material.dispose(),e.board.material=a.material,e.resident.appear();let o=m[t.place];o.doorway.locked=!1,o.doorway.link=f[t.place],o.seam.visible=!0,r.sfx(`wish-granted`),setTimeout(()=>r.sfx(`annex`),2600),n.say([{zh:t.grantedLineZh,en:t.grantedLineEn},{zh:t.resident.lineZh,en:``}],{now:!0}),k(`annexed`),u.granted.size===1&&k(`microwave`),k(`postcard`),O(),i.live?i.searchMotions(t.resident.motionQuery).then(t=>j(e,t)).catch(()=>{}):i.note(`motion`,`${t.resident.motionQuery.slice(0,40)} · 本地动作 local`)}async function j(e,t){let n=t?.[0];if(!n||!/\.bvh/i.test(n.uri))return;let{BVHLoader:r}=await zu(async()=>{let{BVHLoader:e}=await import(`./BVHLoader-BwmTWtFs.js`);return{BVHLoader:e}},__vite__mapDeps([0,1]),import.meta.url);new r().load(n.url,t=>e.resident.setClip(t),void 0,()=>{})}function ee(e,t){if(u.granted.has(t.def.place))return;let n=dl(e,t.def);i.note(`rank`,`${e.nameZh} × ${t.def.signZh} = ${n.score.toFixed(2)}`),n.verdict===`granted`?A(t):(r.sfx(n.verdict===`near`?`wish-near`:`wish-far`),k(n.verdict===`near`?`wish-near`:`wish-far`))}let M=c.extra.transom,te=new V(Y.orange.mid).multiplyScalar(.5),ne=new V(Y.n.ink);function re(e,t){let n=c.extra.console.readingTex,r=n.image,i=r.getContext(`2d`);i.fillStyle=Y.n.ink,i.fillRect(0,0,r.width,r.height),i.fillStyle=t,i.textAlign=`center`,i.textBaseline=`middle`;let a=54;for(i.font=`600 ${a}px "PingFang SC","Noto Sans SC",sans-serif`;i.measureText(e).width>r.width-36&&a>22;)a-=3,i.font=`600 ${a}px "PingFang SC","Noto Sans SC",sans-serif`;i.fillText(e,r.width/2,r.height/2+2),i.fillStyle=Y.n.ink;for(let e=0;e<r.height;e+=4)i.fillRect(0,e,r.width,1.2);for(let e=0;e<r.width;e+=4)i.fillRect(e,0,1.2,r.height);n.needsUpdate=!0}function ie(t,n){let r=b.map(e=>e.thing).filter(Boolean),i=o[t.destination],a=i.hue;t.destination===`home`?(te.set(Y.orange.mid).multiplyScalar(.55),ne.set(Y.n.ink)):t.destination===`unnamed`?(te.set(Y.n.paper).multiplyScalar(.85),ne.set(Y.n.ink)):(te.set(Y[a].bright).multiplyScalar(1),ne.set(Y[Bu[t.destination]].bright).multiplyScalar(1.15)),M.light.color.set(t.destination===`unnamed`?Y.n.paper:Y[a].glow);let s=r.map(e=>e.nameZh).join(`＋`);re(r.length?`${s} → ${t.pair?t.pair.readingZh:i.nameZh}`:`· · ·`,t.destination===`unnamed`?Y.n.paper:Y[a].glow),u.hudReading={words:r.map(e=>({zh:e.nameZh})),dest:i,poem:t.pair?.readingZh,bars:t.ranked.slice(0,3).map((e,n)=>({nameZh:o[e.place].nameZh,score:e.score,hue:o[e.place].hue,top:n===0&&t.destination!==`unnamed`})),source:n},u.readingShownUntil=e.time+7}function ae(t){let n=t.destination===`home`?d:f[t.destination];if(t.destination===`unnamed`){let t=b.map(e=>e.thing).find(Boolean);t&&e.places.get(`unnamed`).extra.setThing(t.model,t.def.hue??`violet`)}d.link===n?u.pendingLink=void 0:(d.wantOpen=!1,u.pendingLink=n)}function N(){u.started&&(u.touchedConsole=!0);let t=b.map(e=>e.thing).filter(Boolean),s=++u.readingToken,l=ul(t,a);if(u.reading=l,ie(l,i.state.mode===`baked`?`V2Fun texts/rankings · 构建时烘焙的分数`:i.live?`V2Fun texts/rankings · 先猜，再确认…`:`本地估计 · 接上 V2Fun 后由 texts/rankings 实时确认`),ae(l),r.sfx(l.pair?`reading-secret`:`reading`,{hue:o[l.destination].hue}),l.empty?n.say(a.lines.emptyConsole,{now:!0}):l.pair?k(`secret-reading`):l.destination===`unnamed`?k(`unnamed`):l.nearTie&&k(`near-tie`),l.empty||k(`open-door`),!i.live){l.empty||i.note(`rank`,`${t.map(e=>e.nameZh).join(`＋`)} → ${o[l.destination].nameZh}`);return}if(l.empty)return;let d=`Things left by the front door: ${t.map(e=>e.def.caption).join(` `)}`;i.rank(d,ll.map(e=>o[e].describe)).then(t=>{if(s!==u.readingToken||e.current!==c)return;let n=t.filter(e=>e.index>=0).map(e=>({place:ll[e.index],score:e.score}));if(!n.length)return;let i={...l,ranked:n};!l.pair&&l.destination!==`unnamed`&&(i.destination=n[0].place);let a=i.destination!==l.destination;u.reading=i,ie(i,`V2Fun texts/rankings · ${a?`已更正`:`已确认`} live`),a?(ae(i),r.sfx(`reading`,{hue:o[i.destination].hue})):r.sfx(`reading-confirm`)}).catch(()=>ie(l,`V2Fun 未应答 · 用本地估计`))}let P=new cc,oe=e=>new Promise((t,n)=>P.load(e,e=>t(e.scene),void 0,n)),se=c.extra.microwave;se.door.userData.act={type:`microwave`};let ce=y(c,`spot`,99,se.out);function le(e){let t=se.displayTex.image,n=t.getContext(`2d`);n.fillStyle=Y.n.ink,n.fillRect(0,0,t.width,t.height),n.fillStyle=Y.green.glow,n.font=`600 84px ui-monospace,Menlo,monospace`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e,t.width/2,t.height/2+4),se.displayTex.needsUpdate=!0}async function ue(t){u.heating=!0,u.made++;let s=u.made,c=[`violet`,`green`,`orange`][s%3];r.sfx(`microwave-start`);let l=performance.now(),d=setInterval(()=>{let e=Math.floor((performance.now()-l)/1e3);le(`${String(Math.floor(e/60)).padStart(2,`0`)}:${String(e%60).padStart(2,`0`)}`)},500),f={id:`made-${s}`,nameZh:t.length>9?`${t.slice(0,8)}…`:t,nameEn:t,caption:t,keywords:[],custom:!0,hue:c},p=null,m=``;try{if(!i.live)throw Error(`offline`);n.say({zh:`微波炉在想这句话。`,en:`The microwave is thinking it over.`},{now:!0});let e=await i.generateImage(`${t}. A single everyday object, centred, whole object in frame, photoreal product shot on a plain neutral background, slightly worn, soft light with a hint of orange and violet.`,{background:`transparent`}),[r,s]=await Promise.all([i.imageTo3D(e.uri),i.caption(e.uri).catch(()=>({caption:t,keywords:[]}))]),c=await oe(r.url),l=new mt().setFromObject(c),u=l.getSize(new G),d=.26/Math.max(u.x,u.y,u.z,.001);c.scale.setScalar(d),c.position.set(-(l.min.x+u.x/2)*d,-l.min.y*d,-(l.min.z+u.z/2)*d),c.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),p=new z,p.add(c),f.caption=s.caption||t,f.keywords=s.keywords;let h=await i.rank(f.caption,ll.map(e=>o[e].describe)),g=h.every(e=>e.score>=0&&e.score<=1);f.affinity=Object.fromEntries(ll.map(e=>[e,.05])),h.forEach((e,t)=>{e.index>=0&&(f.affinity[ll[e.index]]=g?e.score:[.7,.5,.35,.22,.12][t]??.1)}),f.fit={};for(let e of a.wishes){let t=a.things.filter(t=>e.fit[t.id]>=e.threshold).slice(0,2),n=a.things.filter(t=>e.fit[t.id]<.3).slice(0,2),r=[f.caption,...t.map(e=>e.caption),...n.map(e=>e.caption)];try{let t=(await i.rank(e.query,r)).findIndex(e=>e.index===0);f.fit[e.place]=t>=0&&t<=1?e.threshold+.15:t===2?e.threshold-.05:.15}catch{f.fit[e.place]=.15}}m=`V2Fun`}catch(e){let n=fl(t,a);f.affinity=n.affinity,f.fit=n.fit,p=Gl(Y[c].bright),m=i.live?`V2Fun 未完成（${String(e.message).slice(0,40)}）· 用替身`:`离线 · 替身`,i.note(`generateImage`,`${t.slice(0,30)} · ${m}`),await new Promise(e=>setTimeout(e,Math.max(0,3800-(performance.now()-l))))}clearInterval(d),le(`03:47`),r.sfx(`microwave-ding`);let h=w(f,p);ce.thing?T(h,null,Gu.set(se.out[0]+.5,0,se.out[2]+.2).clone()):T(h,ce),e.current,n.say([{zh:`叮。「${f.nameZh}」`,en:m===`V2Fun`?`Ding. V2Fun says: ${f.caption.slice(0,70)}`:`Ding. (offline stand-in: its meaning is guessed from your words)`}],{now:!0}),u.heating=!1}async function de(){if(u.heating){n.say({zh:`它还在转。`,en:`It is still turning.`},{now:!0});return}document.exitPointerLock?.();let e=await n.microwave.ask({note:i.live?`V2Fun 实时生成，约需一两分钟`:`离线：会得到一件包着的替身，意思按字面猜`,suggestions:[`一只生锈的口琴`,`没寄出的信`,`a paper boat`,`半个西瓜`,`停了的手表`,`a red balloon`]});t.lock(),e&&ue(e)}function F(){let i=e.renderer.domElement,s=1200,l=Math.round(s*i.height/i.width),d=document.createElement(`canvas`);d.width=1268,d.height=l+34+150;let f=d.getContext(`2d`);f.fillStyle=Y.n.paper,f.fillRect(0,0,d.width,d.height),e.render(),f.drawImage(i,34,34,s,l);let p=o[e.current.id],m=b.map(e=>e.thing).filter(Boolean).map(e=>e.nameZh);f.fillStyle=Y.n.ink,f.textBaseline=`top`,f.font=`400 34px "Songti SC","Noto Serif SC",serif`;let h=e.current===c?`03:47，家。`:m.length?`我把 ${m.join(`＋`)} 留在玄关，门开向了${p.nameZh}。`:`门开向了${p.nameZh}。`;return f.fillText(h,34,l+34+22,940),f.font=`400 19px "PingFang SC",sans-serif`,f.fillStyle=Y.n.concrete,f.fillText(u.reading?.pair&&e.current.id===u.reading.destination?`「${u.reading.pair.readingZh}」 ${p.nameEn}`:p.nameEn,34,l+34+72,940),f.fillText(`${u.granted.size} / ${a.wishes.length} 个地方并进了家里`,34,l+34+102),f.textAlign=`right`,f.fillStyle=Y.n.ink,f.font=`400 30px "Songti SC",serif`,f.fillText(`察言观室`,1234,l+34+24),f.font=`500 13px ui-monospace,Menlo,monospace`,f.fillStyle=Y.n.concrete,f.fillText(`READ THE ROOM · made with V2Fun`,1234,l+34+68),[Y.orange.bright,Y.green.bright,Y.violet.bright].forEach((e,t)=>{f.fillStyle=e,f.fillRect(1102+t*44,l+34+98,44,5)}),r.sfx(`postcard`),document.exitPointerLock?.(),n.postcard.show(d.toDataURL(`image/png`),()=>t.lock()),d}let I=new p;I.far=s.reach;let fe=new K(0,0),pe=null;function me(){let t=[],n=e.current;for(let e of C)e.placeId===n.id&&t.push(e.root);for(let e of h)e.place===n&&!e.thing&&t.push(e.hit);D[n.id]&&!D[n.id].spot.thing&&t.push(D[n.id].board);for(let r of e.doorways)if(r.place===n)for(let e of r.handles)e.userData.act={type:`door`,doorway:r},t.push(e);return n===c&&t.push(se.door),t}function L(){I.setFromCamera(fe,e.camera);let t=I.intersectObjects(me(),!0);for(let e of t){let t=e.object;for(;t&&!t.userData.act;)t=t.parent;if(!t)continue;let n=t.userData.act;if((n.type!==`spot`||u.held)&&!(n.type===`door`&&n.doorway.leafless&&n.doorway.open>.5&&e.distance>1.6)&&!(n.type===`door`&&(n.doorway.leafless?n.doorway.link:n.doorway)?.wantOpen&&ve?.target?.walk&&ve.target.match(n)))return ye=t,n}return be()}let R=new G,he=new G,ge=new G,_e=e=>{for(;e&&!e.userData.act;)e=e.parent;return e?.userData.act??null},ve=null,ye=null;function be(){let e=null,n=null,r=1/0;for(let i of me()){let a=_e(i);if(!a||a.type===`spot`&&!u.held)continue;i.getWorldPosition(R);let o=R.x-t.position.x,c=R.z-t.position.z,l=Math.hypot(o,c);if(l>s.reach+.6)continue;let d=Math.atan2(-o,-c)-t.yaw;if(d=Math.abs(Math.atan2(Math.sin(d),Math.cos(d))),d>1.05&&l>.7)continue;let f=d+l*.35;(a.type!==`door`||!(a.doorway.leafless?a.doorway.link:a.doorway)?.wantOpen||ve?.target?.match?.(a)&&!ve.target.walk)&&(ve?.target?.match?.(a)&&(f-=.7),f<r&&(r=f,e=a,n=i))}return ye=n,e}function xe(t){he.copy(t).applyMatrix4(e.camera.matrixWorldInverse);let n=he.z>-.05;return he.copy(t).project(e.camera),{x:(he.x*.5+.5)*window.innerWidth,y:(-he.y*.5+.5)*window.innerHeight,on:!n&&Math.abs(he.x)<.9&&Math.abs(he.y)<.86}}let Se=e=>!!D[e]&&!u.granted.has(e),Ce=(e,t)=>dl(e,D[t].def).verdict===`granted`,we=e=>Math.hypot(e.root.position.x+c.origin.x-t.position.x,e.root.position.z+c.origin.z-t.position.z),Te=``,Ee=null;function De(e=null){let t=b.map(e=>e.thing).filter(Boolean),n=`${e?.id}|${t.map(e=>e.id)}|${u.granted.size}`;if(n===Te&&Ee&&(e||Ee.thing.placeId===`home`&&Ee.thing.spot?.kind!==`slot`))return Ee;let r=e?[e]:C.filter(e=>e.placeId===`home`&&e.spot?.kind!==`slot`).sort((e,t)=>we(e)-we(t)),i=e=>Se(ul(e,a).destination),o=null;if(t.length<b.length){let e=r.find(e=>i([...t,e]));e&&(o={thing:e,swapWith:null})}if(!o)for(let e of r){let n=t.find(n=>i(t.map(t=>t===n?e:t)));if(n){o={thing:e,swapWith:n};break}}return Te=n,Ee=o,o}let B=``,Oe=null;function H(e){let t=`${e}|${u.granted.size}`;return t===B&&Oe&&Oe.placeId===`home`?Oe:(B=t,Oe=C.filter(t=>t.placeId===`home`&&Ce(t,e)).sort((e,t)=>we(e)-we(t))[0]??null)}function ke(){let t=a.lines.goals,n=e.current,r=a.wishes.length,i=(e,t={},n=null)=>({zh:e.zh.replace(/\{(\w+)\}/g,(e,n)=>t[n]??``),en:e.en.replace(/\{(\w+)\}/g,(e,n)=>t[n]??``),target:n});if(u.granted.size>=r)return i(t.done);let s=o[u.reading?.destination],l={dest:s?.nameZh??`家`,destEn:s?.nameEn??`home`,thing:u.held?.nameZh,thingEn:u.held?.nameEn,n:r-u.granted.size},p=(e,t,n)=>({pos:new G(t.origin.x+t.door.position.x,1.2,t.origin.z+t.door.position.z),label:n,match:t=>t.type===`door`&&t.doorway===e}),m=e=>e&&{obj:e.root,label:e.nameZh,match:t=>t.type===`thing`&&t.thing===e},h=e=>D[e].def.signZh.replace(/^这里缺/,``);if(n!==c){let e={...p(f[n.id],n,`回家的门`),walk:!!f[n.id].link?.wantOpen},r=D[n.id];if(!r)return i(t[`no-wish`],l,e);if(u.granted.has(n.id))return i(t[`granted-here`],l,e);let a={obj:r.board,label:`发光的牌子`,match:e=>e.type===`spot`&&e.spot===r.spot||e.type===`thing`&&e.thing.spot===r.spot};return u.held?i(t.offer,l,a):u.seen.has(n.id)?i(t[`fetch-away`],{...l,wish:h(n.id)},e):i(t[`wish-read`],l,a)}let g=p(d,c,`大门`),_=b.find(e=>!e.thing),v=e=>({obj:e.hit,label:`玄关台`,match:e=>e.type===`spot`&&e.spot.kind===`slot`}),y=u.reading?.destination,x=()=>i(d.wantOpen?t.walk:t.open,l,{...g,walk:d.wantOpen});if(u.pendingLink!==void 0&&d.wantOpen)return i(t[`close-first`],l,g);if(u.held){if(Se(y))return u.seen.has(y)?Ce(u.held,y)?i(d.wantOpen?t[`carry-walk`]:t.carry,l,{...g,walk:d.wantOpen}):i(t.drop,{...l,wish:h(y)}):x();let e=De(u.held);return e?.swapWith?i(t.swap,{...l,other:e.swapWith.nameZh,otherEn:e.swapWith.nameEn},m(e.swapWith)):i(t[`to-console`],l,_?v(_):m(b[0].thing))}if(Se(y)){if(!u.seen.has(y))return x();let e=H(y);if(e)return i(t.fetch,{...l,place:o[y].nameZh,placeEn:o[y].nameEn,wish:h(y),thing:e.nameZh,thingEn:e.nameEn},m(e))}let S=De();return S?i(u.granted.size?t[`pick-next`]:t.pick,{...l,thing:S.thing.nameZh,thingEn:S.thing.nameEn},m(S.thing)):i(t.explore,l)}function Ae(e,r){let i=e?.target;if(!i||r&&i.match(r)){n.way(null);return}i.obj?i.obj.getWorldPosition(ge):ge.copy(i.pos);let a=ge.x-t.position.x,o=ge.z-t.position.z,s=Math.hypot(a,o),c=Math.atan2(-a,-o)-t.yaw;c=Math.atan2(Math.sin(c),Math.cos(c)),ge.y+=.35;let l=xe(ge);l.on&&Math.abs(c)<1?n.way({x:l.x,y:Math.max(90,l.y),label:i.label,dist:s}):n.way({side:c>0?`left`:`right`,label:i.label,dist:s})}function je(e){if(!e)return u.held?{key:`Q`,zh:`放在地上`,en:`put ${u.held.nameEn} down`}:null;if(e.type===`thing`&&u.held&&e.thing.spot?.kind===`wish`)return{zh:`放在这里 · ${u.held.nameZh}`,en:`offer it to this place`};if(e.type===`thing`)return u.held?{zh:`换成 ${e.thing.nameZh}`,en:`swap for ${e.thing.nameEn}`}:{zh:`拿起 ${e.thing.nameZh}`,en:e.thing.nameEn};if(e.type===`spot`)return{zh:`${e.spot.kind===`slot`?`留在玄关台上`:e.spot.kind===`wish`?`放在这里`:`放下`} · ${u.held.nameZh}`,en:e.spot.kind===`slot`?`leave it on the console`:e.spot.kind===`wish`?`offer it to this place`:`set it down`};if(e.type===`door`){let t=e.doorway;if(t.locked)return{zh:`看看`,en:`look`};let n=(t.leafless?t.link:t)?.wantOpen;return{zh:n?`关门`:`开门`,en:n?`close the door`:`open the door`}}return e.type===`microwave`?{zh:`微波炉 · 热一个念头`,en:`microwave: heat a thought into a thing`}:null}function U(e,t){r.sfx(`place`),t?.kind===`slot`&&N(),t?.kind===`wish`&&ee(e,D[t.place.id])}function Me(){if(!u.started||n.modal)return;let t=pe;if(t){if(t.type===`thing`){let n=t.thing,i=n.spot,a=n.root.position.clone(),o=u.held;E(n),r.sfx(`pick`),o?(T(o,i,a),U(o,i)):i?.kind===`slot`&&N(),e.current===c?o||k(`console`):k(`carry-through`)}else if(t.type===`spot`&&u.held){let e=u.held;T(e,t.spot),U(e,t.spot)}else if(t.type===`door`){let e=t.doorway;if(e.locked){n.say(Hu[e.id]??{zh:`打不开。`,en:`It will not open.`},{now:!0}),r.sfx(`wish-far`);return}let i=e.leafless?e.link:e;if(!i)return;i===d&&u.pendingLink!==void 0&&!i.wantOpen&&(d.link=u.pendingLink,u.pendingLink=void 0),i.wantOpen=!i.wantOpen,r.sfx(i.wantOpen?`door-open`:`door-close`)}else t.type===`microwave`&&de()}}function Ne(){if(!u.held||n.modal)return;let i=u.held,a=Gu.set(-Math.sin(t.yaw),0,-Math.cos(t.yaw)),o=e.current.origin,s=new G(t.position.x-o.x+a.x*.75,0,t.position.z-o.z+a.z*.75),c=e.current.bounds;c&&(s.x=Ge.clamp(s.x,c.minX+.2,c.maxX-.2),s.z=Ge.clamp(s.z,c.minZ+.2,c.maxZ-.2)),T(i,null,s),r.sfx(`place`)}t.onCross=(e,t)=>{t.leafless&&(t.link=e);let i=t.place.id;if(r.sfx(`cross`),r.setPlace(i,{immediate:!0}),!u.visited.has(i)){u.visited.add(i);let e=o[i];n.say({zh:e.arrivalLineZh,en:e.arrivalLineEn},{now:!0}),D[i]&&!u.granted.has(i)&&setTimeout(()=>k(`wish-sign`),5e3)}i===`home`&&u.granted.size===a.wishes.length&&!u.ended&&(u.ended=!0,setTimeout(()=>{n.say(a.lines.ending,{now:!0}),r.sfx(`wish-granted`)},1200))},t.onStep=()=>r.sfx(`step`,{surface:Vu[e.current.id]??`concrete`}),document.addEventListener(`keydown`,e=>{n.modal||e.repeat||u.started&&(/^(Arrow|Space)/.test(e.code)&&e.preventDefault(),e.code===`KeyE`||e.code===`Space`||e.code===`Enter`||e.code===`KeyF`?Me():e.code===`KeyQ`||e.code===`KeyG`?Ne():e.code===`KeyP`?F():e.code===`KeyM`&&r.setMuted(!r.muted))}),e.renderer.domElement.addEventListener(`mousedown`,e=>{u.started&&!n.modal&&e.button===0&&(t.mouseLook&&!t.locked?t.lock():Me())});let Pe={state:u,things:C,slots:b,frontDoor:d,placeDoor:f,annex:m,wishes:D,interact:Me,drop:Ne,postcard:F,onConsoleChanged:N,pickUp:E,setDown:T,heatThought:ue,get goal(){return ve},get target(){return pe},start(){u.started=!0,u.visited.add(`home`),t.place(c,c.spawn.x,c.spawn.z,c.spawn.yaw),r.start(),r.setPlace(`home`,{immediate:!0});let e=ul(b.map(e=>e.thing).filter(Boolean),a);u.reading=e,ie(e,i.state.mode===`baked`?`V2Fun texts/rankings · 构建时烘焙的分数`:i.live?`V2Fun texts/rankings`:`本地估计`),ae(e),d.link=u.pendingLink??d.link,u.pendingLink=void 0,u.readingShownUntil=0,n.say(a.lines.intro)},update(i){if(!u.started)return;let s=e.current;e.state={player:t.local,placeId:s.id},u.pendingLink!==void 0&&d.open<=.02&&(d.link=u.pendingLink,u.pendingLink=void 0);let l=1-Math.exp(-i*5),f=u.pendingLink===void 0?1:.85+.15*Math.sin(e.time*6.3);M.paneMat.color.lerp(Fe.copy(te).multiplyScalar(f),l),M.stripMat.color.lerp(ne,l);for(let e of b)e.hit.userData.pulse=1;u.held&&(u.held.root.position.y=Wu.y+Math.sin(t.bob)*.012,u.held.root.rotation.y+=i*.25);for(let t of C)(t.placeId===s.id||t===u.held)&&t.model.userData.update?.(i,e.time);for(let t of Object.values(D))(t.place===s||d.link?.place===t.place)&&t.resident.update(i,e.time);se.light.intensity+=((u.heating?3.2+Math.sin(e.time*9)*.3:.5)-se.light.intensity)*l,se.door.material.emissiveIntensity=u.heating?2.4:.6,r.setDoorOpen(s===c?d.open:0,d.link?.place.id),r.update(i);let p=D[s.id];if(p&&!u.seen.has(s.id)&&p.board.getWorldPosition(R).distanceTo(t.position)<3.4&&u.seen.add(s.id),n.modal){n.prompt(null),n.goal(null),n.way(null),n.aim(null);return}if(ve=ke(),ye=null,pe=L(),n.prompt(je(pe)),pe&&ye){ye.getWorldPosition(ge);let e=xe(ge);n.aim(e.on?e:null)}else n.aim(null);n.goal(ve,a.wishes.filter(e=>u.seen.has(e.place)).map(e=>({place:o[e.place].nameZh,wish:e.signZh.replace(/^这里缺/,``),granted:u.granted.has(e.place)}))),Ae(ve,pe);let m=s===c&&t.local.z>-.6;n.reading((m||e.time<u.readingShownUntil)&&s===c?u.hudReading:null)}},Fe=new V;return Pe}var qu=Object.assign({"./places/corridor.js":ba,"./places/home.js":Ua,"./places/konbini.js":Ka,"./places/laundromat.js":po,"./places/platform.js":xo,"./places/rooftop.js":Xo,"./places/unnamed.js":is}),Ju=[`home`,`corridor`,`laundromat`,`platform`,`konbini`,`rooftop`,`unnamed`],Yu=document.getElementById(`view`),Xu=new Ns(Yu);for(let e of Ju){let t=qu[`./places/${e}.js`];t?Xu.addPlace(t.build()):console.warn(`place missing: ${e}`)}var Zu=Bs(),Qu=Qs(),$u=nc({onLog:()=>Zu.v2($u.state.mode,$u.log)}),ed=new Ls(Xu,Yu,{walk:1.9,run:3.4,sensitivity:.0021}),td=Ku({world:Xu,player:ed,hud:Zu,audio:Qu,v2:$u,content:ss}),nd=!1;Yu.addEventListener(`mousedown`,()=>{nd=!0}),window.addEventListener(`mouseup`,()=>{nd=!1}),window.addEventListener(`mousemove`,e=>{nd&&!ed.locked&&td.state.started&&ed.look(e.movementX*1.5,e.movementY*1.5)}),await $u.init(),Zu.v2($u.state.mode,$u.log),Zu.title.show({live:`V2Fun 实时已连接 · live`,baked:`V2Fun 生成的内容已烘焙进本页 · baked`,local:`V2Fun 未连接：物件用程序化替身，门的解读用本地估计 · offline stand-ins`}[$u.state.mode]),Xu.setCurrent(`home`),ed.place(Xu.places.get(`home`),.9,-2.6,-2.2),Zu.title.onStart(e=>{td.state.started||(Zu.title.hide(),ed.mouseLook=!!e,td.start(),e&&ed.lock())});var rd=new Ue,id=!0,ad=[Math.min(window.devicePixelRatio,1.5),1.25,1].filter((e,t,n)=>t===0||e<n[0]),od=0,sd=0,cd=0,ld=0;function ud(e){if(!td.state.started||document.hidden||(ld+=e,cd++,ld<1.5))return;let t=ld/cd*1e3;ld=0,cd=0,t>90||(sd=t>22?sd+1:0,sd>=3&&od<ad.length-1&&(od++,sd=0,Xu.setPixelRatio(ad[od])))}function dd(){if(!id)return;let e=rd.getDelta(),t=Math.min(e,.05);ud(e),td.state.started&&!Zu.modal?ed.update(t):ed.syncCamera(),Xu.update(t),td.update(t),Xu.render(),requestAnimationFrame(dd)}requestAnimationFrame(dd),window.__rtr={world:Xu,player:ed,game:td,hud:Zu,v2:$u,audio:Qu,content:ss,go(e,t,n,r=0,i=0){let a=Xu.places.get(e);ed.place(a,t,n,r),ed.pitch=i,ed.syncCamera(),Qu.setPlace(e,{immediate:!0})},thing(e){return td.things.find(t=>t.id===e)},sentence(...e){for(let e of td.slots)if(e.thing){let t=e.thing;td.pickUp(t),td.state.held=null,t.root.removeFromParent(),t.limbo=!0}e.forEach((e,t)=>{let n=this.thing(e);n.spot&&(n.spot.thing=null),td.setDown(n,td.slots[t]),n.limbo=!1}),td.onConsoleChanged()},async shot(e){Xu.render();let t=Yu.toDataURL(`image/png`),n=await fetch(`/__evidence?name=${encodeURIComponent(e)}`,{method:`POST`,body:t});return n.ok?(await n.json()).file:`failed ${n.status}`},stop(){id=!1}};