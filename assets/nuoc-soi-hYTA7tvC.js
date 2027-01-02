import{S as n,U as e,t}from"./main-BhvKkspa.js";const i=(a,o,r=".030,.060,.058")=>new n({uniforms:{t:{value:t(a?"./ga-hn/troi-nhe.webp":"./ga-hn/troi.webp")},s:o,n:e.uHuong,c:e.uNang},vertexShader:"varying vec3 p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform sampler2D t;uniform float s;uniform vec3 n,c;varying vec3 p;
      vec2 g(vec2 q,vec2 d,float k,float v){return d*cos(dot(q,d)*k+s*v)*k;}
      void main(){vec2 q=p.xz;vec3 e=p-cameraPosition;float l=length(e);e/=l;float f=1./(1.+l*l*.006);vec2 a=(g(q,vec2(.83,.55),7.,1.9)+g(q,vec2(-.48,.88),11.,2.6)*.6+g(q,vec2(.2,-.98),17.,3.3)*.34+g(q,vec2(-.94,-.33),27.,4.1)*.16)*.0052*f;
      vec3 N=normalize(vec3(-a.x,1.,-a.y)),r=reflect(e,N);r.y=abs(r.y);float u=atan(r.z,r.x)/6.2831853+.5,w=(.5-asin(clamp(r.y,0.,1.))/3.14159265)/.53125;vec3 k=textureLod(t,vec2(u,min(w,.99)),1.).rgb;k=k*k*6.6;
      float F=.03+.97*pow(1.-max(dot(-e,N),0.),5.),h=max(dot(r,normalize(n)),0.);vec3 m=vec3(${r})*(1.+.5*a.x*6.);gl_FragColor=vec4(mix(m,k,F)+c*pow(h,420.)*1.6,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`});export{i as n};
