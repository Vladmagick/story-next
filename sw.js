{\rtf1\ansi\ansicpg1251\cocoartf2867
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fnil\fcharset0 .AppleSystemUIFontMonospaced-Regular;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab560
\pard\pardeftab560\slleading20\pardirnatural\partightenfactor0

\f0\fs24 \cf0 const CACHE = "sn-cache-v1";\
const ASSETS = [\
  "./",\
  "./index.html",\
  "./manifest.json",\
  "./icon-192.png",\
  "./icon-512.png"\
];\
\
self.addEventListener("install", (e) => \{\
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)));\
  self.skipWaiting();\
\});\
\
self.addEventListener("activate", (e) => \{\
  e.waitUntil(\
    caches.keys().then((keys) =>\
      Promise.all(keys.map((k) => (k !== CACHE ? caches.delete(k) : null)))\
    )\
  );\
  self.clients.claim();\
\});\
\
self.addEventListener("fetch", (e) => \{\
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));\
\});}