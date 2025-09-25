__d(function(g,r,i,a,m,e,d){Object.defineProperty(e,"__esModule",{value:!0});var n=r(d[0]);Object.keys(n).forEach(function(t){"default"!==t&&"__esModule"!==t&&(t in e&&e[t]===n[t]||Object.defineProperty(e,t,{enumerable:!0,get:function(){return n[t]}}))})},5585,[5589]);
__d(function(e,t,n,r,s,i,o){Object.defineProperty(i,"__esModule",{value:!0}),i._TestingHooks=i._FieldPath=i._EmptyAuthCredentialsProvider=i._EmptyAppCheckTokenProvider=i._DocumentKey=i._DatabaseId=i._ByteString=i._AutoId=i.WriteBatch=i.VectorValue=i.Transaction=i.Timestamp=i.SnapshotMetadata=i.QueryStartAtConstraint=i.QuerySnapshot=i.QueryOrderByConstraint=i.QueryLimitConstraint=i.QueryFieldFilterConstraint=i.QueryEndAtConstraint=i.QueryDocumentSnapshot=i.QueryConstraint=i.QueryCompositeFilterConstraint=i.Query=i.PersistentCacheIndexManager=i.LoadBundleTask=i.GeoPoint=i.FirestoreError=i.Firestore=i.FieldValue=i.FieldPath=i.DocumentSnapshot=i.DocumentReference=i.CollectionReference=i.CACHE_SIZE_UNLIMITED=i.Bytes=i.AggregateQuerySnapshot=i.AggregateField=i.AbstractUserDataWriter=void 0,i._cast=ie,i._debugAssert=function(e,t){e||T(57014,t)},i._internalAggregationQueryToProtoRunAggregationQueryRequest=function(e,t){const n=un(t,(e,t)=>new si(t,e.aggregateType,e._internalFieldPath)),r=id(ie(e.firestore,sd)),s=r._onlineComponents?.datastore.serializer;return void 0===s?null:Zi(s,Yr(e._query),n,!0).request}
/**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */,i._internalQueryToProtoQueryTarget=
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
function(e){const t=id(ie(e.firestore,sd)),n=t._onlineComponents?.datastore.serializer;return void 0===n?null:Xi(n,Jr(e._query)).ft},i._isBase64Available=
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
function(){return"undefined"!=typeof atob}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */,i._logWarn=_,i._validateIsNotUsedTogether=ee,i.addDoc=function(e,t){const n=ie(e.firestore,sd),r=Yh(e),s=cf(e.converter,t);return vf(n,[Ed(Td(e.firestore),"addDoc",r._key,s,null!==e.converter,{}).toMutation(r._key,Us.exists(!1))]).then(()=>r)},i.aggregateFieldEqual=function(e,t){return e instanceof ld&&t instanceof ld&&e.aggregateType===t.aggregateType&&e._internalFieldPath?.canonicalString()===t._internalFieldPath?.canonicalString()},i.aggregateQuerySnapshotEqual=function(e,t){return Xh(e.query,t.query)&&(0,l.deepEqual)(e.data(),t.data())}
/**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */,i.and=function(...e){return e.forEach(e=>of("and",e)),Jd._create("and",e)},i.arrayRemove=function(...e){return new Dd("arrayRemove",e)},i.arrayUnion=function(...e){return new Cd("arrayUnion",e)},i.average=function(e){return new ld("avg",Ld("average",e))},i.clearIndexedDbPersistence=function(e){if(e._initialized&&!e._terminated)throw new C(N.FAILED_PRECONDITION,"Persistence can only be cleared before a Firestore instance is initialized or after it is terminated.");const t=new D;return e._queue.enqueueAndForgetEvenWhileRestricted(async()=>{try{await(async function(e){if(!ke.v())return Promise.resolve();const t=e+hc;await ke.delete(t)})(gc(e._databaseId,e._persistenceKey)),t.resolve()}catch(e){t.reject(e)}}),t.promise},i.collection=function(e,t,...n){if(e=(0,l.getModularInstance)(e),Z("collection","path",t),e instanceof Qh){const r=H.fromString(t,...n);return ne(r),new Jh(e,null,r)}{if(!(e instanceof Hh||e instanceof Jh))throw new C(N.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=e._path.child(H.fromString(t,...n));return ne(r),new Jh(e.firestore,null,r)}},i.collectionGroup=function(e,t){if(e=ie(e,Qh),Z("collectionGroup","collection id",t),t.indexOf("/")>=0)throw new C(N.INVALID_ARGUMENT,`Invalid collection ID '${t}' passed to function collectionGroup(). Collection IDs must not contain '/'.`);return new Wh(e,null,(function(e){return new $r(H.emptyPath(),e)})(t))},i.connectFirestoreEmulator=jh,i.count=lf,i.deleteAllPersistentCacheIndexes=function(e){Uh(id(e._firestore)).then(e=>v("deleting all persistent cache indexes succeeded")).catch(e=>_("deleting all persistent cache indexes failed",e))},i.deleteDoc=function(e){return vf(ie(e.firestore,sd),[new Zs(e._key,Us.none())])},i.deleteField=
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
function(){return new Sd("deleteField")},i.disableNetwork=function(e){return Ch(id(e=ie(e,sd)))},i.disablePersistentCacheIndexAutoCreation=function(e){Pf(e,!1)},i.doc=Yh,i.documentId=function(){return new fd(j)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */,i.documentSnapshotFromJSON=function(e,t,n){if(ce(t,ff._jsonSchema)){if(t.bundle===hf)throw new C(N.INVALID_ARGUMENT,"The provided JSON object was created in a client environment, which is not supported.");const r=lu(e._databaseId),s=Oh(t.bundle,r),i=s.Wu(),o=new ml(s.getMetadata(),r);for(const e of i)o.Ga(e);const a=o.documents;if(1!==a.length)throw new C(N.INVALID_ARGUMENT,`Expected bundle data to contain 1 document, but it contains ${a.length} documents.`);const c=Ki(r,a[0].document),u=new X(H.fromString(t.bundleName));return new ff(e,new uf(e),u,c,new df(!1,!1),n||null)}},i.enableIndexedDbPersistence=function(e,t){_("enableIndexedDbPersistence() will be deprecated in the future, you can use `FirestoreSettings.cache` instead.");const n=e._freezeSettings();return ad(e,ch.provider,{build:e=>new oh(e,n.cacheSizeBytes,t?.forceOwnership)}),Promise.resolve()},i.enableMultiTabIndexedDbPersistence=async function(e){_("enableMultiTabIndexedDbPersistence() will be deprecated in the future, you can use `FirestoreSettings.cache` instead.");const t=e._freezeSettings();ad(e,ch.provider,{build:e=>new ah(e,t.cacheSizeBytes)})},i.enableNetwork=function(e){return Nh(id(e=ie(e,sd)))},i.enablePersistentCacheIndexAutoCreation=function(e){Pf(e,!0)},i.endAt=function(...e){return ef._create("endAt",e,!0)},i.endBefore=function(...e){return ef._create("endBefore",e,!1)},i.ensureFirestoreConfigured=id,i.executeWrite=vf,i.getAggregateFromServer=_f,i.getCountFromServer=function(e){return _f(e,{count:lf()})},i.getDoc=
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
function(e){e=ie(e,Hh);const t=ie(e.firestore,sd);return Ah(id(t),e._key).then(n=>If(t,e,n))},i.getDocFromCache=function(e){e=ie(e,Hh);const t=ie(e.firestore,sd),n=id(t),r=new yf(t);return Dh(n,e._key).then(n=>new ff(t,r,e._key,n,new df(null!==n&&n.hasLocalMutations,!0),e.converter))},i.getDocFromServer=function(e){e=ie(e,Hh);const t=ie(e.firestore,sd);return Ah(id(t),e._key,{source:"server"}).then(n=>If(t,e,n))},i.getDocs=function(e){e=ie(e,Wh);const t=ie(e.firestore,sd),n=id(t),r=new yf(t);return Qd(e._query),Mh(n,e._query).then(n=>new gf(t,r,e,n))},i.getDocsFromCache=function(e){e=ie(e,Wh);const t=ie(e.firestore,sd),n=id(t),r=new yf(t);return kh(n,e._query).then(n=>new gf(t,r,e,n))},i.getDocsFromServer=function(e){e=ie(e,Wh);const t=ie(e.firestore,sd),n=id(t),r=new yf(t);return Mh(n,e._query,{source:"server"}).then(n=>new gf(t,r,e,n))},i.getFirestore=function(e,t){const n="object"==typeof e?e:(0,a.getApp)(),r="string"==typeof e?e:t||Mn,s=(0,a._getProvider)(n,"firestore").getImmediate({identifier:r});if(!s._initialized){const e=(0,l.getDefaultEmulatorHostnameAndPort)("firestore");e&&jh(s,...e)}return s},i.getPersistentCacheIndexManager=function(e){e=ie(e,sd);const t=Of.get(e);if(t)return t;const n=id(e);if("persistent"!==n._uninitializedComponentsProvider?._offline.kind)return null;const r=new Vf(e);return Of.set(e,r),r},i.increment=function(e){return new Ad("increment",e)},i.initializeFirestore=function(e,t,n){n||(n=Mn);const r=(0,a._getProvider)(e,"firestore");if(r.isInitialized(n)){const e=r.getImmediate({identifier:n}),s=r.getOptions(n);if((0,l.deepEqual)(s,t))return e;throw new C(N.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(void 0!==t.cacheSizeBytes&&void 0!==t.localCache)throw new C(N.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(void 0!==t.cacheSizeBytes&&-1!==t.cacheSizeBytes&&t.cacheSizeBytes<Na)throw new C(N.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return t.host&&(0,l.isCloudWorkstation)(t.host)&&(0,l.pingServer)(t.host),r.initialize({options:t,instanceIdentifier:n})},i.limit=function(e){return oe("limit",e),Xd._create("limit",e,"F")},i.limitToLast=function(e){return oe("limitToLast",e),Xd._create("limitToLast",e,"L")},i.loadBundle=cd,i.memoryEagerGarbageCollector=function(){return new Ef},i.memoryLocalCache=function(e){return new bf(e)},i.memoryLruGarbageCollector=function(e){return new Sf(e?.cacheSizeBytes)},i.namedQuery=ud,i.onSnapshot=wf,i.onSnapshotResume=function(e,t,...n){const r=(0,l.getModularInstance)(e),s=(function(e){const t={bundle:"",bundleName:"",bundleSource:""},n=["bundle","bundleName","bundleSource"];for(const r of n){if(!(r in e)){t.error=`snapshotJson missing required field: ${r}`;break}const n=e[r];if("string"!=typeof n){t.error=`snapshotJson field '${r}' must be a string.`;break}if(0===n.length){t.error=`snapshotJson field '${r}' cannot be an empty string.`;break}"bundle"===r?t.bundle=n:"bundleName"===r?t.bundleName=n:"bundleSource"===r&&(t.bundleSource=n)}return t})(t);if(s.error)throw new C(N.INVALID_ARGUMENT,s.error);let i,o=0;if("object"!=typeof n[o]||nd(n[o])||(i=n[o++]),"QuerySnapshot"===s.bundleSource){let e=null;if("object"==typeof n[o]&&nd(n[o])){const t=n[o++];e={next:t.next,error:t.error,complete:t.complete}}else e={next:n[o++],error:n[o++],complete:n[o++]};return(function(e,t,n,r,s){let i,o=!1;return cd(e,t.bundle).then(()=>ud(e,t.bundleName)).then(e=>{e&&!o&&(s&&e.withConverter(s),i=wf(e,n||{},r))}).catch(e=>(r.error&&r.error(e),()=>{})),()=>{o||(o=!0,i&&i())}
/**
      * @license
      * Copyright 2022 Google LLC
      *
      * Licensed under the Apache License, Version 2.0 (the "License");
      * you may not use this file except in compliance with the License.
      * You may obtain a copy of the License at
      *
      *   http://www.apache.org/licenses/LICENSE-2.0
      *
      * Unless required by applicable law or agreed to in writing, software
      * distributed under the License is distributed on an "AS IS" BASIS,
      * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
      * See the License for the specific language governing permissions and
      * limitations under the License.
      */})(r,s,i,e,n[o])}if("DocumentSnapshot"===s.bundleSource){let e=null;if("object"==typeof n[o]&&nd(n[o])){const t=n[o++];e={next:t.next,error:t.error,complete:t.complete}}else e={next:n[o++],error:n[o++],complete:n[o++]};return(function(e,t,n,r,s){let i,o=!1;return cd(e,t.bundle).then(()=>{if(!o){const o=new Hh(e,s||null,X.fromPath(t.bundleName));i=wf(o,n||{},r)}}).catch(e=>(r.error&&r.error(e),()=>{})),()=>{o||(o=!0,i&&i())}})(r,s,i,e,n[o])}throw new C(N.INVALID_ARGUMENT,`unsupported bundle source: ${s.bundleSource}`)},i.onSnapshotsInSync=function(e,t){return Fh(id(e=ie(e,sd)),nd(t)?t:{next:t})},i.or=function(...e){return e.forEach(e=>of("or",e)),Jd._create("or",e)},i.orderBy=function(e,t="asc"){const n=t,r=Kd("orderBy",e);return Yd._create(r,n)},i.persistentLocalCache=function(e){return new Tf(e)},i.persistentMultipleTabManager=function(){return new Nf}
/**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */,i.persistentSingleTabManager=Cf,i.query=function(e,t,...n){let r=[];t instanceof jd&&r.push(t),r=r.concat(n),(function(e){const t=e.filter(e=>e instanceof Jd).length,n=e.filter(e=>e instanceof Hd).length;if(t>1||t>0&&n>0)throw new C(N.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")}
/**
    * @license
    * Copyright 2020 Google LLC
    *
    * Licensed under the Apache License, Version 2.0 (the "License");
    * you may not use this file except in compliance with the License.
    * You may obtain a copy of the License at
    *
    *   http://www.apache.org/licenses/LICENSE-2.0
    *
    * Unless required by applicable law or agreed to in writing, software
    * distributed under the License is distributed on an "AS IS" BASIS,
    * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    * See the License for the specific language governing permissions and
    * limitations under the License.
    */)(r);for(const t of r)e=t._apply(e);return e},i.queryEqual=Xh,i.querySnapshotFromJSON=function(e,t,n){if(ce(t,gf._jsonSchema)){if(t.bundle===hf)throw new C(N.INVALID_ARGUMENT,"The provided JSON object was created in a client environment, which is not supported.");const r=lu(e._databaseId),s=Oh(t.bundle,r),i=s.Wu(),o=new ml(s.getMetadata(),r);for(const e of i)o.Ga(e);if(1!==o.queries.length)throw new C(N.INVALID_ARGUMENT,`Snapshot data expected 1 query but found ${o.queries.length} queries.`);const a=bo(o.queries[0].bundledQuery),c=o.documents;let u=new Xu;c.map(e=>{const t=Ki(r,e.document);u=u.add(t)});const l=el.fromInitialDocuments(a,u,vs(),!1,!1),h=new Wh(e,n||null,a);return new gf(e,new uf(e),h,l)}},i.refEqual=function(e,t){return e=(0,l.getModularInstance)(e),t=(0,l.getModularInstance)(t),(e instanceof Hh||e instanceof Jh)&&(t instanceof Hh||t instanceof Jh)&&e.firestore===t.firestore&&e.path===t.path&&e.converter===t.converter},i.runTransaction=function(e,t,n){e=ie(e,sd);const r={...Df,...n};return(function(e){if(e.maxAttempts<1)throw new C(N.INVALID_ARGUMENT,"Max attempts must be at least 1")})(r),(function(e,t,n){const r=new D;return e.asyncQueue.enqueueAndForget(async()=>{const s=await Sh(e);new mh(e.asyncQueue,s,n,t,r).ju()}),r.promise})(id(e),n=>t(new Rf(e,n)),r)},i.serverTimestamp=function(){return new Nd("serverTimestamp")},i.setDoc=function(e,t,n){e=ie(e,Hh);const r=ie(e.firestore,sd),s=cf(e.converter,t,n);return vf(r,[Ed(Td(r),"setDoc",e._key,s,null!==e.converter,n).toMutation(e._key,Us.none())])},i.setIndexConfiguration=
/**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
function(e,t){const n=id(e=ie(e,sd));if(!n._uninitializedComponentsProvider||"memory"===n._uninitializedComponentsProvider._offline.kind)return _("Cannot enable indexes when persistence is disabled"),Promise.resolve();const r=(function(e){const t="string"==typeof e?(function(e){try{return JSON.parse(e)}catch(e){throw new C(N.INVALID_ARGUMENT,"Failed to parse JSON: "+e?.message)}})(e):e,n=[];if(Array.isArray(t.indexes))for(const e of t.indexes){const t=Ff(e,"collectionGroup"),r=[];if(Array.isArray(e.fields))for(const t of e.fields){const e=Ud("setIndexConfiguration",Ff(t,"fieldPath"));"CONTAINS"===t.arrayConfig?r.push(new we(e,2)):"ASCENDING"===t.order?r.push(new we(e,0)):"DESCENDING"===t.order&&r.push(new we(e,1))}n.push(new me(me.UNKNOWN_ID,t,r,Ie.empty()))}return n})(t);return Lh(n,r)},i.setLogLevel=function(e){y.setLogLevel(e)},i.snapshotEqual=function(e,t){return e instanceof ff&&t instanceof ff?e._firestore===t._firestore&&e._key.isEqual(t._key)&&(null===e._document?null===t._document:e._document.isEqual(t._document))&&e._converter===t._converter:e instanceof gf&&t instanceof gf&&e._firestore===t._firestore&&Xh(e.query,t.query)&&e.metadata.isEqual(t.metadata)&&e._snapshot.isEqual(t._snapshot)},i.startAfter=function(...e){return Zd._create("startAfter",e,!1)},i.startAt=function(...e){return Zd._create("startAt",e,!0)},i.sum=
/**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
function(e){return new ld("sum",Ld("sum",e))},i.terminate=function(e){return(0,a._removeServiceInstance)(e.app,"firestore",e._databaseId.database),e._delete()},i.updateDoc=function(e,t,n,...r){e=ie(e,Hh);const s=ie(e.firestore,sd),i=Td(s);let o;return o="string"==typeof(t=(0,l.getModularInstance)(t))||t instanceof fd?Md(i,"updateDoc",e._key,t,n,r):kd(i,"updateDoc",e._key,t),vf(s,[o.toMutation(e._key,Us.exists(!0))])},i.vector=function(e){return new pd(e)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */,i.waitForPendingWrites=function(e){return(function(e){const t=new D;return e.asyncQueue.enqueueAndForget(async()=>Vl(await Eh(e),t)),t.promise})(id(e=ie(e,sd)))},i.where=function(e,t,n){const r=t,s=Kd("where",e);return Hd._create(s,r,n)},i.writeBatch=function(e){return id(e=ie(e,sd)),new Af(e,t=>vf(e,t))};var a=t(o[0]),c=t(o[1]),u=t(o[2]),l=t(o[3]),h=t(o[4]),d=t(o[5]);const f="@firebase/firestore",m="4.9.2";
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class g{constructor(e){this.uid=e}isAuthenticated(){return null!=this.uid}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}g.UNAUTHENTICATED=new g(null),g.GOOGLE_CREDENTIALS=new g("google-credentials-uid"),g.FIRST_PARTY=new g("first-party-uid"),g.MOCK_USER=new g("mock-user");
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
let p="12.3.0";
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const y=new u.Logger("@firebase/firestore");function w(){return y.logLevel}function v(e,...t){if(y.logLevel<=u.LogLevel.DEBUG){const n=t.map(b);y.debug(`Firestore (${p}): ${e}`,...n)}}function I(e,...t){if(y.logLevel<=u.LogLevel.ERROR){const n=t.map(b);y.error(`Firestore (${p}): ${e}`,...n)}}function _(e,...t){if(y.logLevel<=u.LogLevel.WARN){const n=t.map(b);y.warn(`Firestore (${p}): ${e}`,...n)}}function b(e){if("string"==typeof e)return e;try{
/**
      * @license
      * Copyright 2020 Google LLC
      *
      * Licensed under the Apache License, Version 2.0 (the "License");
      * you may not use this file except in compliance with the License.
      * You may obtain a copy of the License at
      *
      *   http://www.apache.org/licenses/LICENSE-2.0
      *
      * Unless required by applicable law or agreed to in writing, software
      * distributed under the License is distributed on an "AS IS" BASIS,
      * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
      * See the License for the specific language governing permissions and
      * limitations under the License.
      */
return(function(e){return JSON.stringify(e)})(e)}catch(t){return e}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function T(e,t,n){let r="Unexpected state";"string"==typeof t?r=t:n=t,E(e,r,n)}function E(e,t,n){let r=`FIRESTORE (${p}) INTERNAL ASSERTION FAILED: ${t} (ID: ${e.toString(16)})`;if(void 0!==n)try{r+=" CONTEXT: "+JSON.stringify(n)}catch(e){r+=" CONTEXT: "+n}throw I(r),new Error(r)}function S(e,t,n,r){let s="Unexpected state";"string"==typeof n?s=n:r=n,e||E(t,s,r)}function x(e,t){return e}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const N={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class C extends l.FirebaseError{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */i.FirestoreError=C;class D{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class A{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class k{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(g.UNAUTHENTICATED))}shutdown(){}}i._EmptyAuthCredentialsProvider=k;class M{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable(()=>t(this.token.user))}shutdown(){this.changeListener=null}}class R{constructor(e){this.t=e,this.currentUser=g.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){S(void 0===this.o,42304);let n=this.i;const r=e=>this.i!==n?(n=this.i,t(e)):Promise.resolve();let s=new D;this.o=()=>{this.i++,this.currentUser=this.u(),s.resolve(),s=new D,e.enqueueRetryable(()=>r(this.currentUser))};const i=()=>{const t=s;e.enqueueRetryable(async()=>{await t.promise,await r(this.currentUser)})},o=e=>{v("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=e,this.o&&(this.auth.addAuthTokenListener(this.o),i())};this.t.onInit(e=>o(e)),setTimeout(()=>{if(!this.auth){const e=this.t.getImmediate({optional:!0});e?o(e):(v("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new D)}},0),i()}getToken(){const e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(t=>this.i!==e?(v("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):t?(S("string"==typeof t.accessToken,31837,{l:t}),new A(t.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return S(null===e||"string"==typeof e,2055,{h:e}),new g(e)}}class F{constructor(e,t,n){this.P=e,this.T=t,this.I=n,this.type="FirstParty",this.user=g.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class V{constructor(e,t,n){this.P=e,this.T=t,this.I=n}getToken(){return Promise.resolve(new F(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable(()=>t(g.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class P{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class O{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,(0,a._isFirebaseServerApp)(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){S(void 0===this.o,3512);const n=e=>{null!=e.error&&v("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${e.error.message}`);const n=e.token!==this.m;return this.m=e.token,v("FirebaseAppCheckTokenProvider",`Received ${n?"new":"existing"} token.`),n?t(e.token):Promise.resolve()};this.o=t=>{e.enqueueRetryable(()=>n(t))};const r=e=>{v("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=e,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit(e=>r(e)),setTimeout(()=>{if(!this.appCheck){const e=this.V.getImmediate({optional:!0});e?r(e):v("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.p)return Promise.resolve(new P(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(e=>e?(S("string"==typeof e.token,44558,{tokenResult:e}),this.m=e.token,new P(e.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}function L(e){const t="undefined"!=typeof self&&(self.crypto||self.msCrypto),n=new Uint8Array(e);if(t&&"function"==typeof t.getRandomValues)t.getRandomValues(n);else for(let t=0;t<e;t++)n[t]=Math.floor(256*Math.random());return n}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
i._EmptyAppCheckTokenProvider=class{getToken(){return Promise.resolve(new P(""))}invalidateToken(){}start(e,t){}shutdown(){}};class q{static newId(){const e=62*Math.floor(4.129032258064516);let t="";for(;t.length<20;){const n=L(40);for(let r=0;r<n.length;++r)t.length<20&&n[r]<e&&(t+="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".charAt(n[r]%62))}return t}}function U(e,t){return e<t?-1:e>t?1:0}function B(e,t){const n=Math.min(e.length,t.length);for(let r=0;r<n;r++){const n=e.charAt(r),s=t.charAt(r);if(n!==s)return $(n)===$(s)?U(n,s):$(n)?1:-1}return U(e.length,t.length)}i._AutoId=q;const z=55296,G=57343;function $(e){const t=e.charCodeAt(0);return t>=z&&t<=G}function K(e,t,n){return e.length===t.length&&e.every((e,r)=>n(e,t[r]))}function Q(e){return e+"\0"}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const j="__name__";class W{constructor(e,t,n){void 0===t?t=0:t>e.length&&T(637,{offset:t,range:e.length}),void 0===n?n=e.length-t:n>e.length-t&&T(1746,{length:n,range:e.length-t}),this.segments=e,this.offset=t,this.len=n}get length(){return this.len}isEqual(e){return 0===W.comparator(this,e)}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof W?e.forEach(e=>{t.push(e)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=void 0===e?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return 0===this.length}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,n=this.limit();t<n;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const n=Math.min(e.length,t.length);for(let r=0;r<n;r++){const n=W.compareSegments(e.get(r),t.get(r));if(0!==n)return n}return U(e.length,t.length)}static compareSegments(e,t){const n=W.isNumericId(e),r=W.isNumericId(t);return n&&!r?-1:!n&&r?1:n&&r?W.extractNumericId(e).compare(W.extractNumericId(t)):B(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return h.Integer.fromString(e.substring(4,e.length-2))}}class H extends W{construct(e,t,n){return new H(e,t,n)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const n of e){if(n.indexOf("//")>=0)throw new C(N.INVALID_ARGUMENT,`Invalid segment (${n}). Paths must not contain // in them.`);t.push(...n.split("/").filter(e=>e.length>0))}return new H(t)}static emptyPath(){return new H([])}}const J=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class Y extends W{construct(e,t,n){return new Y(e,t,n)}static isValidIdentifier(e){return J.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Y.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return 1===this.length&&this.get(0)===j}static keyField(){return new Y([j])}static fromServerFormat(e){const t=[];let n="",r=0;const s=()=>{if(0===n.length)throw new C(N.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(n),n=""};let i=!1;for(;r<e.length;){const t=e[r];if("\\"===t){if(r+1===e.length)throw new C(N.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const t=e[r+1];if("\\"!==t&&"."!==t&&"`"!==t)throw new C(N.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);n+=t,r+=2}else"`"===t?(i=!i,r++):"."!==t||i?(n+=t,r++):(s(),r++)}if(s(),i)throw new C(N.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new Y(t)}static emptyPath(){return new Y([])}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */i._FieldPath=Y;class X{constructor(e){this.path=e}static fromPath(e){return new X(H.fromString(e))}static fromName(e){return new X(H.fromString(e).popFirst(5))}static empty(){return new X(H.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return null!==e&&0===H.comparator(this.path,e.path)}toString(){return this.path.toString()}static comparator(e,t){return H.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new X(new H(e.slice()))}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Z(e,t,n){if(!n)throw new C(N.INVALID_ARGUMENT,`Function ${e}() cannot be called with an empty ${t}.`)}function ee(e,t,n,r){if(!0===t&&!0===r)throw new C(N.INVALID_ARGUMENT,`${e} and ${n} cannot be used together.`)}function te(e){if(!X.isDocumentKey(e))throw new C(N.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${e} has ${e.length}.`)}function ne(e){if(X.isDocumentKey(e))throw new C(N.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${e} has ${e.length}.`)}function re(e){return"object"==typeof e&&null!==e&&(Object.getPrototypeOf(e)===Object.prototype||null===Object.getPrototypeOf(e))}function se(e){if(void 0===e)return"undefined";if(null===e)return"null";if("string"==typeof e)return e.length>20&&(e=`${e.substring(0,20)}...`),JSON.stringify(e);if("number"==typeof e||"boolean"==typeof e)return""+e;if("object"==typeof e){if(e instanceof Array)return"an array";{const t=(function(e){return e.constructor?e.constructor.name:null})(e);return t?`a custom ${t} object`:"an object"}}return"function"==typeof e?"a function":T(12329,{type:typeof e})}function ie(e,t){if("_delegate"in e&&(e=e._delegate),!(e instanceof t)){if(t.name===e.constructor.name)throw new C(N.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const n=se(e);throw new C(N.INVALID_ARGUMENT,`Expected type '${t.name}', but it was: ${n}`)}}return e}function oe(e,t){if(t<=0)throw new C(N.INVALID_ARGUMENT,`Function ${e}() requires a positive number, but it was: ${t}.`)}
/**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function ae(e,t){const n={typeString:e};return t&&(n.value=t),n}function ce(e,t){if(!re(e))throw new C(N.INVALID_ARGUMENT,"JSON must be an object");let n;for(const r in t)if(t[r]){const s=t[r].typeString,i="value"in t[r]?{value:t[r].value}:void 0;if(!(r in e)){n=`JSON missing required field: '${r}'`;break}const o=e[r];if(s&&typeof o!==s){n=`JSON field '${r}' must be a ${s}.`;break}if(void 0!==i&&o!==i.value){n=`Expected '${r}' field to equal '${i.value}'`;break}}if(n)throw new C(N.INVALID_ARGUMENT,n);return!0}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */i._DocumentKey=X;const ue=-62135596800,le=1e6;class he{static now(){return he.fromMillis(Date.now())}static fromDate(e){return he.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),n=Math.floor((e-1e3*t)*le);return new he(t,n)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new C(N.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new C(N.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<ue)throw new C(N.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new C(N.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/le}_compareTo(e){return this.seconds===e.seconds?U(this.nanoseconds,e.nanoseconds):U(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:he._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(ce(e,he._jsonSchema))return new he(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-ue;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}i.Timestamp=he,he._jsonSchemaVersion="firestore/timestamp/1.0",he._jsonSchema={type:ae("string",he._jsonSchemaVersion),seconds:ae("number"),nanoseconds:ae("number")};
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
class de{static fromTimestamp(e){return new de(e)}static min(){return new de(new he(0,0))}static max(){return new de(new he(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}
/**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const fe=-1;class me{constructor(e,t,n,r){this.indexId=e,this.collectionGroup=t,this.fields=n,this.indexState=r}}function ge(e){return e.fields.find(e=>2===e.kind)}function pe(e){return e.fields.filter(e=>2!==e.kind)}function ye(e,t){let n=U(e.collectionGroup,t.collectionGroup);if(0!==n)return n;for(let r=0;r<Math.min(e.fields.length,t.fields.length);++r)if(n=ve(e.fields[r],t.fields[r]),0!==n)return n;return U(e.fields.length,t.fields.length)}me.UNKNOWN_ID=-1;class we{constructor(e,t){this.fieldPath=e,this.kind=t}}function ve(e,t){const n=Y.comparator(e.fieldPath,t.fieldPath);return 0!==n?n:U(e.kind,t.kind)}class Ie{constructor(e,t){this.sequenceNumber=e,this.offset=t}static empty(){return new Ie(0,Te.min())}}function _e(e,t){const n=e.toTimestamp().seconds,r=e.toTimestamp().nanoseconds+1,s=de.fromTimestamp(1e9===r?new he(n+1,0):new he(n,r));return new Te(s,X.empty(),t)}function be(e){return new Te(e.readTime,e.key,fe)}class Te{constructor(e,t,n){this.readTime=e,this.documentKey=t,this.largestBatchId=n}static min(){return new Te(de.min(),X.empty(),fe)}static max(){return new Te(de.max(),X.empty(),fe)}}function Ee(e,t){let n=e.readTime.compareTo(t.readTime);return 0!==n?n:(n=X.comparator(e.documentKey,t.documentKey),0!==n?n:U(e.largestBatchId,t.largestBatchId)
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */)}const Se="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class xe{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function Ne(e){if(e.code!==N.FAILED_PRECONDITION||e.message!==Se)throw e;v("LocalStore","Unexpectedly lost primary lease")}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Ce{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(e=>{this.isDone=!0,this.result=e,this.nextCallback&&this.nextCallback(e)},e=>{this.isDone=!0,this.error=e,this.catchCallback&&this.catchCallback(e)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&T(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new Ce((n,r)=>{this.nextCallback=t=>{this.wrapSuccess(e,t).next(n,r)},this.catchCallback=e=>{this.wrapFailure(t,e).next(n,r)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{const t=e();return t instanceof Ce?t:Ce.resolve(t)}catch(e){return Ce.reject(e)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):Ce.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):Ce.reject(t)}static resolve(e){return new Ce((t,n)=>{t(e)})}static reject(e){return new Ce((t,n)=>{n(e)})}static waitFor(e){return new Ce((t,n)=>{let r=0,s=0,i=!1;e.forEach(e=>{++r,e.next(()=>{++s,i&&s===r&&t()},e=>n(e))}),i=!0,s===r&&t()})}static or(e){let t=Ce.resolve(!1);for(const n of e)t=t.next(e=>e?Ce.resolve(e):n());return t}static forEach(e,t){const n=[];return e.forEach((e,r)=>{n.push(t.call(this,e,r))}),this.waitFor(n)}static mapArray(e,t){return new Ce((n,r)=>{const s=e.length,i=new Array(s);let o=0;for(let a=0;a<s;a++){const c=a;t(e[c]).next(e=>{i[c]=e,++o,o===s&&n(i)},e=>r(e))}})}static doWhile(e,t){return new Ce((n,r)=>{const s=()=>{!0===e()?t().next(()=>{s()},r):n()};s()})}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const De="SimpleDb";class Ae{static open(e,t,n,r){try{return new Ae(t,e.transaction(r,n))}catch(e){throw new Fe(t,e)}}constructor(e,t){this.action=e,this.transaction=t,this.aborted=!1,this.S=new D,this.transaction.oncomplete=()=>{this.S.resolve()},this.transaction.onabort=()=>{t.error?this.S.reject(new Fe(e,t.error)):this.S.resolve()},this.transaction.onerror=t=>{const n=qe(t.target.error);this.S.reject(new Fe(e,n))}}get D(){return this.S.promise}abort(e){e&&this.S.reject(e),this.aborted||(v(De,"Aborting transaction:",e?e.message:"Client-initiated abort"),this.aborted=!0,this.transaction.abort())}C(){const e=this.transaction;this.aborted||"function"!=typeof e.commit||e.commit()}store(e){const t=this.transaction.objectStore(e);return new Pe(t)}}class ke{static delete(e){return v(De,"Removing database:",e),Oe((0,l.getGlobal)().indexedDB.deleteDatabase(e)).toPromise()}static v(){if(!(0,l.isIndexedDBAvailable)())return!1;if(ke.F())return!0;const e=(0,l.getUA)(),t=ke.M(e),n=0<t&&t<10,r=Me(e),s=0<r&&r<4.5;return!(e.indexOf("MSIE ")>0||e.indexOf("Trident/")>0||e.indexOf("Edge/")>0||n||s)}static F(){return"undefined"!=typeof process&&"YES"===process.__PRIVATE_env?.__PRIVATE_USE_MOCK_PERSISTENCE}static O(e,t){return e.store(t)}static M(e){const t=e.match(/i(?:phone|pad|pod) os ([\d_]+)/i),n=t?t[1].split("_").slice(0,2).join("."):"-1";return Number(n)}constructor(e,t,n){this.name=e,this.version=t,this.N=n,this.B=null,12.2===ke.M((0,l.getUA)())&&I("Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.")}async L(e){return this.db||(v(De,"Opening database:",this.name),this.db=await new Promise((t,n)=>{const r=indexedDB.open(this.name,this.version);r.onsuccess=e=>{const n=e.target.result;t(n)},r.onblocked=()=>{n(new Fe(e,"Cannot upgrade IndexedDB schema while another tab is open. Close all tabs that access Firestore and reload this page to proceed."))},r.onerror=t=>{const r=t.target.error;"VersionError"===r.name?n(new C(N.FAILED_PRECONDITION,"A newer version of the Firestore SDK was previously used and so the persisted data is not compatible with the version of the SDK you are now using. The SDK will operate with persistence disabled. If you need persistence, please re-upgrade to a newer version of the SDK or else clear the persisted IndexedDB data for your app to start fresh.")):"InvalidStateError"===r.name?n(new C(N.FAILED_PRECONDITION,"Unable to open an IndexedDB connection. This could be due to running in a private browsing session on a browser whose private browsing sessions do not support IndexedDB: "+r)):n(new Fe(e,r))},r.onupgradeneeded=e=>{v(De,'Database "'+this.name+'" requires upgrade from version:',e.oldVersion);const t=e.target.result;this.N.k(t,r.transaction,e.oldVersion,this.version).next(()=>{v(De,"Database upgrade to version "+this.version+" complete")})}})),this.q&&(this.db.onversionchange=e=>this.q(e)),this.db}$(e){this.q=e,this.db&&(this.db.onversionchange=t=>e(t))}async runTransaction(e,t,n,r){const s="readonly"===t;let i=0;for(;;){++i;try{this.db=await this.L(e);const t=Ae.open(this.db,e,s?"readonly":"readwrite",n),i=r(t).next(e=>(t.C(),e)).catch(e=>(t.abort(e),Ce.reject(e))).toPromise();return i.catch(()=>{}),await t.D,i}catch(e){const t=e,n="FirebaseError"!==t.name&&i<3;if(v(De,"Transaction failed with error:",t.message,"Retrying:",n),this.close(),!n)return Promise.reject(t)}}}close(){this.db&&this.db.close(),this.db=void 0}}function Me(e){const t=e.match(/Android ([\d.]+)/i),n=t?t[1].split(".").slice(0,2).join("."):"-1";return Number(n)}class Re{constructor(e){this.U=e,this.K=!1,this.W=null}get isDone(){return this.K}get G(){return this.W}set cursor(e){this.U=e}done(){this.K=!0}j(e){this.W=e}delete(){return Oe(this.U.delete())}}class Fe extends C{constructor(e,t){super(N.UNAVAILABLE,`IndexedDB transaction '${e}' failed: ${t}`),this.name="IndexedDbTransactionError"}}function Ve(e){return"IndexedDbTransactionError"===e.name}class Pe{constructor(e){this.store=e}put(e,t){let n;return void 0!==t?(v(De,"PUT",this.store.name,e,t),n=this.store.put(t,e)):(v(De,"PUT",this.store.name,"<auto-key>",e),n=this.store.put(e)),Oe(n)}add(e){return v(De,"ADD",this.store.name,e,e),Oe(this.store.add(e))}get(e){return Oe(this.store.get(e)).next(t=>(void 0===t&&(t=null),v(De,"GET",this.store.name,e,t),t))}delete(e){return v(De,"DELETE",this.store.name,e),Oe(this.store.delete(e))}count(){return v(De,"COUNT",this.store.name),Oe(this.store.count())}J(e,t){const n=this.options(e,t),r=n.index?this.store.index(n.index):this.store;if("function"==typeof r.getAll){const e=r.getAll(n.range);return new Ce((t,n)=>{e.onerror=e=>{n(e.target.error)},e.onsuccess=e=>{t(e.target.result)}})}{const e=this.cursor(n),t=[];return this.H(e,(e,n)=>{t.push(n)}).next(()=>t)}}Y(e,t){const n=this.store.getAll(e,null===t?void 0:t);return new Ce((e,t)=>{n.onerror=e=>{t(e.target.error)},n.onsuccess=t=>{e(t.target.result)}})}Z(e,t){v(De,"DELETE ALL",this.store.name);const n=this.options(e,t);n.X=!1;const r=this.cursor(n);return this.H(r,(e,t,n)=>n.delete())}ee(e,t){let n;t?n=e:(n={},t=e);const r=this.cursor(n);return this.H(r,t)}te(e){const t=this.cursor({});return new Ce((n,r)=>{t.onerror=e=>{const t=qe(e.target.error);r(t)},t.onsuccess=t=>{const r=t.target.result;r?e(r.primaryKey,r.value).next(e=>{e?r.continue():n()}):n()}})}H(e,t){const n=[];return new Ce((r,s)=>{e.onerror=e=>{s(e.target.error)},e.onsuccess=e=>{const s=e.target.result;if(!s)return void r();const i=new Re(s),o=t(s.primaryKey,s.value,i);if(o instanceof Ce){const e=o.catch(e=>(i.done(),Ce.reject(e)));n.push(e)}i.isDone?r():null===i.G?s.continue():s.continue(i.G)}}).next(()=>Ce.waitFor(n))}options(e,t){let n;return void 0!==e&&("string"==typeof e?n=e:t=e),{index:n,range:t}}cursor(e){let t="next";if(e.reverse&&(t="prev"),e.index){const n=this.store.index(e.index);return e.X?n.openKeyCursor(e.range,t):n.openCursor(e.range,t)}return this.store.openCursor(e.range,t)}}function Oe(e){return new Ce((t,n)=>{e.onsuccess=e=>{const n=e.target.result;t(n)},e.onerror=e=>{const t=qe(e.target.error);n(t)}})}let Le=!1;function qe(e){const t=ke.M((0,l.getUA)());if(t>=12.2&&t<13){const t="An internal error was encountered in the Indexed Database server";if(e.message.indexOf(t)>=0){const e=new C("internal",`IOS_INDEXEDDB_BUG1: IndexedDb has thrown '${t}'. This is likely due to an unavoidable bug in iOS. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.`);return Le||(Le=!0,setTimeout(()=>{throw e},0)),e}}return e}const Ue="IndexBackfiller";class Be{constructor(e,t){this.asyncQueue=e,this.ne=t,this.task=null}start(){this.re(15e3)}stop(){this.task&&(this.task.cancel(),this.task=null)}get started(){return null!==this.task}re(e){v(Ue,`Scheduled in ${e}ms`),this.task=this.asyncQueue.enqueueAfterDelay("index_backfill",e,async()=>{this.task=null;try{const e=await this.ne.ie();v(Ue,`Documents written: ${e}`)}catch(e){Ve(e)?v(Ue,"Ignoring IndexedDB error during index backfill: ",e):await Ne(e)}await this.re(6e4)})}}class ze{constructor(e,t){this.localStore=e,this.persistence=t}async ie(e=50){return this.persistence.runTransaction("Backfill Indexes","readwrite-primary",t=>this.se(t,e))}se(e,t){const n=new Set;let r=t,s=!0;return Ce.doWhile(()=>!0===s&&r>0,()=>this.localStore.indexManager.getNextCollectionGroupToUpdate(e).next(t=>{if(null!==t&&!n.has(t))return v(Ue,`Processing collection: ${t}`),this.oe(e,t,r).next(e=>{r-=e,n.add(t)});s=!1})).next(()=>t-r)}oe(e,t,n){return this.localStore.indexManager.getMinOffsetFromCollectionGroup(e,t).next(r=>this.localStore.localDocuments.getNextDocuments(e,t,r,n).next(n=>{const s=n.changes;return this.localStore.indexManager.updateIndexEntries(e,s).next(()=>this._e(r,n)).next(n=>(v(Ue,`Updating offset: ${n}`),this.localStore.indexManager.updateCollectionGroup(e,t,n))).next(()=>s.size)}))}_e(e,t){let n=e;return t.changes.forEach((e,t)=>{const r=be(t);Ee(r,n)>0&&(n=r)}),new Te(n.readTime,n.documentKey,Math.max(t.batchId,e.largestBatchId))}}
/**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Ge{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=e=>this.ae(e),this.ue=e=>t.writeSequenceNumber(e))}ae(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ue&&this.ue(e),e}}Ge.ce=-1;
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
const $e=-1;function Ke(e){return null==e}function Qe(e){return 0===e&&1/e==-1/0}function je(e){return"number"==typeof e&&Number.isInteger(e)&&!Qe(e)&&e<=Number.MAX_SAFE_INTEGER&&e>=Number.MIN_SAFE_INTEGER}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const We="\x01";function He(e){let t="";for(let n=0;n<e.length;n++)t.length>0&&(t=Ye(t)),t=Je(e.get(n),t);return Ye(t)}function Je(e,t){let n=t;const r=e.length;for(let t=0;t<r;t++){const r=e.charAt(t);switch(r){case"\0":n+="\x01\x10";break;case We:n+="\x01\x11";break;default:n+=r}}return n}function Ye(e){return e+We+"\x01"}function Xe(e){const t=e.length;if(S(t>=2,64408,{path:e}),2===t)return S(e.charAt(0)===We&&"\x01"===e.charAt(1),56145,{path:e}),H.emptyPath();const n=t-2,r=[];let s="";for(let i=0;i<t;){const t=e.indexOf(We,i);switch((t<0||t>n)&&T(50515,{path:e}),e.charAt(t+1)){case"\x01":const n=e.substring(i,t);let o;0===s.length?o=n:(s+=n,o=s,s=""),r.push(o);break;case"\x10":s+=e.substring(i,t),s+="\0";break;case"\x11":s+=e.substring(i,t+1);break;default:T(61167,{path:e})}i=t+2}return new H(r)}
/**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const Ze="remoteDocuments",et="owner",tt="owner",nt="mutationQueues",rt="mutations",st="batchId",it="userMutationsIndex",ot=["userId","batchId"];
/**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function at(e,t){return[e,He(t)]}function ct(e,t,n){return[e,He(t),n]}const ut={},lt="documentMutations",ht="remoteDocumentsV14",dt=["prefixPath","collectionGroup","readTime","documentId"],ft="documentKeyIndex",mt=["prefixPath","collectionGroup","documentId"],gt="collectionGroupIndex",pt=["collectionGroup","readTime","prefixPath","documentId"],yt="remoteDocumentGlobal",wt="remoteDocumentGlobalKey",vt="targets",It="queryTargetsIndex",_t=["canonicalId","targetId"],bt="targetDocuments",Tt=["targetId","path"],Et="documentTargetsIndex",St=["path","targetId"],xt="targetGlobalKey",Nt="targetGlobal",Ct="collectionParents",Dt=["collectionId","parent"],At="clientMetadata",kt="bundles",Mt="namedQueries",Rt="indexConfiguration",Ft="collectionGroupIndex",Vt="indexState",Pt=["indexId","uid"],Ot="sequenceNumberIndex",Lt=["uid","sequenceNumber"],qt="indexEntries",Ut=["indexId","uid","arrayValue","directionalValue","orderedDocumentKey","documentKey"],Bt="documentKeyIndex",zt=["indexId","uid","orderedDocumentKey"],Gt="documentOverlays",$t=["userId","collectionPath","documentId"],Kt="collectionPathOverlayIndex",Qt=["userId","collectionPath","largestBatchId"],jt="collectionGroupOverlayIndex",Wt=["userId","collectionGroup","largestBatchId"],Ht="globals",Jt=[nt,rt,lt,Ze,vt,et,Nt,bt,At,yt,Ct,kt,Mt],Yt=[...Jt,Gt],Xt=[nt,rt,lt,ht,vt,et,Nt,bt,At,yt,Ct,kt,Mt,Gt],Zt=Xt,en=[...Zt,Rt,Vt,qt],tn=en,nn=[...en,Ht],rn=nn;
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class sn extends xe{constructor(e,t){super(),this.le=e,this.currentSequenceNumber=t}}function on(e,t){const n=x(e);return ke.O(n.le,t)}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function an(e){let t=0;for(const n in e)Object.prototype.hasOwnProperty.call(e,n)&&t++;return t}function cn(e,t){for(const n in e)Object.prototype.hasOwnProperty.call(e,n)&&t(n,e[n])}function un(e,t){const n=[];for(const r in e)Object.prototype.hasOwnProperty.call(e,r)&&n.push(t(e[r],r,e));return n}function ln(e){for(const t in e)if(Object.prototype.hasOwnProperty.call(e,t))return!1;return!0}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class hn{constructor(e,t){this.comparator=e,this.root=t||fn.EMPTY}insert(e,t){return new hn(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,fn.BLACK,null,null))}remove(e){return new hn(this.comparator,this.root.remove(e,this.comparator).copy(null,null,fn.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){const n=this.comparator(e,t.key);if(0===n)return t.value;n<0?t=t.left:n>0&&(t=t.right)}return null}indexOf(e){let t=0,n=this.root;for(;!n.isEmpty();){const r=this.comparator(e,n.key);if(0===r)return t+n.left.size;r<0?n=n.left:(t+=n.left.size+1,n=n.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,n)=>(e(t,n),!1))}toString(){const e=[];return this.inorderTraversal((t,n)=>(e.push(`${t}:${n}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new dn(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new dn(this.root,e,this.comparator,!1)}getReverseIterator(){return new dn(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new dn(this.root,e,this.comparator,!0)}}class dn{constructor(e,t,n,r){this.isReverse=r,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=t?n(e.key,t):1,t&&r&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(0===s){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(0===this.nodeStack.length)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class fn{constructor(e,t,n,r,s){this.key=e,this.value=t,this.color=null!=n?n:fn.RED,this.left=null!=r?r:fn.EMPTY,this.right=null!=s?s:fn.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,n,r,s){return new fn(null!=e?e:this.key,null!=t?t:this.value,null!=n?n:this.color,null!=r?r:this.left,null!=s?s:this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,n){let r=this;const s=n(e,r.key);return r=s<0?r.copy(null,null,null,r.left.insert(e,t,n),null):0===s?r.copy(null,t,null,null,null):r.copy(null,null,null,null,r.right.insert(e,t,n)),r.fixUp()}removeMin(){if(this.left.isEmpty())return fn.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let n,r=this;if(t(e,r.key)<0)r.left.isEmpty()||r.left.isRed()||r.left.left.isRed()||(r=r.moveRedLeft()),r=r.copy(null,null,null,r.left.remove(e,t),null);else{if(r.left.isRed()&&(r=r.rotateRight()),r.right.isEmpty()||r.right.isRed()||r.right.left.isRed()||(r=r.moveRedRight()),0===t(e,r.key)){if(r.right.isEmpty())return fn.EMPTY;n=r.right.min(),r=r.copy(n.key,n.value,null,null,r.right.removeMin())}r=r.copy(null,null,null,null,r.right.remove(e,t))}return r.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,fn.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,fn.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw T(43730,{key:this.key,value:this.value});if(this.right.isRed())throw T(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw T(27949);return e+(this.isRed()?0:1)}}fn.EMPTY=null,fn.RED=!0,fn.BLACK=!1,fn.EMPTY=new class{constructor(){this.size=0}get key(){throw T(57766)}get value(){throw T(16141)}get color(){throw T(16727)}get left(){throw T(29726)}get right(){throw T(36894)}copy(e,t,n,r,s){return this}insert(e,t,n){return new fn(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
class mn{constructor(e){this.comparator=e,this.data=new hn(this.comparator)}has(e){return null!==this.data.get(e)}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,n)=>(e(t),!1))}forEachInRange(e,t){const n=this.data.getIteratorFrom(e[0]);for(;n.hasNext();){const r=n.getNext();if(this.comparator(r.key,e[1])>=0)return;t(r.key)}}forEachWhile(e,t){let n;for(n=void 0!==t?this.data.getIteratorFrom(t):this.data.getIterator();n.hasNext();)if(!e(n.getNext().key))return}firstAfterOrEqual(e){const t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new gn(this.data.getIterator())}getIteratorFrom(e){return new gn(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(e=>{t=t.add(e)}),t}isEqual(e){if(!(e instanceof mn))return!1;if(this.size!==e.size)return!1;const t=this.data.getIterator(),n=e.data.getIterator();for(;t.hasNext();){const e=t.getNext().key,r=n.getNext().key;if(0!==this.comparator(e,r))return!1}return!0}toArray(){const e=[];return this.forEach(t=>{e.push(t)}),e}toString(){const e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){const t=new mn(this.comparator);return t.data=e,t}}class gn{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}function pn(e){return e.hasNext()?e.getNext():void 0}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class yn{constructor(e){this.fields=e,e.sort(Y.comparator)}static empty(){return new yn([])}unionWith(e){let t=new mn(Y.comparator);for(const e of this.fields)t=t.add(e);for(const n of e)t=t.add(n);return new yn(t.toArray())}covers(e){for(const t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return K(this.fields,e.fields,(e,t)=>e.isEqual(t))}}
/**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class wn extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}class vn{constructor(e){this.binaryString=e}static fromBase64String(e){const t=(function(e){try{return atob(e)}catch(e){throw"undefined"!=typeof DOMException&&e instanceof DOMException?new wn("Invalid base64 string: "+e):e}})(e);return new vn(t)}static fromUint8Array(e){const t=(function(e){let t="";for(let n=0;n<e.length;++n)t+=String.fromCharCode(e[n]);return t})(e);return new vn(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return e=this.binaryString,btoa(e);var e}toUint8Array(){return(function(e){const t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}
/**
      * @license
      * Copyright 2020 Google LLC
      *
      * Licensed under the Apache License, Version 2.0 (the "License");
      * you may not use this file except in compliance with the License.
      * You may obtain a copy of the License at
      *
      *   http://www.apache.org/licenses/LICENSE-2.0
      *
      * Unless required by applicable law or agreed to in writing, software
      * distributed under the License is distributed on an "AS IS" BASIS,
      * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
      * See the License for the specific language governing permissions and
      * limitations under the License.
      */)(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return U(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}i._ByteString=vn,vn.EMPTY_BYTE_STRING=new vn("");const In=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function _n(e){if(S(!!e,39018),"string"==typeof e){let t=0;const n=In.exec(e);if(S(!!n,46558,{timestamp:e}),n[1]){let e=n[1];e=(e+"000000000").substr(0,9),t=Number(e)}const r=new Date(e);return{seconds:Math.floor(r.getTime()/1e3),nanos:t}}return{seconds:bn(e.seconds),nanos:bn(e.nanos)}}function bn(e){return"number"==typeof e?e:"string"==typeof e?Number(e):0}function Tn(e){return"string"==typeof e?vn.fromBase64String(e):vn.fromUint8Array(e)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const En="server_timestamp",Sn="__type__",xn="__previous_value__",Nn="__local_write_time__";function Cn(e){const t=(e?.mapValue?.fields||{})[Sn]?.stringValue;return t===En}function Dn(e){const t=e.mapValue.fields[xn];return Cn(t)?Dn(t):t}function An(e){const t=_n(e.mapValue.fields[Nn].timestampValue);return new he(t.seconds,t.nanos)}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class kn{constructor(e,t,n,r,s,i,o,a,c,u){this.databaseId=e,this.appId=t,this.persistenceKey=n,this.host=r,this.ssl=s,this.forceLongPolling=i,this.autoDetectLongPolling=o,this.longPollingOptions=a,this.useFetchStreams=c,this.isUsingEmulator=u}}const Mn="(default)";class Rn{constructor(e,t){this.projectId=e,this.database=t||Mn}static empty(){return new Rn("","")}get isDefaultDatabase(){return this.database===Mn}isEqual(e){return e instanceof Rn&&e.projectId===this.projectId&&e.database===this.database}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */i._DatabaseId=Rn;const Fn="__type__",Vn="__max__",Pn={mapValue:{fields:{__type__:{stringValue:Vn}}}},On="__vector__",Ln="value",qn={nullValue:"NULL_VALUE"};function Un(e){return"nullValue"in e?0:"booleanValue"in e?1:"integerValue"in e||"doubleValue"in e?2:"timestampValue"in e?3:"stringValue"in e?5:"bytesValue"in e?6:"referenceValue"in e?7:"geoPointValue"in e?8:"arrayValue"in e?9:"mapValue"in e?Cn(e)?4:rr(e)?9007199254740991:tr(e)?10:11:T(28295,{value:e})}function Bn(e,t){if(e===t)return!0;const n=Un(e);if(n!==Un(t))return!1;switch(n){case 0:case 9007199254740991:return!0;case 1:return e.booleanValue===t.booleanValue;case 4:return An(e).isEqual(An(t));case 3:return(function(e,t){if("string"==typeof e.timestampValue&&"string"==typeof t.timestampValue&&e.timestampValue.length===t.timestampValue.length)return e.timestampValue===t.timestampValue;const n=_n(e.timestampValue),r=_n(t.timestampValue);return n.seconds===r.seconds&&n.nanos===r.nanos})(e,t);case 5:return e.stringValue===t.stringValue;case 6:return(function(e,t){return Tn(e.bytesValue).isEqual(Tn(t.bytesValue))})(e,t);case 7:return e.referenceValue===t.referenceValue;case 8:return(function(e,t){return bn(e.geoPointValue.latitude)===bn(t.geoPointValue.latitude)&&bn(e.geoPointValue.longitude)===bn(t.geoPointValue.longitude)})(e,t);case 2:return(function(e,t){if("integerValue"in e&&"integerValue"in t)return bn(e.integerValue)===bn(t.integerValue);if("doubleValue"in e&&"doubleValue"in t){const n=bn(e.doubleValue),r=bn(t.doubleValue);return n===r?Qe(n)===Qe(r):isNaN(n)&&isNaN(r)}return!1})(e,t);case 9:return K(e.arrayValue.values||[],t.arrayValue.values||[],Bn);case 10:case 11:return(function(e,t){const n=e.mapValue.fields||{},r=t.mapValue.fields||{};if(an(n)!==an(r))return!1;for(const e in n)if(n.hasOwnProperty(e)&&(void 0===r[e]||!Bn(n[e],r[e])))return!1;return!0})(e,t);default:return T(52216,{left:e})}}function zn(e,t){return void 0!==(e.values||[]).find(e=>Bn(e,t))}function Gn(e,t){if(e===t)return 0;const n=Un(e),r=Un(t);if(n!==r)return U(n,r);switch(n){case 0:case 9007199254740991:return 0;case 1:return U(e.booleanValue,t.booleanValue);case 2:return(function(e,t){const n=bn(e.integerValue||e.doubleValue),r=bn(t.integerValue||t.doubleValue);return n<r?-1:n>r?1:n===r?0:isNaN(n)?isNaN(r)?0:-1:1})(e,t);case 3:return $n(e.timestampValue,t.timestampValue);case 4:return $n(An(e),An(t));case 5:return B(e.stringValue,t.stringValue);case 6:return(function(e,t){const n=Tn(e),r=Tn(t);return n.compareTo(r)})(e.bytesValue,t.bytesValue);case 7:return(function(e,t){const n=e.split("/"),r=t.split("/");for(let e=0;e<n.length&&e<r.length;e++){const t=U(n[e],r[e]);if(0!==t)return t}return U(n.length,r.length)})(e.referenceValue,t.referenceValue);case 8:return(function(e,t){const n=U(bn(e.latitude),bn(t.latitude));return 0!==n?n:U(bn(e.longitude),bn(t.longitude))})(e.geoPointValue,t.geoPointValue);case 9:return Kn(e.arrayValue,t.arrayValue);case 10:return(function(e,t){const n=e.fields||{},r=t.fields||{},s=n[Ln]?.arrayValue,i=r[Ln]?.arrayValue,o=U(s?.values?.length||0,i?.values?.length||0);return 0!==o?o:Kn(s,i)})(e.mapValue,t.mapValue);case 11:return(function(e,t){if(e===Pn.mapValue&&t===Pn.mapValue)return 0;if(e===Pn.mapValue)return 1;if(t===Pn.mapValue)return-1;const n=e.fields||{},r=Object.keys(n),s=t.fields||{},i=Object.keys(s);r.sort(),i.sort();for(let e=0;e<r.length&&e<i.length;++e){const t=B(r[e],i[e]);if(0!==t)return t;const o=Gn(n[r[e]],s[i[e]]);if(0!==o)return o}return U(r.length,i.length)})(e.mapValue,t.mapValue);default:throw T(23264,{he:n})}}function $n(e,t){if("string"==typeof e&&"string"==typeof t&&e.length===t.length)return U(e,t);const n=_n(e),r=_n(t),s=U(n.seconds,r.seconds);return 0!==s?s:U(n.nanos,r.nanos)}function Kn(e,t){const n=e.values||[],r=t.values||[];for(let e=0;e<n.length&&e<r.length;++e){const t=Gn(n[e],r[e]);if(t)return t}return U(n.length,r.length)}function Qn(e){return jn(e)}function jn(e){return"nullValue"in e?"null":"booleanValue"in e?""+e.booleanValue:"integerValue"in e?""+e.integerValue:"doubleValue"in e?""+e.doubleValue:"timestampValue"in e?(function(e){const t=_n(e);return`time(${t.seconds},${t.nanos})`})(e.timestampValue):"stringValue"in e?e.stringValue:"bytesValue"in e?(function(e){return Tn(e).toBase64()})(e.bytesValue):"referenceValue"in e?(function(e){return X.fromName(e).toString()})(e.referenceValue):"geoPointValue"in e?(function(e){return`geo(${e.latitude},${e.longitude})`})(e.geoPointValue):"arrayValue"in e?(function(e){let t="[",n=!0;for(const r of e.values||[])n?n=!1:t+=",",t+=jn(r);return t+"]"})(e.arrayValue):"mapValue"in e?(function(e){const t=Object.keys(e.fields||{}).sort();let n="{",r=!0;for(const s of t)r?r=!1:n+=",",n+=`${s}:${jn(e.fields[s])}`;return n+"}"})(e.mapValue):T(61005,{value:e})}function Wn(e){switch(Un(e)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const t=Dn(e);return t?16+Wn(t):16;case 5:return 2*e.stringValue.length;case 6:return Tn(e.bytesValue).approximateByteSize();case 7:return e.referenceValue.length;case 9:return(function(e){return(e.values||[]).reduce((e,t)=>e+Wn(t),0)})(e.arrayValue);case 10:case 11:return(function(e){let t=0;return cn(e.fields,(e,n)=>{t+=e.length+Wn(n)}),t})(e.mapValue);default:throw T(13486,{value:e})}}function Hn(e,t){return{referenceValue:`projects/${e.projectId}/databases/${e.database}/documents/${t.path.canonicalString()}`}}function Jn(e){return!!e&&"integerValue"in e}function Yn(e){return!!e&&"arrayValue"in e}function Xn(e){return!!e&&"nullValue"in e}function Zn(e){return!!e&&"doubleValue"in e&&isNaN(Number(e.doubleValue))}function er(e){return!!e&&"mapValue"in e}function tr(e){const t=(e?.mapValue?.fields||{})[Fn]?.stringValue;return t===On}function nr(e){if(e.geoPointValue)return{geoPointValue:{...e.geoPointValue}};if(e.timestampValue&&"object"==typeof e.timestampValue)return{timestampValue:{...e.timestampValue}};if(e.mapValue){const t={mapValue:{fields:{}}};return cn(e.mapValue.fields,(e,n)=>t.mapValue.fields[e]=nr(n)),t}if(e.arrayValue){const t={arrayValue:{values:[]}};for(let n=0;n<(e.arrayValue.values||[]).length;++n)t.arrayValue.values[n]=nr(e.arrayValue.values[n]);return t}return{...e}}function rr(e){return(((e.mapValue||{}).fields||{}).__type__||{}).stringValue===Vn}const sr={mapValue:{fields:{[Fn]:{stringValue:On},[Ln]:{arrayValue:{}}}}};function ir(e){return"nullValue"in e?qn:"booleanValue"in e?{booleanValue:!1}:"integerValue"in e||"doubleValue"in e?{doubleValue:NaN}:"timestampValue"in e?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"stringValue"in e?{stringValue:""}:"bytesValue"in e?{bytesValue:""}:"referenceValue"in e?Hn(Rn.empty(),X.empty()):"geoPointValue"in e?{geoPointValue:{latitude:-90,longitude:-180}}:"arrayValue"in e?{arrayValue:{}}:"mapValue"in e?tr(e)?sr:{mapValue:{}}:T(35942,{value:e})}function or(e){return"nullValue"in e?{booleanValue:!1}:"booleanValue"in e?{doubleValue:NaN}:"integerValue"in e||"doubleValue"in e?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"timestampValue"in e?{stringValue:""}:"stringValue"in e?{bytesValue:""}:"bytesValue"in e?Hn(Rn.empty(),X.empty()):"referenceValue"in e?{geoPointValue:{latitude:-90,longitude:-180}}:"geoPointValue"in e?{arrayValue:{}}:"arrayValue"in e?sr:"mapValue"in e?tr(e)?{mapValue:{}}:Pn:T(61959,{value:e})}function ar(e,t){const n=Gn(e.value,t.value);return 0!==n?n:e.inclusive&&!t.inclusive?-1:!e.inclusive&&t.inclusive?1:0}function cr(e,t){const n=Gn(e.value,t.value);return 0!==n?n:e.inclusive&&!t.inclusive?1:!e.inclusive&&t.inclusive?-1:0}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class ur{constructor(e){this.value=e}static empty(){return new ur({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let n=0;n<e.length-1;++n)if(t=(t.mapValue.fields||{})[e.get(n)],!er(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=nr(t)}setAll(e){let t=Y.emptyPath(),n={},r=[];e.forEach((e,s)=>{if(!t.isImmediateParentOf(s)){const e=this.getFieldsMap(t);this.applyChanges(e,n,r),n={},r=[],t=s.popLast()}e?n[s.lastSegment()]=nr(e):r.push(s.lastSegment())});const s=this.getFieldsMap(t);this.applyChanges(s,n,r)}delete(e){const t=this.field(e.popLast());er(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Bn(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let n=0;n<e.length;++n){let r=t.mapValue.fields[e.get(n)];er(r)&&r.mapValue.fields||(r={mapValue:{fields:{}}},t.mapValue.fields[e.get(n)]=r),t=r}return t.mapValue.fields}applyChanges(e,t,n){cn(t,(t,n)=>e[t]=n);for(const t of n)delete e[t]}clone(){return new ur(nr(this.value))}}function lr(e){const t=[];return cn(e.fields,(e,n)=>{const r=new Y([e]);if(er(n)){const e=lr(n.mapValue).fields;if(0===e.length)t.push(r);else for(const n of e)t.push(r.child(n))}else t.push(r)}),new yn(t)
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */}class hr{constructor(e,t,n,r,s,i,o){this.key=e,this.documentType=t,this.version=n,this.readTime=r,this.createTime=s,this.data=i,this.documentState=o}static newInvalidDocument(e){return new hr(e,0,de.min(),de.min(),de.min(),ur.empty(),0)}static newFoundDocument(e,t,n,r){return new hr(e,1,t,de.min(),n,r,0)}static newNoDocument(e,t){return new hr(e,2,t,de.min(),de.min(),ur.empty(),0)}static newUnknownDocument(e,t){return new hr(e,3,t,de.min(),de.min(),ur.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(de.min())||2!==this.documentType&&0!==this.documentType||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=ur.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=ur.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=de.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return 1===this.documentState}get hasCommittedMutations(){return 2===this.documentState}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return 0!==this.documentType}isFoundDocument(){return 1===this.documentType}isNoDocument(){return 2===this.documentType}isUnknownDocument(){return 3===this.documentType}isEqual(e){return e instanceof hr&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new hr(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}
/**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class dr{constructor(e,t){this.position=e,this.inclusive=t}}function fr(e,t,n){let r=0;for(let s=0;s<e.position.length;s++){const i=t[s],o=e.position[s];if(r=i.field.isKeyField()?X.comparator(X.fromName(o.referenceValue),n.key):Gn(o,n.data.field(i.field)),"desc"===i.dir&&(r*=-1),0!==r)break}return r}function mr(e,t){if(null===e)return null===t;if(null===t)return!1;if(e.inclusive!==t.inclusive||e.position.length!==t.position.length)return!1;for(let n=0;n<e.position.length;n++)if(!Bn(e.position[n],t.position[n]))return!1;return!0}
/**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class gr{constructor(e,t="asc"){this.field=e,this.dir=t}}function pr(e,t){return e.dir===t.dir&&e.field.isEqual(t.field)}
/**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class yr{}class wr extends yr{constructor(e,t,n){super(),this.field=e,this.op=t,this.value=n}static create(e,t,n){return e.isKeyField()?"in"===t||"not-in"===t?this.createKeyFieldInFilter(e,t,n):new Cr(e,t,n):"array-contains"===t?new Mr(e,n):"in"===t?new Rr(e,n):"not-in"===t?new Fr(e,n):"array-contains-any"===t?new Vr(e,n):new wr(e,t,n)}static createKeyFieldInFilter(e,t,n){return"in"===t?new Dr(e,n):new Ar(e,n)}matches(e){const t=e.data.field(this.field);return"!="===this.op?null!==t&&void 0===t.nullValue&&this.matchesComparison(Gn(t,this.value)):null!==t&&Un(this.value)===Un(t)&&this.matchesComparison(Gn(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return 0===e;case"!=":return 0!==e;case">":return e>0;case">=":return e>=0;default:return T(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class vr extends yr{constructor(e,t){super(),this.filters=e,this.op=t,this.Pe=null}static create(e,t){return new vr(e,t)}matches(e){return Ir(this)?void 0===this.filters.find(t=>!t.matches(e)):void 0!==this.filters.find(t=>t.matches(e))}getFlattenedFilters(){return null!==this.Pe||(this.Pe=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.Pe}getFilters(){return Object.assign([],this.filters)}}function Ir(e){return"and"===e.op}function _r(e){return"or"===e.op}function br(e){return Tr(e)&&Ir(e)}function Tr(e){for(const t of e.filters)if(t instanceof vr)return!1;return!0}function Er(e){if(e instanceof wr)return e.field.canonicalString()+e.op.toString()+Qn(e.value);if(br(e))return e.filters.map(e=>Er(e)).join(",");{const t=e.filters.map(e=>Er(e)).join(",");return`${e.op}(${t})`}}function Sr(e,t){return e instanceof wr?(function(e,t){return t instanceof wr&&e.op===t.op&&e.field.isEqual(t.field)&&Bn(e.value,t.value)})(e,t):e instanceof vr?(function(e,t){return t instanceof vr&&e.op===t.op&&e.filters.length===t.filters.length&&e.filters.reduce((e,n,r)=>e&&Sr(n,t.filters[r]),!0)})(e,t):void T(19439)}function xr(e,t){const n=e.filters.concat(t);return vr.create(n,e.op)}function Nr(e){return e instanceof wr?(function(e){return`${e.field.canonicalString()} ${e.op} ${Qn(e.value)}`})(e):e instanceof vr?(function(e){return e.op.toString()+" {"+e.getFilters().map(Nr).join(" ,")+"}"})(e):"Filter"}class Cr extends wr{constructor(e,t,n){super(e,t,n),this.key=X.fromName(n.referenceValue)}matches(e){const t=X.comparator(e.key,this.key);return this.matchesComparison(t)}}class Dr extends wr{constructor(e,t){super(e,"in",t),this.keys=kr("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}}class Ar extends wr{constructor(e,t){super(e,"not-in",t),this.keys=kr("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}}function kr(e,t){return(t.arrayValue?.values||[]).map(e=>X.fromName(e.referenceValue))}class Mr extends wr{constructor(e,t){super(e,"array-contains",t)}matches(e){const t=e.data.field(this.field);return Yn(t)&&zn(t.arrayValue,this.value)}}class Rr extends wr{constructor(e,t){super(e,"in",t)}matches(e){const t=e.data.field(this.field);return null!==t&&zn(this.value.arrayValue,t)}}class Fr extends wr{constructor(e,t){super(e,"not-in",t)}matches(e){if(zn(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const t=e.data.field(this.field);return null!==t&&void 0===t.nullValue&&!zn(this.value.arrayValue,t)}}class Vr extends wr{constructor(e,t){super(e,"array-contains-any",t)}matches(e){const t=e.data.field(this.field);return!(!Yn(t)||!t.arrayValue.values)&&t.arrayValue.values.some(e=>zn(this.value.arrayValue,e))}}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Pr{constructor(e,t=null,n=[],r=[],s=null,i=null,o=null){this.path=e,this.collectionGroup=t,this.orderBy=n,this.filters=r,this.limit=s,this.startAt=i,this.endAt=o,this.Te=null}}function Or(e,t=null,n=[],r=[],s=null,i=null,o=null){return new Pr(e,t,n,r,s,i,o)}function Lr(e){const t=x(e);if(null===t.Te){let e=t.path.canonicalString();null!==t.collectionGroup&&(e+="|cg:"+t.collectionGroup),e+="|f:",e+=t.filters.map(e=>Er(e)).join(","),e+="|ob:",e+=t.orderBy.map(e=>(function(e){return e.field.canonicalString()+e.dir})(e)).join(","),Ke(t.limit)||(e+="|l:",e+=t.limit),t.startAt&&(e+="|lb:",e+=t.startAt.inclusive?"b:":"a:",e+=t.startAt.position.map(e=>Qn(e)).join(",")),t.endAt&&(e+="|ub:",e+=t.endAt.inclusive?"a:":"b:",e+=t.endAt.position.map(e=>Qn(e)).join(",")),t.Te=e}return t.Te}function qr(e,t){if(e.limit!==t.limit)return!1;if(e.orderBy.length!==t.orderBy.length)return!1;for(let n=0;n<e.orderBy.length;n++)if(!pr(e.orderBy[n],t.orderBy[n]))return!1;if(e.filters.length!==t.filters.length)return!1;for(let n=0;n<e.filters.length;n++)if(!Sr(e.filters[n],t.filters[n]))return!1;return e.collectionGroup===t.collectionGroup&&!!e.path.isEqual(t.path)&&!!mr(e.startAt,t.startAt)&&mr(e.endAt,t.endAt)}function Ur(e){return X.isDocumentKey(e.path)&&null===e.collectionGroup&&0===e.filters.length}function Br(e,t){return e.filters.filter(e=>e instanceof wr&&e.field.isEqual(t))}function zr(e,t,n){let r=qn,s=!0;for(const n of Br(e,t)){let e=qn,t=!0;switch(n.op){case"<":case"<=":e=ir(n.value);break;case"==":case"in":case">=":e=n.value;break;case">":e=n.value,t=!1;break;case"!=":case"not-in":e=qn}ar({value:r,inclusive:s},{value:e,inclusive:t})<0&&(r=e,s=t)}if(null!==n)for(let i=0;i<e.orderBy.length;++i)if(e.orderBy[i].field.isEqual(t)){const e=n.position[i];ar({value:r,inclusive:s},{value:e,inclusive:n.inclusive})<0&&(r=e,s=n.inclusive);break}return{value:r,inclusive:s}}function Gr(e,t,n){let r=Pn,s=!0;for(const n of Br(e,t)){let e=Pn,t=!0;switch(n.op){case">=":case">":e=or(n.value),t=!1;break;case"==":case"in":case"<=":e=n.value;break;case"<":e=n.value,t=!1;break;case"!=":case"not-in":e=Pn}cr({value:r,inclusive:s},{value:e,inclusive:t})>0&&(r=e,s=t)}if(null!==n)for(let i=0;i<e.orderBy.length;++i)if(e.orderBy[i].field.isEqual(t)){const e=n.position[i];cr({value:r,inclusive:s},{value:e,inclusive:n.inclusive})>0&&(r=e,s=n.inclusive);break}return{value:r,inclusive:s}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class $r{constructor(e,t=null,n=[],r=[],s=null,i="F",o=null,a=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=n,this.filters=r,this.limit=s,this.limitType=i,this.startAt=o,this.endAt=a,this.Ie=null,this.Ee=null,this.de=null,this.startAt,this.endAt}}function Kr(e,t,n,r,s,i,o,a){return new $r(e,t,n,r,s,i,o,a)}function Qr(e){return new $r(e)}function jr(e){return 0===e.filters.length&&null===e.limit&&null==e.startAt&&null==e.endAt&&(0===e.explicitOrderBy.length||1===e.explicitOrderBy.length&&e.explicitOrderBy[0].field.isKeyField())}function Wr(e){return null!==e.collectionGroup}function Hr(e){const t=x(e);if(null===t.Ie){t.Ie=[];const e=new Set;for(const n of t.explicitOrderBy)t.Ie.push(n),e.add(n.field.canonicalString());const n=t.explicitOrderBy.length>0?t.explicitOrderBy[t.explicitOrderBy.length-1].dir:"asc",r=(function(e){let t=new mn(Y.comparator);return e.filters.forEach(e=>{e.getFlattenedFilters().forEach(e=>{e.isInequality()&&(t=t.add(e.field))})}),t})(t);r.forEach(r=>{e.has(r.canonicalString())||r.isKeyField()||t.Ie.push(new gr(r,n))}),e.has(Y.keyField().canonicalString())||t.Ie.push(new gr(Y.keyField(),n))}return t.Ie}function Jr(e){const t=x(e);return t.Ee||(t.Ee=Xr(t,Hr(e))),t.Ee}function Yr(e){const t=x(e);return t.de||(t.de=Xr(t,e.explicitOrderBy)),t.de}function Xr(e,t){if("F"===e.limitType)return Or(e.path,e.collectionGroup,t,e.filters,e.limit,e.startAt,e.endAt);{t=t.map(e=>{const t="desc"===e.dir?"asc":"desc";return new gr(e.field,t)});const n=e.endAt?new dr(e.endAt.position,e.endAt.inclusive):null,r=e.startAt?new dr(e.startAt.position,e.startAt.inclusive):null;return Or(e.path,e.collectionGroup,t,e.filters,e.limit,n,r)}}function Zr(e,t){const n=e.filters.concat([t]);return new $r(e.path,e.collectionGroup,e.explicitOrderBy.slice(),n,e.limit,e.limitType,e.startAt,e.endAt)}function es(e,t,n){return new $r(e.path,e.collectionGroup,e.explicitOrderBy.slice(),e.filters.slice(),t,n,e.startAt,e.endAt)}function ts(e,t){return qr(Jr(e),Jr(t))&&e.limitType===t.limitType}function ns(e){return`${Lr(Jr(e))}|lt:${e.limitType}`}function rs(e){return`Query(target=${(function(e){let t=e.path.canonicalString();return null!==e.collectionGroup&&(t+=" collectionGroup="+e.collectionGroup),e.filters.length>0&&(t+=`, filters: [${e.filters.map(e=>Nr(e)).join(", ")}]`),Ke(e.limit)||(t+=", limit: "+e.limit),e.orderBy.length>0&&(t+=`, orderBy: [${e.orderBy.map(e=>(function(e){return`${e.field.canonicalString()} (${e.dir})`})(e)).join(", ")}]`),e.startAt&&(t+=", startAt: ",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(e=>Qn(e)).join(",")),e.endAt&&(t+=", endAt: ",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(e=>Qn(e)).join(",")),`Target(${t})`})(Jr(e))}; limitType=${e.limitType})`}function ss(e,t){return t.isFoundDocument()&&(function(e,t){const n=t.key.path;return null!==e.collectionGroup?t.key.hasCollectionId(e.collectionGroup)&&e.path.isPrefixOf(n):X.isDocumentKey(e.path)?e.path.isEqual(n):e.path.isImmediateParentOf(n)})(e,t)&&(function(e,t){for(const n of Hr(e))if(!n.field.isKeyField()&&null===t.data.field(n.field))return!1;return!0})(e,t)&&(function(e,t){for(const n of e.filters)if(!n.matches(t))return!1;return!0})(e,t)&&(function(e,t){return!(e.startAt&&!(function(e,t,n){const r=fr(e,t,n);return e.inclusive?r<=0:r<0})(e.startAt,Hr(e),t))&&!(e.endAt&&!(function(e,t,n){const r=fr(e,t,n);return e.inclusive?r>=0:r>0})(e.endAt,Hr(e),t))})(e,t)}function is(e){return e.collectionGroup||(e.path.length%2==1?e.path.lastSegment():e.path.get(e.path.length-2))}function os(e){return(t,n)=>{let r=!1;for(const s of Hr(e)){const e=as(s,t,n);if(0!==e)return e;r=r||s.field.isKeyField()}return 0}}function as(e,t,n){const r=e.field.isKeyField()?X.comparator(t.key,n.key):(function(e,t,n){const r=t.data.field(e),s=n.data.field(e);return null!==r&&null!==s?Gn(r,s):T(42886)})(e.field,t,n);switch(e.dir){case"asc":return r;case"desc":return-1*r;default:return T(19790,{direction:e.dir})}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class cs{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){const t=this.mapKeyFn(e),n=this.inner[t];if(void 0!==n)for(const[t,r]of n)if(this.equalsFn(t,e))return r}has(e){return void 0!==this.get(e)}set(e,t){const n=this.mapKeyFn(e),r=this.inner[n];if(void 0===r)return this.inner[n]=[[e,t]],void this.innerSize++;for(let n=0;n<r.length;n++)if(this.equalsFn(r[n][0],e))return void(r[n]=[e,t]);r.push([e,t]),this.innerSize++}delete(e){const t=this.mapKeyFn(e),n=this.inner[t];if(void 0===n)return!1;for(let r=0;r<n.length;r++)if(this.equalsFn(n[r][0],e))return 1===n.length?delete this.inner[t]:n.splice(r,1),this.innerSize--,!0;return!1}forEach(e){cn(this.inner,(t,n)=>{for(const[t,r]of n)e(t,r)})}isEmpty(){return ln(this.inner)}size(){return this.innerSize}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const us=new hn(X.comparator);function ls(){return us}const hs=new hn(X.comparator);function ds(...e){let t=hs;for(const n of e)t=t.insert(n.key,n);return t}function fs(e){let t=hs;return e.forEach((e,n)=>t=t.insert(e,n.overlayedDocument)),t}function ms(){return ps()}function gs(){return ps()}function ps(){return new cs(e=>e.toString(),(e,t)=>e.isEqual(t))}const ys=new hn(X.comparator),ws=new mn(X.comparator);function vs(...e){let t=ws;for(const n of e)t=t.add(n);return t}const Is=new mn(U);function _s(){return Is}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function bs(e,t){if(e.useProto3Json){if(isNaN(t))return{doubleValue:"NaN"};if(t===1/0)return{doubleValue:"Infinity"};if(t===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Qe(t)?"-0":t}}function Ts(e){return{integerValue:""+e}}function Es(e,t){return je(t)?Ts(t):bs(e,t)}
/**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Ss{constructor(){this._=void 0}}function xs(e,t,n){return e instanceof Ds?(function(e,t){const n={fields:{[Sn]:{stringValue:En},[Nn]:{timestampValue:{seconds:e.seconds,nanos:e.nanoseconds}}}};return t&&Cn(t)&&(t=Dn(t)),t&&(n.fields[xn]=t),{mapValue:n}})(n,t):e instanceof As?ks(e,t):e instanceof Ms?Rs(e,t):(function(e,t){const n=Cs(e,t),r=Vs(n)+Vs(e.Ae);return Jn(n)&&Jn(e.Ae)?Ts(r):bs(e.serializer,r)})(e,t)}function Ns(e,t,n){return e instanceof As?ks(e,t):e instanceof Ms?Rs(e,t):n}function Cs(e,t){return e instanceof Fs?(function(e){return Jn(e)||(function(e){return!!e&&"doubleValue"in e})(e)})(t)?t:{integerValue:0}:null}class Ds extends Ss{}class As extends Ss{constructor(e){super(),this.elements=e}}function ks(e,t){const n=Ps(t);for(const t of e.elements)n.some(e=>Bn(e,t))||n.push(t);return{arrayValue:{values:n}}}class Ms extends Ss{constructor(e){super(),this.elements=e}}function Rs(e,t){let n=Ps(t);for(const t of e.elements)n=n.filter(e=>!Bn(e,t));return{arrayValue:{values:n}}}class Fs extends Ss{constructor(e,t){super(),this.serializer=e,this.Ae=t}}function Vs(e){return bn(e.integerValue||e.doubleValue)}function Ps(e){return Yn(e)&&e.arrayValue.values?e.arrayValue.values.slice():[]}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Os{constructor(e,t){this.field=e,this.transform=t}}function Ls(e,t){return e.field.isEqual(t.field)&&(function(e,t){return e instanceof As&&t instanceof As||e instanceof Ms&&t instanceof Ms?K(e.elements,t.elements,Bn):e instanceof Fs&&t instanceof Fs?Bn(e.Ae,t.Ae):e instanceof Ds&&t instanceof Ds})(e.transform,t.transform)}class qs{constructor(e,t){this.version=e,this.transformResults=t}}class Us{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new Us}static exists(e){return new Us(void 0,e)}static updateTime(e){return new Us(e)}get isNone(){return void 0===this.updateTime&&void 0===this.exists}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function Bs(e,t){return void 0!==e.updateTime?t.isFoundDocument()&&t.version.isEqual(e.updateTime):void 0===e.exists||e.exists===t.isFoundDocument()}class zs{}function Gs(e,t){if(!e.hasLocalMutations||t&&0===t.fields.length)return null;if(null===t)return e.isNoDocument()?new Zs(e.key,Us.none()):new Ws(e.key,e.data,Us.none());{const n=e.data,r=ur.empty();let s=new mn(Y.comparator);for(let e of t.fields)if(!s.has(e)){let t=n.field(e);null===t&&e.length>1&&(e=e.popLast(),t=n.field(e)),null===t?r.delete(e):r.set(e,t),s=s.add(e)}return new Hs(e.key,r,new yn(s.toArray()),Us.none())}}function $s(e,t,n){e instanceof Ws?(function(e,t,n){const r=e.value.clone(),s=Ys(e.fieldTransforms,t,n.transformResults);r.setAll(s),t.convertToFoundDocument(n.version,r).setHasCommittedMutations()})(e,t,n):e instanceof Hs?(function(e,t,n){if(!Bs(e.precondition,t))return void t.convertToUnknownDocument(n.version);const r=Ys(e.fieldTransforms,t,n.transformResults),s=t.data;s.setAll(Js(e)),s.setAll(r),t.convertToFoundDocument(n.version,s).setHasCommittedMutations()})(e,t,n):(function(e,t,n){t.convertToNoDocument(n.version).setHasCommittedMutations()})(0,t,n)}function Ks(e,t,n,r){return e instanceof Ws?(function(e,t,n,r){if(!Bs(e.precondition,t))return n;const s=e.value.clone(),i=Xs(e.fieldTransforms,r,t);return s.setAll(i),t.convertToFoundDocument(t.version,s).setHasLocalMutations(),null})(e,t,n,r):e instanceof Hs?(function(e,t,n,r){if(!Bs(e.precondition,t))return n;const s=Xs(e.fieldTransforms,r,t),i=t.data;return i.setAll(Js(e)),i.setAll(s),t.convertToFoundDocument(t.version,i).setHasLocalMutations(),null===n?null:n.unionWith(e.fieldMask.fields).unionWith(e.fieldTransforms.map(e=>e.field))})(e,t,n,r):(function(e,t,n){return Bs(e.precondition,t)?(t.convertToNoDocument(t.version).setHasLocalMutations(),null):n})(e,t,n)}function Qs(e,t){let n=null;for(const r of e.fieldTransforms){const e=t.data.field(r.field),s=Cs(r.transform,e||null);null!=s&&(null===n&&(n=ur.empty()),n.set(r.field,s))}return n||null}function js(e,t){return e.type===t.type&&!!e.key.isEqual(t.key)&&!!e.precondition.isEqual(t.precondition)&&!!(function(e,t){return void 0===e&&void 0===t||!(!e||!t)&&K(e,t,(e,t)=>Ls(e,t))})(e.fieldTransforms,t.fieldTransforms)&&(0===e.type?e.value.isEqual(t.value):1!==e.type||e.data.isEqual(t.data)&&e.fieldMask.isEqual(t.fieldMask))}class Ws extends zs{constructor(e,t,n,r=[]){super(),this.key=e,this.value=t,this.precondition=n,this.fieldTransforms=r,this.type=0}getFieldMask(){return null}}class Hs extends zs{constructor(e,t,n,r,s=[]){super(),this.key=e,this.data=t,this.fieldMask=n,this.precondition=r,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}}function Js(e){const t=new Map;return e.fieldMask.fields.forEach(n=>{if(!n.isEmpty()){const r=e.data.field(n);t.set(n,r)}}),t}function Ys(e,t,n){const r=new Map;S(e.length===n.length,32656,{Re:n.length,Ve:e.length});for(let s=0;s<n.length;s++){const i=e[s],o=i.transform,a=t.data.field(i.field);r.set(i.field,Ns(o,a,n[s]))}return r}function Xs(e,t,n){const r=new Map;for(const s of e){const e=s.transform,i=n.data.field(s.field);r.set(s.field,xs(e,i,t))}return r}class Zs extends zs{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class ei extends zs{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class ti{constructor(e,t,n,r){this.batchId=e,this.localWriteTime=t,this.baseMutations=n,this.mutations=r}applyToRemoteDocument(e,t){const n=t.mutationResults;for(let t=0;t<this.mutations.length;t++){const r=this.mutations[t];r.key.isEqual(e.key)&&$s(r,e,n[t])}}applyToLocalView(e,t){for(const n of this.baseMutations)n.key.isEqual(e.key)&&(t=Ks(n,e,t,this.localWriteTime));for(const n of this.mutations)n.key.isEqual(e.key)&&(t=Ks(n,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){const n=gs();return this.mutations.forEach(r=>{const s=e.get(r.key),i=s.overlayedDocument;let o=this.applyToLocalView(i,s.mutatedFields);o=t.has(r.key)?null:o;const a=Gs(i,o);null!==a&&n.set(r.key,a),i.isValidDocument()||i.convertToNoDocument(de.min())}),n}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),vs())}isEqual(e){return this.batchId===e.batchId&&K(this.mutations,e.mutations,(e,t)=>js(e,t))&&K(this.baseMutations,e.baseMutations,(e,t)=>js(e,t))}}class ni{constructor(e,t,n,r){this.batch=e,this.commitVersion=t,this.mutationResults=n,this.docVersions=r}static from(e,t,n){S(e.mutations.length===n.length,58842,{me:e.mutations.length,fe:n.length});let r=ys;const s=e.mutations;for(let e=0;e<s.length;e++)r=r.insert(s[e].key,n[e].version);return new ni(e,t,n,r)}}
/**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class ri{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return null!==e&&this.mutation===e.mutation}toString(){return`Overlay{\n      largestBatchId: ${this.largestBatchId},\n      mutation: ${this.mutation.toString()}\n    }`}}
/**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class si{constructor(e,t,n){this.alias=e,this.aggregateType=t,this.fieldPath=n}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class ii{constructor(e,t){this.count=e,this.unchangedNames=t}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */var oi,ai;function ci(e){switch(e){case N.OK:return T(64938);case N.CANCELLED:case N.UNKNOWN:case N.DEADLINE_EXCEEDED:case N.RESOURCE_EXHAUSTED:case N.INTERNAL:case N.UNAVAILABLE:case N.UNAUTHENTICATED:return!1;case N.INVALID_ARGUMENT:case N.NOT_FOUND:case N.ALREADY_EXISTS:case N.PERMISSION_DENIED:case N.FAILED_PRECONDITION:case N.ABORTED:case N.OUT_OF_RANGE:case N.UNIMPLEMENTED:case N.DATA_LOSS:return!0;default:return T(15467,{code:e})}}function ui(e){if(void 0===e)return I("GRPC error has no .code"),N.UNKNOWN;switch(e){case oi.OK:return N.OK;case oi.CANCELLED:return N.CANCELLED;case oi.UNKNOWN:return N.UNKNOWN;case oi.DEADLINE_EXCEEDED:return N.DEADLINE_EXCEEDED;case oi.RESOURCE_EXHAUSTED:return N.RESOURCE_EXHAUSTED;case oi.INTERNAL:return N.INTERNAL;case oi.UNAVAILABLE:return N.UNAVAILABLE;case oi.UNAUTHENTICATED:return N.UNAUTHENTICATED;case oi.INVALID_ARGUMENT:return N.INVALID_ARGUMENT;case oi.NOT_FOUND:return N.NOT_FOUND;case oi.ALREADY_EXISTS:return N.ALREADY_EXISTS;case oi.PERMISSION_DENIED:return N.PERMISSION_DENIED;case oi.FAILED_PRECONDITION:return N.FAILED_PRECONDITION;case oi.ABORTED:return N.ABORTED;case oi.OUT_OF_RANGE:return N.OUT_OF_RANGE;case oi.UNIMPLEMENTED:return N.UNIMPLEMENTED;case oi.DATA_LOSS:return N.DATA_LOSS;default:return T(39323,{code:e})}}(ai=oi||(oi={}))[ai.OK=0]="OK",ai[ai.CANCELLED=1]="CANCELLED",ai[ai.UNKNOWN=2]="UNKNOWN",ai[ai.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ai[ai.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ai[ai.NOT_FOUND=5]="NOT_FOUND",ai[ai.ALREADY_EXISTS=6]="ALREADY_EXISTS",ai[ai.PERMISSION_DENIED=7]="PERMISSION_DENIED",ai[ai.UNAUTHENTICATED=16]="UNAUTHENTICATED",ai[ai.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ai[ai.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ai[ai.ABORTED=10]="ABORTED",ai[ai.OUT_OF_RANGE=11]="OUT_OF_RANGE",ai[ai.UNIMPLEMENTED=12]="UNIMPLEMENTED",ai[ai.INTERNAL=13]="INTERNAL",ai[ai.UNAVAILABLE=14]="UNAVAILABLE",ai[ai.DATA_LOSS=15]="DATA_LOSS";
/**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
let li=null;
/**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function hi(){return new TextEncoder}
/**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const di=new h.Integer([4294967295,4294967295],0);function fi(e){const t=hi().encode(e),n=new h.Md5;return n.update(t),new Uint8Array(n.digest())}function mi(e){const t=new DataView(e.buffer),n=t.getUint32(0,!0),r=t.getUint32(4,!0),s=t.getUint32(8,!0),i=t.getUint32(12,!0);return[new h.Integer([n,r],0),new h.Integer([s,i],0)]}class gi{constructor(e,t,n){if(this.bitmap=e,this.padding=t,this.hashCount=n,t<0||t>=8)throw new pi(`Invalid padding: ${t}`);if(n<0)throw new pi(`Invalid hash count: ${n}`);if(e.length>0&&0===this.hashCount)throw new pi(`Invalid hash count: ${n}`);if(0===e.length&&0!==t)throw new pi(`Invalid padding when bitmap length is 0: ${t}`);this.ge=8*e.length-t,this.pe=h.Integer.fromNumber(this.ge)}ye(e,t,n){let r=e.add(t.multiply(h.Integer.fromNumber(n)));return 1===r.compare(di)&&(r=new h.Integer([r.getBits(0),r.getBits(1)],0)),r.modulo(this.pe).toNumber()}we(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(0===this.ge)return!1;const t=fi(e),[n,r]=mi(t);for(let e=0;e<this.hashCount;e++){const t=this.ye(n,r,e);if(!this.we(t))return!1}return!0}static create(e,t,n){const r=e%8==0?0:8-e%8,s=new Uint8Array(Math.ceil(e/8)),i=new gi(s,r,t);return n.forEach(e=>i.insert(e)),i}insert(e){if(0===this.ge)return;const t=fi(e),[n,r]=mi(t);for(let e=0;e<this.hashCount;e++){const t=this.ye(n,r,e);this.Se(t)}}Se(e){const t=Math.floor(e/8),n=e%8;this.bitmap[t]|=1<<n}}class pi extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class yi{constructor(e,t,n,r,s){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=n,this.documentUpdates=r,this.resolvedLimboDocuments=s}static createSynthesizedRemoteEventForCurrentChange(e,t,n){const r=new Map;return r.set(e,wi.createSynthesizedTargetChangeForCurrentChange(e,t,n)),new yi(de.min(),r,new hn(U),ls(),vs())}}class wi{constructor(e,t,n,r,s){this.resumeToken=e,this.current=t,this.addedDocuments=n,this.modifiedDocuments=r,this.removedDocuments=s}static createSynthesizedTargetChangeForCurrentChange(e,t,n){return new wi(n,t,vs(),vs(),vs())}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class vi{constructor(e,t,n,r){this.be=e,this.removedTargetIds=t,this.key=n,this.De=r}}class Ii{constructor(e,t){this.targetId=e,this.Ce=t}}class _i{constructor(e,t,n=vn.EMPTY_BYTE_STRING,r=null){this.state=e,this.targetIds=t,this.resumeToken=n,this.cause=r}}class bi{constructor(){this.ve=0,this.Fe=Si(),this.Me=vn.EMPTY_BYTE_STRING,this.xe=!1,this.Oe=!0}get current(){return this.xe}get resumeToken(){return this.Me}get Ne(){return 0!==this.ve}get Be(){return this.Oe}Le(e){e.approximateByteSize()>0&&(this.Oe=!0,this.Me=e)}ke(){let e=vs(),t=vs(),n=vs();return this.Fe.forEach((r,s)=>{switch(s){case 0:e=e.add(r);break;case 2:t=t.add(r);break;case 1:n=n.add(r);break;default:T(38017,{changeType:s})}}),new wi(this.Me,this.xe,e,t,n)}qe(){this.Oe=!1,this.Fe=Si()}Qe(e,t){this.Oe=!0,this.Fe=this.Fe.insert(e,t)}$e(e){this.Oe=!0,this.Fe=this.Fe.remove(e)}Ue(){this.ve+=1}Ke(){this.ve-=1,S(this.ve>=0,3241,{ve:this.ve})}We(){this.Oe=!0,this.xe=!0}}class Ti{constructor(e){this.Ge=e,this.ze=new Map,this.je=ls(),this.Je=Ei(),this.He=Ei(),this.Ye=new hn(U)}Ze(e){for(const t of e.be)e.De&&e.De.isFoundDocument()?this.Xe(t,e.De):this.et(t,e.key,e.De);for(const t of e.removedTargetIds)this.et(t,e.key,e.De)}tt(e){this.forEachTarget(e,t=>{const n=this.nt(t);switch(e.state){case 0:this.rt(t)&&n.Le(e.resumeToken);break;case 1:n.Ke(),n.Ne||n.qe(),n.Le(e.resumeToken);break;case 2:n.Ke(),n.Ne||this.removeTarget(t);break;case 3:this.rt(t)&&(n.We(),n.Le(e.resumeToken));break;case 4:this.rt(t)&&(this.it(t),n.Le(e.resumeToken));break;default:T(56790,{state:e.state})}})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ze.forEach((e,n)=>{this.rt(n)&&t(n)})}st(e){const t=e.targetId,n=e.Ce.count,r=this.ot(t);if(r){const s=r.target;if(Ur(s))if(0===n){const e=new X(s.path);this.et(t,e,hr.newNoDocument(e,de.min()))}else S(1===n,20013,{expectedCount:n});else{const r=this._t(t);if(r!==n){const n=this.ut(e),s=n?this.ct(n,e,r):1;if(0!==s){this.it(t);const e=2===s?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Ye=this.Ye.insert(t,e)}li?.lt((function(e,t,n,r,s){const i={localCacheCount:e,existenceFilterCount:t.count,databaseId:n.database,projectId:n.projectId},o=t.unchangedNames;return o&&(i.bloomFilter={applied:0===s,hashCount:o?.hashCount??0,bitmapLength:o?.bits?.bitmap?.length??0,padding:o?.bits?.padding??0,mightContain:e=>r?.mightContain(e)??!1}),i}
/**
            * @license
            * Copyright 2017 Google LLC
            *
            * Licensed under the Apache License, Version 2.0 (the "License");
            * you may not use this file except in compliance with the License.
            * You may obtain a copy of the License at
            *
            *   http://www.apache.org/licenses/LICENSE-2.0
            *
            * Unless required by applicable law or agreed to in writing, software
            * distributed under the License is distributed on an "AS IS" BASIS,
            * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
            * See the License for the specific language governing permissions and
            * limitations under the License.
            */)(r,e.Ce,this.Ge.ht(),n,s))}}}}ut(e){const t=e.Ce.unchangedNames;if(!t||!t.bits)return null;const{bits:{bitmap:n="",padding:r=0},hashCount:s=0}=t;let i,o;try{i=Tn(n).toUint8Array()}catch(e){if(e instanceof wn)return _("Decoding the base64 bloom filter in existence filter failed ("+e.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw e}try{o=new gi(i,r,s)}catch(e){return _(e instanceof pi?"BloomFilter error: ":"Applying bloom filter failed: ",e),null}return 0===o.ge?null:o}ct(e,t,n){return t.Ce.count===n-this.Pt(e,t.targetId)?0:2}Pt(e,t){const n=this.Ge.getRemoteKeysForTarget(t);let r=0;return n.forEach(n=>{const s=this.Ge.ht(),i=`projects/${s.projectId}/databases/${s.database}/documents/${n.path.canonicalString()}`;e.mightContain(i)||(this.et(t,n,null),r++)}),r}Tt(e){const t=new Map;this.ze.forEach((n,r)=>{const s=this.ot(r);if(s){if(n.current&&Ur(s.target)){const t=new X(s.target.path);this.It(t).has(r)||this.Et(r,t)||this.et(r,t,hr.newNoDocument(t,e))}n.Be&&(t.set(r,n.ke()),n.qe())}});let n=vs();this.He.forEach((e,t)=>{let r=!0;t.forEachWhile(e=>{const t=this.ot(e);return!t||"TargetPurposeLimboResolution"===t.purpose||(r=!1,!1)}),r&&(n=n.add(e))}),this.je.forEach((t,n)=>n.setReadTime(e));const r=new yi(e,t,this.Ye,this.je,n);return this.je=ls(),this.Je=Ei(),this.He=Ei(),this.Ye=new hn(U),r}Xe(e,t){if(!this.rt(e))return;const n=this.Et(e,t.key)?2:0;this.nt(e).Qe(t.key,n),this.je=this.je.insert(t.key,t),this.Je=this.Je.insert(t.key,this.It(t.key).add(e)),this.He=this.He.insert(t.key,this.dt(t.key).add(e))}et(e,t,n){if(!this.rt(e))return;const r=this.nt(e);this.Et(e,t)?r.Qe(t,1):r.$e(t),this.He=this.He.insert(t,this.dt(t).delete(e)),this.He=this.He.insert(t,this.dt(t).add(e)),n&&(this.je=this.je.insert(t,n))}removeTarget(e){this.ze.delete(e)}_t(e){const t=this.nt(e).ke();return this.Ge.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}Ue(e){this.nt(e).Ue()}nt(e){let t=this.ze.get(e);return t||(t=new bi,this.ze.set(e,t)),t}dt(e){let t=this.He.get(e);return t||(t=new mn(U),this.He=this.He.insert(e,t)),t}It(e){let t=this.Je.get(e);return t||(t=new mn(U),this.Je=this.Je.insert(e,t)),t}rt(e){const t=null!==this.ot(e);return t||v("WatchChangeAggregator","Detected inactive target",e),t}ot(e){const t=this.ze.get(e);return t&&t.Ne?null:this.Ge.At(e)}it(e){this.ze.set(e,new bi),this.Ge.getRemoteKeysForTarget(e).forEach(t=>{this.et(e,t,null)})}Et(e,t){return this.Ge.getRemoteKeysForTarget(e).has(t)}}function Ei(){return new hn(X.comparator)}function Si(){return new hn(X.comparator)}const xi={asc:"ASCENDING",desc:"DESCENDING"},Ni={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},Ci={and:"AND",or:"OR"};class Di{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function Ai(e,t){return e.useProto3Json||Ke(t)?t:{value:t}}function ki(e,t){return e.useProto3Json?`${new Date(1e3*t.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+t.nanoseconds).slice(-9)}Z`:{seconds:""+t.seconds,nanos:t.nanoseconds}}function Mi(e,t){return e.useProto3Json?t.toBase64():t.toUint8Array()}function Ri(e,t){return ki(e,t.toTimestamp())}function Fi(e){return S(!!e,49232),de.fromTimestamp((function(e){const t=_n(e);return new he(t.seconds,t.nanos)})(e))}function Vi(e,t){return Pi(e,t).canonicalString()}function Pi(e,t){const n=(function(e){return new H(["projects",e.projectId,"databases",e.database])})(e).child("documents");return void 0===t?n:n.child(t)}function Oi(e){const t=H.fromString(e);return S(lo(t),10190,{key:t.toString()}),t}function Li(e,t){return Vi(e.databaseId,t.path)}function qi(e,t){const n=Oi(t);if(n.get(1)!==e.databaseId.projectId)throw new C(N.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+n.get(1)+" vs "+e.databaseId.projectId);if(n.get(3)!==e.databaseId.database)throw new C(N.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+n.get(3)+" vs "+e.databaseId.database);return new X(Gi(n))}function Ui(e,t){return Vi(e.databaseId,t)}function Bi(e){const t=Oi(e);return 4===t.length?H.emptyPath():Gi(t)}function zi(e){return new H(["projects",e.databaseId.projectId,"databases",e.databaseId.database]).canonicalString()}function Gi(e){return S(e.length>4&&"documents"===e.get(4),29091,{key:e.toString()}),e.popFirst(5)}function $i(e,t,n){return{name:Li(e,t),fields:n.value.mapValue.fields}}function Ki(e,t,n){const r=qi(e,t.name),s=Fi(t.updateTime),i=t.createTime?Fi(t.createTime):de.min(),o=new ur({mapValue:{fields:t.fields}}),a=hr.newFoundDocument(r,s,i,o);return n&&a.setHasCommittedMutations(),n?a.setHasCommittedMutations():a}function Qi(e,t){return"found"in t?(function(e,t){S(!!t.found,43571),t.found.name,t.found.updateTime;const n=qi(e,t.found.name),r=Fi(t.found.updateTime),s=t.found.createTime?Fi(t.found.createTime):de.min(),i=new ur({mapValue:{fields:t.found.fields}});return hr.newFoundDocument(n,r,s,i)})(e,t):"missing"in t?(function(e,t){S(!!t.missing,3894),S(!!t.readTime,22933);const n=qi(e,t.missing),r=Fi(t.readTime);return hr.newNoDocument(n,r)})(e,t):T(7234,{result:t})}function ji(e,t){let n;if("targetChange"in t){t.targetChange;const r=(function(e){return"NO_CHANGE"===e?0:"ADD"===e?1:"REMOVE"===e?2:"CURRENT"===e?3:"RESET"===e?4:T(39313,{state:e})})(t.targetChange.targetChangeType||"NO_CHANGE"),s=t.targetChange.targetIds||[],i=(function(e,t){return e.useProto3Json?(S(void 0===t||"string"==typeof t,58123),vn.fromBase64String(t||"")):(S(void 0===t||t instanceof Buffer||t instanceof Uint8Array,16193),vn.fromUint8Array(t||new Uint8Array))})(e,t.targetChange.resumeToken),o=t.targetChange.cause,a=o&&(function(e){const t=void 0===e.code?N.UNKNOWN:ui(e.code);return new C(t,e.message||"")})(o);n=new _i(r,s,i,a||null)}else if("documentChange"in t){t.documentChange;const r=t.documentChange;r.document,r.document.name,r.document.updateTime;const s=qi(e,r.document.name),i=Fi(r.document.updateTime),o=r.document.createTime?Fi(r.document.createTime):de.min(),a=new ur({mapValue:{fields:r.document.fields}}),c=hr.newFoundDocument(s,i,o,a),u=r.targetIds||[],l=r.removedTargetIds||[];n=new vi(u,l,c.key,c)}else if("documentDelete"in t){t.documentDelete;const r=t.documentDelete;r.document;const s=qi(e,r.document),i=r.readTime?Fi(r.readTime):de.min(),o=hr.newNoDocument(s,i),a=r.removedTargetIds||[];n=new vi([],a,o.key,o)}else if("documentRemove"in t){t.documentRemove;const r=t.documentRemove;r.document;const s=qi(e,r.document),i=r.removedTargetIds||[];n=new vi([],i,s,null)}else{if(!("filter"in t))return T(11601,{Rt:t});{t.filter;const e=t.filter;e.targetId;const{count:r=0,unchangedNames:s}=e,i=new ii(r,s),o=e.targetId;n=new Ii(o,i)}}return n}function Wi(e,t){let n;if(t instanceof Ws)n={update:$i(e,t.key,t.value)};else if(t instanceof Zs)n={delete:Li(e,t.key)};else if(t instanceof Hs)n={update:$i(e,t.key,t.data),updateMask:uo(t.fieldMask)};else{if(!(t instanceof ei))return T(16599,{Vt:t.type});n={verify:Li(e,t.key)}}return t.fieldTransforms.length>0&&(n.updateTransforms=t.fieldTransforms.map(e=>(function(e,t){const n=t.transform;if(n instanceof Ds)return{fieldPath:t.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(n instanceof As)return{fieldPath:t.field.canonicalString(),appendMissingElements:{values:n.elements}};if(n instanceof Ms)return{fieldPath:t.field.canonicalString(),removeAllFromArray:{values:n.elements}};if(n instanceof Fs)return{fieldPath:t.field.canonicalString(),increment:n.Ae};throw T(20930,{transform:t.transform})})(0,e))),t.precondition.isNone||(n.currentDocument=(function(e,t){return void 0!==t.updateTime?{updateTime:Ri(e,t.updateTime)}:void 0!==t.exists?{exists:t.exists}:T(27497)})(e,t.precondition)),n}function Hi(e,t){const n=t.currentDocument?(function(e){return void 0!==e.updateTime?Us.updateTime(Fi(e.updateTime)):void 0!==e.exists?Us.exists(e.exists):Us.none()})(t.currentDocument):Us.none(),r=t.updateTransforms?t.updateTransforms.map(t=>(function(e,t){let n=null;if("setToServerValue"in t)S("REQUEST_TIME"===t.setToServerValue,16630,{proto:t}),n=new Ds;else if("appendMissingElements"in t){const e=t.appendMissingElements.values||[];n=new As(e)}else if("removeAllFromArray"in t){const e=t.removeAllFromArray.values||[];n=new Ms(e)}else"increment"in t?n=new Fs(e,t.increment):T(16584,{proto:t});const r=Y.fromServerFormat(t.fieldPath);return new Os(r,n)})(e,t)):[];if(t.update){t.update.name;const s=qi(e,t.update.name),i=new ur({mapValue:{fields:t.update.fields}});if(t.updateMask){const e=(function(e){const t=e.fieldPaths||[];return new yn(t.map(e=>Y.fromServerFormat(e)))})(t.updateMask);return new Hs(s,i,e,n,r)}return new Ws(s,i,n,r)}if(t.delete){const r=qi(e,t.delete);return new Zs(r,n)}if(t.verify){const r=qi(e,t.verify);return new ei(r,n)}return T(1463,{proto:t})}function Ji(e,t){return e&&e.length>0?(S(void 0!==t,14353),e.map(e=>(function(e,t){let n=e.updateTime?Fi(e.updateTime):Fi(t);return n.isEqual(de.min())&&(n=Fi(t)),new qs(n,e.transformResults||[])})(e,t))):[]}function Yi(e,t){return{documents:[Ui(e,t.path)]}}function Xi(e,t){const n={structuredQuery:{}},r=t.path;let s;null!==t.collectionGroup?(s=r,n.structuredQuery.from=[{collectionId:t.collectionGroup,allDescendants:!0}]):(s=r.popLast(),n.structuredQuery.from=[{collectionId:r.lastSegment()}]),n.parent=Ui(e,s);const i=(function(e){if(0!==e.length)return co(vr.create(e,"and"))})(t.filters);i&&(n.structuredQuery.where=i);const o=(function(e){if(0!==e.length)return e.map(e=>(function(e){return{field:oo(e.field),direction:ro(e.dir)}})(e))})(t.orderBy);o&&(n.structuredQuery.orderBy=o);const a=Ai(e,t.limit);return null!==a&&(n.structuredQuery.limit=a),t.startAt&&(n.structuredQuery.startAt=(function(e){return{before:e.inclusive,values:e.position}})(t.startAt)),t.endAt&&(n.structuredQuery.endAt=(function(e){return{before:!e.inclusive,values:e.position}})(t.endAt)),{ft:n,parent:s}}function Zi(e,t,n,r){const{ft:s,parent:i}=Xi(e,t),o={},a=[];let c=0;return n.forEach(e=>{const t=r?e.alias:"aggregate_"+c++;o[t]=e.alias,"count"===e.aggregateType?a.push({alias:t,count:{}}):"avg"===e.aggregateType?a.push({alias:t,avg:{field:oo(e.fieldPath)}}):"sum"===e.aggregateType&&a.push({alias:t,sum:{field:oo(e.fieldPath)}})}),{request:{structuredAggregationQuery:{aggregations:a,structuredQuery:s.structuredQuery},parent:s.parent},gt:o,parent:i}}function eo(e){let t=Bi(e.parent);const n=e.structuredQuery,r=n.from?n.from.length:0;let s=null;if(r>0){S(1===r,65062);const e=n.from[0];e.allDescendants?s=e.collectionId:t=t.child(e.collectionId)}let i=[];n.where&&(i=(function(e){const t=no(e);return t instanceof vr&&br(t)?t.getFilters():[t]})(n.where));let o=[];n.orderBy&&(o=(function(e){return e.map(e=>(function(e){return new gr(ao(e.field),(function(e){switch(e){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(e.direction))})(e))})(n.orderBy));let a=null;n.limit&&(a=(function(e){let t;return t="object"==typeof e?e.value:e,Ke(t)?null:t})(n.limit));let c=null;n.startAt&&(c=(function(e){const t=!!e.before,n=e.values||[];return new dr(n,t)})(n.startAt));let u=null;return n.endAt&&(u=(function(e){const t=!e.before,n=e.values||[];return new dr(n,t)})(n.endAt)),Kr(t,s,o,i,a,"F",c,u)}function to(e,t){const n=(function(e){switch(e){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return T(28987,{purpose:e})}})(t.purpose);return null==n?null:{"goog-listen-tags":n}}function no(e){return void 0!==e.unaryFilter?(function(e){switch(e.unaryFilter.op){case"IS_NAN":const t=ao(e.unaryFilter.field);return wr.create(t,"==",{doubleValue:NaN});case"IS_NULL":const n=ao(e.unaryFilter.field);return wr.create(n,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const r=ao(e.unaryFilter.field);return wr.create(r,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const s=ao(e.unaryFilter.field);return wr.create(s,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return T(61313);default:return T(60726)}})(e):void 0!==e.fieldFilter?(function(e){return wr.create(ao(e.fieldFilter.field),(function(e){switch(e){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return T(58110);default:return T(50506)}})(e.fieldFilter.op),e.fieldFilter.value)})(e):void 0!==e.compositeFilter?(function(e){return vr.create(e.compositeFilter.filters.map(e=>no(e)),(function(e){switch(e){case"AND":return"and";case"OR":return"or";default:return T(1026)}})(e.compositeFilter.op))})(e):T(30097,{filter:e})}function ro(e){return xi[e]}function so(e){return Ni[e]}function io(e){return Ci[e]}function oo(e){return{fieldPath:e.canonicalString()}}function ao(e){return Y.fromServerFormat(e.fieldPath)}function co(e){return e instanceof wr?(function(e){if("=="===e.op){if(Zn(e.value))return{unaryFilter:{field:oo(e.field),op:"IS_NAN"}};if(Xn(e.value))return{unaryFilter:{field:oo(e.field),op:"IS_NULL"}}}else if("!="===e.op){if(Zn(e.value))return{unaryFilter:{field:oo(e.field),op:"IS_NOT_NAN"}};if(Xn(e.value))return{unaryFilter:{field:oo(e.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:oo(e.field),op:so(e.op),value:e.value}}})(e):e instanceof vr?(function(e){const t=e.getFilters().map(e=>co(e));return 1===t.length?t[0]:{compositeFilter:{op:io(e.op),filters:t}}})(e):T(54877,{filter:e})}function uo(e){const t=[];return e.fields.forEach(e=>t.push(e.canonicalString())),{fieldPaths:t}}function lo(e){return e.length>=4&&"projects"===e.get(0)&&"databases"===e.get(2)}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class ho{constructor(e,t,n,r,s=de.min(),i=de.min(),o=vn.EMPTY_BYTE_STRING,a=null){this.target=e,this.targetId=t,this.purpose=n,this.sequenceNumber=r,this.snapshotVersion=s,this.lastLimboFreeSnapshotVersion=i,this.resumeToken=o,this.expectedCount=a}withSequenceNumber(e){return new ho(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new ho(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new ho(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new ho(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class fo{constructor(e){this.yt=e}}function mo(e,t){let n;if(t.document)n=Ki(e.yt,t.document,!!t.hasCommittedMutations);else if(t.noDocument){const e=X.fromSegments(t.noDocument.path),r=wo(t.noDocument.readTime);n=hr.newNoDocument(e,r),t.hasCommittedMutations&&n.setHasCommittedMutations()}else{if(!t.unknownDocument)return T(56709);{const e=X.fromSegments(t.unknownDocument.path),r=wo(t.unknownDocument.version);n=hr.newUnknownDocument(e,r)}}return t.readTime&&n.setReadTime((function(e){const t=new he(e[0],e[1]);return de.fromTimestamp(t)})(t.readTime)),n}function go(e,t){const n=t.key,r={prefixPath:n.getCollectionPath().popLast().toArray(),collectionGroup:n.collectionGroup,documentId:n.path.lastSegment(),readTime:po(t.readTime),hasCommittedMutations:t.hasCommittedMutations};if(t.isFoundDocument())r.document=(function(e,t){return{name:Li(e,t.key),fields:t.data.value.mapValue.fields,updateTime:ki(e,t.version.toTimestamp()),createTime:ki(e,t.createTime.toTimestamp())}})(e.yt,t);else if(t.isNoDocument())r.noDocument={path:n.path.toArray(),readTime:yo(t.version)};else{if(!t.isUnknownDocument())return T(57904,{document:t});r.unknownDocument={path:n.path.toArray(),version:yo(t.version)}}return r}function po(e){const t=e.toTimestamp();return[t.seconds,t.nanoseconds]}function yo(e){const t=e.toTimestamp();return{seconds:t.seconds,nanoseconds:t.nanoseconds}}function wo(e){const t=new he(e.seconds,e.nanoseconds);return de.fromTimestamp(t)}function vo(e,t){const n=(t.baseMutations||[]).map(t=>Hi(e.yt,t));for(let e=0;e<t.mutations.length-1;++e){const n=t.mutations[e];if(e+1<t.mutations.length&&void 0!==t.mutations[e+1].transform){const r=t.mutations[e+1];n.updateTransforms=r.transform.fieldTransforms,t.mutations.splice(e+1,1),++e}}const r=t.mutations.map(t=>Hi(e.yt,t)),s=he.fromMillis(t.localWriteTimeMs);return new ti(t.batchId,s,n,r)}function Io(e){const t=wo(e.readTime),n=void 0!==e.lastLimboFreeSnapshotVersion?wo(e.lastLimboFreeSnapshotVersion):de.min();let r;return r=(function(e){return void 0!==e.documents})(e.query)?(function(e){const t=e.documents.length;return S(1===t,1966,{count:t}),Jr(Qr(Bi(e.documents[0])))})(e.query):(function(e){return Jr(eo(e))})(e.query),new ho(r,e.targetId,"TargetPurposeListen",e.lastListenSequenceNumber,t,n,vn.fromBase64String(e.resumeToken))}function _o(e,t){const n=yo(t.snapshotVersion),r=yo(t.lastLimboFreeSnapshotVersion);let s;s=Ur(t.target)?Yi(e.yt,t.target):Xi(e.yt,t.target).ft;const i=t.resumeToken.toBase64();return{targetId:t.targetId,canonicalId:Lr(t.target),readTime:n,resumeToken:i,lastListenSequenceNumber:t.sequenceNumber,lastLimboFreeSnapshotVersion:r,query:s}}function bo(e){const t=eo({parent:e.parent,structuredQuery:e.structuredQuery});return"LAST"===e.limitType?es(t,t.limit,"L"):t}function To(e,t){return new ri(t.largestBatchId,Hi(e.yt,t.overlayMutation))}function Eo(e,t){const n=t.path.lastSegment();return[e,He(t.path.popLast()),n]}function So(e,t,n,r){return{indexId:e,uid:t,sequenceNumber:n,readTime:yo(r.readTime),documentKey:He(r.documentKey.path),largestBatchId:r.largestBatchId}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class xo{getBundleMetadata(e,t){return No(e).get(t).next(e=>{if(e)return(function(e){return{id:e.bundleId,createTime:wo(e.createTime),version:e.version}})(e)})}saveBundleMetadata(e,t){return No(e).put((function(e){return{bundleId:e.id,createTime:yo(Fi(e.createTime)),version:e.version}})(t))}getNamedQuery(e,t){return Co(e).get(t).next(e=>{if(e)return(function(e){return{name:e.name,query:bo(e.bundledQuery),readTime:wo(e.readTime)}})(e)})}saveNamedQuery(e,t){return Co(e).put((function(e){return{name:e.name,readTime:yo(Fi(e.readTime)),bundledQuery:e.bundledQuery}})(t))}}function No(e){return on(e,kt)}function Co(e){return on(e,Mt)}
/**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Do{constructor(e,t){this.serializer=e,this.userId=t}static wt(e,t){const n=t.uid||"";return new Do(e,n)}getOverlay(e,t){return Ao(e).get(Eo(this.userId,t)).next(e=>e?To(this.serializer,e):null)}getOverlays(e,t){const n=ms();return Ce.forEach(t,t=>this.getOverlay(e,t).next(e=>{null!==e&&n.set(t,e)})).next(()=>n)}saveOverlays(e,t,n){const r=[];return n.forEach((n,s)=>{const i=new ri(t,s);r.push(this.St(e,i))}),Ce.waitFor(r)}removeOverlaysForBatchId(e,t,n){const r=new Set;t.forEach(e=>r.add(He(e.getCollectionPath())));const s=[];return r.forEach(t=>{const r=IDBKeyRange.bound([this.userId,t,n],[this.userId,t,n+1],!1,!0);s.push(Ao(e).Z(Kt,r))}),Ce.waitFor(s)}getOverlaysForCollection(e,t,n){const r=ms(),s=He(t),i=IDBKeyRange.bound([this.userId,s,n],[this.userId,s,Number.POSITIVE_INFINITY],!0);return Ao(e).J(Kt,i).next(e=>{for(const t of e){const e=To(this.serializer,t);r.set(e.getKey(),e)}return r})}getOverlaysForCollectionGroup(e,t,n,r){const s=ms();let i;const o=IDBKeyRange.bound([this.userId,t,n],[this.userId,t,Number.POSITIVE_INFINITY],!0);return Ao(e).ee({index:jt,range:o},(e,t,n)=>{const o=To(this.serializer,t);s.size()<r||o.largestBatchId===i?(s.set(o.getKey(),o),i=o.largestBatchId):n.done()}).next(()=>s)}St(e,t){return Ao(e).put((function(e,t,n){const[r,s,i]=Eo(t,n.mutation.key);return{userId:t,collectionPath:s,documentId:i,collectionGroup:n.mutation.key.getCollectionGroup(),largestBatchId:n.largestBatchId,overlayMutation:Wi(e.yt,n.mutation)}})(this.serializer,this.userId,t))}}function Ao(e){return on(e,Gt)}
/**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class ko{bt(e){return on(e,Ht)}getSessionToken(e){return this.bt(e).get("sessionToken").next(e=>{const t=e?.value;return t?vn.fromUint8Array(t):vn.EMPTY_BYTE_STRING})}setSessionToken(e,t){return this.bt(e).put({name:"sessionToken",value:t.toUint8Array()})}}
/**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Mo{constructor(){}Dt(e,t){this.Ct(e,t),t.vt()}Ct(e,t){if("nullValue"in e)this.Ft(t,5);else if("booleanValue"in e)this.Ft(t,10),t.Mt(e.booleanValue?1:0);else if("integerValue"in e)this.Ft(t,15),t.Mt(bn(e.integerValue));else if("doubleValue"in e){const n=bn(e.doubleValue);isNaN(n)?this.Ft(t,13):(this.Ft(t,15),Qe(n)?t.Mt(0):t.Mt(n))}else if("timestampValue"in e){let n=e.timestampValue;this.Ft(t,20),"string"==typeof n&&(n=_n(n)),t.xt(`${n.seconds||""}`),t.Mt(n.nanos||0)}else if("stringValue"in e)this.Ot(e.stringValue,t),this.Nt(t);else if("bytesValue"in e)this.Ft(t,30),t.Bt(Tn(e.bytesValue)),this.Nt(t);else if("referenceValue"in e)this.Lt(e.referenceValue,t);else if("geoPointValue"in e){const n=e.geoPointValue;this.Ft(t,45),t.Mt(n.latitude||0),t.Mt(n.longitude||0)}else"mapValue"in e?rr(e)?this.Ft(t,Number.MAX_SAFE_INTEGER):tr(e)?this.kt(e.mapValue,t):(this.qt(e.mapValue,t),this.Nt(t)):"arrayValue"in e?(this.Qt(e.arrayValue,t),this.Nt(t)):T(19022,{$t:e})}Ot(e,t){this.Ft(t,25),this.Ut(e,t)}Ut(e,t){t.xt(e)}qt(e,t){const n=e.fields||{};this.Ft(t,55);for(const e of Object.keys(n))this.Ot(e,t),this.Ct(n[e],t)}kt(e,t){const n=e.fields||{};this.Ft(t,53);const r=Ln,s=n[r].arrayValue?.values?.length||0;this.Ft(t,15),t.Mt(bn(s)),this.Ot(r,t),this.Ct(n[r],t)}Qt(e,t){const n=e.values||[];this.Ft(t,50);for(const e of n)this.Ct(e,t)}Lt(e,t){this.Ft(t,37),X.fromName(e).path.forEach(e=>{this.Ft(t,60),this.Ut(e,t)})}Ft(e,t){e.Mt(t)}Nt(e){e.Mt(2)}}Mo.Kt=new Mo;
/**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law | agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES | CONDITIONS OF ANY KIND, either express | implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
const Ro=255;function Fo(e){if(0===e)return 8;let t=0;return e>>4||(t+=4,e<<=4),e>>6||(t+=2,e<<=2),e>>7||(t+=1),t}function Vo(e){const t=64-(function(e){let t=0;for(let n=0;n<8;++n){const r=Fo(255&e[n]);if(t+=r,8!==r)break}return t})(e);return Math.ceil(t/8)}class Po{constructor(){this.buffer=new Uint8Array(1024),this.position=0}Wt(e){const t=e[Symbol.iterator]();let n=t.next();for(;!n.done;)this.Gt(n.value),n=t.next();this.zt()}jt(e){const t=e[Symbol.iterator]();let n=t.next();for(;!n.done;)this.Jt(n.value),n=t.next();this.Ht()}Yt(e){for(const t of e){const e=t.charCodeAt(0);if(e<128)this.Gt(e);else if(e<2048)this.Gt(960|e>>>6),this.Gt(128|63&e);else if(t<"\ud800"||"\udbff"<t)this.Gt(480|e>>>12),this.Gt(128|63&e>>>6),this.Gt(128|63&e);else{const e=t.codePointAt(0);this.Gt(240|e>>>18),this.Gt(128|63&e>>>12),this.Gt(128|63&e>>>6),this.Gt(128|63&e)}}this.zt()}Zt(e){for(const t of e){const e=t.charCodeAt(0);if(e<128)this.Jt(e);else if(e<2048)this.Jt(960|e>>>6),this.Jt(128|63&e);else if(t<"\ud800"||"\udbff"<t)this.Jt(480|e>>>12),this.Jt(128|63&e>>>6),this.Jt(128|63&e);else{const e=t.codePointAt(0);this.Jt(240|e>>>18),this.Jt(128|63&e>>>12),this.Jt(128|63&e>>>6),this.Jt(128|63&e)}}this.Ht()}Xt(e){const t=this.en(e),n=Vo(t);this.tn(1+n),this.buffer[this.position++]=255&n;for(let e=t.length-n;e<t.length;++e)this.buffer[this.position++]=255&t[e]}nn(e){const t=this.en(e),n=Vo(t);this.tn(1+n),this.buffer[this.position++]=~(255&n);for(let e=t.length-n;e<t.length;++e)this.buffer[this.position++]=~(255&t[e])}rn(){this.sn(Ro),this.sn(255)}_n(){this.an(Ro),this.an(255)}reset(){this.position=0}seed(e){this.tn(e.length),this.buffer.set(e,this.position),this.position+=e.length}un(){return this.buffer.slice(0,this.position)}en(e){const t=(function(e){const t=new DataView(new ArrayBuffer(8));return t.setFloat64(0,e,!1),new Uint8Array(t.buffer)})(e),n=!!(128&t[0]);t[0]^=n?255:128;for(let e=1;e<t.length;++e)t[e]^=n?255:0;return t}Gt(e){const t=255&e;0===t?(this.sn(0),this.sn(255)):t===Ro?(this.sn(Ro),this.sn(0)):this.sn(t)}Jt(e){const t=255&e;0===t?(this.an(0),this.an(255)):t===Ro?(this.an(Ro),this.an(0)):this.an(e)}zt(){this.sn(0),this.sn(1)}Ht(){this.an(0),this.an(1)}sn(e){this.tn(1),this.buffer[this.position++]=e}an(e){this.tn(1),this.buffer[this.position++]=~e}tn(e){const t=e+this.position;if(t<=this.buffer.length)return;let n=2*this.buffer.length;n<t&&(n=t);const r=new Uint8Array(n);r.set(this.buffer),this.buffer=r}}class Oo{constructor(e){this.cn=e}Bt(e){this.cn.Wt(e)}xt(e){this.cn.Yt(e)}Mt(e){this.cn.Xt(e)}vt(){this.cn.rn()}}class Lo{constructor(e){this.cn=e}Bt(e){this.cn.jt(e)}xt(e){this.cn.Zt(e)}Mt(e){this.cn.nn(e)}vt(){this.cn._n()}}class qo{constructor(){this.cn=new Po,this.ln=new Oo(this.cn),this.hn=new Lo(this.cn)}seed(e){this.cn.seed(e)}Pn(e){return 0===e?this.ln:this.hn}un(){return this.cn.un()}reset(){this.cn.reset()}}
/**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Uo{constructor(e,t,n,r){this.Tn=e,this.In=t,this.En=n,this.dn=r}An(){const e=this.dn.length,t=0===e||255===this.dn[e-1]?e+1:e,n=new Uint8Array(t);return n.set(this.dn,0),t!==e?n.set([0],this.dn.length):++n[n.length-1],new Uo(this.Tn,this.In,this.En,n)}Rn(e,t,n){return{indexId:this.Tn,uid:e,arrayValue:Go(this.En),directionalValue:Go(this.dn),orderedDocumentKey:Go(t),documentKey:n.path.toArray()}}Vn(e,t,n){const r=this.Rn(e,t,n);return[r.indexId,r.uid,r.arrayValue,r.directionalValue,r.orderedDocumentKey,r.documentKey]}}function Bo(e,t){let n=e.Tn-t.Tn;return 0!==n?n:(n=zo(e.En,t.En),0!==n?n:(n=zo(e.dn,t.dn),0!==n?n:X.comparator(e.In,t.In)))}function zo(e,t){for(let n=0;n<e.length&&n<t.length;++n){const r=e[n]-t[n];if(0!==r)return r}return e.length-t.length}function Go(e){return(0,l.isSafariOrWebkit)()?(function(e){let t="";for(let n=0;n<e.length;n++)t+=String.fromCharCode(e[n]);return t})(e):e}function $o(e){return"string"!=typeof e?e:(function(e){const t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}
/**
    * @license
    * Copyright 2022 Google LLC
    *
    * Licensed under the Apache License, Version 2.0 (the "License");
    * you may not use this file except in compliance with the License.
    * You may obtain a copy of the License at
    *
    *   http://www.apache.org/licenses/LICENSE-2.0
    *
    * Unless required by applicable law or agreed to in writing, software
    * distributed under the License is distributed on an "AS IS" BASIS,
    * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    * See the License for the specific language governing permissions and
    * limitations under the License.
    */)(e)}class Ko{constructor(e){this.mn=new mn((e,t)=>Y.comparator(e.field,t.field)),this.collectionId=null!=e.collectionGroup?e.collectionGroup:e.path.lastSegment(),this.fn=e.orderBy,this.gn=[];for(const t of e.filters){const e=t;e.isInequality()?this.mn=this.mn.add(e):this.gn.push(e)}}get pn(){return this.mn.size>1}yn(e){if(S(e.collectionGroup===this.collectionId,49279),this.pn)return!1;const t=ge(e);if(void 0!==t&&!this.wn(t))return!1;const n=pe(e);let r=new Set,s=0,i=0;for(;s<n.length&&this.wn(n[s]);++s)r=r.add(n[s].fieldPath.canonicalString());if(s===n.length)return!0;if(this.mn.size>0){const e=this.mn.getIterator().getNext();if(!r.has(e.field.canonicalString())){const t=n[s];if(!this.Sn(e,t)||!this.bn(this.fn[i++],t))return!1}++s}for(;s<n.length;++s){const e=n[s];if(i>=this.fn.length||!this.bn(this.fn[i++],e))return!1}return!0}Dn(){if(this.pn)return null;let e=new mn(Y.comparator);const t=[];for(const n of this.gn)if(!n.field.isKeyField())if("array-contains"===n.op||"array-contains-any"===n.op)t.push(new we(n.field,2));else{if(e.has(n.field))continue;e=e.add(n.field),t.push(new we(n.field,0))}for(const n of this.fn)n.field.isKeyField()||e.has(n.field)||(e=e.add(n.field),t.push(new we(n.field,"asc"===n.dir?0:1)));return new me(me.UNKNOWN_ID,this.collectionId,t,Ie.empty())}wn(e){for(const t of this.gn)if(this.Sn(t,e))return!0;return!1}Sn(e,t){if(void 0===e||!e.field.isEqual(t.fieldPath))return!1;const n="array-contains"===e.op||"array-contains-any"===e.op;return 2===t.kind===n}bn(e,t){return!!e.field.isEqual(t.fieldPath)&&(0===t.kind&&"asc"===e.dir||1===t.kind&&"desc"===e.dir)}}
/**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Qo(e){if(S(e instanceof wr||e instanceof vr,20012),e instanceof wr){if(e instanceof Rr){const t=e.value.arrayValue?.values?.map(t=>wr.create(e.field,"==",t))||[];return vr.create(t,"or")}return e}const t=e.filters.map(e=>Qo(e));return vr.create(t,e.op)}function jo(e){if(0===e.getFilters().length)return[];const t=Yo(Qo(e));return S(Jo(t),7391),Wo(t)||Ho(t)?[t]:t.getFilters()}function Wo(e){return e instanceof wr}function Ho(e){return e instanceof vr&&br(e)}function Jo(e){return Wo(e)||Ho(e)||(function(e){if(e instanceof vr&&_r(e)){for(const t of e.getFilters())if(!Wo(t)&&!Ho(t))return!1;return!0}return!1})(e)}function Yo(e){if(S(e instanceof wr||e instanceof vr,34018),e instanceof wr)return e;if(1===e.filters.length)return Yo(e.filters[0]);const t=e.filters.map(e=>Yo(e));let n=vr.create(t,e.op);return n=ea(n),Jo(n)?n:(S(n instanceof vr,64498),S(Ir(n),40251),S(n.filters.length>1,57927),n.filters.reduce((e,t)=>Xo(e,t)))}function Xo(e,t){let n;return S(e instanceof wr||e instanceof vr,38388),S(t instanceof wr||t instanceof vr,25473),n=e instanceof wr?t instanceof wr?(function(e,t){return vr.create([e,t],"and")})(e,t):Zo(e,t):t instanceof wr?Zo(t,e):(function(e,t){if(S(e.filters.length>0&&t.filters.length>0,48005),Ir(e)&&Ir(t))return xr(e,t.getFilters());const n=_r(e)?e:t,r=_r(e)?t:e,s=n.filters.map(e=>Xo(e,r));return vr.create(s,"or")})(e,t),ea(n)}function Zo(e,t){if(Ir(t))return xr(t,e.getFilters());{const n=t.filters.map(t=>Xo(e,t));return vr.create(n,"or")}}function ea(e){if(S(e instanceof wr||e instanceof vr,11850),e instanceof wr)return e;const t=e.getFilters();if(1===t.length)return ea(t[0]);if(Tr(e))return e;const n=t.map(e=>ea(e)),r=[];return n.forEach(t=>{t instanceof wr?r.push(t):t instanceof vr&&(t.op===e.op?r.push(...t.filters):r.push(t))}),1===r.length?r[0]:vr.create(r,e.op)
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */}class ta{constructor(){this.Cn=new na}addToCollectionParentIndex(e,t){return this.Cn.add(t),Ce.resolve()}getCollectionParents(e,t){return Ce.resolve(this.Cn.getEntries(t))}addFieldIndex(e,t){return Ce.resolve()}deleteFieldIndex(e,t){return Ce.resolve()}deleteAllFieldIndexes(e){return Ce.resolve()}createTargetIndexes(e,t){return Ce.resolve()}getDocumentsMatchingTarget(e,t){return Ce.resolve(null)}getIndexType(e,t){return Ce.resolve(0)}getFieldIndexes(e,t){return Ce.resolve([])}getNextCollectionGroupToUpdate(e){return Ce.resolve(null)}getMinOffset(e,t){return Ce.resolve(Te.min())}getMinOffsetFromCollectionGroup(e,t){return Ce.resolve(Te.min())}updateCollectionGroup(e,t,n){return Ce.resolve()}updateIndexEntries(e,t){return Ce.resolve()}}class na{constructor(){this.index={}}add(e){const t=e.lastSegment(),n=e.popLast(),r=this.index[t]||new mn(H.comparator),s=!r.has(n);return this.index[t]=r.add(n),s}has(e){const t=e.lastSegment(),n=e.popLast(),r=this.index[t];return r&&r.has(n)}getEntries(e){return(this.index[e]||new mn(H.comparator)).toArray()}}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const ra="IndexedDbIndexManager",sa=new Uint8Array(0);class ia{constructor(e,t){this.databaseId=t,this.vn=new na,this.Fn=new cs(e=>Lr(e),(e,t)=>qr(e,t)),this.uid=e.uid||""}addToCollectionParentIndex(e,t){if(!this.vn.has(t)){const n=t.lastSegment(),r=t.popLast();e.addOnCommittedListener(()=>{this.vn.add(t)});const s={collectionId:n,parent:He(r)};return oa(e).put(s)}return Ce.resolve()}getCollectionParents(e,t){const n=[],r=IDBKeyRange.bound([t,""],[Q(t),""],!1,!0);return oa(e).J(r).next(e=>{for(const r of e){if(r.collectionId!==t)break;n.push(Xe(r.parent))}return n})}addFieldIndex(e,t){const n=ca(e),r=(function(e){return{indexId:e.indexId,collectionGroup:e.collectionGroup,fields:e.fields.map(e=>[e.fieldPath.canonicalString(),e.kind])}})(t);delete r.indexId;const s=n.add(r);if(t.indexState){const n=ua(e);return s.next(e=>{n.put(So(e,this.uid,t.indexState.sequenceNumber,t.indexState.offset))})}return s.next()}deleteFieldIndex(e,t){const n=ca(e),r=ua(e),s=aa(e);return n.delete(t.indexId).next(()=>r.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0))).next(()=>s.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0)))}deleteAllFieldIndexes(e){const t=ca(e),n=aa(e),r=ua(e);return t.Z().next(()=>n.Z()).next(()=>r.Z())}createTargetIndexes(e,t){return Ce.forEach(this.Mn(t),t=>this.getIndexType(e,t).next(n=>{if(0===n||1===n){const n=new Ko(t).Dn();if(null!=n)return this.addFieldIndex(e,n)}}))}getDocumentsMatchingTarget(e,t){const n=aa(e);let r=!0;const s=new Map;return Ce.forEach(this.Mn(t),t=>this.xn(e,t).next(e=>{r&&(r=!!e),s.set(t,e)})).next(()=>{if(r){let e=vs();const r=[];return Ce.forEach(s,(s,i)=>{v(ra,`Using index ${(function(e){return`id=${e.indexId}|cg=${e.collectionGroup}|f=${e.fields.map(e=>`${e.fieldPath}:${e.kind}`).join(",")}`})(s)} to execute ${Lr(t)}`);const o=(function(e,t){const n=ge(t);if(void 0===n)return null;for(const t of Br(e,n.fieldPath))switch(t.op){case"array-contains-any":return t.value.arrayValue.values||[];case"array-contains":return[t.value]}return null})(i,s),a=(function(e,t){const n=new Map;for(const r of pe(t))for(const t of Br(e,r.fieldPath))switch(t.op){case"==":case"in":n.set(r.fieldPath.canonicalString(),t.value);break;case"not-in":case"!=":return n.set(r.fieldPath.canonicalString(),t.value),Array.from(n.values())}return null})(i,s),c=(function(e,t){const n=[];let r=!0;for(const s of pe(t)){const t=0===s.kind?zr(e,s.fieldPath,e.startAt):Gr(e,s.fieldPath,e.startAt);n.push(t.value),r&&(r=t.inclusive)}return new dr(n,r)})(i,s),u=(function(e,t){const n=[];let r=!0;for(const s of pe(t)){const t=0===s.kind?Gr(e,s.fieldPath,e.endAt):zr(e,s.fieldPath,e.endAt);n.push(t.value),r&&(r=t.inclusive)}return new dr(n,r)})(i,s),l=this.On(s,i,c),h=this.On(s,i,u),d=this.Nn(s,i,a),f=this.Bn(s.indexId,o,l,c.inclusive,h,u.inclusive,d);return Ce.forEach(f,s=>n.Y(s,t.limit).next(t=>{t.forEach(t=>{const n=X.fromSegments(t.documentKey);e.has(n)||(e=e.add(n),r.push(n))})}))}).next(()=>r)}return Ce.resolve(null)})}Mn(e){let t=this.Fn.get(e);return t||(t=0===e.filters.length?[e]:jo(vr.create(e.filters,"and")).map(t=>Or(e.path,e.collectionGroup,e.orderBy,t.getFilters(),e.limit,e.startAt,e.endAt)),this.Fn.set(e,t),t)}Bn(e,t,n,r,s,i,o){const a=(null!=t?t.length:1)*Math.max(n.length,s.length),c=a/(null!=t?t.length:1),u=[];for(let l=0;l<a;++l){const a=t?this.Ln(t[l/c]):sa,h=this.kn(e,a,n[l%c],r),d=this.qn(e,a,s[l%c],i),f=o.map(t=>this.kn(e,a,t,!0));u.push(...this.createRange(h,d,f))}return u}kn(e,t,n,r){const s=new Uo(e,X.empty(),t,n);return r?s:s.An()}qn(e,t,n,r){const s=new Uo(e,X.empty(),t,n);return r?s.An():s}xn(e,t){const n=new Ko(t),r=null!=t.collectionGroup?t.collectionGroup:t.path.lastSegment();return this.getFieldIndexes(e,r).next(e=>{let t=null;for(const r of e)n.yn(r)&&(!t||r.fields.length>t.fields.length)&&(t=r);return t})}getIndexType(e,t){let n=2;const r=this.Mn(t);return Ce.forEach(r,t=>this.xn(e,t).next(e=>{e?0!==n&&e.fields.length<(function(e){let t=new mn(Y.comparator),n=!1;for(const r of e.filters)for(const e of r.getFlattenedFilters())e.field.isKeyField()||("array-contains"===e.op||"array-contains-any"===e.op?n=!0:t=t.add(e.field));for(const n of e.orderBy)n.field.isKeyField()||(t=t.add(n.field));return t.size+(n?1:0)})(t)&&(n=1):n=0})).next(()=>(function(e){return null!==e.limit})(t)&&r.length>1&&2===n?1:n)}Qn(e,t){const n=new qo;for(const r of pe(e)){const e=t.data.field(r.fieldPath);if(null==e)return null;const s=n.Pn(r.kind);Mo.Kt.Dt(e,s)}return n.un()}Ln(e){const t=new qo;return Mo.Kt.Dt(e,t.Pn(0)),t.un()}$n(e,t){const n=new qo;return Mo.Kt.Dt(Hn(this.databaseId,t),n.Pn((function(e){const t=pe(e);return 0===t.length?0:t[t.length-1].kind})(e))),n.un()}Nn(e,t,n){if(null===n)return[];let r=[];r.push(new qo);let s=0;for(const i of pe(e)){const e=n[s++];for(const n of r)if(this.Un(t,i.fieldPath)&&Yn(e))r=this.Kn(r,i,e);else{const t=n.Pn(i.kind);Mo.Kt.Dt(e,t)}}return this.Wn(r)}On(e,t,n){return this.Nn(e,t,n.position)}Wn(e){const t=[];for(let n=0;n<e.length;++n)t[n]=e[n].un();return t}Kn(e,t,n){const r=[...e],s=[];for(const e of n.arrayValue.values||[])for(const n of r){const r=new qo;r.seed(n.un()),Mo.Kt.Dt(e,r.Pn(t.kind)),s.push(r)}return s}Un(e,t){return!!e.filters.find(e=>e instanceof wr&&e.field.isEqual(t)&&("in"===e.op||"not-in"===e.op))}getFieldIndexes(e,t){const n=ca(e),r=ua(e);return(t?n.J(Ft,IDBKeyRange.bound(t,t)):n.J()).next(e=>{const t=[];return Ce.forEach(e,e=>r.get([e.indexId,this.uid]).next(n=>{t.push((function(e,t){const n=t?new Ie(t.sequenceNumber,new Te(wo(t.readTime),new X(Xe(t.documentKey)),t.largestBatchId)):Ie.empty(),r=e.fields.map(([e,t])=>new we(Y.fromServerFormat(e),t));return new me(e.indexId,e.collectionGroup,r,n)})(e,n))})).next(()=>t)})}getNextCollectionGroupToUpdate(e){return this.getFieldIndexes(e).next(e=>0===e.length?null:(e.sort((e,t)=>{const n=e.indexState.sequenceNumber-t.indexState.sequenceNumber;return 0!==n?n:U(e.collectionGroup,t.collectionGroup)}),e[0].collectionGroup))}updateCollectionGroup(e,t,n){const r=ca(e),s=ua(e);return this.Gn(e).next(e=>r.J(Ft,IDBKeyRange.bound(t,t)).next(t=>Ce.forEach(t,t=>s.put(So(t.indexId,this.uid,e,n)))))}updateIndexEntries(e,t){const n=new Map;return Ce.forEach(t,(t,r)=>{const s=n.get(t.collectionGroup);return(s?Ce.resolve(s):this.getFieldIndexes(e,t.collectionGroup)).next(s=>(n.set(t.collectionGroup,s),Ce.forEach(s,n=>this.zn(e,t,n).next(t=>{const s=this.jn(r,n);return t.isEqual(s)?Ce.resolve():this.Jn(e,r,n,t,s)}))))})}Hn(e,t,n,r){return aa(e).put(r.Rn(this.uid,this.$n(n,t.key),t.key))}Yn(e,t,n,r){return aa(e).delete(r.Vn(this.uid,this.$n(n,t.key),t.key))}zn(e,t,n){const r=aa(e);let s=new mn(Bo);return r.ee({index:Bt,range:IDBKeyRange.only([n.indexId,this.uid,Go(this.$n(n,t))])},(e,r)=>{s=s.add(new Uo(n.indexId,t,$o(r.arrayValue),$o(r.directionalValue)))}).next(()=>s)}jn(e,t){let n=new mn(Bo);const r=this.Qn(t,e);if(null==r)return n;const s=ge(t);if(null!=s){const i=e.data.field(s.fieldPath);if(Yn(i))for(const s of i.arrayValue.values||[])n=n.add(new Uo(t.indexId,e.key,this.Ln(s),r))}else n=n.add(new Uo(t.indexId,e.key,sa,r));return n}Jn(e,t,n,r,s){v(ra,"Updating index entries for document '%s'",t.key);const i=[];return(function(e,t,n,r,s){const i=e.getIterator(),o=t.getIterator();let a=pn(i),c=pn(o);for(;a||c;){let e=!1,t=!1;if(a&&c){const r=n(a,c);r<0?t=!0:r>0&&(e=!0)}else null!=a?t=!0:e=!0;e?(r(c),c=pn(o)):t?(s(a),a=pn(i)):(a=pn(i),c=pn(o))}})(r,s,Bo,r=>{i.push(this.Hn(e,t,n,r))},r=>{i.push(this.Yn(e,t,n,r))}),Ce.waitFor(i)}Gn(e){let t=1;return ua(e).ee({index:Ot,reverse:!0,range:IDBKeyRange.upperBound([this.uid,Number.MAX_SAFE_INTEGER])},(e,n,r)=>{r.done(),t=n.sequenceNumber+1}).next(()=>t)}createRange(e,t,n){n=n.sort((e,t)=>Bo(e,t)).filter((e,t,n)=>!t||0!==Bo(e,n[t-1]));const r=[];r.push(e);for(const s of n){const n=Bo(s,e),i=Bo(s,t);if(0===n)r[0]=e.An();else if(n>0&&i<0)r.push(s),r.push(s.An());else if(i>0)break}r.push(t);const s=[];for(let e=0;e<r.length;e+=2){if(this.Zn(r[e],r[e+1]))return[];const t=r[e].Vn(this.uid,sa,X.empty()),n=r[e+1].Vn(this.uid,sa,X.empty());s.push(IDBKeyRange.bound(t,n))}return s}Zn(e,t){return Bo(e,t)>0}getMinOffsetFromCollectionGroup(e,t){return this.getFieldIndexes(e,t).next(la)}getMinOffset(e,t){return Ce.mapArray(this.Mn(t),t=>this.xn(e,t).next(e=>e||T(44426))).next(la)}}function oa(e){return on(e,Ct)}function aa(e){return on(e,qt)}function ca(e){return on(e,Rt)}function ua(e){return on(e,Vt)}function la(e){S(0!==e.length,28825);let t=e[0].indexState.offset,n=t.largestBatchId;for(let r=1;r<e.length;r++){const s=e[r].indexState.offset;Ee(s,t)<0&&(t=s),n<s.largestBatchId&&(n=s.largestBatchId)}return new Te(t.readTime,t.documentKey,n)}
/**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const ha={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},da=41943040;class fa{static withCacheSize(e){return new fa(e,fa.DEFAULT_COLLECTION_PERCENTILE,fa.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,n){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=n}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function ma(e,t,n){const r=e.store(rt),s=e.store(lt),i=[],o=IDBKeyRange.only(n.batchId);let a=0;const c=r.ee({range:o},(e,t,n)=>(a++,n.delete()));i.push(c.next(()=>{S(1===a,47070,{batchId:n.batchId})}));const u=[];for(const e of n.mutations){const r=ct(t,e.key.path,n.batchId);i.push(s.delete(r)),u.push(e.key)}return Ce.waitFor(i).next(()=>u)}function ga(e){if(!e)return 0;let t;if(e.document)t=e.document;else if(e.unknownDocument)t=e.unknownDocument;else{if(!e.noDocument)throw T(14731);t=e.noDocument}return JSON.stringify(t).length}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */fa.DEFAULT_COLLECTION_PERCENTILE=10,fa.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,fa.DEFAULT=new fa(da,fa.DEFAULT_COLLECTION_PERCENTILE,fa.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),fa.DISABLED=new fa(-1,0,0);class pa{constructor(e,t,n,r){this.userId=e,this.serializer=t,this.indexManager=n,this.referenceDelegate=r,this.Xn={}}static wt(e,t,n,r){S(""!==e.uid,64387);const s=e.isAuthenticated()?e.uid:"";return new pa(s,t,n,r)}checkEmpty(e){let t=!0;const n=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]);return wa(e).ee({index:it,range:n},(e,n,r)=>{t=!1,r.done()}).next(()=>t)}addMutationBatch(e,t,n,r){const s=va(e),i=wa(e);return i.add({}).next(o=>{S("number"==typeof o,49019);const a=new ti(o,t,n,r),c=(function(e,t,n){const r=n.baseMutations.map(t=>Wi(e.yt,t)),s=n.mutations.map(t=>Wi(e.yt,t));return{userId:t,batchId:n.batchId,localWriteTimeMs:n.localWriteTime.toMillis(),baseMutations:r,mutations:s}})(this.serializer,this.userId,a),u=[];let l=new mn((e,t)=>U(e.canonicalString(),t.canonicalString()));for(const e of r){const t=ct(this.userId,e.key.path,o);l=l.add(e.key.path.popLast()),u.push(i.put(c)),u.push(s.put(t,ut))}return l.forEach(t=>{u.push(this.indexManager.addToCollectionParentIndex(e,t))}),e.addOnCommittedListener(()=>{this.Xn[o]=a.keys()}),Ce.waitFor(u).next(()=>a)})}lookupMutationBatch(e,t){return wa(e).get(t).next(e=>e?(S(e.userId===this.userId,48,"Unexpected user for mutation batch",{userId:e.userId,batchId:t}),vo(this.serializer,e)):null)}er(e,t){return this.Xn[t]?Ce.resolve(this.Xn[t]):this.lookupMutationBatch(e,t).next(e=>{if(e){const n=e.keys();return this.Xn[t]=n,n}return null})}getNextMutationBatchAfterBatchId(e,t){const n=t+1,r=IDBKeyRange.lowerBound([this.userId,n]);let s=null;return wa(e).ee({index:it,range:r},(e,t,r)=>{t.userId===this.userId&&(S(t.batchId>=n,47524,{tr:n}),s=vo(this.serializer,t)),r.done()}).next(()=>s)}getHighestUnacknowledgedBatchId(e){const t=IDBKeyRange.upperBound([this.userId,Number.POSITIVE_INFINITY]);let n=$e;return wa(e).ee({index:it,range:t,reverse:!0},(e,t,r)=>{n=t.batchId,r.done()}).next(()=>n)}getAllMutationBatches(e){const t=IDBKeyRange.bound([this.userId,$e],[this.userId,Number.POSITIVE_INFINITY]);return wa(e).J(it,t).next(e=>e.map(e=>vo(this.serializer,e)))}getAllMutationBatchesAffectingDocumentKey(e,t){const n=at(this.userId,t.path),r=IDBKeyRange.lowerBound(n),s=[];return va(e).ee({range:r},(n,r,i)=>{const[o,a,c]=n,u=Xe(a);if(o===this.userId&&t.path.isEqual(u))return wa(e).get(c).next(e=>{if(!e)throw T(61480,{nr:n,batchId:c});S(e.userId===this.userId,10503,"Unexpected user for mutation batch",{userId:e.userId,batchId:c}),s.push(vo(this.serializer,e))});i.done()}).next(()=>s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new mn(U);const r=[];return t.forEach(t=>{const s=at(this.userId,t.path),i=IDBKeyRange.lowerBound(s),o=va(e).ee({range:i},(e,r,s)=>{const[i,o,a]=e,c=Xe(o);i===this.userId&&t.path.isEqual(c)?n=n.add(a):s.done()});r.push(o)}),Ce.waitFor(r).next(()=>this.rr(e,n))}getAllMutationBatchesAffectingQuery(e,t){const n=t.path,r=n.length+1,s=at(this.userId,n),i=IDBKeyRange.lowerBound(s);let o=new mn(U);return va(e).ee({range:i},(e,t,s)=>{const[i,a,c]=e,u=Xe(a);i===this.userId&&n.isPrefixOf(u)?u.length===r&&(o=o.add(c)):s.done()}).next(()=>this.rr(e,o))}rr(e,t){const n=[],r=[];return t.forEach(t=>{r.push(wa(e).get(t).next(e=>{if(null===e)throw T(35274,{batchId:t});S(e.userId===this.userId,9748,"Unexpected user for mutation batch",{userId:e.userId,batchId:t}),n.push(vo(this.serializer,e))}))}),Ce.waitFor(r).next(()=>n)}removeMutationBatch(e,t){return ma(e.le,this.userId,t).next(n=>(e.addOnCommittedListener(()=>{this.ir(t.batchId)}),Ce.forEach(n,t=>this.referenceDelegate.markPotentiallyOrphaned(e,t))))}ir(e){delete this.Xn[e]}performConsistencyCheck(e){return this.checkEmpty(e).next(t=>{if(!t)return Ce.resolve();const n=IDBKeyRange.lowerBound((function(e){return[e]})(this.userId)),r=[];return va(e).ee({range:n},(e,t,n)=>{if(e[0]===this.userId){const t=Xe(e[1]);r.push(t)}else n.done()}).next(()=>{S(0===r.length,56720,{sr:r.map(e=>e.canonicalString())})})})}containsKey(e,t){return ya(e,this.userId,t)}_r(e){return Ia(e).get(this.userId).next(e=>e||{userId:this.userId,lastAcknowledgedBatchId:$e,lastStreamToken:""})}}function ya(e,t,n){const r=at(t,n.path),s=r[1],i=IDBKeyRange.lowerBound(r);let o=!1;return va(e).ee({range:i,X:!0},(e,n,r)=>{const[i,a,c]=e;i===t&&a===s&&(o=!0),r.done()}).next(()=>o)}function wa(e){return on(e,rt)}function va(e){return on(e,lt)}function Ia(e){return on(e,nt)}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class _a{constructor(e){this.ar=e}next(){return this.ar+=2,this.ar}static ur(){return new _a(0)}static cr(){return new _a(-1)}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class ba{constructor(e,t){this.referenceDelegate=e,this.serializer=t}allocateTargetId(e){return this.lr(e).next(t=>{const n=new _a(t.highestTargetId);return t.highestTargetId=n.next(),this.hr(e,t).next(()=>t.highestTargetId)})}getLastRemoteSnapshotVersion(e){return this.lr(e).next(e=>de.fromTimestamp(new he(e.lastRemoteSnapshotVersion.seconds,e.lastRemoteSnapshotVersion.nanoseconds)))}getHighestSequenceNumber(e){return this.lr(e).next(e=>e.highestListenSequenceNumber)}setTargetsMetadata(e,t,n){return this.lr(e).next(r=>(r.highestListenSequenceNumber=t,n&&(r.lastRemoteSnapshotVersion=n.toTimestamp()),t>r.highestListenSequenceNumber&&(r.highestListenSequenceNumber=t),this.hr(e,r)))}addTargetData(e,t){return this.Pr(e,t).next(()=>this.lr(e).next(n=>(n.targetCount+=1,this.Tr(t,n),this.hr(e,n))))}updateTargetData(e,t){return this.Pr(e,t)}removeTargetData(e,t){return this.removeMatchingKeysForTargetId(e,t.targetId).next(()=>Ta(e).delete(t.targetId)).next(()=>this.lr(e)).next(t=>(S(t.targetCount>0,8065),t.targetCount-=1,this.hr(e,t)))}removeTargets(e,t,n){let r=0;const s=[];return Ta(e).ee((i,o)=>{const a=Io(o);a.sequenceNumber<=t&&null===n.get(a.targetId)&&(r++,s.push(this.removeTargetData(e,a)))}).next(()=>Ce.waitFor(s)).next(()=>r)}forEachTarget(e,t){return Ta(e).ee((e,n)=>{const r=Io(n);t(r)})}lr(e){return Ea(e).get(xt).next(e=>(S(null!==e,2888),e))}hr(e,t){return Ea(e).put(xt,t)}Pr(e,t){return Ta(e).put(_o(this.serializer,t))}Tr(e,t){let n=!1;return e.targetId>t.highestTargetId&&(t.highestTargetId=e.targetId,n=!0),e.sequenceNumber>t.highestListenSequenceNumber&&(t.highestListenSequenceNumber=e.sequenceNumber,n=!0),n}getTargetCount(e){return this.lr(e).next(e=>e.targetCount)}getTargetData(e,t){const n=Lr(t),r=IDBKeyRange.bound([n,Number.NEGATIVE_INFINITY],[n,Number.POSITIVE_INFINITY]);let s=null;return Ta(e).ee({range:r,index:It},(e,n,r)=>{const i=Io(n);qr(t,i.target)&&(s=i,r.done())}).next(()=>s)}addMatchingKeys(e,t,n){const r=[],s=Sa(e);return t.forEach(t=>{const i=He(t.path);r.push(s.put({targetId:n,path:i})),r.push(this.referenceDelegate.addReference(e,n,t))}),Ce.waitFor(r)}removeMatchingKeys(e,t,n){const r=Sa(e);return Ce.forEach(t,t=>{const s=He(t.path);return Ce.waitFor([r.delete([n,s]),this.referenceDelegate.removeReference(e,n,t)])})}removeMatchingKeysForTargetId(e,t){const n=Sa(e),r=IDBKeyRange.bound([t],[t+1],!1,!0);return n.delete(r)}getMatchingKeysForTargetId(e,t){const n=IDBKeyRange.bound([t],[t+1],!1,!0),r=Sa(e);let s=vs();return r.ee({range:n,X:!0},(e,t,n)=>{const r=Xe(e[1]),i=new X(r);s=s.add(i)}).next(()=>s)}containsKey(e,t){const n=He(t.path),r=IDBKeyRange.bound([n],[Q(n)],!1,!0);let s=0;return Sa(e).ee({index:Et,X:!0,range:r},([e,t],n,r)=>{0!==e&&(s++,r.done())}).next(()=>s>0)}At(e,t){return Ta(e).get(t).next(e=>e?Io(e):null)}}function Ta(e){return on(e,vt)}function Ea(e){return on(e,Nt)}function Sa(e){return on(e,bt)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const xa="LruGarbageCollector",Na=1048576;function Ca([e,t],[n,r]){const s=U(e,n);return 0===s?U(t,r):s}class Da{constructor(e){this.Ir=e,this.buffer=new mn(Ca),this.Er=0}dr(){return++this.Er}Ar(e){const t=[e,this.dr()];if(this.buffer.size<this.Ir)this.buffer=this.buffer.add(t);else{const e=this.buffer.last();Ca(t,e)<0&&(this.buffer=this.buffer.delete(e).add(t))}}get maxValue(){return this.buffer.last()[0]}}class Aa{constructor(e,t,n){this.garbageCollector=e,this.asyncQueue=t,this.localStore=n,this.Rr=null}start(){-1!==this.garbageCollector.params.cacheSizeCollectionThreshold&&this.Vr(6e4)}stop(){this.Rr&&(this.Rr.cancel(),this.Rr=null)}get started(){return null!==this.Rr}Vr(e){v(xa,`Garbage collection scheduled in ${e}ms`),this.Rr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.Rr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(e){Ve(e)?v(xa,"Ignoring IndexedDB error during garbage collection: ",e):await Ne(e)}await this.Vr(3e5)})}}class ka{constructor(e,t){this.mr=e,this.params=t}calculateTargetCount(e,t){return this.mr.gr(e).next(e=>Math.floor(t/100*e))}nthSequenceNumber(e,t){if(0===t)return Ce.resolve(Ge.ce);const n=new Da(t);return this.mr.forEachTarget(e,e=>n.Ar(e.sequenceNumber)).next(()=>this.mr.pr(e,e=>n.Ar(e))).next(()=>n.maxValue)}removeTargets(e,t,n){return this.mr.removeTargets(e,t,n)}removeOrphanedDocuments(e,t){return this.mr.removeOrphanedDocuments(e,t)}collect(e,t){return-1===this.params.cacheSizeCollectionThreshold?(v("LruGarbageCollector","Garbage collection skipped; disabled"),Ce.resolve(ha)):this.getCacheSize(e).next(n=>n<this.params.cacheSizeCollectionThreshold?(v("LruGarbageCollector",`Garbage collection skipped; Cache size ${n} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),ha):this.yr(e,t))}getCacheSize(e){return this.mr.getCacheSize(e)}yr(e,t){let n,r,s,i,o,a,c;const l=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(t=>(t>this.params.maximumSequenceNumbersToCollect?(v("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${t}`),r=this.params.maximumSequenceNumbersToCollect):r=t,i=Date.now(),this.nthSequenceNumber(e,r))).next(r=>(n=r,o=Date.now(),this.removeTargets(e,n,t))).next(t=>(s=t,a=Date.now(),this.removeOrphanedDocuments(e,n))).next(e=>(c=Date.now(),w()<=u.LogLevel.DEBUG&&v("LruGarbageCollector",`LRU Garbage Collection\n\tCounted targets in ${i-l}ms\n\tDetermined least recently used ${r} in `+(o-i)+"ms\n"+`\tRemoved ${s} targets in `+(a-o)+"ms\n"+`\tRemoved ${e} documents in `+(c-a)+"ms\n"+`Total Duration: ${c-l}ms`),Ce.resolve({didRun:!0,sequenceNumbersCollected:r,targetsRemoved:s,documentsRemoved:e})))}}function Ma(e,t){return new ka(e,t)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Ra{constructor(e,t){this.db=e,this.garbageCollector=Ma(this,t)}gr(e){const t=this.wr(e);return this.db.getTargetCache().getTargetCount(e).next(e=>t.next(t=>e+t))}wr(e){let t=0;return this.pr(e,e=>{t++}).next(()=>t)}forEachTarget(e,t){return this.db.getTargetCache().forEachTarget(e,t)}pr(e,t){return this.Sr(e,(e,n)=>t(n))}addReference(e,t,n){return Fa(e,n)}removeReference(e,t,n){return Fa(e,n)}removeTargets(e,t,n){return this.db.getTargetCache().removeTargets(e,t,n)}markPotentiallyOrphaned(e,t){return Fa(e,t)}br(e,t){return(function(e,t){let n=!1;return Ia(e).te(r=>ya(e,r,t).next(e=>(e&&(n=!0),Ce.resolve(!e)))).next(()=>n)})(e,t)}removeOrphanedDocuments(e,t){const n=this.db.getRemoteDocumentCache().newChangeBuffer(),r=[];let s=0;return this.Sr(e,(i,o)=>{if(o<=t){const t=this.br(e,i).next(t=>{if(!t)return s++,n.getEntry(e,i).next(()=>(n.removeEntry(i,de.min()),Sa(e).delete((function(e){return[0,He(e.path)]})(i))))});r.push(t)}}).next(()=>Ce.waitFor(r)).next(()=>n.apply(e)).next(()=>s)}removeTarget(e,t){const n=t.withSequenceNumber(e.currentSequenceNumber);return this.db.getTargetCache().updateTargetData(e,n)}updateLimboDocument(e,t){return Fa(e,t)}Sr(e,t){const n=Sa(e);let r,s=Ge.ce;return n.ee({index:Et},([e,n],{path:i,sequenceNumber:o})=>{0===e?(s!==Ge.ce&&t(new X(Xe(r)),s),s=o,r=i):s=Ge.ce}).next(()=>{s!==Ge.ce&&t(new X(Xe(r)),s)})}getCacheSize(e){return this.db.getRemoteDocumentCache().getSize(e)}}function Fa(e,t){return Sa(e).put((function(e,t){return{targetId:0,path:He(e.path),sequenceNumber:t}})(t,e.currentSequenceNumber))}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Va{constructor(){this.changes=new cs(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,hr.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();const n=this.changes.get(t);return void 0!==n?Ce.resolve(n):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Pa{constructor(e){this.serializer=e}setIndexManager(e){this.indexManager=e}addEntry(e,t,n){return Ua(e).put(n)}removeEntry(e,t,n){return Ua(e).delete((function(e,t){const n=e.path.toArray();return[n.slice(0,n.length-2),n[n.length-2],po(t),n[n.length-1]]})(t,n))}updateMetadata(e,t){return this.getMetadata(e).next(n=>(n.byteSize+=t,this.Dr(e,n)))}getEntry(e,t){let n=hr.newInvalidDocument(t);return Ua(e).ee({index:ft,range:IDBKeyRange.only(Ba(t))},(e,r)=>{n=this.Cr(t,r)}).next(()=>n)}vr(e,t){let n={size:0,document:hr.newInvalidDocument(t)};return Ua(e).ee({index:ft,range:IDBKeyRange.only(Ba(t))},(e,r)=>{n={document:this.Cr(t,r),size:ga(r)}}).next(()=>n)}getEntries(e,t){let n=ls();return this.Fr(e,t,(e,t)=>{const r=this.Cr(e,t);n=n.insert(e,r)}).next(()=>n)}Mr(e,t){let n=ls(),r=new hn(X.comparator);return this.Fr(e,t,(e,t)=>{const s=this.Cr(e,t);n=n.insert(e,s),r=r.insert(e,ga(t))}).next(()=>({documents:n,Or:r}))}Fr(e,t,n){if(t.isEmpty())return Ce.resolve();let r=new mn(Ga);t.forEach(e=>r=r.add(e));const s=IDBKeyRange.bound(Ba(r.first()),Ba(r.last())),i=r.getIterator();let o=i.getNext();return Ua(e).ee({index:ft,range:s},(e,t,r)=>{const s=X.fromSegments([...t.prefixPath,t.collectionGroup,t.documentId]);for(;o&&Ga(o,s)<0;)n(o,null),o=i.getNext();o&&o.isEqual(s)&&(n(o,t),o=i.hasNext()?i.getNext():null),o?r.j(Ba(o)):r.done()}).next(()=>{for(;o;)n(o,null),o=i.hasNext()?i.getNext():null})}getDocumentsMatchingQuery(e,t,n,r,s){const i=t.path,o=[i.popLast().toArray(),i.lastSegment(),po(n.readTime),n.documentKey.path.isEmpty()?"":n.documentKey.path.lastSegment()],a=[i.popLast().toArray(),i.lastSegment(),[Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],""];return Ua(e).J(IDBKeyRange.bound(o,a,!0)).next(e=>{s?.incrementDocumentReadCount(e.length);let n=ls();for(const s of e){const e=this.Cr(X.fromSegments(s.prefixPath.concat(s.collectionGroup,s.documentId)),s);e.isFoundDocument()&&(ss(t,e)||r.has(e.key))&&(n=n.insert(e.key,e))}return n})}getAllFromCollectionGroup(e,t,n,r){let s=ls();const i=za(t,n),o=za(t,Te.max());return Ua(e).ee({index:gt,range:IDBKeyRange.bound(i,o,!0)},(e,t,n)=>{const i=this.Cr(X.fromSegments(t.prefixPath.concat(t.collectionGroup,t.documentId)),t);s=s.insert(i.key,i),s.size===r&&n.done()}).next(()=>s)}newChangeBuffer(e){return new La(this,!!e&&e.trackRemovals)}getSize(e){return this.getMetadata(e).next(e=>e.byteSize)}getMetadata(e){return qa(e).get(wt).next(e=>(S(!!e,20021),e))}Dr(e,t){return qa(e).put(wt,t)}Cr(e,t){if(t){const e=mo(this.serializer,t);if(!e.isNoDocument()||!e.version.isEqual(de.min()))return e}return hr.newInvalidDocument(e)}}function Oa(e){return new Pa(e)}class La extends Va{constructor(e,t){super(),this.Nr=e,this.trackRemovals=t,this.Br=new cs(e=>e.toString(),(e,t)=>e.isEqual(t))}applyChanges(e){const t=[];let n=0,r=new mn((e,t)=>U(e.canonicalString(),t.canonicalString()));return this.changes.forEach((s,i)=>{const o=this.Br.get(s);if(t.push(this.Nr.removeEntry(e,s,o.readTime)),i.isValidDocument()){const a=go(this.Nr.serializer,i);r=r.add(s.path.popLast());const c=ga(a);n+=c-o.size,t.push(this.Nr.addEntry(e,s,a))}else if(n-=o.size,this.trackRemovals){const n=go(this.Nr.serializer,i.convertToNoDocument(de.min()));t.push(this.Nr.addEntry(e,s,n))}}),r.forEach(n=>{t.push(this.Nr.indexManager.addToCollectionParentIndex(e,n))}),t.push(this.Nr.updateMetadata(e,n)),Ce.waitFor(t)}getFromCache(e,t){return this.Nr.vr(e,t).next(e=>(this.Br.set(t,{size:e.size,readTime:e.document.readTime}),e.document))}getAllFromCache(e,t){return this.Nr.Mr(e,t).next(({documents:e,Or:t})=>(t.forEach((t,n)=>{this.Br.set(t,{size:n,readTime:e.get(t).readTime})}),e))}}function qa(e){return on(e,yt)}function Ua(e){return on(e,ht)}function Ba(e){const t=e.path.toArray();return[t.slice(0,t.length-2),t[t.length-2],t[t.length-1]]}function za(e,t){const n=t.documentKey.path.toArray();return[e,po(t.readTime),n.slice(0,n.length-2),n.length>0?n[n.length-1]:""]}function Ga(e,t){const n=e.path.toArray(),r=t.path.toArray();let s=0;for(let e=0;e<n.length-2&&e<r.length-2;++e)if(s=U(n[e],r[e]),s)return s;return s=U(n.length,r.length),s||(s=U(n[n.length-2],r[r.length-2]),s||U(n[n.length-1],r[r.length-1])
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
/**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */)}class $a{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Ka{constructor(e,t,n,r){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=n,this.indexManager=r}getDocument(e,t){let n=null;return this.documentOverlayCache.getOverlay(e,t).next(r=>(n=r,this.remoteDocumentCache.getEntry(e,t))).next(e=>(null!==n&&Ks(n.mutation,e,yn.empty(),he.now()),e))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(t=>this.getLocalViewOfDocuments(e,t,vs()).next(()=>t))}getLocalViewOfDocuments(e,t,n=vs()){const r=ms();return this.populateOverlays(e,r,t).next(()=>this.computeViews(e,t,r,n).next(e=>{let t=ds();return e.forEach((e,n)=>{t=t.insert(e,n.overlayedDocument)}),t}))}getOverlayedDocuments(e,t){const n=ms();return this.populateOverlays(e,n,t).next(()=>this.computeViews(e,t,n,vs()))}populateOverlays(e,t,n){const r=[];return n.forEach(e=>{t.has(e)||r.push(e)}),this.documentOverlayCache.getOverlays(e,r).next(e=>{e.forEach((e,n)=>{t.set(e,n)})})}computeViews(e,t,n,r){let s=ls();const i=ps(),o=ps();return t.forEach((e,t)=>{const o=n.get(t.key);r.has(t.key)&&(void 0===o||o.mutation instanceof Hs)?s=s.insert(t.key,t):void 0!==o?(i.set(t.key,o.mutation.getFieldMask()),Ks(o.mutation,t,o.mutation.getFieldMask(),he.now())):i.set(t.key,yn.empty())}),this.recalculateAndSaveOverlays(e,s).next(e=>(e.forEach((e,t)=>i.set(e,t)),t.forEach((e,t)=>o.set(e,new $a(t,i.get(e)??null))),o))}recalculateAndSaveOverlays(e,t){const n=ps();let r=new hn((e,t)=>e-t),s=vs();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(e=>{for(const s of e)s.keys().forEach(e=>{const i=t.get(e);if(null===i)return;let o=n.get(e)||yn.empty();o=s.applyToLocalView(i,o),n.set(e,o);const a=(r.get(s.batchId)||vs()).add(e);r=r.insert(s.batchId,a)})}).next(()=>{const i=[],o=r.getReverseIterator();for(;o.hasNext();){const r=o.getNext(),a=r.key,c=r.value,u=gs();c.forEach(e=>{if(!s.has(e)){const r=Gs(t.get(e),n.get(e));null!==r&&u.set(e,r),s=s.add(e)}}),i.push(this.documentOverlayCache.saveOverlays(e,a,u))}return Ce.waitFor(i)}).next(()=>n)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(t=>this.recalculateAndSaveOverlays(e,t))}getDocumentsMatchingQuery(e,t,n,r){return(function(e){return X.isDocumentKey(e.path)&&null===e.collectionGroup&&0===e.filters.length})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):Wr(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,n,r):this.getDocumentsMatchingCollectionQuery(e,t,n,r)}getNextDocuments(e,t,n,r){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,n,r).next(s=>{const i=r-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,n.largestBatchId,r-s.size):Ce.resolve(ms());let o=fe,a=s;return i.next(t=>Ce.forEach(t,(t,n)=>(o<n.largestBatchId&&(o=n.largestBatchId),s.get(t)?Ce.resolve():this.remoteDocumentCache.getEntry(e,t).next(e=>{a=a.insert(t,e)}))).next(()=>this.populateOverlays(e,t,s)).next(()=>this.computeViews(e,a,t,vs())).next(e=>({batchId:o,changes:fs(e)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new X(t)).next(e=>{let t=ds();return e.isFoundDocument()&&(t=t.insert(e.key,e)),t})}getDocumentsMatchingCollectionGroupQuery(e,t,n,r){const s=t.collectionGroup;let i=ds();return this.indexManager.getCollectionParents(e,s).next(o=>Ce.forEach(o,o=>{const a=(function(e,t){return new $r(t,null,e.explicitOrderBy.slice(),e.filters.slice(),e.limit,e.limitType,e.startAt,e.endAt)})(t,o.child(s));return this.getDocumentsMatchingCollectionQuery(e,a,n,r).next(e=>{e.forEach((e,t)=>{i=i.insert(e,t)})})}).next(()=>i))}getDocumentsMatchingCollectionQuery(e,t,n,r){let s;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,n.largestBatchId).next(i=>(s=i,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,s,r))).next(e=>{s.forEach((t,n)=>{const r=n.getKey();null===e.get(r)&&(e=e.insert(r,hr.newInvalidDocument(r)))});let n=ds();return e.forEach((e,r)=>{const i=s.get(e);void 0!==i&&Ks(i.mutation,r,yn.empty(),he.now()),ss(t,r)&&(n=n.insert(e,r))}),n})}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Qa{constructor(e){this.serializer=e,this.Lr=new Map,this.kr=new Map}getBundleMetadata(e,t){return Ce.resolve(this.Lr.get(t))}saveBundleMetadata(e,t){return this.Lr.set(t.id,(function(e){return{id:e.id,version:e.version,createTime:Fi(e.createTime)}})(t)),Ce.resolve()}getNamedQuery(e,t){return Ce.resolve(this.kr.get(t))}saveNamedQuery(e,t){return this.kr.set(t.name,(function(e){return{name:e.name,query:bo(e.bundledQuery),readTime:Fi(e.readTime)}})(t)),Ce.resolve()}}
/**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class ja{constructor(){this.overlays=new hn(X.comparator),this.qr=new Map}getOverlay(e,t){return Ce.resolve(this.overlays.get(t))}getOverlays(e,t){const n=ms();return Ce.forEach(t,t=>this.getOverlay(e,t).next(e=>{null!==e&&n.set(t,e)})).next(()=>n)}saveOverlays(e,t,n){return n.forEach((n,r)=>{this.St(e,t,r)}),Ce.resolve()}removeOverlaysForBatchId(e,t,n){const r=this.qr.get(n);return void 0!==r&&(r.forEach(e=>this.overlays=this.overlays.remove(e)),this.qr.delete(n)),Ce.resolve()}getOverlaysForCollection(e,t,n){const r=ms(),s=t.length+1,i=new X(t.child("")),o=this.overlays.getIteratorFrom(i);for(;o.hasNext();){const e=o.getNext().value,i=e.getKey();if(!t.isPrefixOf(i.path))break;i.path.length===s&&e.largestBatchId>n&&r.set(e.getKey(),e)}return Ce.resolve(r)}getOverlaysForCollectionGroup(e,t,n,r){let s=new hn((e,t)=>e-t);const i=this.overlays.getIterator();for(;i.hasNext();){const e=i.getNext().value;if(e.getKey().getCollectionGroup()===t&&e.largestBatchId>n){let t=s.get(e.largestBatchId);null===t&&(t=ms(),s=s.insert(e.largestBatchId,t)),t.set(e.getKey(),e)}}const o=ms(),a=s.getIterator();for(;a.hasNext()&&(a.getNext().value.forEach((e,t)=>o.set(e,t)),!(o.size()>=r)););return Ce.resolve(o)}St(e,t,n){const r=this.overlays.get(n.key);if(null!==r){const e=this.qr.get(r.largestBatchId).delete(n.key);this.qr.set(r.largestBatchId,e)}this.overlays=this.overlays.insert(n.key,new ri(t,n));let s=this.qr.get(t);void 0===s&&(s=vs(),this.qr.set(t,s)),this.qr.set(t,s.add(n.key))}}
/**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Wa{constructor(){this.sessionToken=vn.EMPTY_BYTE_STRING}getSessionToken(e){return Ce.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,Ce.resolve()}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Ha{constructor(){this.Qr=new mn(Ja.$r),this.Ur=new mn(Ja.Kr)}isEmpty(){return this.Qr.isEmpty()}addReference(e,t){const n=new Ja(e,t);this.Qr=this.Qr.add(n),this.Ur=this.Ur.add(n)}Wr(e,t){e.forEach(e=>this.addReference(e,t))}removeReference(e,t){this.Gr(new Ja(e,t))}zr(e,t){e.forEach(e=>this.removeReference(e,t))}jr(e){const t=new X(new H([])),n=new Ja(t,e),r=new Ja(t,e+1),s=[];return this.Ur.forEachInRange([n,r],e=>{this.Gr(e),s.push(e.key)}),s}Jr(){this.Qr.forEach(e=>this.Gr(e))}Gr(e){this.Qr=this.Qr.delete(e),this.Ur=this.Ur.delete(e)}Hr(e){const t=new X(new H([])),n=new Ja(t,e),r=new Ja(t,e+1);let s=vs();return this.Ur.forEachInRange([n,r],e=>{s=s.add(e.key)}),s}containsKey(e){const t=new Ja(e,0),n=this.Qr.firstAfterOrEqual(t);return null!==n&&e.isEqual(n.key)}}class Ja{constructor(e,t){this.key=e,this.Yr=t}static $r(e,t){return X.comparator(e.key,t.key)||U(e.Yr,t.Yr)}static Kr(e,t){return U(e.Yr,t.Yr)||X.comparator(e.key,t.key)}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Ya{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.tr=1,this.Zr=new mn(Ja.$r)}checkEmpty(e){return Ce.resolve(0===this.mutationQueue.length)}addMutationBatch(e,t,n,r){const s=this.tr;this.tr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const i=new ti(s,t,n,r);this.mutationQueue.push(i);for(const t of r)this.Zr=this.Zr.add(new Ja(t.key,s)),this.indexManager.addToCollectionParentIndex(e,t.key.path.popLast());return Ce.resolve(i)}lookupMutationBatch(e,t){return Ce.resolve(this.Xr(t))}getNextMutationBatchAfterBatchId(e,t){const n=t+1,r=this.ei(n),s=r<0?0:r;return Ce.resolve(this.mutationQueue.length>s?this.mutationQueue[s]:null)}getHighestUnacknowledgedBatchId(){return Ce.resolve(0===this.mutationQueue.length?$e:this.tr-1)}getAllMutationBatches(e){return Ce.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){const n=new Ja(t,0),r=new Ja(t,Number.POSITIVE_INFINITY),s=[];return this.Zr.forEachInRange([n,r],e=>{const t=this.Xr(e.Yr);s.push(t)}),Ce.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new mn(U);return t.forEach(e=>{const t=new Ja(e,0),r=new Ja(e,Number.POSITIVE_INFINITY);this.Zr.forEachInRange([t,r],e=>{n=n.add(e.Yr)})}),Ce.resolve(this.ti(n))}getAllMutationBatchesAffectingQuery(e,t){const n=t.path,r=n.length+1;let s=n;X.isDocumentKey(s)||(s=s.child(""));const i=new Ja(new X(s),0);let o=new mn(U);return this.Zr.forEachWhile(e=>{const t=e.key.path;return!!n.isPrefixOf(t)&&(t.length===r&&(o=o.add(e.Yr)),!0)},i),Ce.resolve(this.ti(o))}ti(e){const t=[];return e.forEach(e=>{const n=this.Xr(e);null!==n&&t.push(n)}),t}removeMutationBatch(e,t){S(0===this.ni(t.batchId,"removed"),55003),this.mutationQueue.shift();let n=this.Zr;return Ce.forEach(t.mutations,r=>{const s=new Ja(r.key,t.batchId);return n=n.delete(s),this.referenceDelegate.markPotentiallyOrphaned(e,r.key)}).next(()=>{this.Zr=n})}ir(e){}containsKey(e,t){const n=new Ja(t,0),r=this.Zr.firstAfterOrEqual(n);return Ce.resolve(t.isEqual(r&&r.key))}performConsistencyCheck(e){return this.mutationQueue.length,Ce.resolve()}ni(e,t){return this.ei(e)}ei(e){return 0===this.mutationQueue.length?0:e-this.mutationQueue[0].batchId}Xr(e){const t=this.ei(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Xa{constructor(e){this.ri=e,this.docs=new hn(X.comparator),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){const n=t.key,r=this.docs.get(n),s=r?r.size:0,i=this.ri(t);return this.docs=this.docs.insert(n,{document:t.mutableCopy(),size:i}),this.size+=i-s,this.indexManager.addToCollectionParentIndex(e,n.path.popLast())}removeEntry(e){const t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){const n=this.docs.get(t);return Ce.resolve(n?n.document.mutableCopy():hr.newInvalidDocument(t))}getEntries(e,t){let n=ls();return t.forEach(e=>{const t=this.docs.get(e);n=n.insert(e,t?t.document.mutableCopy():hr.newInvalidDocument(e))}),Ce.resolve(n)}getDocumentsMatchingQuery(e,t,n,r){let s=ls();const i=t.path,o=new X(i.child("__id-9223372036854775808__")),a=this.docs.getIteratorFrom(o);for(;a.hasNext();){const{key:e,value:{document:o}}=a.getNext();if(!i.isPrefixOf(e.path))break;e.path.length>i.length+1||Ee(be(o),n)<=0||(r.has(o.key)||ss(t,o))&&(s=s.insert(o.key,o.mutableCopy()))}return Ce.resolve(s)}getAllFromCollectionGroup(e,t,n,r){T(9500)}ii(e,t){return Ce.forEach(this.docs,e=>t(e))}newChangeBuffer(e){return new Za(this)}getSize(e){return Ce.resolve(this.size)}}class Za extends Va{constructor(e){super(),this.Nr=e}applyChanges(e){const t=[];return this.changes.forEach((n,r)=>{r.isValidDocument()?t.push(this.Nr.addEntry(e,r)):this.Nr.removeEntry(n)}),Ce.waitFor(t)}getFromCache(e,t){return this.Nr.getEntry(e,t)}getAllFromCache(e,t){return this.Nr.getEntries(e,t)}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class ec{constructor(e){this.persistence=e,this.si=new cs(e=>Lr(e),qr),this.lastRemoteSnapshotVersion=de.min(),this.highestTargetId=0,this.oi=0,this._i=new Ha,this.targetCount=0,this.ai=_a.ur()}forEachTarget(e,t){return this.si.forEach((e,n)=>t(n)),Ce.resolve()}getLastRemoteSnapshotVersion(e){return Ce.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return Ce.resolve(this.oi)}allocateTargetId(e){return this.highestTargetId=this.ai.next(),Ce.resolve(this.highestTargetId)}setTargetsMetadata(e,t,n){return n&&(this.lastRemoteSnapshotVersion=n),t>this.oi&&(this.oi=t),Ce.resolve()}Pr(e){this.si.set(e.target,e);const t=e.targetId;t>this.highestTargetId&&(this.ai=new _a(t),this.highestTargetId=t),e.sequenceNumber>this.oi&&(this.oi=e.sequenceNumber)}addTargetData(e,t){return this.Pr(t),this.targetCount+=1,Ce.resolve()}updateTargetData(e,t){return this.Pr(t),Ce.resolve()}removeTargetData(e,t){return this.si.delete(t.target),this._i.jr(t.targetId),this.targetCount-=1,Ce.resolve()}removeTargets(e,t,n){let r=0;const s=[];return this.si.forEach((i,o)=>{o.sequenceNumber<=t&&null===n.get(o.targetId)&&(this.si.delete(i),s.push(this.removeMatchingKeysForTargetId(e,o.targetId)),r++)}),Ce.waitFor(s).next(()=>r)}getTargetCount(e){return Ce.resolve(this.targetCount)}getTargetData(e,t){const n=this.si.get(t)||null;return Ce.resolve(n)}addMatchingKeys(e,t,n){return this._i.Wr(t,n),Ce.resolve()}removeMatchingKeys(e,t,n){this._i.zr(t,n);const r=this.persistence.referenceDelegate,s=[];return r&&t.forEach(t=>{s.push(r.markPotentiallyOrphaned(e,t))}),Ce.waitFor(s)}removeMatchingKeysForTargetId(e,t){return this._i.jr(t),Ce.resolve()}getMatchingKeysForTargetId(e,t){const n=this._i.Hr(t);return Ce.resolve(n)}containsKey(e,t){return Ce.resolve(this._i.containsKey(t))}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class tc{constructor(e,t){this.ui={},this.overlays={},this.ci=new Ge(0),this.li=!1,this.li=!0,this.hi=new Wa,this.referenceDelegate=e(this),this.Pi=new ec(this),this.indexManager=new ta,this.remoteDocumentCache=(function(e){return new Xa(e)})(e=>this.referenceDelegate.Ti(e)),this.serializer=new fo(t),this.Ii=new Qa(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.li=!1,Promise.resolve()}get started(){return this.li}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new ja,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let n=this.ui[e.toKey()];return n||(n=new Ya(t,this.referenceDelegate),this.ui[e.toKey()]=n),n}getGlobalsCache(){return this.hi}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ii}runTransaction(e,t,n){v("MemoryPersistence","Starting transaction:",e);const r=new nc(this.ci.next());return this.referenceDelegate.Ei(),n(r).next(e=>this.referenceDelegate.di(r).next(()=>e)).toPromise().then(e=>(r.raiseOnCommittedEvent(),e))}Ai(e,t){return Ce.or(Object.values(this.ui).map(n=>()=>n.containsKey(e,t)))}}class nc extends xe{constructor(e){super(),this.currentSequenceNumber=e}}class rc{constructor(e){this.persistence=e,this.Ri=new Ha,this.Vi=null}static mi(e){return new rc(e)}get fi(){if(this.Vi)return this.Vi;throw T(60996)}addReference(e,t,n){return this.Ri.addReference(n,t),this.fi.delete(n.toString()),Ce.resolve()}removeReference(e,t,n){return this.Ri.removeReference(n,t),this.fi.add(n.toString()),Ce.resolve()}markPotentiallyOrphaned(e,t){return this.fi.add(t.toString()),Ce.resolve()}removeTarget(e,t){this.Ri.jr(t.targetId).forEach(e=>this.fi.add(e.toString()));const n=this.persistence.getTargetCache();return n.getMatchingKeysForTargetId(e,t.targetId).next(e=>{e.forEach(e=>this.fi.add(e.toString()))}).next(()=>n.removeTargetData(e,t))}Ei(){this.Vi=new Set}di(e){const t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return Ce.forEach(this.fi,n=>{const r=X.fromPath(n);return this.gi(e,r).next(e=>{e||t.removeEntry(r,de.min())})}).next(()=>(this.Vi=null,t.apply(e)))}updateLimboDocument(e,t){return this.gi(e,t).next(e=>{e?this.fi.delete(t.toString()):this.fi.add(t.toString())})}Ti(e){return 0}gi(e,t){return Ce.or([()=>Ce.resolve(this.Ri.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ai(e,t)])}}class sc{constructor(e,t){this.persistence=e,this.pi=new cs(e=>He(e.path),(e,t)=>e.isEqual(t)),this.garbageCollector=Ma(this,t)}static mi(e,t){return new sc(e,t)}Ei(){}di(e){return Ce.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}gr(e){const t=this.wr(e);return this.persistence.getTargetCache().getTargetCount(e).next(e=>t.next(t=>e+t))}wr(e){let t=0;return this.pr(e,e=>{t++}).next(()=>t)}pr(e,t){return Ce.forEach(this.pi,(n,r)=>this.br(e,n,r).next(e=>e?Ce.resolve():t(r)))}removeTargets(e,t,n){return this.persistence.getTargetCache().removeTargets(e,t,n)}removeOrphanedDocuments(e,t){let n=0;const r=this.persistence.getRemoteDocumentCache(),s=r.newChangeBuffer();return r.ii(e,r=>this.br(e,r,t).next(e=>{e||(n++,s.removeEntry(r,de.min()))})).next(()=>s.apply(e)).next(()=>n)}markPotentiallyOrphaned(e,t){return this.pi.set(t,e.currentSequenceNumber),Ce.resolve()}removeTarget(e,t){const n=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,n)}addReference(e,t,n){return this.pi.set(n,e.currentSequenceNumber),Ce.resolve()}removeReference(e,t,n){return this.pi.set(n,e.currentSequenceNumber),Ce.resolve()}updateLimboDocument(e,t){return this.pi.set(t,e.currentSequenceNumber),Ce.resolve()}Ti(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Wn(e.data.value)),t}br(e,t,n){return Ce.or([()=>this.persistence.Ai(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{const e=this.pi.get(t);return Ce.resolve(void 0!==e&&e>n)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class ic{constructor(e){this.serializer=e}k(e,t,n,r){const s=new Ae("createOrUpgrade",t);n<1&&r>=1&&((function(e){e.createObjectStore(et)})(e),(function(e){e.createObjectStore(nt,{keyPath:"userId"});e.createObjectStore(rt,{keyPath:st,autoIncrement:!0}).createIndex(it,ot,{unique:!0}),e.createObjectStore(lt)})(e),oc(e),(function(e){e.createObjectStore(Ze)})(e));let i=Ce.resolve();return n<3&&r>=3&&(0!==n&&((function(e){e.deleteObjectStore(bt),e.deleteObjectStore(vt),e.deleteObjectStore(Nt)})(e),oc(e)),i=i.next(()=>(function(e){const t=e.store(Nt),n={highestTargetId:0,highestListenSequenceNumber:0,lastRemoteSnapshotVersion:de.min().toTimestamp(),targetCount:0};return t.put(xt,n)})(s))),n<4&&r>=4&&(0!==n&&(i=i.next(()=>(function(e,t){return t.store(rt).J().next(n=>{e.deleteObjectStore(rt),e.createObjectStore(rt,{keyPath:st,autoIncrement:!0}).createIndex(it,ot,{unique:!0});const r=t.store(rt),s=n.map(e=>r.put(e));return Ce.waitFor(s)})})(e,s))),i=i.next(()=>{!(function(e){e.createObjectStore(At,{keyPath:"clientId"})})(e)})),n<5&&r>=5&&(i=i.next(()=>this.yi(s))),n<6&&r>=6&&(i=i.next(()=>((function(e){e.createObjectStore(yt)})(e),this.wi(s)))),n<7&&r>=7&&(i=i.next(()=>this.Si(s))),n<8&&r>=8&&(i=i.next(()=>this.bi(e,s))),n<9&&r>=9&&(i=i.next(()=>{!(function(e){e.objectStoreNames.contains("remoteDocumentChanges")&&e.deleteObjectStore("remoteDocumentChanges")})(e)})),n<10&&r>=10&&(i=i.next(()=>this.Di(s))),n<11&&r>=11&&(i=i.next(()=>{!(function(e){e.createObjectStore(kt,{keyPath:"bundleId"})})(e),(function(e){e.createObjectStore(Mt,{keyPath:"name"})})(e)})),n<12&&r>=12&&(i=i.next(()=>{!(function(e){const t=e.createObjectStore(Gt,{keyPath:$t});t.createIndex(Kt,Qt,{unique:!1}),t.createIndex(jt,Wt,{unique:!1})})(e)})),n<13&&r>=13&&(i=i.next(()=>(function(e){const t=e.createObjectStore(ht,{keyPath:dt});t.createIndex(ft,mt),t.createIndex(gt,pt)})(e)).next(()=>this.Ci(e,s)).next(()=>e.deleteObjectStore(Ze))),n<14&&r>=14&&(i=i.next(()=>this.Fi(e,s))),n<15&&r>=15&&(i=i.next(()=>(function(e){e.createObjectStore(Rt,{keyPath:"indexId",autoIncrement:!0}).createIndex(Ft,"collectionGroup",{unique:!1});e.createObjectStore(Vt,{keyPath:Pt}).createIndex(Ot,Lt,{unique:!1});e.createObjectStore(qt,{keyPath:Ut}).createIndex(Bt,zt,{unique:!1})})(e))),n<16&&r>=16&&(i=i.next(()=>{t.objectStore(Vt).clear()}).next(()=>{t.objectStore(qt).clear()})),n<17&&r>=17&&(i=i.next(()=>{!(function(e){e.createObjectStore(Ht,{keyPath:"name"})})(e)})),n<18&&r>=18&&(0,l.isSafariOrWebkit)()&&(i=i.next(()=>{t.objectStore(Vt).clear()}).next(()=>{t.objectStore(qt).clear()})),i}wi(e){let t=0;return e.store(Ze).ee((e,n)=>{t+=ga(n)}).next(()=>{const n={byteSize:t};return e.store(yt).put(wt,n)})}yi(e){const t=e.store(nt),n=e.store(rt);return t.J().next(t=>Ce.forEach(t,t=>{const r=IDBKeyRange.bound([t.userId,$e],[t.userId,t.lastAcknowledgedBatchId]);return n.J(it,r).next(n=>Ce.forEach(n,n=>{S(n.userId===t.userId,18650,"Cannot process batch from unexpected user",{batchId:n.batchId});const r=vo(this.serializer,n);return ma(e,t.userId,r).next(()=>{})}))}))}Si(e){const t=e.store(bt),n=e.store(Ze);return e.store(Nt).get(xt).next(e=>{const r=[];return n.ee((n,s)=>{const i=new H(n),o=(function(e){return[0,He(e)]})(i);r.push(t.get(o).next(n=>n?Ce.resolve():(n=>t.put({targetId:0,path:He(n),sequenceNumber:e.highestListenSequenceNumber}))(i)))}).next(()=>Ce.waitFor(r))})}bi(e,t){e.createObjectStore(Ct,{keyPath:Dt});const n=t.store(Ct),r=new na,s=e=>{if(r.add(e)){const t=e.lastSegment(),r=e.popLast();return n.put({collectionId:t,parent:He(r)})}};return t.store(Ze).ee({X:!0},(e,t)=>{const n=new H(e);return s(n.popLast())}).next(()=>t.store(lt).ee({X:!0},([e,t,n],r)=>{const i=Xe(t);return s(i.popLast())}))}Di(e){const t=e.store(vt);return t.ee((e,n)=>{const r=Io(n),s=_o(this.serializer,r);return t.put(s)})}Ci(e,t){const n=t.store(Ze),r=[];return n.ee((e,n)=>{const s=t.store(ht),i=(function(e){return e.document?new X(H.fromString(e.document.name).popFirst(5)):e.noDocument?X.fromSegments(e.noDocument.path):e.unknownDocument?X.fromSegments(e.unknownDocument.path):T(36783)}
/**
          * @license
          * Copyright 2017 Google LLC
          *
          * Licensed under the Apache License, Version 2.0 (the "License");
          * you may not use this file except in compliance with the License.
          * You may obtain a copy of the License at
          *
          *   http://www.apache.org/licenses/LICENSE-2.0
          *
          * Unless required by applicable law or agreed to in writing, software
          * distributed under the License is distributed on an "AS IS" BASIS,
          * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
          * See the License for the specific language governing permissions and
          * limitations under the License.
          */)(n).path.toArray(),o={prefixPath:i.slice(0,i.length-2),collectionGroup:i[i.length-2],documentId:i[i.length-1],readTime:n.readTime||[0,0],unknownDocument:n.unknownDocument,noDocument:n.noDocument,document:n.document,hasCommittedMutations:!!n.hasCommittedMutations};r.push(s.put(o))}).next(()=>Ce.waitFor(r))}Fi(e,t){const n=t.store(rt),r=Oa(this.serializer),s=new tc(rc.mi,this.serializer.yt);return n.J().next(e=>{const n=new Map;return e.forEach(e=>{let t=n.get(e.userId)??vs();vo(this.serializer,e).keys().forEach(e=>t=t.add(e)),n.set(e.userId,t)}),Ce.forEach(n,(e,n)=>{const i=new g(n),o=Do.wt(this.serializer,i),a=s.getIndexManager(i),c=pa.wt(i,this.serializer,a,s.referenceDelegate);return new Ka(r,c,o,a).recalculateAndSaveOverlaysForDocumentKeys(new sn(t,Ge.ce),e).next()})})}}function oc(e){e.createObjectStore(bt,{keyPath:Tt}).createIndex(Et,St,{unique:!0}),e.createObjectStore(vt,{keyPath:"targetId"}).createIndex(It,_t,{unique:!0}),e.createObjectStore(Nt)}const ac="IndexedDbPersistence",cc=18e5,uc=5e3,lc="Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.",hc="main";class dc{constructor(e,t,n,r,s,i,o,a,c,u,l=18){if(this.allowTabSynchronization=e,this.persistenceKey=t,this.clientId=n,this.Mi=s,this.window=i,this.document=o,this.xi=c,this.Oi=u,this.Ni=l,this.ci=null,this.li=!1,this.isPrimary=!1,this.networkEnabled=!0,this.Bi=null,this.inForeground=!1,this.Li=null,this.ki=null,this.qi=Number.NEGATIVE_INFINITY,this.Qi=e=>Promise.resolve(),!dc.v())throw new C(N.UNIMPLEMENTED,"This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled.");this.referenceDelegate=new Ra(this,r),this.$i=t+hc,this.serializer=new fo(a),this.Ui=new ke(this.$i,this.Ni,new ic(this.serializer)),this.hi=new ko,this.Pi=new ba(this.referenceDelegate,this.serializer),this.remoteDocumentCache=Oa(this.serializer),this.Ii=new xo,this.window&&this.window.localStorage?this.Ki=this.window.localStorage:(this.Ki=null,!1===u&&I(ac,"LocalStorage is unavailable. As a result, persistence may not work reliably. In particular enablePersistence() could fail immediately after refreshing the page."))}start(){return this.Wi().then(()=>{if(!this.isPrimary&&!this.allowTabSynchronization)throw new C(N.FAILED_PRECONDITION,lc);return this.Gi(),this.zi(),this.ji(),this.runTransaction("getHighestListenSequenceNumber","readonly",e=>this.Pi.getHighestSequenceNumber(e))}).then(e=>{this.ci=new Ge(e,this.xi)}).then(()=>{this.li=!0}).catch(e=>(this.Ui&&this.Ui.close(),Promise.reject(e)))}Ji(e){return this.Qi=async t=>{if(this.started)return e(t)},e(this.isPrimary)}setDatabaseDeletedListener(e){this.Ui.$(async t=>{null===t.newVersion&&await e()})}setNetworkEnabled(e){this.networkEnabled!==e&&(this.networkEnabled=e,this.Mi.enqueueAndForget(async()=>{this.started&&await this.Wi()}))}Wi(){return this.runTransaction("updateClientMetadataAndTryBecomePrimary","readwrite",e=>mc(e).put({clientId:this.clientId,updateTimeMs:Date.now(),networkEnabled:this.networkEnabled,inForeground:this.inForeground}).next(()=>{if(this.isPrimary)return this.Hi(e).next(e=>{e||(this.isPrimary=!1,this.Mi.enqueueRetryable(()=>this.Qi(!1)))})}).next(()=>this.Yi(e)).next(t=>this.isPrimary&&!t?this.Zi(e).next(()=>!1):!!t&&this.Xi(e).next(()=>!0))).catch(e=>{if(Ve(e))return v(ac,"Failed to extend owner lease: ",e),this.isPrimary;if(!this.allowTabSynchronization)throw e;return v(ac,"Releasing owner lease after error during lease refresh",e),!1}).then(e=>{this.isPrimary!==e&&this.Mi.enqueueRetryable(()=>this.Qi(e)),this.isPrimary=e})}Hi(e){return fc(e).get(tt).next(e=>Ce.resolve(this.es(e)))}ts(e){return mc(e).delete(this.clientId)}async ns(){if(this.isPrimary&&!this.rs(this.qi,cc)){this.qi=Date.now();const e=await this.runTransaction("maybeGarbageCollectMultiClientState","readwrite-primary",e=>{const t=on(e,At);return t.J().next(e=>{const n=this.ss(e,cc),r=e.filter(e=>-1===n.indexOf(e));return Ce.forEach(r,e=>t.delete(e.clientId)).next(()=>r)})}).catch(()=>[]);if(this.Ki)for(const t of e)this.Ki.removeItem(this._s(t.clientId))}}ji(){this.ki=this.Mi.enqueueAfterDelay("client_metadata_refresh",4e3,()=>this.Wi().then(()=>this.ns()).then(()=>this.ji()))}es(e){return!!e&&e.ownerId===this.clientId}Yi(e){return this.Oi?Ce.resolve(!0):fc(e).get(tt).next(t=>{if(null!==t&&this.rs(t.leaseTimestampMs,uc)&&!this.us(t.ownerId)){if(this.es(t)&&this.networkEnabled)return!0;if(!this.es(t)){if(!t.allowTabSynchronization)throw new C(N.FAILED_PRECONDITION,lc);return!1}}return!(!this.networkEnabled||!this.inForeground)||mc(e).J().next(e=>void 0===this.ss(e,uc).find(e=>{if(this.clientId!==e.clientId){const t=!this.networkEnabled&&e.networkEnabled,n=!this.inForeground&&e.inForeground,r=this.networkEnabled===e.networkEnabled;if(t||n&&r)return!0}return!1}))}).next(e=>(this.isPrimary!==e&&v(ac,`Client ${e?"is":"is not"} eligible for a primary lease.`),e))}async shutdown(){this.li=!1,this.cs(),this.ki&&(this.ki.cancel(),this.ki=null),this.ls(),this.hs(),await this.Ui.runTransaction("shutdown","readwrite",[et,At],e=>{const t=new sn(e,Ge.ce);return this.Zi(t).next(()=>this.ts(t))}),this.Ui.close(),this.Ps()}ss(e,t){return e.filter(e=>this.rs(e.updateTimeMs,t)&&!this.us(e.clientId))}Ts(){return this.runTransaction("getActiveClients","readonly",e=>mc(e).J().next(e=>this.ss(e,cc).map(e=>e.clientId)))}get started(){return this.li}getGlobalsCache(){return this.hi}getMutationQueue(e,t){return pa.wt(e,this.serializer,t,this.referenceDelegate)}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getIndexManager(e){return new ia(e,this.serializer.yt.databaseId)}getDocumentOverlayCache(e){return Do.wt(this.serializer,e)}getBundleCache(){return this.Ii}runTransaction(e,t,n){v(ac,"Starting transaction:",e);const r="readonly"===t?"readonly":"readwrite",s=(function(e){return 18===e?rn:17===e?nn:16===e?tn:15===e?en:14===e?Zt:13===e?Xt:12===e?Yt:11===e?Jt:void T(60245)})(this.Ni);let i;return this.Ui.runTransaction(e,r,s,r=>(i=new sn(r,this.ci?this.ci.next():Ge.ce),"readwrite-primary"===t?this.Hi(i).next(e=>!!e||this.Yi(i)).next(t=>{if(!t)throw I(`Failed to obtain primary lease for action '${e}'.`),this.isPrimary=!1,this.Mi.enqueueRetryable(()=>this.Qi(!1)),new C(N.FAILED_PRECONDITION,Se);return n(i)}).next(e=>this.Xi(i).next(()=>e)):this.Is(i).next(()=>n(i)))).then(e=>(i.raiseOnCommittedEvent(),e))}Is(e){return fc(e).get(tt).next(e=>{if(null!==e&&this.rs(e.leaseTimestampMs,uc)&&!this.us(e.ownerId)&&!this.es(e)&&!(this.Oi||this.allowTabSynchronization&&e.allowTabSynchronization))throw new C(N.FAILED_PRECONDITION,lc)})}Xi(e){const t={ownerId:this.clientId,allowTabSynchronization:this.allowTabSynchronization,leaseTimestampMs:Date.now()};return fc(e).put(tt,t)}static v(){return ke.v()}Zi(e){const t=fc(e);return t.get(tt).next(e=>this.es(e)?(v(ac,"Releasing primary lease."),t.delete(tt)):Ce.resolve())}rs(e,t){const n=Date.now();return!(e<n-t||e>n&&(I(`Detected an update time that is in the future: ${e} > ${n}`),1))}Gi(){null!==this.document&&"function"==typeof this.document.addEventListener&&(this.Li=()=>{this.Mi.enqueueAndForget(()=>(this.inForeground="visible"===this.document.visibilityState,this.Wi()))},this.document.addEventListener("visibilitychange",this.Li),this.inForeground="visible"===this.document.visibilityState)}ls(){this.Li&&(this.document.removeEventListener("visibilitychange",this.Li),this.Li=null)}zi(){"function"==typeof this.window?.addEventListener&&(this.Bi=()=>{this.cs();const e=/(?:Version|Mobile)\/1[456]/;(0,l.isSafari)()&&(navigator.appVersion.match(e)||navigator.userAgent.match(e))&&this.Mi.enterRestrictedMode(!0),this.Mi.enqueueAndForget(()=>this.shutdown())},this.window.addEventListener("pagehide",this.Bi))}hs(){this.Bi&&(this.window.removeEventListener("pagehide",this.Bi),this.Bi=null)}us(e){try{const t=null!==this.Ki?.getItem(this._s(e));return v(ac,`Client '${e}' ${t?"is":"is not"} zombied in LocalStorage`),t}catch(e){return I(ac,"Failed to get zombied client id.",e),!1}}cs(){if(this.Ki)try{this.Ki.setItem(this._s(this.clientId),String(Date.now()))}catch(e){I("Failed to set zombie client id.",e)}}Ps(){if(this.Ki)try{this.Ki.removeItem(this._s(this.clientId))}catch(e){}}_s(e){return`firestore_zombie_${this.persistenceKey}_${e}`}}function fc(e){return on(e,et)}function mc(e){return on(e,At)}function gc(e,t){let n=e.projectId;return e.isDefaultDatabase||(n+="."+e.database),"firestore/"+t+"/"+n+"/"
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */}class pc{constructor(e,t,n,r){this.targetId=e,this.fromCache=t,this.Es=n,this.ds=r}static As(e,t){let n=vs(),r=vs();for(const e of t.docChanges)switch(e.type){case 0:n=n.add(e.doc.key);break;case 1:r=r.add(e.doc.key)}return new pc(e,t.fromCache,n,r)}}
/**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class yc{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class wc{constructor(){this.Rs=!1,this.Vs=!1,this.fs=100,this.gs=(0,l.isSafari)()?8:Me((0,l.getUA)())>0?6:4}initialize(e,t){this.ps=e,this.indexManager=t,this.Rs=!0}getDocumentsMatchingQuery(e,t,n,r){const s={result:null};return this.ys(e,t).next(e=>{s.result=e}).next(()=>{if(!s.result)return this.ws(e,t,r,n).next(e=>{s.result=e})}).next(()=>{if(s.result)return;const n=new yc;return this.Ss(e,t,n).next(r=>{if(s.result=r,this.Vs)return this.bs(e,t,n,r.size)})}).next(()=>s.result)}bs(e,t,n,r){return n.documentReadCount<this.fs?(w()<=u.LogLevel.DEBUG&&v("QueryEngine","SDK will not create cache indexes for query:",rs(t),"since it only creates cache indexes for collection contains","more than or equal to",this.fs,"documents"),Ce.resolve()):(w()<=u.LogLevel.DEBUG&&v("QueryEngine","Query:",rs(t),"scans",n.documentReadCount,"local documents and returns",r,"documents as results."),n.documentReadCount>this.gs*r?(w()<=u.LogLevel.DEBUG&&v("QueryEngine","The SDK decides to create cache indexes for query:",rs(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Jr(t))):Ce.resolve())}ys(e,t){if(jr(t))return Ce.resolve(null);let n=Jr(t);return this.indexManager.getIndexType(e,n).next(r=>0===r?null:(null!==t.limit&&1===r&&(t=es(t,null,"F"),n=Jr(t)),this.indexManager.getDocumentsMatchingTarget(e,n).next(r=>{const s=vs(...r);return this.ps.getDocuments(e,s).next(r=>this.indexManager.getMinOffset(e,n).next(n=>{const i=this.Ds(t,r);return this.Cs(t,i,s,n.readTime)?this.ys(e,es(t,null,"F")):this.vs(e,i,t,n)}))})))}ws(e,t,n,r){return jr(t)||r.isEqual(de.min())?Ce.resolve(null):this.ps.getDocuments(e,n).next(s=>{const i=this.Ds(t,s);return this.Cs(t,i,n,r)?Ce.resolve(null):(w()<=u.LogLevel.DEBUG&&v("QueryEngine","Re-using previous result from %s to execute query: %s",r.toString(),rs(t)),this.vs(e,i,t,_e(r,fe)).next(e=>e))})}Ds(e,t){let n=new mn(os(e));return t.forEach((t,r)=>{ss(e,r)&&(n=n.add(r))}),n}Cs(e,t,n,r){if(null===e.limit)return!1;if(n.size!==t.size)return!0;const s="F"===e.limitType?t.last():t.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(r)>0)}Ss(e,t,n){return w()<=u.LogLevel.DEBUG&&v("QueryEngine","Using full collection scan to execute query:",rs(t)),this.ps.getDocumentsMatchingQuery(e,t,Te.min(),n)}vs(e,t,n,r){return this.ps.getDocumentsMatchingQuery(e,n,r).next(e=>(t.forEach(t=>{e=e.insert(t.key,t)}),e))}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const vc="LocalStore",Ic=3e8;class _c{constructor(e,t,n,r){this.persistence=e,this.Fs=t,this.serializer=r,this.Ms=new hn(U),this.xs=new cs(e=>Lr(e),qr),this.Os=new Map,this.Ns=e.getRemoteDocumentCache(),this.Pi=e.getTargetCache(),this.Ii=e.getBundleCache(),this.Bs(n)}Bs(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new Ka(this.Ns,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Ns.setIndexManager(this.indexManager),this.Fs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.Ms))}}function bc(e,t,n,r){return new _c(e,t,n,r)}async function Tc(e,t){const n=x(e);return await n.persistence.runTransaction("Handle user change","readonly",e=>{let r;return n.mutationQueue.getAllMutationBatches(e).next(s=>(r=s,n.Bs(t),n.mutationQueue.getAllMutationBatches(e))).next(t=>{const s=[],i=[];let o=vs();for(const e of r){s.push(e.batchId);for(const t of e.mutations)o=o.add(t.key)}for(const e of t){i.push(e.batchId);for(const t of e.mutations)o=o.add(t.key)}return n.localDocuments.getDocuments(e,o).next(e=>({Ls:e,removedBatchIds:s,addedBatchIds:i}))})})}function Ec(e,t){const n=x(e);return n.persistence.runTransaction("Acknowledge batch","readwrite-primary",e=>{const r=t.batch.keys(),s=n.Ns.newChangeBuffer({trackRemovals:!0});return(function(e,t,n,r){const s=n.batch,i=s.keys();let o=Ce.resolve();return i.forEach(e=>{o=o.next(()=>r.getEntry(t,e)).next(t=>{const i=n.docVersions.get(e);S(null!==i,48541),t.version.compareTo(i)<0&&(s.applyToRemoteDocument(t,n),t.isValidDocument()&&(t.setReadTime(n.commitVersion),r.addEntry(t)))})}),o.next(()=>e.mutationQueue.removeMutationBatch(t,s))})(n,e,t,s).next(()=>s.apply(e)).next(()=>n.mutationQueue.performConsistencyCheck(e)).next(()=>n.documentOverlayCache.removeOverlaysForBatchId(e,r,t.batch.batchId)).next(()=>n.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(e,(function(e){let t=vs();for(let n=0;n<e.mutationResults.length;++n)e.mutationResults[n].transformResults.length>0&&(t=t.add(e.batch.mutations[n].key));return t})(t))).next(()=>n.localDocuments.getDocuments(e,r))})}function Sc(e){const t=x(e);return t.persistence.runTransaction("Get last remote snapshot version","readonly",e=>t.Pi.getLastRemoteSnapshotVersion(e))}function xc(e,t){const n=x(e),r=t.snapshotVersion;let s=n.Ms;return n.persistence.runTransaction("Apply remote event","readwrite-primary",e=>{const i=n.Ns.newChangeBuffer({trackRemovals:!0});s=n.Ms;const o=[];t.targetChanges.forEach((i,a)=>{const c=s.get(a);if(!c)return;o.push(n.Pi.removeMatchingKeys(e,i.removedDocuments,a).next(()=>n.Pi.addMatchingKeys(e,i.addedDocuments,a)));let u=c.withSequenceNumber(e.currentSequenceNumber);null!==t.targetMismatches.get(a)?u=u.withResumeToken(vn.EMPTY_BYTE_STRING,de.min()).withLastLimboFreeSnapshotVersion(de.min()):i.resumeToken.approximateByteSize()>0&&(u=u.withResumeToken(i.resumeToken,r)),s=s.insert(a,u),(function(e,t,n){if(0===e.resumeToken.approximateByteSize())return!0;if(t.snapshotVersion.toMicroseconds()-e.snapshotVersion.toMicroseconds()>=Ic)return!0;return n.addedDocuments.size+n.modifiedDocuments.size+n.removedDocuments.size>0})(c,u,i)&&o.push(n.Pi.updateTargetData(e,u))});let a=ls(),c=vs();if(t.documentUpdates.forEach(r=>{t.resolvedLimboDocuments.has(r)&&o.push(n.persistence.referenceDelegate.updateLimboDocument(e,r))}),o.push(Nc(e,i,t.documentUpdates).next(e=>{a=e.ks,c=e.qs})),!r.isEqual(de.min())){const t=n.Pi.getLastRemoteSnapshotVersion(e).next(t=>n.Pi.setTargetsMetadata(e,e.currentSequenceNumber,r));o.push(t)}return Ce.waitFor(o).next(()=>i.apply(e)).next(()=>n.localDocuments.getLocalViewOfDocuments(e,a,c)).next(()=>a)}).then(e=>(n.Ms=s,e))}function Nc(e,t,n){let r=vs(),s=vs();return n.forEach(e=>r=r.add(e)),t.getEntries(e,r).next(e=>{let r=ls();return n.forEach((n,i)=>{const o=e.get(n);i.isFoundDocument()!==o.isFoundDocument()&&(s=s.add(n)),i.isNoDocument()&&i.version.isEqual(de.min())?(t.removeEntry(n,i.readTime),r=r.insert(n,i)):!o.isValidDocument()||i.version.compareTo(o.version)>0||0===i.version.compareTo(o.version)&&o.hasPendingWrites?(t.addEntry(i),r=r.insert(n,i)):v(vc,"Ignoring outdated watch update for ",n,". Current version:",o.version," Watch version:",i.version)}),{ks:r,qs:s}})}function Cc(e,t){const n=x(e);return n.persistence.runTransaction("Get next mutation batch","readonly",e=>(void 0===t&&(t=$e),n.mutationQueue.getNextMutationBatchAfterBatchId(e,t)))}function Dc(e,t){const n=x(e);return n.persistence.runTransaction("Allocate target","readwrite",e=>{let r;return n.Pi.getTargetData(e,t).next(s=>s?(r=s,Ce.resolve(r)):n.Pi.allocateTargetId(e).next(s=>(r=new ho(t,s,"TargetPurposeListen",e.currentSequenceNumber),n.Pi.addTargetData(e,r).next(()=>r))))}).then(e=>{const r=n.Ms.get(e.targetId);return(null===r||e.snapshotVersion.compareTo(r.snapshotVersion)>0)&&(n.Ms=n.Ms.insert(e.targetId,e),n.xs.set(t,e.targetId)),e})}async function Ac(e,t,n){const r=x(e),s=r.Ms.get(t),i=n?"readwrite":"readwrite-primary";try{n||await r.persistence.runTransaction("Release target",i,e=>r.persistence.referenceDelegate.removeTarget(e,s))}catch(e){if(!Ve(e))throw e;v(vc,`Failed to update sequence numbers for target ${t}: ${e}`)}r.Ms=r.Ms.remove(t),r.xs.delete(s.target)}function kc(e,t,n){const r=x(e);let s=de.min(),i=vs();return r.persistence.runTransaction("Execute query","readwrite",e=>(function(e,t,n){const r=x(e),s=r.xs.get(n);return void 0!==s?Ce.resolve(r.Ms.get(s)):r.Pi.getTargetData(t,n)})(r,e,Jr(t)).next(t=>{if(t)return s=t.lastLimboFreeSnapshotVersion,r.Pi.getMatchingKeysForTargetId(e,t.targetId).next(e=>{i=e})}).next(()=>r.Fs.getDocumentsMatchingQuery(e,t,n?s:de.min(),n?i:vs())).next(e=>(Fc(r,is(t),e),{documents:e,Qs:i})))}function Mc(e,t){const n=x(e),r=x(n.Pi),s=n.Ms.get(t);return s?Promise.resolve(s.target):n.persistence.runTransaction("Get target data","readonly",e=>r.At(e,t).next(e=>e?e.target:null))}function Rc(e,t){const n=x(e),r=n.Os.get(t)||de.min();return n.persistence.runTransaction("Get new document changes","readonly",e=>n.Ns.getAllFromCollectionGroup(e,t,_e(r,fe),Number.MAX_SAFE_INTEGER)).then(e=>(Fc(n,t,e),e))}function Fc(e,t,n){let r=e.Os.get(t)||de.min();n.forEach((e,t)=>{t.readTime.compareTo(r)>0&&(r=t.readTime)}),e.Os.set(t,r)}async function Vc(e,t,n,r){const s=x(e);let i=vs(),o=ls();for(const e of n){const n=t.$s(e.metadata.name);e.document&&(i=i.add(n));const r=t.Us(e);r.setReadTime(t.Ks(e.metadata.readTime)),o=o.insert(n,r)}const a=s.Ns.newChangeBuffer({trackRemovals:!0}),c=await Dc(s,(function(e){return Jr(Qr(H.fromString(`__bundle__/docs/${e}`)))})(r));return s.persistence.runTransaction("Apply bundle documents","readwrite",e=>Nc(e,a,o).next(t=>(a.apply(e),t)).next(t=>s.Pi.removeMatchingKeysForTargetId(e,c.targetId).next(()=>s.Pi.addMatchingKeys(e,i,c.targetId)).next(()=>s.localDocuments.getLocalViewOfDocuments(e,t.ks,t.qs)).next(()=>t.ks)))}async function Pc(e,t,n=vs()){const r=await Dc(e,Jr(bo(t.bundledQuery))),s=x(e);return s.persistence.runTransaction("Save named query","readwrite",e=>{const i=Fi(t.readTime);if(r.snapshotVersion.compareTo(i)>=0)return s.Ii.saveNamedQuery(e,t);const o=r.withResumeToken(vn.EMPTY_BYTE_STRING,i);return s.Ms=s.Ms.insert(o.targetId,o),s.Pi.updateTargetData(e,o).next(()=>s.Pi.removeMatchingKeysForTargetId(e,r.targetId)).next(()=>s.Pi.addMatchingKeys(e,n,r.targetId)).next(()=>s.Ii.saveNamedQuery(e,t))})}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const Oc="firestore_clients";function Lc(e,t){return`${Oc}_${e}_${t}`}const qc="firestore_mutations";function Uc(e,t,n){let r=`${qc}_${e}_${n}`;return t.isAuthenticated()&&(r+=`_${t.uid}`),r}const Bc="firestore_targets";function zc(e,t){return`${Bc}_${e}_${t}`}
/**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const Gc="SharedClientState";class $c{constructor(e,t,n,r){this.user=e,this.batchId=t,this.state=n,this.error=r}static Ws(e,t,n){const r=JSON.parse(n);let s,i="object"==typeof r&&-1!==["pending","acknowledged","rejected"].indexOf(r.state)&&(void 0===r.error||"object"==typeof r.error);return i&&r.error&&(i="string"==typeof r.error.message&&"string"==typeof r.error.code,i&&(s=new C(r.error.code,r.error.message))),i?new $c(e,t,r.state,s):(I(Gc,`Failed to parse mutation state for ID '${t}': ${n}`),null)}Gs(){const e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}}class Kc{constructor(e,t,n){this.targetId=e,this.state=t,this.error=n}static Ws(e,t){const n=JSON.parse(t);let r,s="object"==typeof n&&-1!==["not-current","current","rejected"].indexOf(n.state)&&(void 0===n.error||"object"==typeof n.error);return s&&n.error&&(s="string"==typeof n.error.message&&"string"==typeof n.error.code,s&&(r=new C(n.error.code,n.error.message))),s?new Kc(e,n.state,r):(I(Gc,`Failed to parse target state for ID '${e}': ${t}`),null)}Gs(){const e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}}class Qc{constructor(e,t){this.clientId=e,this.activeTargetIds=t}static Ws(e,t){const n=JSON.parse(t);let r="object"==typeof n&&n.activeTargetIds instanceof Array,s=_s();for(let e=0;r&&e<n.activeTargetIds.length;++e)r=je(n.activeTargetIds[e]),s=s.add(n.activeTargetIds[e]);return r?new Qc(e,s):(I(Gc,`Failed to parse client data for instance '${e}': ${t}`),null)}}class jc{constructor(e,t){this.clientId=e,this.onlineState=t}static Ws(e){const t=JSON.parse(e);return"object"==typeof t&&-1!==["Unknown","Online","Offline"].indexOf(t.onlineState)&&"string"==typeof t.clientId?new jc(t.clientId,t.onlineState):(I(Gc,`Failed to parse online state: ${e}`),null)}}class Wc{constructor(){this.activeTargetIds=_s()}zs(e){this.activeTargetIds=this.activeTargetIds.add(e)}js(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Gs(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class Hc{constructor(e,t,n,r,s){this.window=e,this.Mi=t,this.persistenceKey=n,this.Js=r,this.syncEngine=null,this.onlineStateHandler=null,this.sequenceNumberHandler=null,this.Hs=this.Ys.bind(this),this.Zs=new hn(U),this.started=!1,this.Xs=[];const i=n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");this.storage=this.window.localStorage,this.currentUser=s,this.eo=Lc(this.persistenceKey,this.Js),this.no=(function(e){return`firestore_sequence_number_${e}`})(this.persistenceKey),this.Zs=this.Zs.insert(this.Js,new Wc),this.ro=new RegExp(`^${Oc}_${i}_([^_]*)$`),this.io=new RegExp(`^${qc}_${i}_(\\d+)(?:_(.*))?$`),this.so=new RegExp(`^${Bc}_${i}_(\\d+)$`),this.oo=(function(e){return`firestore_online_state_${e}`})(this.persistenceKey),this._o=(function(e){return`firestore_bundle_loaded_v2_${e}`})(this.persistenceKey),this.window.addEventListener("storage",this.Hs)}static v(e){return!(!e||!e.localStorage)}async start(){const e=await this.syncEngine.Ts();for(const t of e){if(t===this.Js)continue;const e=this.getItem(Lc(this.persistenceKey,t));if(e){const n=Qc.Ws(t,e);n&&(this.Zs=this.Zs.insert(n.clientId,n))}}this.ao();const t=this.storage.getItem(this.oo);if(t){const e=this.uo(t);e&&this.co(e)}for(const e of this.Xs)this.Ys(e);this.Xs=[],this.window.addEventListener("pagehide",()=>this.shutdown()),this.started=!0}writeSequenceNumber(e){this.setItem(this.no,JSON.stringify(e))}getAllActiveQueryTargets(){return this.lo(this.Zs)}isActiveQueryTarget(e){let t=!1;return this.Zs.forEach((n,r)=>{r.activeTargetIds.has(e)&&(t=!0)}),t}addPendingMutation(e){this.ho(e,"pending")}updateMutationState(e,t,n){this.ho(e,t,n),this.Po(e)}addLocalQueryTarget(e,t=!0){let n="not-current";if(this.isActiveQueryTarget(e)){const t=this.storage.getItem(zc(this.persistenceKey,e));if(t){const r=Kc.Ws(e,t);r&&(n=r.state)}}return t&&this.To.zs(e),this.ao(),n}removeLocalQueryTarget(e){this.To.js(e),this.ao()}isLocalQueryTarget(e){return this.To.activeTargetIds.has(e)}clearQueryState(e){this.removeItem(zc(this.persistenceKey,e))}updateQueryState(e,t,n){this.Io(e,t,n)}handleUserChange(e,t,n){t.forEach(e=>{this.Po(e)}),this.currentUser=e,n.forEach(e=>{this.addPendingMutation(e)})}setOnlineState(e){this.Eo(e)}notifyBundleLoaded(e){this.Ao(e)}shutdown(){this.started&&(this.window.removeEventListener("storage",this.Hs),this.removeItem(this.eo),this.started=!1)}getItem(e){const t=this.storage.getItem(e);return v(Gc,"READ",e,t),t}setItem(e,t){v(Gc,"SET",e,t),this.storage.setItem(e,t)}removeItem(e){v(Gc,"REMOVE",e),this.storage.removeItem(e)}Ys(e){const t=e;if(t.storageArea===this.storage){if(v(Gc,"EVENT",t.key,t.newValue),t.key===this.eo)return void I("Received WebStorage notification for local change. Another client might have garbage-collected our state");this.Mi.enqueueRetryable(async()=>{if(this.started){if(null!==t.key)if(this.ro.test(t.key)){if(null==t.newValue){const e=this.Ro(t.key);return this.Vo(e,null)}{const e=this.mo(t.key,t.newValue);if(e)return this.Vo(e.clientId,e)}}else if(this.io.test(t.key)){if(null!==t.newValue){const e=this.fo(t.key,t.newValue);if(e)return this.po(e)}}else if(this.so.test(t.key)){if(null!==t.newValue){const e=this.yo(t.key,t.newValue);if(e)return this.wo(e)}}else if(t.key===this.oo){if(null!==t.newValue){const e=this.uo(t.newValue);if(e)return this.co(e)}}else if(t.key===this.no){const e=(function(e){let t=Ge.ce;if(null!=e)try{const n=JSON.parse(e);S("number"==typeof n,30636,{So:e}),t=n}catch(e){I(Gc,"Failed to read sequence number from WebStorage",e)}return t})(t.newValue);e!==Ge.ce&&this.sequenceNumberHandler(e)}else if(t.key===this._o){const e=this.bo(t.newValue);await Promise.all(e.map(e=>this.syncEngine.Do(e)))}}else this.Xs.push(t)})}}get To(){return this.Zs.get(this.Js)}ao(){this.setItem(this.eo,this.To.Gs())}ho(e,t,n){const r=new $c(this.currentUser,e,t,n),s=Uc(this.persistenceKey,this.currentUser,e);this.setItem(s,r.Gs())}Po(e){const t=Uc(this.persistenceKey,this.currentUser,e);this.removeItem(t)}Eo(e){const t={clientId:this.Js,onlineState:e};this.storage.setItem(this.oo,JSON.stringify(t))}Io(e,t,n){const r=zc(this.persistenceKey,e),s=new Kc(e,t,n);this.setItem(r,s.Gs())}Ao(e){const t=JSON.stringify(Array.from(e));this.setItem(this._o,t)}Ro(e){const t=this.ro.exec(e);return t?t[1]:null}mo(e,t){const n=this.Ro(e);return Qc.Ws(n,t)}fo(e,t){const n=this.io.exec(e),r=Number(n[1]),s=void 0!==n[2]?n[2]:null;return $c.Ws(new g(s),r,t)}yo(e,t){const n=this.so.exec(e),r=Number(n[1]);return Kc.Ws(r,t)}uo(e){return jc.Ws(e)}bo(e){return JSON.parse(e)}async po(e){if(e.user.uid===this.currentUser.uid)return this.syncEngine.Co(e.batchId,e.state,e.error);v(Gc,`Ignoring mutation for non-active user ${e.user.uid}`)}wo(e){return this.syncEngine.vo(e.targetId,e.state,e.error)}Vo(e,t){const n=t?this.Zs.insert(e,t):this.Zs.remove(e),r=this.lo(this.Zs),s=this.lo(n),i=[],o=[];return s.forEach(e=>{r.has(e)||i.push(e)}),r.forEach(e=>{s.has(e)||o.push(e)}),this.syncEngine.Fo(i,o).then(()=>{this.Zs=n})}co(e){this.Zs.get(e.clientId)&&this.onlineStateHandler(e.onlineState)}lo(e){let t=_s();return e.forEach((e,n)=>{t=t.unionWith(n.activeTargetIds)}),t}}class Jc{constructor(){this.Mo=new Wc,this.xo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,n){}addLocalQueryTarget(e,t=!0){return t&&this.Mo.zs(e),this.xo[e]||"not-current"}updateQueryState(e,t,n){this.xo[e]=t}removeLocalQueryTarget(e){this.Mo.js(e)}isLocalQueryTarget(e){return this.Mo.activeTargetIds.has(e)}clearQueryState(e){delete this.xo[e]}getAllActiveQueryTargets(){return this.Mo.activeTargetIds}isActiveQueryTarget(e){return this.Mo.activeTargetIds.has(e)}start(){return this.Mo=new Wc,Promise.resolve()}handleUserChange(e,t,n){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Yc{Oo(e){}shutdown(){}}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const Xc="ConnectivityMonitor";class Zc{constructor(){this.No=()=>this.Bo(),this.Lo=()=>this.ko(),this.qo=[],this.Qo()}Oo(e){this.qo.push(e)}shutdown(){window.removeEventListener("online",this.No),window.removeEventListener("offline",this.Lo)}Qo(){window.addEventListener("online",this.No),window.addEventListener("offline",this.Lo)}Bo(){v(Xc,"Network connectivity changed: AVAILABLE");for(const e of this.qo)e(0)}ko(){v(Xc,"Network connectivity changed: UNAVAILABLE");for(const e of this.qo)e(1)}static v(){return"undefined"!=typeof window&&void 0!==window.addEventListener&&void 0!==window.removeEventListener}}
/**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */let eu=null;function tu(){return null===eu?eu=268435456+Math.round(2147483648*Math.random()):eu++,"0x"+eu.toString(16)
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */}const nu="RestConnection",ru={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class su{get $o(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const t=e.ssl?"https":"http",n=encodeURIComponent(this.databaseId.projectId),r=encodeURIComponent(this.databaseId.database);this.Uo=t+"://"+e.host,this.Ko=`projects/${n}/databases/${r}`,this.Wo=this.databaseId.database===Mn?`project_id=${n}`:`project_id=${n}&database_id=${r}`}Go(e,t,n,r,s){const i=tu(),o=this.zo(e,t.toUriEncodedString());v(nu,`Sending RPC '${e}' ${i}:`,o,n);const a={"google-cloud-resource-prefix":this.Ko,"x-goog-request-params":this.Wo};this.jo(a,r,s);const{host:c}=new URL(o),u=(0,l.isCloudWorkstation)(c);return this.Jo(e,o,a,n,u).then(t=>(v(nu,`Received RPC '${e}' ${i}: `,t),t),t=>{throw _(nu,`RPC '${e}' ${i} failed with error: `,t,"url: ",o,"request:",n),t})}Ho(e,t,n,r,s,i){return this.Go(e,t,n,r,s)}jo(e,t,n){e["X-Goog-Api-Client"]="gl-js/ fire/"+p,e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((t,n)=>e[n]=t),n&&n.headers.forEach((t,n)=>e[n]=t)}zo(e,t){const n=ru[e];return`${this.Uo}/v1/${t}:${n}`}terminate(){}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class iu{constructor(e){this.Yo=e.Yo,this.Zo=e.Zo}Xo(e){this.e_=e}t_(e){this.n_=e}r_(e){this.i_=e}onMessage(e){this.s_=e}close(){this.Zo()}send(e){this.Yo(e)}o_(){this.e_()}__(){this.n_()}a_(e){this.i_(e)}u_(e){this.s_(e)}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const ou="WebChannelConnection";class au extends su{constructor(e){super(e),this.c_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}Jo(e,t,n,r,s){const i=tu();return new Promise((s,o)=>{const a=new d.XhrIo;a.setWithCredentials(!0),a.listenOnce(d.EventType.COMPLETE,()=>{try{switch(a.getLastErrorCode()){case d.ErrorCode.NO_ERROR:const t=a.getResponseJson();v(ou,`XHR for RPC '${e}' ${i} received:`,JSON.stringify(t)),s(t);break;case d.ErrorCode.TIMEOUT:v(ou,`RPC '${e}' ${i} timed out`),o(new C(N.DEADLINE_EXCEEDED,"Request time out"));break;case d.ErrorCode.HTTP_ERROR:const n=a.getStatus();if(v(ou,`RPC '${e}' ${i} failed with status:`,n,"response text:",a.getResponseText()),n>0){let e=a.getResponseJson();Array.isArray(e)&&(e=e[0]);const t=e?.error;if(t&&t.status&&t.message){const e=(function(e){const t=e.toLowerCase().replace(/_/g,"-");return Object.values(N).indexOf(t)>=0?t:N.UNKNOWN})(t.status);o(new C(e,t.message))}else o(new C(N.UNKNOWN,"Server responded with status "+a.getStatus()))}else o(new C(N.UNAVAILABLE,"Connection failed."));break;default:T(9055,{l_:e,streamId:i,h_:a.getLastErrorCode(),P_:a.getLastError()})}}finally{v(ou,`RPC '${e}' ${i} completed.`)}});const c=JSON.stringify(r);v(ou,`RPC '${e}' ${i} sending request:`,r),a.send(t,"POST",c,n,15)})}T_(e,t,n){const r=tu(),s=[this.Uo,"/","google.firestore.v1.Firestore","/",e,"/channel"],i=(0,d.createWebChannelTransport)(),o=(0,d.getStatEventTarget)(),a={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},c=this.longPollingOptions.timeoutSeconds;void 0!==c&&(a.longPollingTimeout=Math.round(1e3*c)),this.useFetchStreams&&(a.useFetchStreams=!0),this.jo(a.initMessageHeaders,t,n),a.encodeInitMessageHeaders=!0;const u=s.join("");v(ou,`Creating RPC '${e}' stream ${r}: ${u}`,a);const l=i.createWebChannel(u,a);this.I_(l);let h=!1,f=!1;const m=new iu({Yo:t=>{f?v(ou,`Not sending because RPC '${e}' stream ${r} is closed:`,t):(h||(v(ou,`Opening RPC '${e}' stream ${r} transport.`),l.open(),h=!0),v(ou,`RPC '${e}' stream ${r} sending:`,t),l.send(t))},Zo:()=>l.close()}),g=(e,t,n)=>{e.listen(t,e=>{try{n(e)}catch(e){setTimeout(()=>{throw e},0)}})};return g(l,d.WebChannel.EventType.OPEN,()=>{f||(v(ou,`RPC '${e}' stream ${r} transport opened.`),m.o_())}),g(l,d.WebChannel.EventType.CLOSE,()=>{f||(f=!0,v(ou,`RPC '${e}' stream ${r} transport closed`),m.a_(),this.E_(l))}),g(l,d.WebChannel.EventType.ERROR,t=>{f||(f=!0,_(ou,`RPC '${e}' stream ${r} transport errored. Name:`,t.name,"Message:",t.message),m.a_(new C(N.UNAVAILABLE,"The operation could not be completed")))}),g(l,d.WebChannel.EventType.MESSAGE,t=>{if(!f){const n=t.data[0];S(!!n,16349);const s=n,i=s?.error||s[0]?.error;if(i){v(ou,`RPC '${e}' stream ${r} received error:`,i);const t=i.status;let n=(function(e){const t=oi[e];if(void 0!==t)return ui(t)})(t),s=i.message;void 0===n&&(n=N.INTERNAL,s="Unknown error status: "+t+" with message "+i.message),f=!0,m.a_(new C(n,s)),l.close()}else v(ou,`RPC '${e}' stream ${r} received:`,n),m.u_(n)}}),g(o,d.Event.STAT_EVENT,t=>{t.stat===d.Stat.PROXY?v(ou,`RPC '${e}' stream ${r} detected buffering proxy`):t.stat===d.Stat.NOPROXY&&v(ou,`RPC '${e}' stream ${r} detected no buffering proxy`)}),setTimeout(()=>{m.__()},0),m}terminate(){this.c_.forEach(e=>e.close()),this.c_=[]}I_(e){this.c_.push(e)}E_(e){this.c_=this.c_.filter(t=>t===e)}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function cu(){return"undefined"!=typeof window?window:null}function uu(){return"undefined"!=typeof document?document:null}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function lu(e){return new Di(e,!0)}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class hu{constructor(e,t,n=1e3,r=1.5,s=6e4){this.Mi=e,this.timerId=t,this.d_=n,this.A_=r,this.R_=s,this.V_=0,this.m_=null,this.f_=Date.now(),this.reset()}reset(){this.V_=0}g_(){this.V_=this.R_}p_(e){this.cancel();const t=Math.floor(this.V_+this.y_()),n=Math.max(0,Date.now()-this.f_),r=Math.max(0,t-n);r>0&&v("ExponentialBackoff",`Backing off for ${r} ms (base delay: ${this.V_} ms, delay with jitter: ${t} ms, last attempt: ${n} ms ago)`),this.m_=this.Mi.enqueueAfterDelay(this.timerId,r,()=>(this.f_=Date.now(),e())),this.V_*=this.A_,this.V_<this.d_&&(this.V_=this.d_),this.V_>this.R_&&(this.V_=this.R_)}w_(){null!==this.m_&&(this.m_.skipDelay(),this.m_=null)}cancel(){null!==this.m_&&(this.m_.cancel(),this.m_=null)}y_(){return(Math.random()-.5)*this.V_}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const du="PersistentStream";class fu{constructor(e,t,n,r,s,i,o,a){this.Mi=e,this.S_=n,this.b_=r,this.connection=s,this.authCredentialsProvider=i,this.appCheckCredentialsProvider=o,this.listener=a,this.state=0,this.D_=0,this.C_=null,this.v_=null,this.stream=null,this.F_=0,this.M_=new hu(e,t)}x_(){return 1===this.state||5===this.state||this.O_()}O_(){return 2===this.state||3===this.state}start(){this.F_=0,4!==this.state?this.auth():this.N_()}async stop(){this.x_()&&await this.close(0)}B_(){this.state=0,this.M_.reset()}L_(){this.O_()&&null===this.C_&&(this.C_=this.Mi.enqueueAfterDelay(this.S_,6e4,()=>this.k_()))}q_(e){this.Q_(),this.stream.send(e)}async k_(){if(this.O_())return this.close(0)}Q_(){this.C_&&(this.C_.cancel(),this.C_=null)}U_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.Q_(),this.U_(),this.M_.cancel(),this.D_++,4!==e?this.M_.reset():t&&t.code===N.RESOURCE_EXHAUSTED?(I(t.toString()),I("Using maximum backoff delay to prevent overloading the backend."),this.M_.g_()):t&&t.code===N.UNAUTHENTICATED&&3!==this.state&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),null!==this.stream&&(this.K_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.r_(t)}K_(){}auth(){this.state=1;const e=this.W_(this.D_),t=this.D_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([e,n])=>{this.D_===t&&this.G_(e,n)},t=>{e(()=>{const e=new C(N.UNKNOWN,"Fetching auth token failed: "+t.message);return this.z_(e)})})}G_(e,t){const n=this.W_(this.D_);this.stream=this.j_(e,t),this.stream.Xo(()=>{n(()=>this.listener.Xo())}),this.stream.t_(()=>{n(()=>(this.state=2,this.v_=this.Mi.enqueueAfterDelay(this.b_,1e4,()=>(this.O_()&&(this.state=3),Promise.resolve())),this.listener.t_()))}),this.stream.r_(e=>{n(()=>this.z_(e))}),this.stream.onMessage(e=>{n(()=>1==++this.F_?this.J_(e):this.onNext(e))})}N_(){this.state=5,this.M_.p_(async()=>{this.state=0,this.start()})}z_(e){return v(du,`close with error: ${e}`),this.stream=null,this.close(4,e)}W_(e){return t=>{this.Mi.enqueueAndForget(()=>this.D_===e?t():(v(du,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class mu extends fu{constructor(e,t,n,r,s,i){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,n,r,i),this.serializer=s}j_(e,t){return this.connection.T_("Listen",e,t)}J_(e){return this.onNext(e)}onNext(e){this.M_.reset();const t=ji(this.serializer,e),n=(function(e){if(!("targetChange"in e))return de.min();const t=e.targetChange;return t.targetIds&&t.targetIds.length?de.min():t.readTime?Fi(t.readTime):de.min()})(e);return this.listener.H_(t,n)}Y_(e){const t={};t.database=zi(this.serializer),t.addTarget=(function(e,t){let n;const r=t.target;if(n=Ur(r)?{documents:Yi(e,r)}:{query:Xi(e,r).ft},n.targetId=t.targetId,t.resumeToken.approximateByteSize()>0){n.resumeToken=Mi(e,t.resumeToken);const r=Ai(e,t.expectedCount);null!==r&&(n.expectedCount=r)}else if(t.snapshotVersion.compareTo(de.min())>0){n.readTime=ki(e,t.snapshotVersion.toTimestamp());const r=Ai(e,t.expectedCount);null!==r&&(n.expectedCount=r)}return n})(this.serializer,e);const n=to(this.serializer,e);n&&(t.labels=n),this.q_(t)}Z_(e){const t={};t.database=zi(this.serializer),t.removeTarget=e,this.q_(t)}}class gu extends fu{constructor(e,t,n,r,s,i){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,n,r,i),this.serializer=s}get X_(){return this.F_>0}start(){this.lastStreamToken=void 0,super.start()}K_(){this.X_&&this.ea([])}j_(e,t){return this.connection.T_("Write",e,t)}J_(e){return S(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,S(!e.writeResults||0===e.writeResults.length,55816),this.listener.ta()}onNext(e){S(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.M_.reset();const t=Ji(e.writeResults,e.commitTime),n=Fi(e.commitTime);return this.listener.na(n,t)}ra(){const e={};e.database=zi(this.serializer),this.q_(e)}ea(e){const t={streamToken:this.lastStreamToken,writes:e.map(e=>Wi(this.serializer,e))};this.q_(t)}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class pu{}class yu extends pu{constructor(e,t,n,r){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=n,this.serializer=r,this.ia=!1}sa(){if(this.ia)throw new C(N.FAILED_PRECONDITION,"The client has already been terminated.")}Go(e,t,n,r){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([s,i])=>this.connection.Go(e,Pi(t,n),r,s,i)).catch(e=>{throw"FirebaseError"===e.name?(e.code===N.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),e):new C(N.UNKNOWN,e.toString())})}Ho(e,t,n,r,s){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,o])=>this.connection.Ho(e,Pi(t,n),r,i,o,s)).catch(e=>{throw"FirebaseError"===e.name?(e.code===N.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),e):new C(N.UNKNOWN,e.toString())})}terminate(){this.ia=!0,this.connection.terminate()}}class wu{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.oa=0,this._a=null,this.aa=!0}ua(){0===this.oa&&(this.ca("Unknown"),this._a=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this._a=null,this.la("Backend didn't respond within 10 seconds."),this.ca("Offline"),Promise.resolve())))}ha(e){"Online"===this.state?this.ca("Unknown"):(this.oa++,this.oa>=1&&(this.Pa(),this.la(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ca("Offline")))}set(e){this.Pa(),this.oa=0,"Online"===e&&(this.aa=!1),this.ca(e)}ca(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}la(e){const t=`Could not reach Cloud Firestore backend. ${e}\nThis typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.aa?(I(t),this.aa=!1):v("OnlineStateTracker",t)}Pa(){null!==this._a&&(this._a.cancel(),this._a=null)}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const vu="RemoteStore";class Iu{constructor(e,t,n,r,s){this.localStore=e,this.datastore=t,this.asyncQueue=n,this.remoteSyncer={},this.Ta=[],this.Ia=new Map,this.Ea=new Set,this.da=[],this.Aa=s,this.Aa.Oo(e=>{n.enqueueAndForget(async()=>{Du(this)&&(v(vu,"Restarting streams for network reachability change."),await(async function(e){const t=x(e);t.Ea.add(4),await bu(t),t.Ra.set("Unknown"),t.Ea.delete(4),await _u(t)})(this))})}),this.Ra=new wu(n,r)}}async function _u(e){if(Du(e))for(const t of e.da)await t(!0)}async function bu(e){for(const t of e.da)await t(!1)}function Tu(e,t){const n=x(e);n.Ia.has(t.targetId)||(n.Ia.set(t.targetId,t),Cu(n)?Nu(n):Wu(n).O_()&&Su(n,t))}function Eu(e,t){const n=x(e),r=Wu(n);n.Ia.delete(t),r.O_()&&xu(n,t),0===n.Ia.size&&(r.O_()?r.L_():Du(n)&&n.Ra.set("Unknown"))}function Su(e,t){if(e.Va.Ue(t.targetId),t.resumeToken.approximateByteSize()>0||t.snapshotVersion.compareTo(de.min())>0){const n=e.remoteSyncer.getRemoteKeysForTarget(t.targetId).size;t=t.withExpectedCount(n)}Wu(e).Y_(t)}function xu(e,t){e.Va.Ue(t),Wu(e).Z_(t)}function Nu(e){e.Va=new Ti({getRemoteKeysForTarget:t=>e.remoteSyncer.getRemoteKeysForTarget(t),At:t=>e.Ia.get(t)||null,ht:()=>e.datastore.serializer.databaseId}),Wu(e).start(),e.Ra.ua()}function Cu(e){return Du(e)&&!Wu(e).x_()&&e.Ia.size>0}function Du(e){return 0===x(e).Ea.size}function Au(e){e.Va=void 0}async function ku(e){e.Ra.set("Online")}async function Mu(e){e.Ia.forEach((t,n)=>{Su(e,t)})}async function Ru(e,t){Au(e),Cu(e)?(e.Ra.ha(t),Nu(e)):e.Ra.set("Unknown")}async function Fu(e,t,n){if(e.Ra.set("Online"),t instanceof _i&&2===t.state&&t.cause)try{await(async function(e,t){const n=t.cause;for(const r of t.targetIds)e.Ia.has(r)&&(await e.remoteSyncer.rejectListen(r,n),e.Ia.delete(r),e.Va.removeTarget(r))})(e,t)}catch(n){v(vu,"Failed to remove targets %s: %s ",t.targetIds.join(","),n),await Vu(e,n)}else if(t instanceof vi?e.Va.Ze(t):t instanceof Ii?e.Va.st(t):e.Va.tt(t),!n.isEqual(de.min()))try{const t=await Sc(e.localStore);n.compareTo(t)>=0&&await(function(e,t){const n=e.Va.Tt(t);return n.targetChanges.forEach((n,r)=>{if(n.resumeToken.approximateByteSize()>0){const s=e.Ia.get(r);s&&e.Ia.set(r,s.withResumeToken(n.resumeToken,t))}}),n.targetMismatches.forEach((t,n)=>{const r=e.Ia.get(t);if(!r)return;e.Ia.set(t,r.withResumeToken(vn.EMPTY_BYTE_STRING,r.snapshotVersion)),xu(e,t);const s=new ho(r.target,t,n,r.sequenceNumber);Su(e,s)}),e.remoteSyncer.applyRemoteEvent(n)})(e,n)}catch(t){v(vu,"Failed to raise snapshot:",t),await Vu(e,t)}}async function Vu(e,t,n){if(!Ve(t))throw t;e.Ea.add(1),await bu(e),e.Ra.set("Offline"),n||(n=()=>Sc(e.localStore)),e.asyncQueue.enqueueRetryable(async()=>{v(vu,"Retrying IndexedDB access"),await n(),e.Ea.delete(1),await _u(e)})}function Pu(e,t){return t().catch(n=>Vu(e,n,t))}async function Ou(e){const t=x(e),n=Hu(t);let r=t.Ta.length>0?t.Ta[t.Ta.length-1].batchId:$e;for(;Lu(t);)try{const e=await Cc(t.localStore,r);if(null===e){0===t.Ta.length&&n.L_();break}r=e.batchId,qu(t,e)}catch(e){await Vu(t,e)}Uu(t)&&Bu(t)}function Lu(e){return Du(e)&&e.Ta.length<10}function qu(e,t){e.Ta.push(t);const n=Hu(e);n.O_()&&n.X_&&n.ea(t.mutations)}function Uu(e){return Du(e)&&!Hu(e).x_()&&e.Ta.length>0}function Bu(e){Hu(e).start()}async function zu(e){Hu(e).ra()}async function Gu(e){const t=Hu(e);for(const n of e.Ta)t.ea(n.mutations)}async function $u(e,t,n){const r=e.Ta.shift(),s=ni.from(r,t,n);await Pu(e,()=>e.remoteSyncer.applySuccessfulWrite(s)),await Ou(e)}async function Ku(e,t){t&&Hu(e).X_&&await(async function(e,t){if((function(e){return ci(e)&&e!==N.ABORTED})(t.code)){const n=e.Ta.shift();Hu(e).B_(),await Pu(e,()=>e.remoteSyncer.rejectFailedWrite(n.batchId,t)),await Ou(e)}})(e,t),Uu(e)&&Bu(e)}async function Qu(e,t){const n=x(e);n.asyncQueue.verifyOperationInProgress(),v(vu,"RemoteStore received new credentials");const r=Du(n);n.Ea.add(3),await bu(n),r&&n.Ra.set("Unknown"),await n.remoteSyncer.handleCredentialChange(t),n.Ea.delete(3),await _u(n)}async function ju(e,t){const n=x(e);t?(n.Ea.delete(2),await _u(n)):t||(n.Ea.add(2),await bu(n),n.Ra.set("Unknown"))}function Wu(e){return e.ma||(e.ma=(function(e,t,n){const r=x(e);return r.sa(),new mu(t,r.connection,r.authCredentials,r.appCheckCredentials,r.serializer,n)
/**
    * @license
    * Copyright 2018 Google LLC
    *
    * Licensed under the Apache License, Version 2.0 (the "License");
    * you may not use this file except in compliance with the License.
    * You may obtain a copy of the License at
    *
    *   http://www.apache.org/licenses/LICENSE-2.0
    *
    * Unless required by applicable law or agreed to in writing, software
    * distributed under the License is distributed on an "AS IS" BASIS,
    * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    * See the License for the specific language governing permissions and
    * limitations under the License.
    */})(e.datastore,e.asyncQueue,{Xo:ku.bind(null,e),t_:Mu.bind(null,e),r_:Ru.bind(null,e),H_:Fu.bind(null,e)}),e.da.push(async t=>{t?(e.ma.B_(),Cu(e)?Nu(e):e.Ra.set("Unknown")):(await e.ma.stop(),Au(e))})),e.ma}function Hu(e){return e.fa||(e.fa=(function(e,t,n){const r=x(e);return r.sa(),new gu(t,r.connection,r.authCredentials,r.appCheckCredentials,r.serializer,n)})(e.datastore,e.asyncQueue,{Xo:()=>Promise.resolve(),t_:zu.bind(null,e),r_:Ku.bind(null,e),ta:Gu.bind(null,e),na:$u.bind(null,e)}),e.da.push(async t=>{t?(e.fa.B_(),await Ou(e)):(await e.fa.stop(),e.Ta.length>0&&(v(vu,`Stopping write stream with ${e.Ta.length} pending writes`),e.Ta=[]))})),e.fa
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */}class Ju{constructor(e,t,n,r,s){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=n,this.op=r,this.removalCallback=s,this.deferred=new D,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(e=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,n,r,s){const i=Date.now()+n,o=new Ju(e,t,i,r,s);return o.start(n),o}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){null!==this.timerHandle&&(this.clearTimeout(),this.deferred.reject(new C(N.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>null!==this.timerHandle?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){null!==this.timerHandle&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function Yu(e,t){if(I("AsyncQueue",`${t}: ${e}`),Ve(e))return new C(N.UNAVAILABLE,`${t}: ${e}`);throw e}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Xu{static emptySet(e){return new Xu(e.comparator)}constructor(e){this.comparator=e?(t,n)=>e(t,n)||X.comparator(t.key,n.key):(e,t)=>X.comparator(e.key,t.key),this.keyedMap=ds(),this.sortedSet=new hn(this.comparator)}has(e){return null!=this.keyedMap.get(e)}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,n)=>(e(t),!1))}add(e){const t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){const t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof Xu))return!1;if(this.size!==e.size)return!1;const t=this.sortedSet.getIterator(),n=e.sortedSet.getIterator();for(;t.hasNext();){const e=t.getNext().key,r=n.getNext().key;if(!e.isEqual(r))return!1}return!0}toString(){const e=[];return this.forEach(t=>{e.push(t.toString())}),0===e.length?"DocumentSet ()":"DocumentSet (\n  "+e.join("  \n")+"\n)"}copy(e,t){const n=new Xu;return n.comparator=this.comparator,n.keyedMap=e,n.sortedSet=t,n}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Zu{constructor(){this.ga=new hn(X.comparator)}track(e){const t=e.doc.key,n=this.ga.get(t);n?0!==e.type&&3===n.type?this.ga=this.ga.insert(t,e):3===e.type&&1!==n.type?this.ga=this.ga.insert(t,{type:n.type,doc:e.doc}):2===e.type&&2===n.type?this.ga=this.ga.insert(t,{type:2,doc:e.doc}):2===e.type&&0===n.type?this.ga=this.ga.insert(t,{type:0,doc:e.doc}):1===e.type&&0===n.type?this.ga=this.ga.remove(t):1===e.type&&2===n.type?this.ga=this.ga.insert(t,{type:1,doc:n.doc}):0===e.type&&1===n.type?this.ga=this.ga.insert(t,{type:2,doc:e.doc}):T(63341,{Rt:e,pa:n}):this.ga=this.ga.insert(t,e)}ya(){const e=[];return this.ga.inorderTraversal((t,n)=>{e.push(n)}),e}}class el{constructor(e,t,n,r,s,i,o,a,c){this.query=e,this.docs=t,this.oldDocs=n,this.docChanges=r,this.mutatedKeys=s,this.fromCache=i,this.syncStateChanged=o,this.excludesMetadataChanges=a,this.hasCachedResults=c}static fromInitialDocuments(e,t,n,r,s){const i=[];return t.forEach(e=>{i.push({type:0,doc:e})}),new el(e,t,Xu.emptySet(t),i,n,r,!0,!1,s)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&ts(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const t=this.docChanges,n=e.docChanges;if(t.length!==n.length)return!1;for(let e=0;e<t.length;e++)if(t[e].type!==n[e].type||!t[e].doc.isEqual(n[e].doc))return!1;return!0}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class tl{constructor(){this.wa=void 0,this.Sa=[]}ba(){return this.Sa.some(e=>e.Da())}}class nl{constructor(){this.queries=rl(),this.onlineState="Unknown",this.Ca=new Set}terminate(){!(function(e,t){const n=x(e),r=n.queries;n.queries=rl(),r.forEach((e,n)=>{for(const e of n.Sa)e.onError(t)})})(this,new C(N.ABORTED,"Firestore shutting down"))}}function rl(){return new cs(e=>ns(e),ts)}async function sl(e,t){const n=x(e);let r=3;const s=t.query;let i=n.queries.get(s);i?!i.ba()&&t.Da()&&(r=2):(i=new tl,r=t.Da()?0:1);try{switch(r){case 0:i.wa=await n.onListen(s,!0);break;case 1:i.wa=await n.onListen(s,!1);break;case 2:await n.onFirstRemoteStoreListen(s)}}catch(e){const n=Yu(e,`Initialization of query '${rs(t.query)}' failed`);return void t.onError(n)}n.queries.set(s,i),i.Sa.push(t),t.va(n.onlineState),i.wa&&t.Fa(i.wa)&&cl(n)}async function il(e,t){const n=x(e),r=t.query;let s=3;const i=n.queries.get(r);if(i){const e=i.Sa.indexOf(t);e>=0&&(i.Sa.splice(e,1),0===i.Sa.length?s=t.Da()?0:1:!i.ba()&&t.Da()&&(s=2))}switch(s){case 0:return n.queries.delete(r),n.onUnlisten(r,!0);case 1:return n.queries.delete(r),n.onUnlisten(r,!1);case 2:return n.onLastRemoteStoreUnlisten(r);default:return}}function ol(e,t){const n=x(e);let r=!1;for(const e of t){const t=e.query,s=n.queries.get(t);if(s){for(const t of s.Sa)t.Fa(e)&&(r=!0);s.wa=e}}r&&cl(n)}function al(e,t,n){const r=x(e),s=r.queries.get(t);if(s)for(const e of s.Sa)e.onError(n);r.queries.delete(t)}function cl(e){e.Ca.forEach(e=>{e.next()})}var ul,ll;(ll=ul||(ul={})).Ma="default",ll.Cache="cache";class hl{constructor(e,t,n){this.query=e,this.xa=t,this.Oa=!1,this.Na=null,this.onlineState="Unknown",this.options=n||{}}Fa(e){if(!this.options.includeMetadataChanges){const t=[];for(const n of e.docChanges)3!==n.type&&t.push(n);e=new el(e.query,e.docs,e.oldDocs,t,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.Oa?this.Ba(e)&&(this.xa.next(e),t=!0):this.La(e,this.onlineState)&&(this.ka(e),t=!0),this.Na=e,t}onError(e){this.xa.error(e)}va(e){this.onlineState=e;let t=!1;return this.Na&&!this.Oa&&this.La(this.Na,e)&&(this.ka(this.Na),t=!0),t}La(e,t){if(!e.fromCache)return!0;if(!this.Da())return!0;const n="Offline"!==t;return(!this.options.qa||!n)&&(!e.docs.isEmpty()||e.hasCachedResults||"Offline"===t)}Ba(e){if(e.docChanges.length>0)return!0;const t=this.Na&&this.Na.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&!0===this.options.includeMetadataChanges}ka(e){e=el.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Oa=!0,this.xa.next(e)}Da(){return this.options.source!==ul.Cache}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class dl{constructor(e,t){this.Qa=e,this.byteLength=t}$a(){return"metadata"in this.Qa}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class fl{constructor(e){this.serializer=e}$s(e){return qi(this.serializer,e)}Us(e){return e.metadata.exists?Ki(this.serializer,e.document,!1):hr.newNoDocument(this.$s(e.metadata.name),this.Ks(e.metadata.readTime))}Ks(e){return Fi(e)}}class ml{constructor(e,t){this.Ua=e,this.serializer=t,this.Ka=[],this.Wa=[],this.collectionGroups=new Set,this.progress=gl(e)}get queries(){return this.Ka}get documents(){return this.Wa}Ga(e){this.progress.bytesLoaded+=e.byteLength;let t=this.progress.documentsLoaded;if(e.Qa.namedQuery)this.Ka.push(e.Qa.namedQuery);else if(e.Qa.documentMetadata){this.Wa.push({metadata:e.Qa.documentMetadata}),e.Qa.documentMetadata.exists||++t;const n=H.fromString(e.Qa.documentMetadata.name);this.collectionGroups.add(n.get(n.length-2))}else e.Qa.document&&(this.Wa[this.Wa.length-1].document=e.Qa.document,++t);return t!==this.progress.documentsLoaded?(this.progress.documentsLoaded=t,{...this.progress}):null}za(e){const t=new Map,n=new fl(this.serializer);for(const r of e)if(r.metadata.queries){const e=n.$s(r.metadata.name);for(const n of r.metadata.queries){const r=(t.get(n)||vs()).add(e);t.set(n,r)}}return t}async ja(e){const t=await Vc(e,new fl(this.serializer),this.Wa,this.Ua.id),n=this.za(this.documents);for(const t of this.Ka)await Pc(e,t,n.get(t.name));return this.progress.taskState="Success",{progress:this.progress,Ja:this.collectionGroups,Ha:t}}}function gl(e){return{taskState:"Running",documentsLoaded:0,bytesLoaded:0,totalDocuments:e.totalDocuments,totalBytes:e.totalBytes}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class pl{constructor(e){this.key=e}}class yl{constructor(e){this.key=e}}class wl{constructor(e,t){this.query=e,this.Ya=t,this.Za=null,this.hasCachedResults=!1,this.current=!1,this.Xa=vs(),this.mutatedKeys=vs(),this.eu=os(e),this.tu=new Xu(this.eu)}get nu(){return this.Ya}ru(e,t){const n=t?t.iu:new Zu,r=t?t.tu:this.tu;let s=t?t.mutatedKeys:this.mutatedKeys,i=r,o=!1;const a="F"===this.query.limitType&&r.size===this.query.limit?r.last():null,c="L"===this.query.limitType&&r.size===this.query.limit?r.first():null;if(e.inorderTraversal((e,t)=>{const u=r.get(e),l=ss(this.query,t)?t:null,h=!!u&&this.mutatedKeys.has(u.key),d=!!l&&(l.hasLocalMutations||this.mutatedKeys.has(l.key)&&l.hasCommittedMutations);let f=!1;u&&l?u.data.isEqual(l.data)?h!==d&&(n.track({type:3,doc:l}),f=!0):this.su(u,l)||(n.track({type:2,doc:l}),f=!0,(a&&this.eu(l,a)>0||c&&this.eu(l,c)<0)&&(o=!0)):!u&&l?(n.track({type:0,doc:l}),f=!0):u&&!l&&(n.track({type:1,doc:u}),f=!0,(a||c)&&(o=!0)),f&&(l?(i=i.add(l),s=d?s.add(e):s.delete(e)):(i=i.delete(e),s=s.delete(e)))}),null!==this.query.limit)for(;i.size>this.query.limit;){const e="F"===this.query.limitType?i.last():i.first();i=i.delete(e.key),s=s.delete(e.key),n.track({type:1,doc:e})}return{tu:i,iu:n,Cs:o,mutatedKeys:s}}su(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,n,r){const s=this.tu;this.tu=e.tu,this.mutatedKeys=e.mutatedKeys;const i=e.iu.ya();i.sort((e,t)=>(function(e,t){const n=e=>{switch(e){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return T(20277,{Rt:e})}};return n(e)-n(t)}
/**
      * @license
      * Copyright 2020 Google LLC
      *
      * Licensed under the Apache License, Version 2.0 (the "License");
      * you may not use this file except in compliance with the License.
      * You may obtain a copy of the License at
      *
      *   http://www.apache.org/licenses/LICENSE-2.0
      *
      * Unless required by applicable law or agreed to in writing, software
      * distributed under the License is distributed on an "AS IS" BASIS,
      * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
      * See the License for the specific language governing permissions and
      * limitations under the License.
      */)(e.type,t.type)||this.eu(e.doc,t.doc)),this.ou(n),r=r??!1;const o=t&&!r?this._u():[],a=0===this.Xa.size&&this.current&&!r?1:0,c=a!==this.Za;return this.Za=a,0!==i.length||c?{snapshot:new el(this.query,e.tu,s,i,e.mutatedKeys,0===a,c,!1,!!n&&n.resumeToken.approximateByteSize()>0),au:o}:{au:o}}va(e){return this.current&&"Offline"===e?(this.current=!1,this.applyChanges({tu:this.tu,iu:new Zu,mutatedKeys:this.mutatedKeys,Cs:!1},!1)):{au:[]}}uu(e){return!this.Ya.has(e)&&!!this.tu.has(e)&&!this.tu.get(e).hasLocalMutations}ou(e){e&&(e.addedDocuments.forEach(e=>this.Ya=this.Ya.add(e)),e.modifiedDocuments.forEach(e=>{}),e.removedDocuments.forEach(e=>this.Ya=this.Ya.delete(e)),this.current=e.current)}_u(){if(!this.current)return[];const e=this.Xa;this.Xa=vs(),this.tu.forEach(e=>{this.uu(e.key)&&(this.Xa=this.Xa.add(e.key))});const t=[];return e.forEach(e=>{this.Xa.has(e)||t.push(new yl(e))}),this.Xa.forEach(n=>{e.has(n)||t.push(new pl(n))}),t}cu(e){this.Ya=e.Qs,this.Xa=vs();const t=this.ru(e.documents);return this.applyChanges(t,!0)}lu(){return el.fromInitialDocuments(this.query,this.tu,this.mutatedKeys,0===this.Za,this.hasCachedResults)}}const vl="SyncEngine";class Il{constructor(e,t,n){this.query=e,this.targetId=t,this.view=n}}class _l{constructor(e){this.key=e,this.hu=!1}}class bl{constructor(e,t,n,r,s,i){this.localStore=e,this.remoteStore=t,this.eventManager=n,this.sharedClientState=r,this.currentUser=s,this.maxConcurrentLimboResolutions=i,this.Pu={},this.Tu=new cs(e=>ns(e),ts),this.Iu=new Map,this.Eu=new Set,this.du=new hn(X.comparator),this.Au=new Map,this.Ru=new Ha,this.Vu={},this.mu=new Map,this.fu=_a.cr(),this.onlineState="Unknown",this.gu=void 0}get isPrimaryClient(){return!0===this.gu}}async function Tl(e,t,n=!0){const r=th(e);let s;const i=r.Tu.get(t);return i?(r.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.lu()):s=await Sl(r,t,n,!0),s}async function El(e,t){const n=th(e);await Sl(n,t,!0,!1)}async function Sl(e,t,n,r){const s=await Dc(e.localStore,Jr(t)),i=s.targetId,o=e.sharedClientState.addLocalQueryTarget(i,n);let a;return r&&(a=await xl(e,t,i,"current"===o,s.resumeToken)),e.isPrimaryClient&&n&&Tu(e.remoteStore,s),a}async function xl(e,t,n,r,s){e.pu=(t,n,r)=>(async function(e,t,n,r){let s=t.view.ru(n);s.Cs&&(s=await kc(e.localStore,t.query,!1).then(({documents:e})=>t.view.ru(e,s)));const i=r&&r.targetChanges.get(t.targetId),o=r&&null!=r.targetMismatches.get(t.targetId),a=t.view.applyChanges(s,e.isPrimaryClient,i,o);return Ul(e,t.targetId,a.au),a.snapshot})(e,t,n,r);const i=await kc(e.localStore,t,!0),o=new wl(t,i.Qs),a=o.ru(i.documents),c=wi.createSynthesizedTargetChangeForCurrentChange(n,r&&"Offline"!==e.onlineState,s),u=o.applyChanges(a,e.isPrimaryClient,c);Ul(e,n,u.au);const l=new Il(t,n,o);return e.Tu.set(t,l),e.Iu.has(n)?e.Iu.get(n).push(t):e.Iu.set(n,[t]),u.snapshot}async function Nl(e,t,n){const r=x(e),s=r.Tu.get(t),i=r.Iu.get(s.targetId);if(i.length>1)return r.Iu.set(s.targetId,i.filter(e=>!ts(e,t))),void r.Tu.delete(t);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(s.targetId),r.sharedClientState.isActiveQueryTarget(s.targetId)||await Ac(r.localStore,s.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(s.targetId),n&&Eu(r.remoteStore,s.targetId),Ll(r,s.targetId)}).catch(Ne)):(Ll(r,s.targetId),await Ac(r.localStore,s.targetId,!0))}async function Cl(e,t){const n=x(e),r=n.Tu.get(t),s=n.Iu.get(r.targetId);n.isPrimaryClient&&1===s.length&&(n.sharedClientState.removeLocalQueryTarget(r.targetId),Eu(n.remoteStore,r.targetId))}async function Dl(e,t,n){const r=nh(e);try{const e=await(function(e,t){const n=x(e),r=he.now(),s=t.reduce((e,t)=>e.add(t.key),vs());let i,o;return n.persistence.runTransaction("Locally write mutations","readwrite",e=>{let a=ls(),c=vs();return n.Ns.getEntries(e,s).next(e=>{a=e,a.forEach((e,t)=>{t.isValidDocument()||(c=c.add(e))})}).next(()=>n.localDocuments.getOverlayedDocuments(e,a)).next(s=>{i=s;const o=[];for(const e of t){const t=Qs(e,i.get(e.key).overlayedDocument);null!=t&&o.push(new Hs(e.key,t,lr(t.value.mapValue),Us.exists(!0)))}return n.mutationQueue.addMutationBatch(e,r,o,t)}).next(t=>{o=t;const r=t.applyToLocalDocumentSet(i,c);return n.documentOverlayCache.saveOverlays(e,t.batchId,r)})}).then(()=>({batchId:o.batchId,changes:fs(i)}))})(r.localStore,t);r.sharedClientState.addPendingMutation(e.batchId),(function(e,t,n){let r=e.Vu[e.currentUser.toKey()];r||(r=new hn(U)),r=r.insert(t,n),e.Vu[e.currentUser.toKey()]=r})(r,e.batchId,n),await Gl(r,e.changes),await Ou(r.remoteStore)}catch(e){const t=Yu(e,"Failed to persist write");n.reject(t)}}async function Al(e,t){const n=x(e);try{const e=await xc(n.localStore,t);t.targetChanges.forEach((e,t)=>{const r=n.Au.get(t);r&&(S(e.addedDocuments.size+e.modifiedDocuments.size+e.removedDocuments.size<=1,22616),e.addedDocuments.size>0?r.hu=!0:e.modifiedDocuments.size>0?S(r.hu,14607):e.removedDocuments.size>0&&(S(r.hu,42227),r.hu=!1))}),await Gl(n,e,t)}catch(e){await Ne(e)}}function kl(e,t,n){const r=x(e);if(r.isPrimaryClient&&0===n||!r.isPrimaryClient&&1===n){const e=[];r.Tu.forEach((n,r)=>{const s=r.view.va(t);s.snapshot&&e.push(s.snapshot)}),(function(e,t){const n=x(e);n.onlineState=t;let r=!1;n.queries.forEach((e,n)=>{for(const e of n.Sa)e.va(t)&&(r=!0)}),r&&cl(n)})(r.eventManager,t),e.length&&r.Pu.H_(e),r.onlineState=t,r.isPrimaryClient&&r.sharedClientState.setOnlineState(t)}}async function Ml(e,t,n){const r=x(e);r.sharedClientState.updateQueryState(t,"rejected",n);const s=r.Au.get(t),i=s&&s.key;if(i){let e=new hn(X.comparator);e=e.insert(i,hr.newNoDocument(i,de.min()));const n=vs().add(i),s=new yi(de.min(),new Map,new hn(U),e,n);await Al(r,s),r.du=r.du.remove(i),r.Au.delete(t),zl(r)}else await Ac(r.localStore,t,!1).then(()=>Ll(r,t,n)).catch(Ne)}async function Rl(e,t){const n=x(e),r=t.batch.batchId;try{const e=await Ec(n.localStore,t);Ol(n,r,null),Pl(n,r),n.sharedClientState.updateMutationState(r,"acknowledged"),await Gl(n,e)}catch(e){await Ne(e)}}async function Fl(e,t,n){const r=x(e);try{const e=await(function(e,t){const n=x(e);return n.persistence.runTransaction("Reject batch","readwrite-primary",e=>{let r;return n.mutationQueue.lookupMutationBatch(e,t).next(t=>(S(null!==t,37113),r=t.keys(),n.mutationQueue.removeMutationBatch(e,t))).next(()=>n.mutationQueue.performConsistencyCheck(e)).next(()=>n.documentOverlayCache.removeOverlaysForBatchId(e,r,t)).next(()=>n.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(e,r)).next(()=>n.localDocuments.getDocuments(e,r))})})(r.localStore,t);Ol(r,t,n),Pl(r,t),r.sharedClientState.updateMutationState(t,"rejected",n),await Gl(r,e)}catch(n){await Ne(n)}}async function Vl(e,t){const n=x(e);Du(n.remoteStore)||v(vl,"The network is disabled. The task returned by 'awaitPendingWrites()' will not complete until the network is enabled.");try{const e=await(function(e){const t=x(e);return t.persistence.runTransaction("Get highest unacknowledged batch id","readonly",e=>t.mutationQueue.getHighestUnacknowledgedBatchId(e))})(n.localStore);if(e===$e)return void t.resolve();const r=n.mu.get(e)||[];r.push(t),n.mu.set(e,r)}catch(e){const n=Yu(e,"Initialization of waitForPendingWrites() operation failed");t.reject(n)}}function Pl(e,t){(e.mu.get(t)||[]).forEach(e=>{e.resolve()}),e.mu.delete(t)}function Ol(e,t,n){const r=x(e);let s=r.Vu[r.currentUser.toKey()];if(s){const e=s.get(t);e&&(n?e.reject(n):e.resolve(),s=s.remove(t)),r.Vu[r.currentUser.toKey()]=s}}function Ll(e,t,n=null){e.sharedClientState.removeLocalQueryTarget(t);for(const r of e.Iu.get(t))e.Tu.delete(r),n&&e.Pu.yu(r,n);e.Iu.delete(t),e.isPrimaryClient&&e.Ru.jr(t).forEach(t=>{e.Ru.containsKey(t)||ql(e,t)})}function ql(e,t){e.Eu.delete(t.path.canonicalString());const n=e.du.get(t);null!==n&&(Eu(e.remoteStore,n),e.du=e.du.remove(t),e.Au.delete(n),zl(e))}function Ul(e,t,n){for(const r of n)r instanceof pl?(e.Ru.addReference(r.key,t),Bl(e,r)):r instanceof yl?(v(vl,"Document no longer in limbo: "+r.key),e.Ru.removeReference(r.key,t),e.Ru.containsKey(r.key)||ql(e,r.key)):T(19791,{wu:r})}function Bl(e,t){const n=t.key,r=n.path.canonicalString();e.du.get(n)||e.Eu.has(r)||(v(vl,"New document in limbo: "+n),e.Eu.add(r),zl(e))}function zl(e){for(;e.Eu.size>0&&e.du.size<e.maxConcurrentLimboResolutions;){const t=e.Eu.values().next().value;e.Eu.delete(t);const n=new X(H.fromString(t)),r=e.fu.next();e.Au.set(r,new _l(n)),e.du=e.du.insert(n,r),Tu(e.remoteStore,new ho(Jr(Qr(n.path)),r,"TargetPurposeLimboResolution",Ge.ce))}}async function Gl(e,t,n){const r=x(e),s=[],i=[],o=[];r.Tu.isEmpty()||(r.Tu.forEach((e,a)=>{o.push(r.pu(a,t,n).then(e=>{if((e||n)&&r.isPrimaryClient){const t=e?!e.fromCache:n?.targetChanges.get(a.targetId)?.current;r.sharedClientState.updateQueryState(a.targetId,t?"current":"not-current")}if(e){s.push(e);const t=pc.As(a.targetId,e);i.push(t)}}))}),await Promise.all(o),r.Pu.H_(s),await(async function(e,t){const n=x(e);try{await n.persistence.runTransaction("notifyLocalViewChanges","readwrite",e=>Ce.forEach(t,t=>Ce.forEach(t.Es,r=>n.persistence.referenceDelegate.addReference(e,t.targetId,r)).next(()=>Ce.forEach(t.ds,r=>n.persistence.referenceDelegate.removeReference(e,t.targetId,r)))))}catch(e){if(!Ve(e))throw e;v(vc,"Failed to update sequence numbers: "+e)}for(const e of t){const t=e.targetId;if(!e.fromCache){const e=n.Ms.get(t),r=e.snapshotVersion,s=e.withLastLimboFreeSnapshotVersion(r);n.Ms=n.Ms.insert(t,s)}}})(r.localStore,i))}async function $l(e,t){const n=x(e);if(!n.currentUser.isEqual(t)){v(vl,"User change. New user:",t.toKey());const e=await Tc(n.localStore,t);n.currentUser=t,(function(e,t){e.mu.forEach(e=>{e.forEach(e=>{e.reject(new C(N.CANCELLED,t))})}),e.mu.clear()})(n,"'waitForPendingWrites' promise is rejected due to a user change."),n.sharedClientState.handleUserChange(t,e.removedBatchIds,e.addedBatchIds),await Gl(n,e.Ls)}}function Kl(e,t){const n=x(e),r=n.Au.get(t);if(r&&r.hu)return vs().add(r.key);{let e=vs();const r=n.Iu.get(t);if(!r)return e;for(const t of r){const r=n.Tu.get(t);e=e.unionWith(r.view.nu)}return e}}async function Ql(e,t){const n=x(e),r=await kc(n.localStore,t.query,!0),s=t.view.cu(r);return n.isPrimaryClient&&Ul(n,t.targetId,s.au),s}async function jl(e,t){const n=x(e);return Rc(n.localStore,t).then(e=>Gl(n,e))}async function Wl(e,t,n,r){const s=x(e),i=await(function(e,t){const n=x(e),r=x(n.mutationQueue);return n.persistence.runTransaction("Lookup mutation documents","readonly",e=>r.er(e,t).next(t=>t?n.localDocuments.getDocuments(e,t):Ce.resolve(null)))})(s.localStore,t);null!==i?("pending"===n?await Ou(s.remoteStore):"acknowledged"===n||"rejected"===n?(Ol(s,t,r||null),Pl(s,t),(function(e,t){x(x(e).mutationQueue).ir(t)})(s.localStore,t)):T(6720,"Unknown batchState",{Su:n}),await Gl(s,i)):v(vl,"Cannot apply mutation batch with id: "+t)}async function Hl(e,t){const n=x(e);if(th(n),nh(n),!0===t&&!0!==n.gu){const e=n.sharedClientState.getAllActiveQueryTargets(),t=await Jl(n,e.toArray());n.gu=!0,await ju(n.remoteStore,!0);for(const e of t)Tu(n.remoteStore,e)}else if(!1===t&&!1!==n.gu){const e=[];let t=Promise.resolve();n.Iu.forEach((r,s)=>{n.sharedClientState.isLocalQueryTarget(s)?e.push(s):t=t.then(()=>(Ll(n,s),Ac(n.localStore,s,!0))),Eu(n.remoteStore,s)}),await t,await Jl(n,e),(function(e){const t=x(e);t.Au.forEach((e,n)=>{Eu(t.remoteStore,n)}),t.Ru.Jr(),t.Au=new Map,t.du=new hn(X.comparator)})(n),n.gu=!1,await ju(n.remoteStore,!1)}}async function Jl(e,t,n){const r=x(e),s=[],i=[];for(const e of t){let t;const n=r.Iu.get(e);if(n&&0!==n.length){t=await Dc(r.localStore,Jr(n[0]));for(const e of n){const t=r.Tu.get(e),n=await Ql(r,t);n.snapshot&&i.push(n.snapshot)}}else{const n=await Mc(r.localStore,e);t=await Dc(r.localStore,n),await xl(r,Yl(n),e,!1,t.resumeToken)}s.push(t)}return r.Pu.H_(i),s}function Yl(e){return Kr(e.path,e.collectionGroup,e.orderBy,e.filters,e.limit,"F",e.startAt,e.endAt)}function Xl(e){return(function(e){return x(x(e).persistence).Ts()})(x(e).localStore)}async function Zl(e,t,n,r){const s=x(e);if(s.gu)return void v(vl,"Ignoring unexpected query state notification.");const i=s.Iu.get(t);if(i&&i.length>0)switch(n){case"current":case"not-current":{const e=await Rc(s.localStore,is(i[0])),r=yi.createSynthesizedRemoteEventForCurrentChange(t,"current"===n,vn.EMPTY_BYTE_STRING);await Gl(s,e,r);break}case"rejected":await Ac(s.localStore,t,!0),Ll(s,t,r);break;default:T(64155,n)}}async function eh(e,t,n){const r=th(e);if(r.gu){for(const e of t){if(r.Iu.has(e)&&r.sharedClientState.isActiveQueryTarget(e)){v(vl,"Adding an already active target "+e);continue}const t=await Mc(r.localStore,e),n=await Dc(r.localStore,t);await xl(r,Yl(t),n.targetId,!1,n.resumeToken),Tu(r.remoteStore,n)}for(const e of n)r.Iu.has(e)&&await Ac(r.localStore,e,!1).then(()=>{Eu(r.remoteStore,e),Ll(r,e)}).catch(Ne)}}function th(e){const t=x(e);return t.remoteStore.remoteSyncer.applyRemoteEvent=Al.bind(null,t),t.remoteStore.remoteSyncer.getRemoteKeysForTarget=Kl.bind(null,t),t.remoteStore.remoteSyncer.rejectListen=Ml.bind(null,t),t.Pu.H_=ol.bind(null,t.eventManager),t.Pu.yu=al.bind(null,t.eventManager),t}function nh(e){const t=x(e);return t.remoteStore.remoteSyncer.applySuccessfulWrite=Rl.bind(null,t),t.remoteStore.remoteSyncer.rejectFailedWrite=Fl.bind(null,t),t}function rh(e,t,n){const r=x(e);(async function(e,t,n){try{const r=await t.getMetadata();if(await(function(e,t){const n=x(e),r=Fi(t.createTime);return n.persistence.runTransaction("hasNewerBundle","readonly",e=>n.Ii.getBundleMetadata(e,t.id)).then(e=>!!e&&e.createTime.compareTo(r)>=0)})(e.localStore,r))return await t.close(),n._completeWith((function(e){return{taskState:"Success",documentsLoaded:e.totalDocuments,bytesLoaded:e.totalBytes,totalDocuments:e.totalDocuments,totalBytes:e.totalBytes}})(r)),Promise.resolve(new Set);n._updateProgress(gl(r));const s=new ml(r,t.serializer);let i=await t.bu();for(;i;){const e=await s.Ga(i);e&&n._updateProgress(e),i=await t.bu()}const o=await s.ja(e.localStore);return await Gl(e,o.Ha,void 0),await(function(e,t){const n=x(e);return n.persistence.runTransaction("Save bundle","readwrite",e=>n.Ii.saveBundleMetadata(e,t))})(e.localStore,r),n._completeWith(o.progress),Promise.resolve(o.Ja)}catch(e){return _(vl,`Loading bundle failed with ${e}`),n._failWith(e),Promise.resolve(new Set)}}
/**
    * @license
    * Copyright 2020 Google LLC
    *
    * Licensed under the Apache License, Version 2.0 (the "License");
    * you may not use this file except in compliance with the License.
    * You may obtain a copy of the License at
    *
    *   http://www.apache.org/licenses/LICENSE-2.0
    *
    * Unless required by applicable law or agreed to in writing, software
    * distributed under the License is distributed on an "AS IS" BASIS,
    * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    * See the License for the specific language governing permissions and
    * limitations under the License.
    */)(r,t,n).then(e=>{r.sharedClientState.notifyBundleLoaded(e)})}class sh{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=lu(e.databaseInfo.databaseId),this.sharedClientState=this.Du(e),this.persistence=this.Cu(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Fu(e,this.localStore),this.indexBackfillerScheduler=this.Mu(e,this.localStore)}Fu(e,t){return null}Mu(e,t){return null}vu(e){return bc(this.persistence,new wc,e.initialUser,this.serializer)}Cu(e){return new tc(rc.mi,this.serializer)}Du(e){return new Jc}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}sh.provider={build:()=>new sh};class ih extends sh{constructor(e){super(),this.cacheSizeBytes=e}Fu(e,t){S(this.persistence.referenceDelegate instanceof sc,46915);const n=this.persistence.referenceDelegate.garbageCollector;return new Aa(n,e.asyncQueue,t)}Cu(e){const t=void 0!==this.cacheSizeBytes?fa.withCacheSize(this.cacheSizeBytes):fa.DEFAULT;return new tc(e=>sc.mi(e,t),this.serializer)}}class oh extends sh{constructor(e,t,n){super(),this.xu=e,this.cacheSizeBytes=t,this.forceOwnership=n,this.kind="persistent",this.synchronizeTabs=!1}async initialize(e){await super.initialize(e),await this.xu.initialize(this,e),await nh(this.xu.syncEngine),await Ou(this.xu.remoteStore),await this.persistence.Ji(()=>(this.gcScheduler&&!this.gcScheduler.started&&this.gcScheduler.start(),this.indexBackfillerScheduler&&!this.indexBackfillerScheduler.started&&this.indexBackfillerScheduler.start(),Promise.resolve()))}vu(e){return bc(this.persistence,new wc,e.initialUser,this.serializer)}Fu(e,t){const n=this.persistence.referenceDelegate.garbageCollector;return new Aa(n,e.asyncQueue,t)}Mu(e,t){const n=new ze(t,this.persistence);return new Be(e.asyncQueue,n)}Cu(e){const t=gc(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey),n=void 0!==this.cacheSizeBytes?fa.withCacheSize(this.cacheSizeBytes):fa.DEFAULT;return new dc(this.synchronizeTabs,t,e.clientId,n,e.asyncQueue,cu(),uu(),this.serializer,this.sharedClientState,!!this.forceOwnership)}Du(e){return new Jc}}class ah extends oh{constructor(e,t){super(e,t,!1),this.xu=e,this.cacheSizeBytes=t,this.synchronizeTabs=!0}async initialize(e){await super.initialize(e);const t=this.xu.syncEngine;this.sharedClientState instanceof Hc&&(this.sharedClientState.syncEngine={Co:Wl.bind(null,t),vo:Zl.bind(null,t),Fo:eh.bind(null,t),Ts:Xl.bind(null,t),Do:jl.bind(null,t)},await this.sharedClientState.start()),await this.persistence.Ji(async e=>{await Hl(this.xu.syncEngine,e),this.gcScheduler&&(e&&!this.gcScheduler.started?this.gcScheduler.start():e||this.gcScheduler.stop()),this.indexBackfillerScheduler&&(e&&!this.indexBackfillerScheduler.started?this.indexBackfillerScheduler.start():e||this.indexBackfillerScheduler.stop())})}Du(e){const t=cu();if(!Hc.v(t))throw new C(N.UNIMPLEMENTED,"IndexedDB persistence is only available on platforms that support LocalStorage.");const n=gc(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey);return new Hc(t,e.asyncQueue,n,e.clientId,e.initialUser)}}class ch{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=e=>kl(this.syncEngine,e,1),this.remoteStore.remoteSyncer.handleCredentialChange=$l.bind(null,this.syncEngine),await ju(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return new nl}createDatastore(e){const t=lu(e.databaseInfo.databaseId),n=(function(e){return new au(e)})(e.databaseInfo);return(function(e,t,n,r){return new yu(e,t,n,r)})(e.authCredentials,e.appCheckCredentials,n,t)}createRemoteStore(e){return(function(e,t,n,r,s){return new Iu(e,t,n,r,s)})(this.localStore,this.datastore,e.asyncQueue,e=>kl(this.syncEngine,e,0),Zc.v()?new Zc:new Yc)}createSyncEngine(e,t){return(function(e,t,n,r,s,i,o){const a=new bl(e,t,n,r,s,i);return o&&(a.gu=!0),a})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){await(async function(e){const t=x(e);v(vu,"RemoteStore shutting down."),t.Ea.add(5),await bu(t),t.Aa.shutdown(),t.Ra.set("Unknown")})(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}}function uh(e,t=10240){let n=0;return{async read(){if(n<e.byteLength){const r={value:e.slice(n,n+t),done:!1};return n+=t,r}return{done:!0}},async cancel(){},releaseLock(){},closed:Promise.resolve()}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */ch.provider={build:()=>new ch};class lh{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ou(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ou(this.observer.error,e):I("Uncaught Error in snapshot listener:",e.toString()))}Nu(){this.muted=!0}Ou(e,t){setTimeout(()=>{this.muted||e(t)},0)}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class hh{constructor(e,t){this.Bu=e,this.serializer=t,this.metadata=new D,this.buffer=new Uint8Array,this.Lu=new TextDecoder("utf-8"),this.ku().then(e=>{e&&e.$a()?this.metadata.resolve(e.Qa.metadata):this.metadata.reject(new Error(`The first element of the bundle is not a metadata, it is\n             ${JSON.stringify(e?.Qa)}`))},e=>this.metadata.reject(e))}close(){return this.Bu.cancel()}async getMetadata(){return this.metadata.promise}async bu(){return await this.getMetadata(),this.ku()}async ku(){const e=await this.qu();if(null===e)return null;const t=this.Lu.decode(e),n=Number(t);isNaN(n)&&this.Qu(`length string (${t}) is not valid number`);const r=await this.$u(n);return new dl(JSON.parse(r),e.length+n)}Uu(){return this.buffer.findIndex(e=>e==="{".charCodeAt(0))}async qu(){for(;this.Uu()<0&&!await this.Ku(););if(0===this.buffer.length)return null;const e=this.Uu();e<0&&this.Qu("Reached the end of bundle when a length string is expected.");const t=this.buffer.slice(0,e);return this.buffer=this.buffer.slice(e),t}async $u(e){for(;this.buffer.length<e;)await this.Ku()&&this.Qu("Reached the end of bundle when more is expected.");const t=this.Lu.decode(this.buffer.slice(0,e));return this.buffer=this.buffer.slice(e),t}Qu(e){throw this.Bu.cancel(),new Error(`Invalid bundle format: ${e}`)}async Ku(){const e=await this.Bu.read();if(!e.done){const t=new Uint8Array(this.buffer.length+e.value.length);t.set(this.buffer),t.set(e.value,this.buffer.length),this.buffer=t}return e.done}}
/**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class dh{constructor(e,t){this.bundleData=e,this.serializer=t,this.cursor=0,this.elements=[];let n=this.bu();if(!n||!n.$a())throw new Error(`The first element of the bundle is not a metadata object, it is\n         ${JSON.stringify(n?.Qa)}`);this.metadata=n;do{n=this.bu(),null!==n&&this.elements.push(n)}while(null!==n)}getMetadata(){return this.metadata}Wu(){return this.elements}bu(){if(this.cursor===this.bundleData.length)return null;const e=this.qu(),t=this.$u(e);return new dl(JSON.parse(t),e)}$u(e){if(this.cursor+e>this.bundleData.length)throw new C(N.INTERNAL,"Reached the end of bundle when more is expected.");return this.bundleData.slice(this.cursor,this.cursor+=e)}qu(){const e=this.cursor;let t=this.cursor;for(;t<this.bundleData.length;){if("{"===this.bundleData[t]){if(t===e)throw new Error("First character is a bracket and not a number");return this.cursor=t,Number(this.bundleData.slice(e,t))}t++}throw new Error("Reached the end of bundle when more is expected.")}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class fh{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new C(N.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;const t=await(async function(e,t){const n=x(e),r={documents:t.map(e=>Li(n.serializer,e))},s=await n.Ho("BatchGetDocuments",n.serializer.databaseId,H.emptyPath(),r,t.length),i=new Map;s.forEach(e=>{const t=Qi(n.serializer,e);i.set(t.key.toString(),t)});const o=[];return t.forEach(e=>{const t=i.get(e.toString());S(!!t,55234,{key:e}),o.push(t)}),o})(this.datastore,e);return t.forEach(e=>this.recordVersion(e)),t}set(e,t){this.write(t.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,t){try{this.write(t.toMutation(e,this.preconditionForUpdate(e)))}catch(e){this.lastTransactionError=e}this.writtenDocs.add(e.toString())}delete(e){this.write(new Zs(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;const e=this.readVersions;this.mutations.forEach(t=>{e.delete(t.key.toString())}),e.forEach((e,t)=>{const n=X.fromPath(t);this.mutations.push(new ei(n,this.precondition(n)))}),await(async function(e,t){const n=x(e),r={writes:t.map(e=>Wi(n.serializer,e))};await n.Go("Commit",n.serializer.databaseId,H.emptyPath(),r)})(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let t;if(e.isFoundDocument())t=e.version;else{if(!e.isNoDocument())throw T(50498,{Gu:e.constructor.name});t=de.min()}const n=this.readVersions.get(e.key.toString());if(n){if(!t.isEqual(n))throw new C(N.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),t)}precondition(e){const t=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&t?t.isEqual(de.min())?Us.exists(!1):Us.updateTime(t):Us.none()}preconditionForUpdate(e){const t=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&t){if(t.isEqual(de.min()))throw new C(N.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return Us.updateTime(t)}return Us.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class mh{constructor(e,t,n,r,s){this.asyncQueue=e,this.datastore=t,this.options=n,this.updateFunction=r,this.deferred=s,this.zu=n.maxAttempts,this.M_=new hu(this.asyncQueue,"transaction_retry")}ju(){this.zu-=1,this.Ju()}Ju(){this.M_.p_(async()=>{const e=new fh(this.datastore),t=this.Hu(e);t&&t.then(t=>{this.asyncQueue.enqueueAndForget(()=>e.commit().then(()=>{this.deferred.resolve(t)}).catch(e=>{this.Yu(e)}))}).catch(e=>{this.Yu(e)})})}Hu(e){try{const t=this.updateFunction(e);return!Ke(t)&&t.catch&&t.then?t:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(e){return this.deferred.reject(e),null}}Yu(e){this.zu>0&&this.Zu(e)?(this.zu-=1,this.asyncQueue.enqueueAndForget(()=>(this.Ju(),Promise.resolve()))):this.deferred.reject(e)}Zu(e){if("FirebaseError"===e?.name){const t=e.code;return"aborted"===t||"failed-precondition"===t||"already-exists"===t||!ci(t)}return!1}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const gh="FirestoreClient";class ph{constructor(e,t,n,r,s){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=n,this.databaseInfo=r,this.user=g.UNAUTHENTICATED,this.clientId=q.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=s,this.authCredentials.start(n,async e=>{v(gh,"Received user=",e.uid),await this.authCredentialListener(e),this.user=e}),this.appCheckCredentials.start(n,e=>(v(gh,"Received new app check token=",e),this.appCheckCredentialListener(e,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new D;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){const n=Yu(t,"Failed to shutdown persistence");e.reject(n)}}),e.promise}}async function yh(e,t){e.asyncQueue.verifyOperationInProgress(),v(gh,"Initializing OfflineComponentProvider");const n=e.configuration;await t.initialize(n);let r=n.initialUser;e.setCredentialChangeListener(async e=>{r.isEqual(e)||(await Tc(t.localStore,e),r=e)}),t.persistence.setDatabaseDeletedListener(()=>e.terminate()),e._offlineComponents=t}async function wh(e,t){e.asyncQueue.verifyOperationInProgress();const n=await vh(e);v(gh,"Initializing OnlineComponentProvider"),await t.initialize(n,e.configuration),e.setCredentialChangeListener(e=>Qu(t.remoteStore,e)),e.setAppCheckTokenChangeListener((e,n)=>Qu(t.remoteStore,n)),e._onlineComponents=t}async function vh(e){if(!e._offlineComponents)if(e._uninitializedComponentsProvider){v(gh,"Using user provided OfflineComponentProvider");try{await yh(e,e._uninitializedComponentsProvider._offline)}catch(t){const n=t;if(!(function(e){return"FirebaseError"===e.name?e.code===N.FAILED_PRECONDITION||e.code===N.UNIMPLEMENTED:!("undefined"!=typeof DOMException&&e instanceof DOMException)||22===e.code||20===e.code||11===e.code})(n))throw n;_("Error using user provided cache. Falling back to memory cache: "+n),await yh(e,new sh)}}else v(gh,"Using default OfflineComponentProvider"),await yh(e,new ih(void 0));return e._offlineComponents}async function Ih(e){return e._onlineComponents||(e._uninitializedComponentsProvider?(v(gh,"Using user provided OnlineComponentProvider"),await wh(e,e._uninitializedComponentsProvider._online)):(v(gh,"Using default OnlineComponentProvider"),await wh(e,new ch))),e._onlineComponents}function _h(e){return vh(e).then(e=>e.persistence)}function bh(e){return vh(e).then(e=>e.localStore)}function Th(e){return Ih(e).then(e=>e.remoteStore)}function Eh(e){return Ih(e).then(e=>e.syncEngine)}function Sh(e){return Ih(e).then(e=>e.datastore)}async function xh(e){const t=await Ih(e),n=t.eventManager;return n.onListen=Tl.bind(null,t.syncEngine),n.onUnlisten=Nl.bind(null,t.syncEngine),n.onFirstRemoteStoreListen=El.bind(null,t.syncEngine),n.onLastRemoteStoreUnlisten=Cl.bind(null,t.syncEngine),n}function Nh(e){return e.asyncQueue.enqueue(async()=>{const t=await _h(e),n=await Th(e);return t.setNetworkEnabled(!0),(function(e){const t=x(e);return t.Ea.delete(0),_u(t)})(n)})}function Ch(e){return e.asyncQueue.enqueue(async()=>{const t=await _h(e),n=await Th(e);return t.setNetworkEnabled(!1),(async function(e){const t=x(e);t.Ea.add(0),await bu(t),t.Ra.set("Offline")})(n)})}function Dh(e,t){const n=new D;return e.asyncQueue.enqueueAndForget(async()=>(async function(e,t,n){try{const r=await(function(e,t){const n=x(e);return n.persistence.runTransaction("read document","readonly",e=>n.localDocuments.getDocument(e,t))})(e,t);r.isFoundDocument()?n.resolve(r):r.isNoDocument()?n.resolve(null):n.reject(new C(N.UNAVAILABLE,"Failed to get document from cache. (However, this document may exist on the server. Run again without setting 'source' in the GetOptions to attempt to retrieve the document from the server.)"))}catch(e){const r=Yu(e,`Failed to get document '${t} from cache`);n.reject(r)}})(await bh(e),t,n)),n.promise}function Ah(e,t,n={}){const r=new D;return e.asyncQueue.enqueueAndForget(async()=>(function(e,t,n,r,s){const i=new lh({next:a=>{i.Nu(),t.enqueueAndForget(()=>il(e,o));const c=a.docs.has(n);!c&&a.fromCache?s.reject(new C(N.UNAVAILABLE,"Failed to get document because the client is offline.")):c&&a.fromCache&&r&&"server"===r.source?s.reject(new C(N.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):s.resolve(a)},error:e=>s.reject(e)}),o=new hl(Qr(n.path),i,{includeMetadataChanges:!0,qa:!0});return sl(e,o)})(await xh(e),e.asyncQueue,t,n,r)),r.promise}function kh(e,t){const n=new D;return e.asyncQueue.enqueueAndForget(async()=>(async function(e,t,n){try{const r=await kc(e,t,!0),s=new wl(t,r.Qs),i=s.ru(r.documents),o=s.applyChanges(i,!1);n.resolve(o.snapshot)}catch(e){const r=Yu(e,`Failed to execute query '${t} against cache`);n.reject(r)}})(await bh(e),t,n)),n.promise}function Mh(e,t,n={}){const r=new D;return e.asyncQueue.enqueueAndForget(async()=>(function(e,t,n,r,s){const i=new lh({next:n=>{i.Nu(),t.enqueueAndForget(()=>il(e,o)),n.fromCache&&"server"===r.source?s.reject(new C(N.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):s.resolve(n)},error:e=>s.reject(e)}),o=new hl(n,i,{includeMetadataChanges:!0,qa:!0});return sl(e,o)})(await xh(e),e.asyncQueue,t,n,r)),r.promise}function Rh(e,t,n){const r=new D;return e.asyncQueue.enqueueAndForget(async()=>{try{const s=await Sh(e);r.resolve((async function(e,t,n){const r=x(e),{request:s,gt:i,parent:o}=Zi(r.serializer,Yr(t),n);r.connection.$o||delete s.parent;const a=(await r.Ho("RunAggregationQuery",r.serializer.databaseId,o,s,1)).filter(e=>!!e.result);S(1===a.length,64727);const c=a[0].result?.aggregateFields;return Object.keys(c).reduce((e,t)=>(e[i[t]]=c[t],e),{})})(s,t,n))}catch(e){r.reject(e)}}),r.promise}function Fh(e,t){const n=new lh(t);return e.asyncQueue.enqueueAndForget(async()=>(function(e,t){x(e).Ca.add(t),t.next()})(await xh(e),n)),()=>{n.Nu(),e.asyncQueue.enqueueAndForget(async()=>(function(e,t){x(e).Ca.delete(t)})(await xh(e),n))}}function Vh(e,t,n,r){const s=(function(e,t){let n;return n="string"==typeof e?hi().encode(e):e,(function(e,t){return new hh(e,t)})((function(e,t){if(e instanceof Uint8Array)return uh(e,t);if(e instanceof ArrayBuffer)return uh(new Uint8Array(e),t);if(e instanceof ReadableStream)return e.getReader();throw new Error("Source of `toByteStreamReader` has to be a ArrayBuffer or ReadableStream")})(n),t)})(n,lu(t));e.asyncQueue.enqueueAndForget(async()=>{rh(await Eh(e),s,r)})}function Ph(e,t){return e.asyncQueue.enqueue(async()=>(function(e,t){const n=x(e);return n.persistence.runTransaction("Get named query","readonly",e=>n.Ii.getNamedQuery(e,t))})(await bh(e),t))}function Oh(e,t){return(function(e,t){return new dh(e,t)})(e,t)}function Lh(e,t){return e.asyncQueue.enqueue(async()=>(async function(e,t){const n=x(e),r=n.indexManager,s=[];return n.persistence.runTransaction("Configure indexes","readwrite",e=>r.getFieldIndexes(e).next(n=>
/**
      * @license
      * Copyright 2017 Google LLC
      *
      * Licensed under the Apache License, Version 2.0 (the "License");
      * you may not use this file except in compliance with the License.
      * You may obtain a copy of the License at
      *
      *   http://www.apache.org/licenses/LICENSE-2.0
      *
      * Unless required by applicable law or agreed to in writing, software
      * distributed under the License is distributed on an "AS IS" BASIS,
      * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
      * See the License for the specific language governing permissions and
      * limitations under the License.
      */
(function(e,t,n,r,s){e=[...e],t=[...t],e.sort(n),t.sort(n);const i=e.length,o=t.length;let a=0,c=0;for(;a<o&&c<i;){const i=n(e[c],t[a]);i<0?s(e[c++]):i>0?r(t[a++]):(a++,c++)}for(;a<o;)r(t[a++]);for(;c<i;)s(e[c++])})(n,t,ye,t=>{s.push(r.addFieldIndex(e,t))},t=>{s.push(r.deleteFieldIndex(e,t))})).next(()=>Ce.waitFor(s)))})(await bh(e),t))}function qh(e,t){return e.asyncQueue.enqueue(async()=>(function(e,t){x(e).Fs.Vs=t})(await bh(e),t))}function Uh(e){return e.asyncQueue.enqueue(async()=>(function(e){const t=x(e),n=t.indexManager;return t.persistence.runTransaction("Delete All Indexes","readwrite",e=>n.deleteAllFieldIndexes(e))})(await bh(e)))}
/**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Bh(e){const t={};return void 0!==e.timeoutSeconds&&(t.timeoutSeconds=e.timeoutSeconds),t
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */}const zh=new Map,Gh="firestore.googleapis.com",$h=!0;
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Kh{constructor(e){if(void 0===e.host){if(void 0!==e.ssl)throw new C(N.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Gh,this.ssl=$h}else this.host=e.host,this.ssl=e.ssl??$h;if(this.isUsingEmulator=void 0!==e.emulatorOptions,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,void 0===e.cacheSizeBytes)this.cacheSizeBytes=da;else{if(-1!==e.cacheSizeBytes&&e.cacheSizeBytes<Na)throw new C(N.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}ee("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:void 0===e.experimentalAutoDetectLongPolling?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Bh(e.experimentalLongPollingOptions??{}),(function(e){if(void 0!==e.timeoutSeconds){if(isNaN(e.timeoutSeconds))throw new C(N.INVALID_ARGUMENT,`invalid long polling timeout: ${e.timeoutSeconds} (must not be NaN)`);if(e.timeoutSeconds<5)throw new C(N.INVALID_ARGUMENT,`invalid long polling timeout: ${e.timeoutSeconds} (minimum allowed value is 5)`);if(e.timeoutSeconds>30)throw new C(N.INVALID_ARGUMENT,`invalid long polling timeout: ${e.timeoutSeconds} (maximum allowed value is 30)`)}}
/**
      * @license
      * Copyright 2020 Google LLC
      *
      * Licensed under the Apache License, Version 2.0 (the "License");
      * you may not use this file except in compliance with the License.
      * You may obtain a copy of the License at
      *
      *   http://www.apache.org/licenses/LICENSE-2.0
      *
      * Unless required by applicable law or agreed to in writing, software
      * distributed under the License is distributed on an "AS IS" BASIS,
      * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
      * See the License for the specific language governing permissions and
      * limitations under the License.
      */)(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(e,t){return e.timeoutSeconds===t.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class Qh{constructor(e,t,n,r){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=n,this._app=r,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Kh({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new C(N.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return"notTerminated"!==this._terminateTask}_setSettings(e){if(this._settingsFrozen)throw new C(N.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Kh(e),this._emulatorOptions=e.emulatorOptions||{},void 0!==e.credentials&&(this._authCredentials=(function(e){if(!e)return new k;switch(e.type){case"firstParty":return new V(e.sessionIndex||"0",e.iamToken||null,e.authTokenFactory||null);case"provider":return e.client;default:throw new C(N.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return"notTerminated"===this._terminateTask&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){"notTerminated"===this._terminateTask?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(e){const t=zh.get(e);t&&(v("ComponentProvider","Removing Datastore"),zh.delete(e),t.terminate())})(this),Promise.resolve()}}function jh(e,t,n,r={}){e=ie(e,Qh);const s=(0,l.isCloudWorkstation)(t),i=e._getSettings(),o={...i,emulatorOptions:e._getEmulatorOptions()},a=`${t}:${n}`;s&&((0,l.pingServer)(`https://${a}`),(0,l.updateEmulatorBanner)("Firestore",!0)),i.host!==Gh&&i.host!==a&&_("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const c={...i,host:a,ssl:s,emulatorOptions:r};if(!(0,l.deepEqual)(c,o)&&(e._setSettings(c),r.mockUserToken)){let t,n;if("string"==typeof r.mockUserToken)t=r.mockUserToken,n=g.MOCK_USER;else{t=(0,l.createMockUserToken)(r.mockUserToken,e._app?.options.projectId);const s=r.mockUserToken.sub||r.mockUserToken.user_id;if(!s)throw new C(N.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");n=new g(s)}e._authCredentials=new M(new A(t,n))}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Wh{constructor(e,t,n){this.converter=t,this._query=n,this.type="query",this.firestore=e}withConverter(e){return new Wh(this.firestore,e,this._query)}}i.Query=Wh;class Hh{constructor(e,t,n){this.converter=t,this._key=n,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Jh(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new Hh(this.firestore,e,this._key)}toJSON(){return{type:Hh._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,n){if(ce(t,Hh._jsonSchema))return new Hh(e,n||null,new X(H.fromString(t.referencePath)))}}i.DocumentReference=Hh,Hh._jsonSchemaVersion="firestore/documentReference/1.0",Hh._jsonSchema={type:ae("string",Hh._jsonSchemaVersion),referencePath:ae("string")};class Jh extends Wh{constructor(e,t,n){super(e,t,Qr(n)),this._path=n,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new Hh(this.firestore,null,new X(e))}withConverter(e){return new Jh(this.firestore,e,this._path)}}function Yh(e,t,...n){if(e=(0,l.getModularInstance)(e),1===arguments.length&&(t=q.newId()),Z("doc","path",t),e instanceof Qh){const r=H.fromString(t,...n);return te(r),new Hh(e,null,new X(r))}{if(!(e instanceof Hh||e instanceof Jh))throw new C(N.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=e._path.child(H.fromString(t,...n));return te(r),new Hh(e.firestore,e instanceof Jh?e.converter:null,new X(r))}}function Xh(e,t){return e=(0,l.getModularInstance)(e),t=(0,l.getModularInstance)(t),e instanceof Wh&&t instanceof Wh&&e.firestore===t.firestore&&ts(e._query,t._query)&&e.converter===t.converter
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */}i.CollectionReference=Jh;const Zh="AsyncQueue";class ed{constructor(e=Promise.resolve()){this.Xu=[],this.ec=!1,this.tc=[],this.nc=null,this.rc=!1,this.sc=!1,this.oc=[],this.M_=new hu(this,"async_queue_retry"),this._c=()=>{const e=uu();e&&v(Zh,"Visibility state changed to "+e.visibilityState),this.M_.w_()},this.ac=e;const t=uu();t&&"function"==typeof t.addEventListener&&t.addEventListener("visibilitychange",this._c)}get isShuttingDown(){return this.ec}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.uc(),this.cc(e)}enterRestrictedMode(e){if(!this.ec){this.ec=!0,this.sc=e||!1;const t=uu();t&&"function"==typeof t.removeEventListener&&t.removeEventListener("visibilitychange",this._c)}}enqueue(e){if(this.uc(),this.ec)return new Promise(()=>{});const t=new D;return this.cc(()=>this.ec&&this.sc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Xu.push(e),this.lc()))}async lc(){if(0!==this.Xu.length){try{await this.Xu[0](),this.Xu.shift(),this.M_.reset()}catch(e){if(!Ve(e))throw e;v(Zh,"Operation failed with retryable error: "+e)}this.Xu.length>0&&this.M_.p_(()=>this.lc())}}cc(e){const t=this.ac.then(()=>(this.rc=!0,e().catch(e=>{throw this.nc=e,this.rc=!1,I("INTERNAL UNHANDLED ERROR: ",td(e)),e}).then(e=>(this.rc=!1,e))));return this.ac=t,t}enqueueAfterDelay(e,t,n){this.uc(),this.oc.indexOf(e)>-1&&(t=0);const r=Ju.createAndSchedule(this,e,t,n,e=>this.hc(e));return this.tc.push(r),r}uc(){this.nc&&T(47125,{Pc:td(this.nc)})}verifyOperationInProgress(){}async Tc(){let e;do{e=this.ac,await e}while(e!==this.ac)}Ic(e){for(const t of this.tc)if(t.timerId===e)return!0;return!1}Ec(e){return this.Tc().then(()=>{this.tc.sort((e,t)=>e.targetTimeMs-t.targetTimeMs);for(const t of this.tc)if(t.skipDelay(),"all"!==e&&t.timerId===e)break;return this.Tc()})}dc(e){this.oc.push(e)}hc(e){const t=this.tc.indexOf(e);this.tc.splice(t,1)}}function td(e){let t=e.message||"";return e.stack&&(t=e.stack.includes(e.message)?e.stack:e.message+"\n"+e.stack),t
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */}function nd(e){return(function(e,t){if("object"!=typeof e||null===e)return!1;const n=e;for(const e of t)if(e in n&&"function"==typeof n[e])return!0;return!1}
/**
    * @license
    * Copyright 2020 Google LLC
    *
    * Licensed under the Apache License, Version 2.0 (the "License");
    * you may not use this file except in compliance with the License.
    * You may obtain a copy of the License at
    *
    *   http://www.apache.org/licenses/LICENSE-2.0
    *
    * Unless required by applicable law or agreed to in writing, software
    * distributed under the License is distributed on an "AS IS" BASIS,
    * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    * See the License for the specific language governing permissions and
    * limitations under the License.
    */)(e,["next","error","complete"])}class rd{constructor(){this._progressObserver={},this._taskCompletionResolver=new D,this._lastProgress={taskState:"Running",totalBytes:0,totalDocuments:0,bytesLoaded:0,documentsLoaded:0}}onProgress(e,t,n){this._progressObserver={next:e,error:t,complete:n}}catch(e){return this._taskCompletionResolver.promise.catch(e)}then(e,t){return this._taskCompletionResolver.promise.then(e,t)}_completeWith(e){this._updateProgress(e),this._progressObserver.complete&&this._progressObserver.complete(),this._taskCompletionResolver.resolve(e)}_failWith(e){this._lastProgress.taskState="Error",this._progressObserver.next&&this._progressObserver.next(this._lastProgress),this._progressObserver.error&&this._progressObserver.error(e),this._taskCompletionResolver.reject(e)}_updateProgress(e){this._lastProgress=e,this._progressObserver.next&&this._progressObserver.next(e)}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */i.LoadBundleTask=rd;i.CACHE_SIZE_UNLIMITED=-1;class sd extends Qh{constructor(e,t,n,r){super(e,t,n,r),this.type="firestore",this._queue=new ed,this._persistenceKey=r?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new ed(e),this._firestoreClient=void 0,await e}}}function id(e){if(e._terminated)throw new C(N.FAILED_PRECONDITION,"The client has already been terminated.");return e._firestoreClient||od(e),e._firestoreClient}function od(e){const t=e._freezeSettings(),n=(function(e,t,n,r){return new kn(e,t,n,r.host,r.ssl,r.experimentalForceLongPolling,r.experimentalAutoDetectLongPolling,Bh(r.experimentalLongPollingOptions),r.useFetchStreams,r.isUsingEmulator)})(e._databaseId,e._app?.options.appId||"",e._persistenceKey,t);e._componentsProvider||t.localCache?._offlineComponentProvider&&t.localCache?._onlineComponentProvider&&(e._componentsProvider={_offline:t.localCache._offlineComponentProvider,_online:t.localCache._onlineComponentProvider}),e._firestoreClient=new ph(e._authCredentials,e._appCheckCredentials,e._queue,n,e._componentsProvider&&(function(e){const t=e?._online.build();return{_offline:e?._offline.build(t),_online:t}})(e._componentsProvider))}function ad(e,t,n){if((e=ie(e,sd))._firestoreClient||e._terminated)throw new C(N.FAILED_PRECONDITION,"Firestore has already been started and persistence can no longer be enabled. You can only enable persistence before calling any other methods on a Firestore object.");if(e._componentsProvider||e._getSettings().localCache)throw new C(N.FAILED_PRECONDITION,"SDK cache is already specified.");e._componentsProvider={_online:t,_offline:n},od(e)}function cd(e,t){const n=id(e=ie(e,sd)),r=new rd;return Vh(n,e._databaseId,t,r),r}function ud(e,t){return Ph(id(e=ie(e,sd)),t).then(t=>t?new Wh(e,null,t.query):null)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
/**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */i.Firestore=sd;class ld{constructor(e="count",t){this._internalFieldPath=t,this.type="AggregateField",this.aggregateType=e}}i.AggregateField=ld;class hd{constructor(e,t,n){this._userDataWriter=t,this._data=n,this.type="AggregateQuerySnapshot",this.query=e}data(){return this._userDataWriter.convertObjectMap(this._data)}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */i.AggregateQuerySnapshot=hd;class dd{constructor(e){this._byteString=e}static fromBase64String(e){try{return new dd(vn.fromBase64String(e))}catch(e){throw new C(N.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+e)}}static fromUint8Array(e){return new dd(vn.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:dd._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(ce(e,dd._jsonSchema))return dd.fromBase64String(e.bytes)}}i.Bytes=dd,dd._jsonSchemaVersion="firestore/bytes/1.0",dd._jsonSchema={type:ae("string",dd._jsonSchemaVersion),bytes:ae("string")};
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
class fd{constructor(...e){for(let t=0;t<e.length;++t)if(0===e[t].length)throw new C(N.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Y(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}i.FieldPath=fd;class md{constructor(e){this._methodName=e}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */i.FieldValue=md;class gd{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new C(N.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new C(N.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return U(this._lat,e._lat)||U(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:gd._jsonSchemaVersion}}static fromJSON(e){if(ce(e,gd._jsonSchema))return new gd(e.latitude,e.longitude)}}i.GeoPoint=gd,gd._jsonSchemaVersion="firestore/geoPoint/1.0",gd._jsonSchema={type:ae("string",gd._jsonSchemaVersion),latitude:ae("number"),longitude:ae("number")};
/**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
class pd{constructor(e){this._values=(e||[]).map(e=>e)}toArray(){return this._values.map(e=>e)}isEqual(e){return(function(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;++n)if(e[n]!==t[n])return!1;return!0})(this._values,e._values)}toJSON(){return{type:pd._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(ce(e,pd._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(e=>"number"==typeof e))return new pd(e.vectorValues);throw new C(N.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}i.VectorValue=pd,pd._jsonSchemaVersion="firestore/vectorValue/1.0",pd._jsonSchema={type:ae("string",pd._jsonSchemaVersion),vectorValues:ae("object")};
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
const yd=/^__.*__$/;class wd{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return null!==this.fieldMask?new Hs(e,this.data,this.fieldMask,t,this.fieldTransforms):new Ws(e,this.data,t,this.fieldTransforms)}}class vd{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return new Hs(e,this.data,this.fieldMask,t,this.fieldTransforms)}}function Id(e){switch(e){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw T(40011,{Ac:e})}}class _d{constructor(e,t,n,r,s,i){this.settings=e,this.databaseId=t,this.serializer=n,this.ignoreUndefinedProperties=r,void 0===s&&this.Rc(),this.fieldTransforms=s||[],this.fieldMask=i||[]}get path(){return this.settings.path}get Ac(){return this.settings.Ac}Vc(e){return new _d({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}mc(e){const t=this.path?.child(e),n=this.Vc({path:t,fc:!1});return n.gc(e),n}yc(e){const t=this.path?.child(e),n=this.Vc({path:t,fc:!1});return n.Rc(),n}wc(e){return this.Vc({path:void 0,fc:!0})}Sc(e){return Bd(e,this.settings.methodName,this.settings.bc||!1,this.path,this.settings.Dc)}contains(e){return void 0!==this.fieldMask.find(t=>e.isPrefixOf(t))||void 0!==this.fieldTransforms.find(t=>e.isPrefixOf(t.field))}Rc(){if(this.path)for(let e=0;e<this.path.length;e++)this.gc(this.path.get(e))}gc(e){if(0===e.length)throw this.Sc("Document fields must not be empty");if(Id(this.Ac)&&yd.test(e))throw this.Sc('Document fields cannot begin and end with "__"')}}class bd{constructor(e,t,n){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=n||lu(e)}Cc(e,t,n,r=!1){return new _d({Ac:e,methodName:t,Dc:n,path:Y.emptyPath(),fc:!1,bc:r},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function Td(e){const t=e._freezeSettings(),n=lu(e._databaseId);return new bd(e._databaseId,!!t.ignoreUndefinedProperties,n)}function Ed(e,t,n,r,s,i={}){const o=e.Cc(i.merge||i.mergeFields?2:0,t,n,s);Od("Data must be an object, but it was:",o,r);const a=Vd(r,o);let c,u;if(i.merge)c=new yn(o.fieldMask),u=o.fieldTransforms;else if(i.mergeFields){const e=[];for(const r of i.mergeFields){const s=Ld(t,r,n);if(!o.contains(s))throw new C(N.INVALID_ARGUMENT,`Field '${s}' is specified in your field mask but missing from your input data.`);zd(e,s)||e.push(s)}c=new yn(e),u=o.fieldTransforms.filter(e=>c.covers(e.field))}else c=null,u=o.fieldTransforms;return new wd(new ur(a),c,u)}class Sd extends md{_toFieldTransform(e){if(2!==e.Ac)throw 1===e.Ac?e.Sc(`${this._methodName}() can only appear at the top level of your update data`):e.Sc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof Sd}}function xd(e,t,n){return new _d({Ac:3,Dc:t.settings.Dc,methodName:e._methodName,fc:n},t.databaseId,t.serializer,t.ignoreUndefinedProperties)}class Nd extends md{_toFieldTransform(e){return new Os(e.path,new Ds)}isEqual(e){return e instanceof Nd}}class Cd extends md{constructor(e,t){super(e),this.vc=t}_toFieldTransform(e){const t=xd(this,e,!0),n=this.vc.map(e=>Fd(e,t)),r=new As(n);return new Os(e.path,r)}isEqual(e){return e instanceof Cd&&(0,l.deepEqual)(this.vc,e.vc)}}class Dd extends md{constructor(e,t){super(e),this.vc=t}_toFieldTransform(e){const t=xd(this,e,!0),n=this.vc.map(e=>Fd(e,t)),r=new Ms(n);return new Os(e.path,r)}isEqual(e){return e instanceof Dd&&(0,l.deepEqual)(this.vc,e.vc)}}class Ad extends md{constructor(e,t){super(e),this.Fc=t}_toFieldTransform(e){const t=new Fs(e.serializer,Es(e.serializer,this.Fc));return new Os(e.path,t)}isEqual(e){return e instanceof Ad&&this.Fc===e.Fc}}function kd(e,t,n,r){const s=e.Cc(1,t,n);Od("Data must be an object, but it was:",s,r);const i=[],o=ur.empty();cn(r,(e,r)=>{const a=Ud(t,e,n);r=(0,l.getModularInstance)(r);const c=s.yc(a);if(r instanceof Sd)i.push(a);else{const e=Fd(r,c);null!=e&&(i.push(a),o.set(a,e))}});const a=new yn(i);return new vd(o,a,s.fieldTransforms)}function Md(e,t,n,r,s,i){const o=e.Cc(1,t,n),a=[Ld(t,r,n)],c=[s];if(i.length%2!=0)throw new C(N.INVALID_ARGUMENT,`Function ${t}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let e=0;e<i.length;e+=2)a.push(Ld(t,i[e])),c.push(i[e+1]);const u=[],h=ur.empty();for(let e=a.length-1;e>=0;--e)if(!zd(u,a[e])){const t=a[e];let n=c[e];n=(0,l.getModularInstance)(n);const r=o.yc(t);if(n instanceof Sd)u.push(t);else{const e=Fd(n,r);null!=e&&(u.push(t),h.set(t,e))}}const d=new yn(u);return new vd(h,d,o.fieldTransforms)}function Rd(e,t,n,r=!1){return Fd(n,e.Cc(r?4:3,t))}function Fd(e,t){if(Pd(e=(0,l.getModularInstance)(e)))return Od("Unsupported field value:",t,e),Vd(e,t);if(e instanceof md)return(function(e,t){if(!Id(t.Ac))throw t.Sc(`${e._methodName}() can only be used with update() and set()`);if(!t.path)throw t.Sc(`${e._methodName}() is not currently supported inside arrays`);const n=e._toFieldTransform(t);n&&t.fieldTransforms.push(n)})(e,t),null;if(void 0===e&&t.ignoreUndefinedProperties)return null;if(t.path&&t.fieldMask.push(t.path),e instanceof Array){if(t.settings.fc&&4!==t.Ac)throw t.Sc("Nested arrays are not supported");return(function(e,t){const n=[];let r=0;for(const s of e){let e=Fd(s,t.wc(r));null==e&&(e={nullValue:"NULL_VALUE"}),n.push(e),r++}return{arrayValue:{values:n}}})(e,t)}return(function(e,t){if(null===(e=(0,l.getModularInstance)(e)))return{nullValue:"NULL_VALUE"};if("number"==typeof e)return Es(t.serializer,e);if("boolean"==typeof e)return{booleanValue:e};if("string"==typeof e)return{stringValue:e};if(e instanceof Date){const n=he.fromDate(e);return{timestampValue:ki(t.serializer,n)}}if(e instanceof he){const n=new he(e.seconds,1e3*Math.floor(e.nanoseconds/1e3));return{timestampValue:ki(t.serializer,n)}}if(e instanceof gd)return{geoPointValue:{latitude:e.latitude,longitude:e.longitude}};if(e instanceof dd)return{bytesValue:Mi(t.serializer,e._byteString)};if(e instanceof Hh){const n=t.databaseId,r=e.firestore._databaseId;if(!r.isEqual(n))throw t.Sc(`Document reference is for database ${r.projectId}/${r.database} but should be for database ${n.projectId}/${n.database}`);return{referenceValue:Vi(e.firestore._databaseId||t.databaseId,e._key.path)}}if(e instanceof pd)return(function(e,t){return{mapValue:{fields:{[Fn]:{stringValue:On},[Ln]:{arrayValue:{values:e.toArray().map(e=>{if("number"!=typeof e)throw t.Sc("VectorValues must only contain numeric values.");return bs(t.serializer,e)})}}}}}})(e,t);throw t.Sc(`Unsupported field value: ${se(e)}`)})(e,t)}function Vd(e,t){const n={};return ln(e)?t.path&&t.path.length>0&&t.fieldMask.push(t.path):cn(e,(e,r)=>{const s=Fd(r,t.mc(e));null!=s&&(n[e]=s)}),{mapValue:{fields:n}}}function Pd(e){return!("object"!=typeof e||null===e||e instanceof Array||e instanceof Date||e instanceof he||e instanceof gd||e instanceof dd||e instanceof Hh||e instanceof md||e instanceof pd)}function Od(e,t,n){if(!Pd(n)||!re(n)){const r=se(n);throw"an object"===r?t.Sc(e+" a custom object"):t.Sc(e+" "+r)}}function Ld(e,t,n){if((t=(0,l.getModularInstance)(t))instanceof fd)return t._internalPath;if("string"==typeof t)return Ud(e,t);throw Bd("Field path arguments must be of type string or ",e,!1,void 0,n)}const qd=new RegExp("[~\\*/\\[\\]]");function Ud(e,t,n){if(t.search(qd)>=0)throw Bd(`Invalid field path (${t}). Paths must not contain '~', '*', '/', '[', or ']'`,e,!1,void 0,n);try{return new fd(...t.split("."))._internalPath}catch(r){throw Bd(`Invalid field path (${t}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,e,!1,void 0,n)}}function Bd(e,t,n,r,s){const i=r&&!r.isEmpty(),o=void 0!==s;let a=`Function ${t}() called with invalid data`;n&&(a+=" (via `toFirestore()`)"),a+=". ";let c="";return(i||o)&&(c+=" (found",i&&(c+=` in field ${r}`),o&&(c+=` in document ${s}`),c+=")"),new C(N.INVALID_ARGUMENT,a+e+c)}function zd(e,t){return e.some(e=>e.isEqual(t))}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Gd{constructor(e,t,n,r,s){this._firestore=e,this._userDataWriter=t,this._key=n,this._document=r,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new Hh(this._firestore,this._converter,this._key)}exists(){return null!==this._document}data(){if(this._document){if(this._converter){const e=new $d(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const t=this._document.data.field(Kd("DocumentSnapshot.get",e));if(null!==t)return this._userDataWriter.convertValue(t)}}}class $d extends Gd{data(){return super.data()}}function Kd(e,t){return"string"==typeof t?Ud(e,t):t instanceof fd?t._internalPath:t._delegate._internalPath}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Qd(e){if("L"===e.limitType&&0===e.explicitOrderBy.length)throw new C(N.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class jd{}class Wd extends jd{}i.QueryConstraint=Wd;class Hd extends Wd{constructor(e,t,n){super(),this._field=e,this._op=t,this._value=n,this.type="where"}static _create(e,t,n){return new Hd(e,t,n)}_apply(e){const t=this._parse(e);return sf(e._query,t),new Wh(e.firestore,e.converter,Zr(e._query,t))}_parse(e){const t=Td(e.firestore),n=(function(e,t,n,r,s,i,o){let a;if(s.isKeyField()){if("array-contains"===i||"array-contains-any"===i)throw new C(N.INVALID_ARGUMENT,`Invalid Query. You can't perform '${i}' queries on documentId().`);if("in"===i||"not-in"===i){rf(o,i);const t=[];for(const n of o)t.push(nf(r,e,n));a={arrayValue:{values:t}}}else a=nf(r,e,o)}else"in"!==i&&"not-in"!==i&&"array-contains-any"!==i||rf(o,i),a=Rd(n,t,o,"in"===i||"not-in"===i);return wr.create(s,i,a)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value);return n}}i.QueryFieldFilterConstraint=Hd;class Jd extends jd{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new Jd(e,t)}_parse(e){const t=this._queryConstraints.map(t=>t._parse(e)).filter(e=>e.getFilters().length>0);return 1===t.length?t[0]:vr.create(t,this._getOperator())}_apply(e){const t=this._parse(e);return 0===t.getFilters().length?e:((function(e,t){let n=e;const r=t.getFlattenedFilters();for(const e of r)sf(n,e),n=Zr(n,e)})(e._query,t),new Wh(e.firestore,e.converter,Zr(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return"and"===this.type?"and":"or"}}i.QueryCompositeFilterConstraint=Jd;class Yd extends Wd{constructor(e,t){super(),this._field=e,this._direction=t,this.type="orderBy"}static _create(e,t){return new Yd(e,t)}_apply(e){const t=(function(e,t,n){if(null!==e.startAt)throw new C(N.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(null!==e.endAt)throw new C(N.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new gr(t,n)})(e._query,this._field,this._direction);return new Wh(e.firestore,e.converter,(function(e,t){const n=e.explicitOrderBy.concat([t]);return new $r(e.path,e.collectionGroup,n,e.filters.slice(),e.limit,e.limitType,e.startAt,e.endAt)})(e._query,t))}}i.QueryOrderByConstraint=Yd;class Xd extends Wd{constructor(e,t,n){super(),this.type=e,this._limit=t,this._limitType=n}static _create(e,t,n){return new Xd(e,t,n)}_apply(e){return new Wh(e.firestore,e.converter,es(e._query,this._limit,this._limitType))}}i.QueryLimitConstraint=Xd;class Zd extends Wd{constructor(e,t,n){super(),this.type=e,this._docOrFields=t,this._inclusive=n}static _create(e,t,n){return new Zd(e,t,n)}_apply(e){const t=tf(e,this.type,this._docOrFields,this._inclusive);return new Wh(e.firestore,e.converter,(function(e,t){return new $r(e.path,e.collectionGroup,e.explicitOrderBy.slice(),e.filters.slice(),e.limit,e.limitType,t,e.endAt)})(e._query,t))}}i.QueryStartAtConstraint=Zd;class ef extends Wd{constructor(e,t,n){super(),this.type=e,this._docOrFields=t,this._inclusive=n}static _create(e,t,n){return new ef(e,t,n)}_apply(e){const t=tf(e,this.type,this._docOrFields,this._inclusive);return new Wh(e.firestore,e.converter,(function(e,t){return new $r(e.path,e.collectionGroup,e.explicitOrderBy.slice(),e.filters.slice(),e.limit,e.limitType,e.startAt,t)})(e._query,t))}}function tf(e,t,n,r){if(n[0]=(0,l.getModularInstance)(n[0]),n[0]instanceof Gd)return(function(e,t,n,r,s){if(!r)throw new C(N.NOT_FOUND,`Can't use a DocumentSnapshot that doesn't exist for ${n}().`);const i=[];for(const n of Hr(e))if(n.field.isKeyField())i.push(Hn(t,r.key));else{const e=r.data.field(n.field);if(Cn(e))throw new C(N.INVALID_ARGUMENT,'Invalid query. You are trying to start or end a query using a document for which the field "'+n.field+'" is an uncommitted server timestamp. (Since the value of this field is unknown, you cannot start/end a query with it.)');if(null===e){const e=n.field.canonicalString();throw new C(N.INVALID_ARGUMENT,`Invalid query. You are trying to start or end a query using a document for which the field '${e}' (used as the orderBy) does not exist.`)}i.push(e)}return new dr(i,s)})(e._query,e.firestore._databaseId,t,n[0]._document,r);{const s=Td(e.firestore);return(function(e,t,n,r,s,i){const o=e.explicitOrderBy;if(s.length>o.length)throw new C(N.INVALID_ARGUMENT,`Too many arguments provided to ${r}(). The number of arguments must be less than or equal to the number of orderBy() clauses`);const a=[];for(let i=0;i<s.length;i++){const c=s[i];if(o[i].field.isKeyField()){if("string"!=typeof c)throw new C(N.INVALID_ARGUMENT,`Invalid query. Expected a string for document ID in ${r}(), but got a ${typeof c}`);if(!Wr(e)&&-1!==c.indexOf("/"))throw new C(N.INVALID_ARGUMENT,`Invalid query. When querying a collection and ordering by documentId(), the value passed to ${r}() must be a plain document ID, but '${c}' contains a slash.`);const n=e.path.child(H.fromString(c));if(!X.isDocumentKey(n))throw new C(N.INVALID_ARGUMENT,`Invalid query. When querying a collection group and ordering by documentId(), the value passed to ${r}() must result in a valid document path, but '${n}' is not because it contains an odd number of segments.`);const s=new X(n);a.push(Hn(t,s))}else{const e=Rd(n,r,c);a.push(e)}}return new dr(a,i)})(e._query,e.firestore._databaseId,s,t,n,r)}}function nf(e,t,n){if("string"==typeof(n=(0,l.getModularInstance)(n))){if(""===n)throw new C(N.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!Wr(t)&&-1!==n.indexOf("/"))throw new C(N.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${n}' contains a '/' character.`);const r=t.path.child(H.fromString(n));if(!X.isDocumentKey(r))throw new C(N.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return Hn(e,new X(r))}if(n instanceof Hh)return Hn(e,n._key);throw new C(N.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${se(n)}.`)}function rf(e,t){if(!Array.isArray(e)||0===e.length)throw new C(N.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${t.toString()}' filters.`)}function sf(e,t){const n=(function(e,t){for(const n of e)for(const e of n.getFlattenedFilters())if(t.indexOf(e.op)>=0)return e.op;return null})(e.filters,(function(e){switch(e){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(t.op));if(null!==n)throw n===t.op?new C(N.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${t.op.toString()}' filter.`):new C(N.INVALID_ARGUMENT,`Invalid query. You cannot use '${t.op.toString()}' filters with '${n.toString()}' filters.`)}function of(e,t){if(!(t instanceof Hd||t instanceof Jd))throw new C(N.INVALID_ARGUMENT,`Function ${e}() requires AppliableConstraints created with a call to 'where(...)', 'or(...)', or 'and(...)'.`)}i.QueryEndAtConstraint=ef;class af{convertValue(e,t="none"){switch(Un(e)){case 0:return null;case 1:return e.booleanValue;case 2:return bn(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(Tn(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw T(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){const n={};return cn(e,(e,r)=>{n[e]=this.convertValue(r,t)}),n}convertVectorValue(e){const t=e.fields?.[Ln].arrayValue?.values?.map(e=>bn(e.doubleValue));return new pd(t)}convertGeoPoint(e){return new gd(bn(e.latitude),bn(e.longitude))}convertArray(e,t){return(e.values||[]).map(e=>this.convertValue(e,t))}convertServerTimestamp(e,t){switch(t){case"previous":const n=Dn(e);return null==n?null:this.convertValue(n,t);case"estimate":return this.convertTimestamp(An(e));default:return null}}convertTimestamp(e){const t=_n(e);return new he(t.seconds,t.nanos)}convertDocumentKey(e,t){const n=H.fromString(e);S(lo(n),9688,{name:e});const r=new Rn(n.get(1),n.get(3)),s=new X(n.popFirst(5));return r.isEqual(t)||I(`Document ${s} contains a document reference within a different database (${r.projectId}/${r.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),s}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function cf(e,t,n){let r;return r=e?n&&(n.merge||n.mergeFields)?e.toFirestore(t,n):e.toFirestore(t):t,r}i.AbstractUserDataWriter=af;class uf extends af{constructor(e){super(),this.firestore=e}convertBytes(e){return new dd(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new Hh(this.firestore,null,t)}}function lf(){return new ld("count")}const hf="NOT SUPPORTED";class df{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}i.SnapshotMetadata=df;class ff extends Gd{constructor(e,t,n,r,s,i){super(e,t,n,r,i),this._firestore=e,this._firestoreImpl=e,this.metadata=s}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const t=new mf(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){const n=this._document.data.field(Kd("DocumentSnapshot.get",e));if(null!==n)return this._userDataWriter.convertValue(n,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new C(N.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,t={};return t.type=ff._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),e&&e.isValidDocument()&&e.isFoundDocument()?(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t):t}}i.DocumentSnapshot=ff,ff._jsonSchemaVersion="firestore/documentSnapshot/1.0",ff._jsonSchema={type:ae("string",ff._jsonSchemaVersion),bundleSource:ae("string","DocumentSnapshot"),bundleName:ae("string"),bundle:ae("string")};class mf extends ff{data(e={}){return super.data(e)}}i.QueryDocumentSnapshot=mf;class gf{constructor(e,t,n,r){this._firestore=e,this._userDataWriter=t,this._snapshot=r,this.metadata=new df(r.hasPendingWrites,r.fromCache),this.query=n}get docs(){const e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return 0===this.size}forEach(e,t){this._snapshot.docs.forEach(n=>{e.call(t,new mf(this._firestore,this._userDataWriter,n.key,n,new df(this._snapshot.mutatedKeys.has(n.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){const t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new C(N.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(e,t){if(e._snapshot.oldDocs.isEmpty()){let t=0;return e._snapshot.docChanges.map(n=>{const r=new mf(e._firestore,e._userDataWriter,n.doc.key,n.doc,new df(e._snapshot.mutatedKeys.has(n.doc.key),e._snapshot.fromCache),e.query.converter);return n.doc,{type:"added",doc:r,oldIndex:-1,newIndex:t++}})}{let n=e._snapshot.oldDocs;return e._snapshot.docChanges.filter(e=>t||3!==e.type).map(t=>{const r=new mf(e._firestore,e._userDataWriter,t.doc.key,t.doc,new df(e._snapshot.mutatedKeys.has(t.doc.key),e._snapshot.fromCache),e.query.converter);let s=-1,i=-1;return 0!==t.type&&(s=n.indexOf(t.doc.key),n=n.delete(t.doc.key)),1!==t.type&&(n=n.add(t.doc),i=n.indexOf(t.doc.key)),{type:pf(t.type),doc:r,oldIndex:s,newIndex:i}})}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new C(N.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=gf._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=q.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const t=[],n=[],r=[];return this.docs.forEach(e=>{null!==e._document&&(t.push(e._document),n.push(this._userDataWriter.convertObjectMap(e._document.data.value.mapValue.fields,"previous")),r.push(e.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function pf(e){switch(e){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return T(61501,{type:e})}}i.QuerySnapshot=gf,gf._jsonSchemaVersion="firestore/querySnapshot/1.0",gf._jsonSchema={type:ae("string",gf._jsonSchemaVersion),bundleSource:ae("string","QuerySnapshot"),bundleName:ae("string"),bundle:ae("string")};class yf extends af{constructor(e){super(),this.firestore=e}convertBytes(e){return new dd(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new Hh(this.firestore,null,t)}}function wf(e,...t){e=(0,l.getModularInstance)(e);let n={includeMetadataChanges:!1,source:"default"},r=0;"object"!=typeof t[r]||nd(t[r])||(n=t[r++]);const s={includeMetadataChanges:n.includeMetadataChanges,source:n.source};if(nd(t[r])){const e=t[r];t[r]=e.next?.bind(e),t[r+1]=e.error?.bind(e),t[r+2]=e.complete?.bind(e)}let i,o,a;if(e instanceof Hh)o=ie(e.firestore,sd),a=Qr(e._key.path),i={next:n=>{t[r]&&t[r](If(o,e,n))},error:t[r+1],complete:t[r+2]};else{const n=ie(e,Wh);o=ie(n.firestore,sd),a=n._query;const s=new yf(o);i={next:e=>{t[r]&&t[r](new gf(o,s,n,e))},error:t[r+1],complete:t[r+2]},Qd(e._query)}return(function(e,t,n,r){const s=new lh(r),i=new hl(t,s,n);return e.asyncQueue.enqueueAndForget(async()=>sl(await xh(e),i)),()=>{s.Nu(),e.asyncQueue.enqueueAndForget(async()=>il(await xh(e),i))}})(id(o),a,s,i)}function vf(e,t){return(function(e,t){const n=new D;return e.asyncQueue.enqueueAndForget(async()=>Dl(await Eh(e),t,n)),n.promise})(id(e),t)}function If(e,t,n){const r=n.docs.get(t._key),s=new yf(e);return new ff(e,s,t._key,r,new df(n.hasPendingWrites,n.fromCache),t.converter)}function _f(e,t){const n=ie(e.firestore,sd),r=id(n),s=un(t,(e,t)=>new si(t,e.aggregateType,e._internalFieldPath));return Rh(r,e._query,s).then(t=>(function(e,t,n){const r=new yf(e);return new hd(t,r,n)}
/**
    * @license
    * Copyright 2023 Google LLC
    *
    * Licensed under the Apache License, Version 2.0 (the "License");
    * you may not use this file except in compliance with the License.
    * You may obtain a copy of the License at
    *
    *   http://www.apache.org/licenses/LICENSE-2.0
    *
    * Unless required by applicable law or agreed to in writing, software
    * distributed under the License is distributed on an "AS IS" BASIS,
    * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    * See the License for the specific language governing permissions and
    * limitations under the License.
    */)(n,e,t))}class bf{constructor(e){this.kind="memory",this._onlineComponentProvider=ch.provider,this._offlineComponentProvider=e?.garbageCollector?e.garbageCollector._offlineComponentProvider:{build:()=>new ih(void 0)}}toJSON(){return{kind:this.kind}}}class Tf{constructor(e){let t;this.kind="persistent",e?.tabManager?(e.tabManager._initialize(e),t=e.tabManager):(t=Cf(void 0),t._initialize(e)),this._onlineComponentProvider=t._onlineComponentProvider,this._offlineComponentProvider=t._offlineComponentProvider}toJSON(){return{kind:this.kind}}}class Ef{constructor(){this.kind="memoryEager",this._offlineComponentProvider=sh.provider}toJSON(){return{kind:this.kind}}}class Sf{constructor(e){this.kind="memoryLru",this._offlineComponentProvider={build:()=>new ih(e)}}toJSON(){return{kind:this.kind}}}class xf{constructor(e){this.forceOwnership=e,this.kind="persistentSingleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=ch.provider,this._offlineComponentProvider={build:t=>new oh(t,e?.cacheSizeBytes,this.forceOwnership)}}}class Nf{constructor(){this.kind="PersistentMultipleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=ch.provider,this._offlineComponentProvider={build:t=>new ah(t,e?.cacheSizeBytes)}}}function Cf(e){return new xf(e?.forceOwnership)}const Df={maxAttempts:5};
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Af{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=Td(e)}set(e,t,n){this._verifyNotCommitted();const r=kf(e,this._firestore),s=cf(r.converter,t,n),i=Ed(this._dataReader,"WriteBatch.set",r._key,s,null!==r.converter,n);return this._mutations.push(i.toMutation(r._key,Us.none())),this}update(e,t,n,...r){this._verifyNotCommitted();const s=kf(e,this._firestore);let i;return i="string"==typeof(t=(0,l.getModularInstance)(t))||t instanceof fd?Md(this._dataReader,"WriteBatch.update",s._key,t,n,r):kd(this._dataReader,"WriteBatch.update",s._key,t),this._mutations.push(i.toMutation(s._key,Us.exists(!0))),this}delete(e){this._verifyNotCommitted();const t=kf(e,this._firestore);return this._mutations=this._mutations.concat(new Zs(t._key,Us.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new C(N.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}}function kf(e,t){if((e=(0,l.getModularInstance)(e)).firestore!==t)throw new C(N.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return e}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */i.WriteBatch=Af;class Mf{constructor(e,t){this._firestore=e,this._transaction=t,this._dataReader=Td(e)}get(e){const t=kf(e,this._firestore),n=new uf(this._firestore);return this._transaction.lookup([t._key]).then(e=>{if(!e||1!==e.length)return T(24041);const r=e[0];if(r.isFoundDocument())return new Gd(this._firestore,n,r.key,r,t.converter);if(r.isNoDocument())return new Gd(this._firestore,n,t._key,null,t.converter);throw T(18433,{doc:r})})}set(e,t,n){const r=kf(e,this._firestore),s=cf(r.converter,t,n),i=Ed(this._dataReader,"Transaction.set",r._key,s,null!==r.converter,n);return this._transaction.set(r._key,i),this}update(e,t,n,...r){const s=kf(e,this._firestore);let i;return i="string"==typeof(t=(0,l.getModularInstance)(t))||t instanceof fd?Md(this._dataReader,"Transaction.update",s._key,t,n,r):kd(this._dataReader,"Transaction.update",s._key,t),this._transaction.update(s._key,i),this}delete(e){const t=kf(e,this._firestore);return this._transaction.delete(t._key),this}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Rf extends Mf{constructor(e,t){super(e,t),this._firestore=e}get(e){const t=kf(e,this._firestore),n=new yf(this._firestore);return super.get(e).then(e=>new ff(this._firestore,n,t._key,e._document,new df(!1,!1),t.converter))}}function Ff(e,t){if("string"!=typeof e[t])throw new C(N.INVALID_ARGUMENT,"Missing string value for: "+t);return e[t]}
/**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */i.Transaction=Rf;class Vf{constructor(e){this._firestore=e,this.type="PersistentCacheIndexManager"}}function Pf(e,t){qh(id(e._firestore),t).then(e=>v(`setting persistent cache index auto creation isEnabled=${t} succeeded`)).catch(e=>_(`setting persistent cache index auto creation isEnabled=${t} failed`,e))}i.PersistentCacheIndexManager=Vf;const Of=new WeakMap;i._TestingHooks=class{constructor(){throw new Error("instances of this class should not be created")}static onExistenceFilterMismatch(e){return Lf.instance.onExistenceFilterMismatch(e)}};class Lf{constructor(){this.Mc=new Map}static get instance(){return qf||(qf=new Lf,(function(e){if(li)throw new Error("a TestingHooksSpi instance is already set");li=e})(qf)),qf}lt(e){this.Mc.forEach(t=>t(e))}onExistenceFilterMismatch(e){const t=Symbol(),n=this.Mc;return n.set(t,e),()=>n.delete(t)}}let qf=null;!(function(e,t=!0){!(function(e){p=e})(a.SDK_VERSION),(0,a._registerComponent)(new c.Component("firestore",(e,{instanceIdentifier:n,options:r})=>{const s=e.getProvider("app").getImmediate(),i=new sd(new R(e.getProvider("auth-internal")),new O(s,e.getProvider("app-check-internal")),(function(e,t){if(!Object.prototype.hasOwnProperty.apply(e.options,["projectId"]))throw new C(N.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Rn(e.options.projectId,t)})(s,n),s);return r={useFetchStreams:t,...r},i._setSettings(r),i},"PUBLIC").setMultipleInstances(!0)),(0,a.registerVersion)(f,m,e),(0,a.registerVersion)(f,m,"esm2020")})()},5589,[5576,5577,5580,5578,5590,5591]);
__d(function(_g,_r,i,_a,_m,_e,_d){Object.defineProperty(_e,"__esModule",{value:!0}),_e.default=_e.Md5=_e.Integer=void 0;var t='undefined'!=typeof globalThis?globalThis:'undefined'!=typeof window?window:void 0!==_g?_g:'undefined'!=typeof self?self:{},r=_e.default={};(function(){var t;
/** @license
           Copyright The Closure Library Authors.
           SPDX-License-Identifier: Apache-2.0
           */function o(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}function e(t,r,o){o||(o=0);const e=Array(16);if("string"==typeof r)for(var n=0;n<16;++n)e[n]=r.charCodeAt(o++)|r.charCodeAt(o++)<<8|r.charCodeAt(o++)<<16|r.charCodeAt(o++)<<24;else for(n=0;n<16;++n)e[n]=r[o++]|r[o++]<<8|r[o++]<<16|r[o++]<<24;r=t.g[0],o=t.g[1],n=t.g[2];let h,f=t.g[3];h=r+(f^o&(n^f))+e[0]+3614090360&4294967295,h=f+(n^(r=o+(h<<7&4294967295|h>>>25))&(o^n))+e[1]+3905402710&4294967295,f=r+(h<<12&4294967295|h>>>20),h=n+(o^f&(r^o))+e[2]+606105819&4294967295,h=o+(r^(n=f+(h<<17&4294967295|h>>>15))&(f^r))+e[3]+3250441966&4294967295,h=r+(f^(o=n+(h<<22&4294967295|h>>>10))&(n^f))+e[4]+4118548399&4294967295,h=f+(n^(r=o+(h<<7&4294967295|h>>>25))&(o^n))+e[5]+1200080426&4294967295,f=r+(h<<12&4294967295|h>>>20),h=n+(o^f&(r^o))+e[6]+2821735955&4294967295,h=o+(r^(n=f+(h<<17&4294967295|h>>>15))&(f^r))+e[7]+4249261313&4294967295,h=r+(f^(o=n+(h<<22&4294967295|h>>>10))&(n^f))+e[8]+1770035416&4294967295,h=f+(n^(r=o+(h<<7&4294967295|h>>>25))&(o^n))+e[9]+2336552879&4294967295,f=r+(h<<12&4294967295|h>>>20),h=n+(o^f&(r^o))+e[10]+4294925233&4294967295,h=o+(r^(n=f+(h<<17&4294967295|h>>>15))&(f^r))+e[11]+2304563134&4294967295,h=r+(f^(o=n+(h<<22&4294967295|h>>>10))&(n^f))+e[12]+1804603682&4294967295,h=f+(n^(r=o+(h<<7&4294967295|h>>>25))&(o^n))+e[13]+4254626195&4294967295,f=r+(h<<12&4294967295|h>>>20),h=n+(o^f&(r^o))+e[14]+2792965006&4294967295,h=o+(r^(n=f+(h<<17&4294967295|h>>>15))&(f^r))+e[15]+1236535329&4294967295,h=r+(n^f&((o=n+(h<<22&4294967295|h>>>10))^n))+e[1]+4129170786&4294967295,h=f+(o^n&((r=o+(h<<5&4294967295|h>>>27))^o))+e[6]+3225465664&4294967295,f=r+(h<<9&4294967295|h>>>23),h=n+(r^o&(f^r))+e[11]+643717713&4294967295,h=o+(f^r&((n=f+(h<<14&4294967295|h>>>18))^f))+e[0]+3921069994&4294967295,h=r+(n^f&((o=n+(h<<20&4294967295|h>>>12))^n))+e[5]+3593408605&4294967295,h=f+(o^n&((r=o+(h<<5&4294967295|h>>>27))^o))+e[10]+38016083&4294967295,f=r+(h<<9&4294967295|h>>>23),h=n+(r^o&(f^r))+e[15]+3634488961&4294967295,h=o+(f^r&((n=f+(h<<14&4294967295|h>>>18))^f))+e[4]+3889429448&4294967295,h=r+(n^f&((o=n+(h<<20&4294967295|h>>>12))^n))+e[9]+568446438&4294967295,h=f+(o^n&((r=o+(h<<5&4294967295|h>>>27))^o))+e[14]+3275163606&4294967295,f=r+(h<<9&4294967295|h>>>23),h=n+(r^o&(f^r))+e[3]+4107603335&4294967295,h=o+(f^r&((n=f+(h<<14&4294967295|h>>>18))^f))+e[8]+1163531501&4294967295,h=r+(n^f&((o=n+(h<<20&4294967295|h>>>12))^n))+e[13]+2850285829&4294967295,h=f+(o^n&((r=o+(h<<5&4294967295|h>>>27))^o))+e[2]+4243563512&4294967295,f=r+(h<<9&4294967295|h>>>23),h=n+(r^o&(f^r))+e[7]+1735328473&4294967295,h=o+(f^r&((n=f+(h<<14&4294967295|h>>>18))^f))+e[12]+2368359562&4294967295,h=r+((o=n+(h<<20&4294967295|h>>>12))^n^f)+e[5]+4294588738&4294967295,h=f+((r=o+(h<<4&4294967295|h>>>28))^o^n)+e[8]+2272392833&4294967295,f=r+(h<<11&4294967295|h>>>21),h=n+(f^r^o)+e[11]+1839030562&4294967295,h=o+((n=f+(h<<16&4294967295|h>>>16))^f^r)+e[14]+4259657740&4294967295,h=r+((o=n+(h<<23&4294967295|h>>>9))^n^f)+e[1]+2763975236&4294967295,h=f+((r=o+(h<<4&4294967295|h>>>28))^o^n)+e[4]+1272893353&4294967295,f=r+(h<<11&4294967295|h>>>21),h=n+(f^r^o)+e[7]+4139469664&4294967295,h=o+((n=f+(h<<16&4294967295|h>>>16))^f^r)+e[10]+3200236656&4294967295,h=r+((o=n+(h<<23&4294967295|h>>>9))^n^f)+e[13]+681279174&4294967295,h=f+((r=o+(h<<4&4294967295|h>>>28))^o^n)+e[0]+3936430074&4294967295,f=r+(h<<11&4294967295|h>>>21),h=n+(f^r^o)+e[3]+3572445317&4294967295,h=o+((n=f+(h<<16&4294967295|h>>>16))^f^r)+e[6]+76029189&4294967295,h=r+((o=n+(h<<23&4294967295|h>>>9))^n^f)+e[9]+3654602809&4294967295,h=f+((r=o+(h<<4&4294967295|h>>>28))^o^n)+e[12]+3873151461&4294967295,f=r+(h<<11&4294967295|h>>>21),h=n+(f^r^o)+e[15]+530742520&4294967295,h=o+((n=f+(h<<16&4294967295|h>>>16))^f^r)+e[2]+3299628645&4294967295,h=r+(n^((o=n+(h<<23&4294967295|h>>>9))|~f))+e[0]+4096336452&4294967295,h=f+(o^((r=o+(h<<6&4294967295|h>>>26))|~n))+e[7]+1126891415&4294967295,f=r+(h<<10&4294967295|h>>>22),h=n+(r^(f|~o))+e[14]+2878612391&4294967295,h=o+(f^((n=f+(h<<15&4294967295|h>>>17))|~r))+e[5]+4237533241&4294967295,h=r+(n^((o=n+(h<<21&4294967295|h>>>11))|~f))+e[12]+1700485571&4294967295,h=f+(o^((r=o+(h<<6&4294967295|h>>>26))|~n))+e[3]+2399980690&4294967295,f=r+(h<<10&4294967295|h>>>22),h=n+(r^(f|~o))+e[10]+4293915773&4294967295,h=o+(f^((n=f+(h<<15&4294967295|h>>>17))|~r))+e[1]+2240044497&4294967295,h=r+(n^((o=n+(h<<21&4294967295|h>>>11))|~f))+e[8]+1873313359&4294967295,h=f+(o^((r=o+(h<<6&4294967295|h>>>26))|~n))+e[15]+4264355552&4294967295,f=r+(h<<10&4294967295|h>>>22),h=n+(r^(f|~o))+e[6]+2734768916&4294967295,h=o+(f^((n=f+(h<<15&4294967295|h>>>17))|~r))+e[13]+1309151649&4294967295,h=r+(n^((o=n+(h<<21&4294967295|h>>>11))|~f))+e[4]+4149444226&4294967295,h=f+(o^((r=o+(h<<6&4294967295|h>>>26))|~n))+e[11]+3174756917&4294967295,f=r+(h<<10&4294967295|h>>>22),h=n+(r^(f|~o))+e[2]+718787259&4294967295,h=o+(f^((n=f+(h<<15&4294967295|h>>>17))|~r))+e[9]+3951481745&4294967295,t.g[0]=t.g[0]+r&4294967295,t.g[1]=t.g[1]+(n+(h<<21&4294967295|h>>>11))&4294967295,t.g[2]=t.g[2]+n&4294967295,t.g[3]=t.g[3]+f&4294967295}function n(t,r){var o=f;return Object.prototype.hasOwnProperty.call(o,t)?o[t]:o[t]=r(t)}function h(t,r){this.h=r;const o=[];let e=!0;for(let n=t.length-1;n>=0;n--){const h=0|t[n];e&&h==r||(o[n]=h,e=!1)}this.g=o}!(function(t,r){function o(){}o.prototype=r.prototype,t.F=r.prototype,t.prototype=new o,t.prototype.constructor=t,t.D=function(t,o,e){for(var n=Array(arguments.length-2),h=2;h<arguments.length;h++)n[h-2]=arguments[h];return r.prototype[o].apply(t,n)}})(o,function(){this.blockSize=-1}),o.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0},o.prototype.v=function(t,r){void 0===r&&(r=t.length);const o=r-this.blockSize,n=this.C;let h=this.h,f=0;for(;f<r;){if(0==h)for(;f<=o;)e(this,t,f),f+=this.blockSize;if("string"==typeof t){for(;f<r;)if(n[h++]=t.charCodeAt(f++),h==this.blockSize){e(this,n),h=0;break}}else for(;f<r;)if(n[h++]=t[f++],h==this.blockSize){e(this,n),h=0;break}}this.h=h,this.o+=r},o.prototype.A=function(){var t=Array((this.h<56?this.blockSize:2*this.blockSize)-this.h);t[0]=128;for(var r=1;r<t.length-8;++r)t[r]=0;r=8*this.o;for(var o=t.length-8;o<t.length;++o)t[o]=255&r,r/=256;for(this.v(t),t=Array(16),r=0,o=0;o<4;++o)for(let e=0;e<32;e+=8)t[r++]=this.g[o]>>>e&255;return t};var f={};function s(t){return-128<=t&&t<128?n(t,function(t){return new h([0|t],t<0?-1:0)}):new h([0|t],t<0?-1:0)}function u(t){if(isNaN(t)||!isFinite(t))return g;if(t<0)return d(u(-t));const r=[];let o=1;for(let e=0;t>=o;e++)r[e]=t/o|0,o*=4294967296;return new h(r,0)}var g=s(0),l=s(1),p=s(16777216);function a(t){if(0!=t.h)return!1;for(let r=0;r<t.g.length;r++)if(0!=t.g[r])return!1;return!0}function c(t){return-1==t.h}function d(t){const r=t.g.length,o=[];for(let e=0;e<r;e++)o[e]=~t.g[e];return new h(o,~t.h).add(l)}function y(t,r){return t.add(d(r))}function w(t,r){for(;(65535&t[r])!=t[r];)t[r+1]+=t[r]>>>16,t[r]&=65535,r++}function v(t,r){this.g=t,this.h=r}function m(t,r){if(a(r))throw Error("division by zero");if(a(t))return new v(g,g);if(c(t))return r=m(d(t),r),new v(d(r.g),d(r.h));if(c(r))return r=m(t,d(r)),new v(d(r.g),r.h);if(t.g.length>30){if(c(t)||c(r))throw Error("slowDivide_ only works with positive integers.");for(var o=l,e=r;e.l(t)<=0;)o=b(o),e=b(e);var n=M(o,1),h=M(e,1);for(e=M(e,2),o=M(o,2);!a(e);){var f=h.add(e);f.l(t)<=0&&(n=n.add(o),h=f),e=M(e,1),o=M(o,1)}return r=y(t,n.j(r)),new v(n,r)}for(n=g;t.l(r)>=0;){for(o=Math.max(1,Math.floor(t.m()/r.m())),e=(e=Math.ceil(Math.log(o)/Math.LN2))<=48?1:Math.pow(2,e-48),f=(h=u(o)).j(r);c(f)||f.l(t)>0;)f=(h=u(o-=e)).j(r);a(h)&&(h=l),n=n.add(h),t=y(t,f)}return new v(n,t)}function b(t){const r=t.g.length+1,o=[];for(let e=0;e<r;e++)o[e]=t.i(e)<<1|t.i(e-1)>>>31;return new h(o,t.h)}function M(t,r){const o=r>>5;r%=32;const e=t.g.length-o,n=[];for(let h=0;h<e;h++)n[h]=r>0?t.i(h+o)>>>r|t.i(h+o+1)<<32-r:t.i(h+o);return new h(n,t.h)}(t=h.prototype).m=function(){if(c(this))return-d(this).m();let t=0,r=1;for(let o=0;o<this.g.length;o++){const e=this.i(o);t+=(e>=0?e:4294967296+e)*r,r*=4294967296}return t},t.toString=function(t){if((t=t||10)<2||36<t)throw Error("radix out of range: "+t);if(a(this))return"0";if(c(this))return"-"+d(this).toString(t);const r=u(Math.pow(t,6));var o=this;let e="";for(;;){const n=m(o,r).g;let h=(((o=y(o,n.j(r))).g.length>0?o.g[0]:o.h)>>>0).toString(t);if(a(o=n))return h+e;for(;h.length<6;)h="0"+h;e=h+e}},t.i=function(t){return t<0?0:t<this.g.length?this.g[t]:this.h},t.l=function(t){return c(t=y(this,t))?-1:a(t)?0:1},t.abs=function(){return c(this)?d(this):this},t.add=function(t){const r=Math.max(this.g.length,t.g.length),o=[];let e=0;for(let n=0;n<=r;n++){let r=e+(65535&this.i(n))+(65535&t.i(n)),h=(r>>>16)+(this.i(n)>>>16)+(t.i(n)>>>16);e=h>>>16,r&=65535,h&=65535,o[n]=h<<16|r}return new h(o,-2147483648&o[o.length-1]?-1:0)},t.j=function(t){if(a(this)||a(t))return g;if(c(this))return c(t)?d(this).j(d(t)):d(d(this).j(t));if(c(t))return d(this.j(d(t)));if(this.l(p)<0&&t.l(p)<0)return u(this.m()*t.m());const r=this.g.length+t.g.length,o=[];for(var e=0;e<2*r;e++)o[e]=0;for(e=0;e<this.g.length;e++)for(let r=0;r<t.g.length;r++){const n=this.i(e)>>>16,h=65535&this.i(e),f=t.i(r)>>>16,s=65535&t.i(r);o[2*e+2*r]+=h*s,w(o,2*e+2*r),o[2*e+2*r+1]+=n*s,w(o,2*e+2*r+1),o[2*e+2*r+1]+=h*f,w(o,2*e+2*r+1),o[2*e+2*r+2]+=n*f,w(o,2*e+2*r+2)}for(t=0;t<r;t++)o[t]=o[2*t+1]<<16|o[2*t];for(t=r;t<2*r;t++)o[t]=0;return new h(o,0)},t.B=function(t){return m(this,t).h},t.and=function(t){const r=Math.max(this.g.length,t.g.length),o=[];for(let e=0;e<r;e++)o[e]=this.i(e)&t.i(e);return new h(o,this.h&t.h)},t.or=function(t){const r=Math.max(this.g.length,t.g.length),o=[];for(let e=0;e<r;e++)o[e]=this.i(e)|t.i(e);return new h(o,this.h|t.h)},t.xor=function(t){const r=Math.max(this.g.length,t.g.length),o=[];for(let e=0;e<r;e++)o[e]=this.i(e)^t.i(e);return new h(o,this.h^t.h)},o.prototype.digest=o.prototype.A,o.prototype.reset=o.prototype.u,o.prototype.update=o.prototype.v,_e.Md5=r.Md5=o,h.prototype.add=h.prototype.add,h.prototype.multiply=h.prototype.j,h.prototype.modulo=h.prototype.B,h.prototype.compare=h.prototype.l,h.prototype.toNumber=h.prototype.m,h.prototype.toString=h.prototype.toString,h.prototype.getBits=h.prototype.i,h.fromNumber=u,h.fromString=function t(r,o){if(0==r.length)throw Error("number format error: empty string");if((o=o||10)<2||36<o)throw Error("radix out of range: "+o);if("-"==r.charAt(0))return d(t(r.substring(1),o));if(r.indexOf("-")>=0)throw Error('number format error: interior "-" character');const e=u(Math.pow(o,8));let n=g;for(let t=0;t<r.length;t+=8){var h=Math.min(8,r.length-t);const f=parseInt(r.substring(t,t+h),o);h<8?(h=u(Math.pow(o,h)),n=n.j(h).add(u(f))):(n=n.j(e),n=n.add(u(f)))}return n},_e.Integer=r.Integer=h}).apply(void 0!==t?t:'undefined'!=typeof self?self:'undefined'!=typeof window?window:{})},5590,[]);
__d(function(_g,_r,i,_a,_m,_e,_d){Object.defineProperty(_e,"__esModule",{value:!0}),_e.getStatEventTarget=_e.default=_e.createWebChannelTransport=_e.XhrIo=_e.WebChannel=_e.Stat=_e.FetchXmlHttpFactory=_e.EventType=_e.Event=_e.ErrorCode=void 0;var t='undefined'!=typeof globalThis?globalThis:'undefined'!=typeof window?window:void 0!==_g?_g:'undefined'!=typeof self?self:{},e=_e.default={};(function(){var n,s=Object.defineProperty;var o=(function(e){e=["object"==typeof globalThis&&globalThis,e,"object"==typeof window&&window,"object"==typeof self&&self,"object"==typeof t&&t];for(var n=0;n<e.length;++n){var s=e[n];if(s&&s.Math==Math)return s}throw Error("Cannot find global object")})(this);function r(t,e){if(e)t:{var n=o;t=t.split(".");for(var r=0;r<t.length-1;r++){var h=t[r];if(!(h in n))break t;n=n[h]}(e=e(r=n[t=t[t.length-1]]))!=r&&null!=e&&s(n,t,{configurable:!0,writable:!0,value:e})}}r("Symbol.dispose",function(t){return t||Symbol("Symbol.dispose")}),r("Array.prototype.values",function(t){return t||function(){return this[Symbol.iterator]()}}),r("Object.entries",function(t){return t||function(t){var e,n=[];for(e in t)Object.prototype.hasOwnProperty.call(t,e)&&n.push([e,t[e]]);return n}});
/** @license
        Copyright The Closure Library Authors.
        SPDX-License-Identifier: Apache-2.0
        */
var h=h||{},a=this||self;function l(t){var e=typeof t;return"object"==e&&null!=t||"function"==e}function u(t,e,n){return t.call.apply(t.bind,arguments)}function c(t,e,n){return(c=u).apply(null,arguments)}function f(t,e){var n=Array.prototype.slice.call(arguments,1);return function(){var e=n.slice();return e.push.apply(e,arguments),t.apply(this,e)}}function g(t,e){function n(){}n.prototype=e.prototype,t.Z=e.prototype,t.prototype=new n,t.prototype.constructor=t,t.Ob=function(t,n,s){for(var o=Array(arguments.length-2),r=2;r<arguments.length;r++)o[r-2]=arguments[r];return e.prototype[n].apply(t,o)}}var p="undefined"!=typeof AsyncContext&&"function"==typeof AsyncContext.Snapshot?t=>t&&AsyncContext.Snapshot.wrap(t):t=>t;function d(t){const e=t.length;if(e>0){const n=Array(e);for(let s=0;s<e;s++)n[s]=t[s];return n}return[]}function y(t,e){for(let e=1;e<arguments.length;e++){const s=arguments[e];var n=typeof s;if("array"==(n="object"!=n?n:s?Array.isArray(s)?"array":n:"null")||"object"==n&&"number"==typeof s.length){n=t.length||0;const e=s.length||0;t.length=n+e;for(let o=0;o<e;o++)t[n+o]=s[o]}else t.push(s)}}function v(t){a.setTimeout(()=>{throw t},0)}function m(){var t=E;let e=null;return t.g&&(e=t.g,t.g=t.g.next,t.g||(t.h=null),e.next=null),e}var b=new class{constructor(t,e){this.i=t,this.j=e,this.h=0,this.g=null}get(){let t;return this.h>0?(this.h--,t=this.g,this.g=t.next,t.next=null):t=this.i(),t}}(()=>new w,t=>t.reset());class w{constructor(){this.next=this.g=this.h=null}set(t,e){this.h=t,this.g=e,this.next=null}reset(){this.next=this.g=this.h=null}}let T,S=!1,E=new class{constructor(){this.h=this.g=null}add(t,e){const n=b.get();n.set(t,e),this.h?this.h.next=n:this.g=n,this.h=n}},j=()=>{const t=Promise.resolve(void 0);T=()=>{t.then(C)}};function C(){for(var t;t=m();){try{t.h.call(t.g)}catch(t){v(t)}var e=b;e.j(t),e.h<100&&(e.h++,t.next=e.g,e.g=t)}S=!1}function A(){this.u=this.u,this.C=this.C}function R(t,e){this.type=t,this.g=this.target=e,this.defaultPrevented=!1}A.prototype.u=!1,A.prototype.dispose=function(){this.u||(this.u=!0,this.N())},A.prototype[Symbol.dispose]=function(){this.dispose()},A.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()},R.prototype.h=function(){this.defaultPrevented=!0};var I=(function(){if(!a.addEventListener||!Object.defineProperty)return!1;var t=!1,e=Object.defineProperty({},"passive",{get:function(){t=!0}});try{const t=()=>{};a.addEventListener("test",t,e),a.removeEventListener("test",t,e)}catch(t){}return t})();function O(t){return/^[\s\xa0]*$/.test(t)}function P(t,e){R.call(this,t?t.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,t&&this.init(t,e)}g(P,R),P.prototype.init=function(t,e){const n=this.type=t.type,s=t.changedTouches&&t.changedTouches.length?t.changedTouches[0]:null;this.target=t.target||t.srcElement,this.g=e,(e=t.relatedTarget)||("mouseover"==n?e=t.fromElement:"mouseout"==n&&(e=t.toElement)),this.relatedTarget=e,s?(this.clientX=void 0!==s.clientX?s.clientX:s.pageX,this.clientY=void 0!==s.clientY?s.clientY:s.pageY,this.screenX=s.screenX||0,this.screenY=s.screenY||0):(this.clientX=void 0!==t.clientX?t.clientX:t.pageX,this.clientY=void 0!==t.clientY?t.clientY:t.pageY,this.screenX=t.screenX||0,this.screenY=t.screenY||0),this.button=t.button,this.key=t.key||"",this.ctrlKey=t.ctrlKey,this.altKey=t.altKey,this.shiftKey=t.shiftKey,this.metaKey=t.metaKey,this.pointerId=t.pointerId||0,this.pointerType=t.pointerType,this.state=t.state,this.i=t,t.defaultPrevented&&P.Z.h.call(this)},P.prototype.h=function(){P.Z.h.call(this);const t=this.i;t.preventDefault?t.preventDefault():t.returnValue=!1};var x="closure_listenable_"+(1e6*Math.random()|0),_=0;function D(t,e,n,s,o){this.listener=t,this.proxy=null,this.src=e,this.type=n,this.capture=!!s,this.ha=o,this.key=++_,this.da=this.fa=!1}function M(t){t.da=!0,t.listener=null,t.proxy=null,t.src=null,t.ha=null}function H(t,e,n){for(const s in t)e.call(n,t[s],s,t)}function L(t,e){for(const n in t)e.call(void 0,t[n],n,t)}function X(t){const e={};for(const n in t)e[n]=t[n];return e}const k="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function B(t,e){let n,s;for(let e=1;e<arguments.length;e++){for(n in s=arguments[e],s)t[n]=s[n];for(let e=0;e<k.length;e++)n=k[e],Object.prototype.hasOwnProperty.call(s,n)&&(t[n]=s[n])}}function F(t){this.src=t,this.g={},this.h=0}function N(t,e){const n=e.type;if(n in t.g){var s,o=t.g[n],r=Array.prototype.indexOf.call(o,e,void 0);(s=r>=0)&&Array.prototype.splice.call(o,r,1),s&&(M(e),0==t.g[n].length&&(delete t.g[n],t.h--))}}function K(t,e,n,s){for(let o=0;o<t.length;++o){const r=t[o];if(!r.da&&r.listener==e&&r.capture==!!n&&r.ha==s)return o}return-1}F.prototype.add=function(t,e,n,s,o){const r=t.toString();(t=this.g[r])||(t=this.g[r]=[],this.h++);const h=K(t,e,s,o);return h>-1?(e=t[h],n||(e.fa=!1)):((e=new D(e,this.src,r,!!s,o)).fa=n,t.push(e)),e};var U="closure_lm_"+(1e6*Math.random()|0),Y={};function G(t,e,n,s,o){if(s&&s.once)return q(t,e,n,s,o);if(Array.isArray(e)){for(let r=0;r<e.length;r++)G(t,e[r],n,s,o);return null}return n=et(n),t&&t[x]?t.J(e,n,l(s)?!!s.capture:!!s,o):J(t,e,n,!1,s,o)}function J(t,e,n,s,o,r){if(!e)throw Error("Invalid event type");const h=l(o)?!!o.capture:!!o;let a=Q(t);if(a||(t[U]=a=new F(t)),(n=a.add(e,n,s,h,r)).proxy)return n;if(s=W(),n.proxy=s,s.src=t,s.listener=n,t.addEventListener)I||(o=h),void 0===o&&(o=!1),t.addEventListener(e.toString(),s,o);else if(t.attachEvent)t.attachEvent(Z(e.toString()),s);else{if(!t.addListener||!t.removeListener)throw Error("addEventListener and attachEvent are unavailable.");t.addListener(s)}return n}function W(){const t=$;return function e(n){return t.call(e.src,e.listener,n)}}function q(t,e,n,s,o){if(Array.isArray(e)){for(let r=0;r<e.length;r++)q(t,e[r],n,s,o);return null}return n=et(n),t&&t[x]?t.K(e,n,l(s)?!!s.capture:!!s,o):J(t,e,n,!0,s,o)}function V(t,e,n,s,o){if(Array.isArray(e))for(var r=0;r<e.length;r++)V(t,e[r],n,s,o);else s=l(s)?!!s.capture:!!s,n=et(n),t&&t[x]?(t=t.i,(r=String(e).toString())in t.g&&((n=K(e=t.g[r],n,s,o))>-1&&(M(e[n]),Array.prototype.splice.call(e,n,1),0==e.length&&(delete t.g[r],t.h--)))):t&&(t=Q(t))&&(e=t.g[e.toString()],t=-1,e&&(t=K(e,n,s,o)),(n=t>-1?e[t]:null)&&z(n))}function z(t){if("number"!=typeof t&&t&&!t.da){var e=t.src;if(e&&e[x])N(e.i,t);else{var n=t.type,s=t.proxy;e.removeEventListener?e.removeEventListener(n,s,t.capture):e.detachEvent?e.detachEvent(Z(n),s):e.addListener&&e.removeListener&&e.removeListener(s),(n=Q(e))?(N(n,t),0==n.h&&(n.src=null,e[U]=null)):M(t)}}}function Z(t){return t in Y?Y[t]:Y[t]="on"+t}function $(t,e){if(t.da)t=!0;else{e=new P(e,this);const n=t.listener,s=t.ha||t.src;t.fa&&z(t),t=n.call(s,e)}return t}function Q(t){return(t=t[U])instanceof F?t:null}var tt="__closure_events_fn_"+(1e9*Math.random()>>>0);function et(t){return"function"==typeof t?t:(t[tt]||(t[tt]=function(e){return t.handleEvent(e)}),t[tt])}function it(){A.call(this),this.i=new F(this),this.M=this,this.G=null}function nt(t,e){var n,s=t.G;if(s)for(n=[];s;s=s.G)n.push(s);if(t=t.M,s=e.type||e,"string"==typeof e)e=new R(e,t);else if(e instanceof R)e.target=e.target||t;else{var o=e;B(e=new R(s,t),o)}let r,h;if(o=!0,n)for(h=n.length-1;h>=0;h--)r=e.g=n[h],o=st(r,s,!0,e)&&o;if(r=e.g=t,o=st(r,s,!0,e)&&o,o=st(r,s,!1,e)&&o,n)for(h=0;h<n.length;h++)r=e.g=n[h],o=st(r,s,!1,e)&&o}function st(t,e,n,s){if(!(e=t.i.g[String(e)]))return!0;e=e.concat();let o=!0;for(let r=0;r<e.length;++r){const h=e[r];if(h&&!h.da&&h.capture==n){const e=h.listener,n=h.ha||h.src;h.fa&&N(t.i,h),o=!1!==e.call(n,s)&&o}}return o&&!s.defaultPrevented}function ot(t,e){if("function"!=typeof t){if(!t||"function"!=typeof t.handleEvent)throw Error("Invalid listener argument");t=c(t.handleEvent,t)}return Number(e)>2147483647?-1:a.setTimeout(t,e||0)}function rt(t){t.g=ot(()=>{t.g=null,t.i&&(t.i=!1,rt(t))},t.l);const e=t.h;t.h=null,t.m.apply(null,e)}g(it,A),it.prototype[x]=!0,it.prototype.removeEventListener=function(t,e,n,s){V(this,t,e,n,s)},it.prototype.N=function(){if(it.Z.N.call(this),this.i){var t=this.i;for(const e in t.g){const n=t.g[e];for(let t=0;t<n.length;t++)M(n[t]);delete t.g[e],t.h--}}this.G=null},it.prototype.J=function(t,e,n,s){return this.i.add(String(t),e,!1,n,s)},it.prototype.K=function(t,e,n,s){return this.i.add(String(t),e,!0,n,s)};class ht extends A{constructor(t,e){super(),this.m=t,this.l=e,this.h=null,this.i=!1,this.g=null}j(t){this.h=arguments,this.g?this.i=!0:rt(this)}N(){super.N(),this.g&&(a.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function at(t){A.call(this),this.h=t,this.g={}}g(at,A);var lt=[];function ut(t){H(t.g,function(t,e){this.g.hasOwnProperty(e)&&z(t)},t),t.g={}}at.prototype.N=function(){at.Z.N.call(this),ut(this)},at.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var ct=a.JSON.stringify,ft=a.JSON.parse,gt=class{stringify(t){return a.JSON.stringify(t,void 0)}parse(t){return a.JSON.parse(t,void 0)}};function pt(){}function dt(){}var yt={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function vt(){R.call(this,"d")}function mt(){R.call(this,"c")}g(vt,R),g(mt,R);var bt={},wt=null;function Tt(){return wt=wt||new it}function St(t){R.call(this,bt.Ia,t)}function Et(t){const e=Tt();nt(e,new St(e))}function jt(t,e){R.call(this,bt.STAT_EVENT,t),this.stat=e}function Ct(t){const e=Tt();nt(e,new jt(e,t))}function At(t,e){R.call(this,bt.Ja,t),this.size=e}function Rt(t,e){if("function"!=typeof t)throw Error("Fn must not be null and must be a function");return a.setTimeout(function(){t()},e)}function It(){this.g=!0}function Ot(t,e,n,s,o,r){t.info(function(){if(t.g)if(r){var h="",a=r.split("&");for(let t=0;t<a.length;t++){var l=a[t].split("=");if(l.length>1){const t=l[0];l=l[1];const e=t.split("_");h=e.length>=2&&"type"==e[1]?h+(t+"=")+l+"&":h+(t+"=redacted&")}}}else h=null;else h=r;return"XMLHTTP REQ ("+s+") [attempt "+o+"]: "+e+"\n"+n+"\n"+h})}function Pt(t,e,n,s,o,r,h){t.info(function(){return"XMLHTTP RESP ("+s+") [ attempt "+o+"]: "+e+"\n"+n+"\n"+r+" "+h})}function xt(t,e,n,s){t.info(function(){return"XMLHTTP TEXT ("+e+"): "+Dt(t,n)+(s?" "+s:"")})}function _t(t,e){t.info(function(){return"TIMEOUT: "+e})}function Dt(t,e){if(!t.g)return e;if(!e)return null;try{const r=JSON.parse(e);if(r)for(t=0;t<r.length;t++)if(Array.isArray(r[t])){var n=r[t];if(!(n.length<2)){var s=n[1];if(Array.isArray(s)&&!(s.length<1)){var o=s[0];if("noop"!=o&&"stop"!=o&&"close"!=o)for(let t=1;t<s.length;t++)s[t]=""}}}return ct(r)}catch(t){return e}}bt.Ia="serverreachability",g(St,R),bt.STAT_EVENT="statevent",g(jt,R),bt.Ja="timingevent",g(At,R),It.prototype.ua=function(){this.g=!1},It.prototype.info=function(){};var Mt,Ht={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},Lt={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"};function Xt(){}function kt(t){return encodeURIComponent(String(t))}function Bt(t){var e=1;t=t.split(":");const n=[];for(;e>0&&t.length;)n.push(t.shift()),e--;return t.length&&n.push(t.join(":")),n}function Ft(t,e,n,s){this.j=t,this.i=e,this.l=n,this.S=s||1,this.V=new at(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new Nt}function Nt(){this.i=null,this.g="",this.h=!1}g(Xt,pt),Xt.prototype.g=function(){return new XMLHttpRequest},Mt=new Xt;var Kt={},Ut={};function Yt(t,e,n){t.M=1,t.A=ve(fe(e)),t.u=n,t.R=!0,Gt(t,null)}function Gt(t,e){t.F=Date.now(),Vt(t),t.B=fe(t.A);var n=t.B,s=t.S;Array.isArray(s)||(s=[String(s)]),xe(n.i,"t",s),t.C=0,n=t.j.L,t.h=new Nt,t.g=Ei(t.j,n?e:null,!t.u),t.P>0&&(t.O=new ht(c(t.Y,t,t.g),t.P)),e=t.V,n=t.g,s=t.ba;var o="readystatechange";Array.isArray(o)||(o&&(lt[0]=o.toString()),o=lt);for(let t=0;t<o.length;t++){const r=G(n,o[t],s||e.handleEvent,!1,e.h||e);if(!r)break;e.g[r.key]=r}e=t.J?X(t.J):{},t.u?(t.v||(t.v="POST"),e["Content-Type"]="application/x-www-form-urlencoded",t.g.ea(t.B,t.v,t.u,e)):(t.v="GET",t.g.ea(t.B,t.v,null,e)),Et(),Ot(t.i,t.v,t.B,t.l,t.S,t.u)}function Jt(t){if(!Wt(t))return t.g.la();const e=ei(t.g);if(""===e)return"";let n="";const s=e.length,o=4==ti(t.g);if(!t.h.i){if("undefined"==typeof TextDecoder)return Qt(t),$t(t),"";t.h.i=new a.TextDecoder}for(let r=0;r<s;r++)t.h.h=!0,n+=t.h.i.decode(e[r],{stream:!(o&&r==s-1)});return e.length=0,t.h.g+=n,t.C=0,t.h.g}function Wt(t){return!!t.g&&("GET"==t.v&&2!=t.M&&t.j.Aa)}function qt(t,e){var n=t.C,s=e.indexOf("\n",n);return-1==s?Ut:(n=Number(e.substring(n,s)),isNaN(n)?Kt:(s+=1)+n>e.length?Ut:(e=e.slice(s,s+n),t.C=s+n,e))}function Vt(t){t.T=Date.now()+t.H,zt(t,t.H)}function zt(t,e){if(null!=t.D)throw Error("WatchDog timer not null");t.D=Rt(c(t.aa,t),e)}function Zt(t){t.D&&(a.clearTimeout(t.D),t.D=null)}function $t(t){0==t.j.I||t.K||mi(t.j,t)}function Qt(t){Zt(t);var e=t.O;e&&"function"==typeof e.dispose&&e.dispose(),t.O=null,ut(t.V),t.g&&(e=t.g,t.g=null,e.abort(),e.dispose())}function te(t,e){try{var n=t.j;if(0!=n.I&&(n.g==t||oe(n.h,t)))if(!t.L&&oe(n.h,t)&&3==n.I){try{var s=n.Ba.g.parse(e)}catch(t){s=null}if(Array.isArray(s)&&3==s.length){var o=s;if(0==o[0]){t:if(!n.v){if(n.g){if(!(n.g.F+3e3<t.F))break t;vi(n),ri(n)}pi(n),Ct(18)}}else n.xa=o[1],0<n.xa-n.K&&o[2]<37500&&n.F&&0==n.A&&!n.C&&(n.C=Rt(c(n.Va,n),6e3));se(n.h)<=1&&n.ta&&(n.ta=void 0)}else wi(n,11)}else if((t.L||n.g==t)&&vi(n),!O(e))for(o=n.Ba.g.parse(e),e=0;e<o.length;e++){let u=o[e];const c=u[0];if(!(c<=n.K))if(n.K=c,u=u[1],2==n.I)if("c"==u[0]){n.M=u[1],n.ba=u[2];const e=u[3];null!=e&&(n.ka=e,n.j.info("VER="+n.ka));const o=u[4];null!=o&&(n.za=o,n.j.info("SVER="+n.za));const c=u[5];null!=c&&"number"==typeof c&&c>0&&(s=1.5*c,n.O=s,n.j.info("backChannelRequestTimeoutMs_="+s)),s=n;const f=t.g;if(f){const t=f.g?f.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(t){var r=s.h;r.g||-1==t.indexOf("spdy")&&-1==t.indexOf("quic")&&-1==t.indexOf("h2")||(r.j=r.l,r.g=new Set,r.h&&(re(r,r.h),r.h=null))}if(s.G){const t=f.g?f.g.getResponseHeader("X-HTTP-Session-Id"):null;t&&(s.wa=t,ye(s.J,s.G,t))}}n.I=3,n.l&&n.l.ra(),n.aa&&(n.T=Date.now()-t.F,n.j.info("Handshake RTT: "+n.T+"ms"));var h=t;if((s=n).na=Si(s,s.L?s.ba:null,s.W),h.L){he(s.h,h);var a=h,l=s.O;l&&(a.H=l),a.D&&(Zt(a),Vt(a)),s.g=h}else gi(s);n.i.length>0&&ai(n)}else"stop"!=u[0]&&"close"!=u[0]||wi(n,7);else 3==n.I&&("stop"==u[0]||"close"==u[0]?"stop"==u[0]?wi(n,7):oi(n):"noop"!=u[0]&&n.l&&n.l.qa(u),n.A=0)}Et()}catch(t){}}Ft.prototype.ba=function(t){t=t.target;const e=this.O;e&&3==ti(t)?e.j():this.Y(t)},Ft.prototype.Y=function(t){try{if(t==this.g)t:{const a=ti(this.g),l=this.g.ya();this.g.ca();if(!(a<3)&&(3!=a||this.g&&(this.h.h||this.g.la()||ei(this.g)))){this.K||4!=a||7==l||Et(),Zt(this);var e=this.g.ca();this.X=e;var n=Jt(this);if(this.o=200==e,Pt(this.i,this.v,this.B,this.l,this.S,a,e),this.o){if(this.U&&!this.L){e:{if(this.g){var s,o=this.g;if((s=o.g?o.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!O(s)){var r=s;break e}}r=null}if(!(t=r)){this.o=!1,this.m=3,Ct(12),Qt(this),$t(this);break t}xt(this.i,this.l,t,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,te(this,t)}if(this.R){let e;for(t=!0;!this.K&&this.C<n.length;){if(e=qt(this,n),e==Ut){4==a&&(this.m=4,Ct(14),t=!1),xt(this.i,this.l,null,"[Incomplete Response]");break}if(e==Kt){this.m=4,Ct(15),xt(this.i,this.l,n,"[Invalid Chunk]"),t=!1;break}xt(this.i,this.l,e,null),te(this,e)}if(Wt(this)&&0!=this.C&&(this.h.g=this.h.g.slice(this.C),this.C=0),4!=a||0!=n.length||this.h.h||(this.m=1,Ct(16),t=!1),this.o=this.o&&t,t){if(n.length>0&&!this.W){this.W=!0;var h=this.j;h.g==this&&h.aa&&!h.P&&(h.j.info("Great, no buffering proxy detected. Bytes received: "+n.length),di(h),h.P=!0,Ct(11))}}else xt(this.i,this.l,n,"[Invalid Chunked Response]"),Qt(this),$t(this)}else xt(this.i,this.l,n,null),te(this,n);4==a&&Qt(this),this.o&&!this.K&&(4==a?mi(this.j,this):(this.o=!1,Vt(this)))}else ii(this.g),400==e&&n.indexOf("Unknown SID")>0?(this.m=3,Ct(12)):(this.m=0,Ct(13)),Qt(this),$t(this)}}}catch(t){}},Ft.prototype.cancel=function(){this.K=!0,Qt(this)},Ft.prototype.aa=function(){this.D=null;const t=Date.now();t-this.T>=0?(_t(this.i,this.B),2!=this.M&&(Et(),Ct(17)),Qt(this),this.m=2,$t(this)):zt(this,this.T-t)};var ee=class{constructor(t,e){this.g=t,this.map=e}};function ie(t){this.l=t||10,a.PerformanceNavigationTiming?t=(t=a.performance.getEntriesByType("navigation")).length>0&&("hq"==t[0].nextHopProtocol||"h2"==t[0].nextHopProtocol):t=!!(a.chrome&&a.chrome.loadTimes&&a.chrome.loadTimes()&&a.chrome.loadTimes().wasFetchedViaSpdy),this.j=t?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function ne(t){return!!t.h||!!t.g&&t.g.size>=t.j}function se(t){return t.h?1:t.g?t.g.size:0}function oe(t,e){return t.h?t.h==e:!!t.g&&t.g.has(e)}function re(t,e){t.g?t.g.add(e):t.h=e}function he(t,e){t.h&&t.h==e?t.h=null:t.g&&t.g.has(e)&&t.g.delete(e)}function ae(t){if(null!=t.h)return t.i.concat(t.h.G);if(null!=t.g&&0!==t.g.size){let e=t.i;for(const n of t.g.values())e=e.concat(n.G);return e}return d(t.i)}ie.prototype.cancel=function(){if(this.i=ae(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&0!==this.g.size){for(const t of this.g.values())t.cancel();this.g.clear()}};var le=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function ue(t,e){if(t){t=t.split("&");for(let n=0;n<t.length;n++){const s=t[n].indexOf("=");let o,r=null;s>=0?(o=t[n].substring(0,s),r=t[n].substring(s+1)):o=t[n],e(o,r?decodeURIComponent(r.replace(/\+/g," ")):"")}}}function ce(t){let e;this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1,t instanceof ce?(this.l=t.l,ge(this,t.j),this.o=t.o,this.g=t.g,pe(this,t.u),this.h=t.h,de(this,De(t.i)),this.m=t.m):t&&(e=String(t).match(le))?(this.l=!1,ge(this,e[1]||"",!0),this.o=me(e[2]||""),this.g=me(e[3]||"",!0),pe(this,e[4]),this.h=me(e[5]||"",!0),de(this,e[6]||"",!0),this.m=me(e[7]||"")):(this.l=!1,this.i=new Ae(null,this.l))}function fe(t){return new ce(t)}function ge(t,e,n){t.j=n?me(e,!0):e,t.j&&(t.j=t.j.replace(/:$/,""))}function pe(t,e){if(e){if(e=Number(e),isNaN(e)||e<0)throw Error("Bad port number "+e);t.u=e}else t.u=null}function de(t,e,n){e instanceof Ae?(t.i=e,He(t.i,t.l)):(n||(e=be(e,je)),t.i=new Ae(e,t.l))}function ye(t,e,n){t.i.set(e,n)}function ve(t){return ye(t,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),t}function me(t,e){return t?e?decodeURI(t.replace(/%25/g,"%2525")):decodeURIComponent(t):""}function be(t,e,n){return"string"==typeof t?(t=encodeURI(t).replace(e,we),n&&(t=t.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),t):null}function we(t){return"%"+((t=t.charCodeAt(0))>>4&15).toString(16)+(15&t).toString(16)}ce.prototype.toString=function(){const t=[];var e=this.j;e&&t.push(be(e,Te,!0),":");var n=this.g;return(n||"file"==e)&&(t.push("//"),(e=this.o)&&t.push(be(e,Te,!0),"@"),t.push(kt(n).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),null!=(n=this.u)&&t.push(":",String(n))),(n=this.h)&&(this.g&&"/"!=n.charAt(0)&&t.push("/"),t.push(be(n,"/"==n.charAt(0)?Ee:Se,!0))),(n=this.i.toString())&&t.push("?",n),(n=this.m)&&t.push("#",be(n,Ce)),t.join("")},ce.prototype.resolve=function(t){const e=fe(this);let n=!!t.j;n?ge(e,t.j):n=!!t.o,n?e.o=t.o:n=!!t.g,n?e.g=t.g:n=null!=t.u;var s=t.h;if(n)pe(e,t.u);else if(n=!!t.h){if("/"!=s.charAt(0))if(this.g&&!this.h)s="/"+s;else{var o=e.h.lastIndexOf("/");-1!=o&&(s=e.h.slice(0,o+1)+s)}if(".."==(o=s)||"."==o)s="";else if(-1!=o.indexOf("./")||-1!=o.indexOf("/.")){s=0==o.lastIndexOf("/",0),o=o.split("/");const t=[];for(let e=0;e<o.length;){const n=o[e++];"."==n?s&&e==o.length&&t.push(""):".."==n?((t.length>1||1==t.length&&""!=t[0])&&t.pop(),s&&e==o.length&&t.push("")):(t.push(n),s=!0)}s=t.join("/")}else s=o}return n?e.h=s:n=""!==t.i.toString(),n?de(e,De(t.i)):n=!!t.m,n&&(e.m=t.m),e};var Te=/[#\/\?@]/g,Se=/[#\?:]/g,Ee=/[#\?]/g,je=/[#\?@]/g,Ce=/#/g;function Ae(t,e){this.h=this.g=null,this.i=t||null,this.j=!!e}function Re(t){t.g||(t.g=new Map,t.h=0,t.i&&ue(t.i,function(e,n){t.add(decodeURIComponent(e.replace(/\+/g," ")),n)}))}function Ie(t,e){Re(t),e=Me(t,e),t.g.has(e)&&(t.i=null,t.h-=t.g.get(e).length,t.g.delete(e))}function Oe(t,e){return Re(t),e=Me(t,e),t.g.has(e)}function Pe(t,e){Re(t);let n=[];if("string"==typeof e)Oe(t,e)&&(n=n.concat(t.g.get(Me(t,e))));else for(t=Array.from(t.g.values()),e=0;e<t.length;e++)n=n.concat(t[e]);return n}function xe(t,e,n){Ie(t,e),n.length>0&&(t.i=null,t.g.set(Me(t,e),d(n)),t.h+=n.length)}function De(t){const e=new Ae;return e.i=t.i,t.g&&(e.g=new Map(t.g),e.h=t.h),e}function Me(t,e){return e=String(e),t.j&&(e=e.toLowerCase()),e}function He(t,e){e&&!t.j&&(Re(t),t.i=null,t.g.forEach(function(t,e){const n=e.toLowerCase();e!=n&&(Ie(this,e),xe(this,n,t))},t)),t.j=e}function Le(t,e){const n=new It;if(a.Image){const s=new Image;s.onload=f(ke,n,"TestLoadImage: loaded",!0,e,s),s.onerror=f(ke,n,"TestLoadImage: error",!1,e,s),s.onabort=f(ke,n,"TestLoadImage: abort",!1,e,s),s.ontimeout=f(ke,n,"TestLoadImage: timeout",!1,e,s),a.setTimeout(function(){s.ontimeout&&s.ontimeout()},1e4),s.src=t}else e(!1)}function Xe(t,e){const n=new It,s=new AbortController,o=setTimeout(()=>{s.abort(),ke(n,"TestPingServer: timeout",!1,e)},1e4);fetch(t,{signal:s.signal}).then(t=>{clearTimeout(o),t.ok?ke(n,"TestPingServer: ok",!0,e):ke(n,"TestPingServer: server error",!1,e)}).catch(()=>{clearTimeout(o),ke(n,"TestPingServer: error",!1,e)})}function ke(t,e,n,s,o){try{o&&(o.onload=null,o.onerror=null,o.onabort=null,o.ontimeout=null),s(n)}catch(t){}}function Be(){this.g=new gt}function Fe(t){this.i=t.Sb||null,this.h=t.ab||!1}function Ne(t,e){it.call(this),this.H=t,this.o=e,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}function Ke(t){t.j.read().then(t.Ma.bind(t)).catch(t.ga.bind(t))}function Ue(t){t.readyState=4,t.l=null,t.j=null,t.B=null,Ye(t)}function Ye(t){t.onreadystatechange&&t.onreadystatechange.call(t)}function Ge(t){let e="";return H(t,function(t,n){e+=n,e+=":",e+=t,e+="\r\n"}),e}function Je(t,e,n){t:{for(s in n){var s=!1;break t}s=!0}s||(n=Ge(n),"string"==typeof t?null!=n&&kt(n):ye(t,e,n))}function We(t){it.call(this),this.headers=new Map,this.L=t||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}(n=Ae.prototype).add=function(t,e){Re(this),this.i=null,t=Me(this,t);let n=this.g.get(t);return n||this.g.set(t,n=[]),n.push(e),this.h+=1,this},n.forEach=function(t,e){Re(this),this.g.forEach(function(n,s){n.forEach(function(n){t.call(e,n,s,this)},this)},this)},n.set=function(t,e){return Re(this),this.i=null,Oe(this,t=Me(this,t))&&(this.h-=this.g.get(t).length),this.g.set(t,[e]),this.h+=1,this},n.get=function(t,e){return t&&(t=Pe(this,t)).length>0?String(t[0]):e},n.toString=function(){if(this.i)return this.i;if(!this.g)return"";const t=[],e=Array.from(this.g.keys());for(let s=0;s<e.length;s++){var n=e[s];const o=kt(n);n=Pe(this,n);for(let e=0;e<n.length;e++){let s=o;""!==n[e]&&(s+="="+kt(n[e])),t.push(s)}}return this.i=t.join("&")},g(Fe,pt),Fe.prototype.g=function(){return new Ne(this.i,this.h)},g(Ne,it),(n=Ne.prototype).open=function(t,e){if(0!=this.readyState)throw this.abort(),Error("Error reopening a connection");this.F=t,this.D=e,this.readyState=1,Ye(this)},n.send=function(t){if(1!=this.readyState)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;const e={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};t&&(e.body=t),(this.H||a).fetch(new Request(this.D,e)).then(this.Pa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&4!=this.readyState&&(this.g=!1,Ue(this)),this.readyState=0},n.Pa=function(t){if(this.g&&(this.l=t,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=t.headers,this.readyState=2,Ye(this)),this.g&&(this.readyState=3,Ye(this),this.g)))if("arraybuffer"===this.responseType)t.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(void 0!==a.ReadableStream&&"body"in t){if(this.j=t.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;Ke(this)}else t.text().then(this.Oa.bind(this),this.ga.bind(this))},n.Ma=function(t){if(this.g){if(this.o&&t.value)this.response.push(t.value);else if(!this.o){var e=t.value?t.value:new Uint8Array(0);(e=this.B.decode(e,{stream:!t.done}))&&(this.response=this.responseText+=e)}t.done?Ue(this):Ye(this),3==this.readyState&&Ke(this)}},n.Oa=function(t){this.g&&(this.response=this.responseText=t,Ue(this))},n.Na=function(t){this.g&&(this.response=t,Ue(this))},n.ga=function(){this.g&&Ue(this)},n.setRequestHeader=function(t,e){this.A.append(t,e)},n.getResponseHeader=function(t){return this.h&&this.h.get(t.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";const t=[],e=this.h.entries();for(var n=e.next();!n.done;)n=n.value,t.push(n[0]+": "+n[1]),n=e.next();return t.join("\r\n")},Object.defineProperty(Ne.prototype,"withCredentials",{get:function(){return"include"===this.m},set:function(t){this.m=t?"include":"same-origin"}}),g(We,it);var qe=/^https?$/i,Ve=["POST","PUT"];function ze(t,e){t.h=!1,t.g&&(t.j=!0,t.g.abort(),t.j=!1),t.l=e,t.o=5,Ze(t),Qe(t)}function Ze(t){t.A||(t.A=!0,nt(t,"complete"),nt(t,"error"))}function $e(t){if(t.h&&void 0!==h)if(t.v&&4==ti(t))setTimeout(t.Ca.bind(t),0);else if(nt(t,"readystatechange"),4==ti(t)){t.h=!1;try{const r=t.ca();t:switch(r){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var e=!0;break t;default:e=!1}var n;if(!(n=e)){var s;if(s=0===r){let e=String(t.D).match(le)[1]||null;!e&&a.self&&a.self.location&&(e=a.self.location.protocol.slice(0,-1)),s=!qe.test(e?e.toLowerCase():"")}n=s}if(n)nt(t,"complete"),nt(t,"success");else{t.o=6;try{var o=ti(t)>2?t.g.statusText:""}catch(t){o=""}t.l=o+" ["+t.ca()+"]",Ze(t)}}finally{Qe(t)}}}function Qe(t,e){if(t.g){t.m&&(clearTimeout(t.m),t.m=null);const n=t.g;t.g=null,e||nt(t,"ready");try{n.onreadystatechange=null}catch(t){}}}function ti(t){return t.g?t.g.readyState:0}function ei(t){try{if(!t.g)return null;if("response"in t.g)return t.g.response;switch(t.F){case"":case"text":return t.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in t.g)return t.g.mozResponseArrayBuffer}return null}catch(t){return null}}function ii(t){const e={};t=(t.g&&ti(t)>=2&&t.g.getAllResponseHeaders()||"").split("\r\n");for(let s=0;s<t.length;s++){if(O(t[s]))continue;var n=Bt(t[s]);const o=n[0];if("string"!=typeof(n=n[1]))continue;n=n.trim();const r=e[o]||[];e[o]=r,r.push(n)}L(e,function(t){return t.join(", ")})}function ni(t,e,n){return n&&n.internalChannelParams&&n.internalChannelParams[t]||e}function si(t){this.za=0,this.i=[],this.j=new It,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=ni("failFast",!1,t),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=ni("baseRetryDelayMs",5e3,t),this.Za=ni("retryDelaySeedMs",1e4,t),this.Ta=ni("forwardChannelMaxRetries",2,t),this.va=ni("forwardChannelRequestTimeoutMs",2e4,t),this.ma=t&&t.xmlHttpFactory||void 0,this.Ua=t&&t.Rb||void 0,this.Aa=t&&t.useFetchStreams||!1,this.O=void 0,this.L=t&&t.supportsCrossDomainXhr||!1,this.M="",this.h=new ie(t&&t.concurrentRequestLimit),this.Ba=new Be,this.S=t&&t.fastHandshake||!1,this.R=t&&t.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=t&&t.Pb||!1,t&&t.ua&&this.j.ua(),t&&t.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&t&&t.detectBufferingProxy||!1,this.ia=void 0,t&&t.longPollingTimeout&&t.longPollingTimeout>0&&(this.ia=t.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}function oi(t){if(hi(t),3==t.I){var e=t.V++,n=fe(t.J);if(ye(n,"SID",t.M),ye(n,"RID",e),ye(n,"TYPE","terminate"),ci(t,n),(e=new Ft(t,t.j,e)).M=2,e.A=ve(fe(n)),n=!1,a.navigator&&a.navigator.sendBeacon)try{n=a.navigator.sendBeacon(e.A.toString(),"")}catch(t){}!n&&a.Image&&((new Image).src=e.A,n=!0),n||(e.g=Ei(e.j,null),e.g.ea(e.A)),e.F=Date.now(),Vt(e)}Ti(t)}function ri(t){t.g&&(di(t),t.g.cancel(),t.g=null)}function hi(t){ri(t),t.v&&(a.clearTimeout(t.v),t.v=null),vi(t),t.h.cancel(),t.m&&("number"==typeof t.m&&a.clearTimeout(t.m),t.m=null)}function ai(t){if(!ne(t.h)&&!t.m){t.m=!0;var e=t.Ea;T||j(),S||(T(),S=!0),E.add(e,t),t.D=0}}function li(t,e){return!(se(t.h)>=t.h.j-(t.m?1:0))&&(t.m?(t.i=e.G.concat(t.i),!0):!(1==t.I||2==t.I||t.D>=(t.Sa?0:t.Ta))&&(t.m=Rt(c(t.Ea,t,e),bi(t,t.D)),t.D++,!0))}function ui(t,e){var n;n=e?e.l:t.V++;const s=fe(t.J);ye(s,"SID",t.M),ye(s,"RID",n),ye(s,"AID",t.K),ci(t,s),t.u&&t.o&&Je(s,t.u,t.o),n=new Ft(t,t.j,n,t.D+1),null===t.u&&(n.J=t.o),e&&(t.i=e.G.concat(t.i)),e=fi(t,n,1e3),n.H=Math.round(.5*t.va)+Math.round(.5*t.va*Math.random()),re(t.h,n),Yt(n,s,e)}function ci(t,e){t.H&&H(t.H,function(t,n){ye(e,n,t)}),t.l&&H({},function(t,n){ye(e,n,t)})}function fi(t,e,n){n=Math.min(t.i.length,n);const s=t.l?c(t.l.Ka,t.l,t):null;t:{var o=t.i;let e=-1;for(;;){const t=["count="+n];-1==e?n>0?(e=o[0].g,t.push("ofs="+e)):e=0:t.push("ofs="+e);let a=!0;for(let u=0;u<n;u++){var r=o[u].g;const n=o[u].map;if((r-=e)<0)e=Math.max(0,o[u].g-100),a=!1;else try{r="req"+r+"_"||"";try{var h=n instanceof Map?n:Object.entries(n);for(const[e,n]of h){let s=n;l(n)&&(s=ct(n)),t.push(r+e+"="+encodeURIComponent(s))}}catch(e){throw t.push(r+"type="+encodeURIComponent("_badmap")),e}}catch(t){s&&s(n)}}if(a){h=t.join("&");break t}}h=void 0}return t=t.i.splice(0,n),e.G=t,h}function gi(t){if(!t.g&&!t.v){t.Y=1;var e=t.Da;T||j(),S||(T(),S=!0),E.add(e,t),t.A=0}}function pi(t){return!(t.g||t.v||t.A>=3)&&(t.Y++,t.v=Rt(c(t.Da,t),bi(t,t.A)),t.A++,!0)}function di(t){null!=t.B&&(a.clearTimeout(t.B),t.B=null)}function yi(t){t.g=new Ft(t,t.j,"rpc",t.Y),null===t.u&&(t.g.J=t.o),t.g.P=0;var e=fe(t.na);ye(e,"RID","rpc"),ye(e,"SID",t.M),ye(e,"AID",t.K),ye(e,"CI",t.F?"0":"1"),!t.F&&t.ia&&ye(e,"TO",t.ia),ye(e,"TYPE","xmlhttp"),ci(t,e),t.u&&t.o&&Je(e,t.u,t.o),t.O&&(t.g.H=t.O);var n=t.g;t=t.ba,n.M=1,n.A=ve(fe(e)),n.u=null,n.R=!0,Gt(n,t)}function vi(t){null!=t.C&&(a.clearTimeout(t.C),t.C=null)}function mi(t,e){var n=null;if(t.g==e){vi(t),di(t),t.g=null;var s=2}else{if(!oe(t.h,e))return;n=e.G,he(t.h,e),s=1}if(0!=t.I)if(e.o)if(1==s){n=e.u?e.u.length:0,e=Date.now()-e.F;var o=t.D;nt(s=Tt(),new At(s,n)),ai(t)}else gi(t);else if(3==(o=e.m)||0==o&&e.X>0||!(1==s&&li(t,e)||2==s&&pi(t)))switch(n&&n.length>0&&(e=t.h,e.i=e.i.concat(n)),o){case 1:wi(t,5);break;case 4:wi(t,10);break;case 3:wi(t,6);break;default:wi(t,2)}}function bi(t,e){let n=t.Qa+Math.floor(Math.random()*t.Za);return t.isActive()||(n*=2),n*e}function wi(t,e){if(t.j.info("Error code "+e),2==e){var n=c(t.bb,t),s=t.Ua;const e=!s;s=new ce(s||"//www.google.com/images/cleardot.gif"),a.location&&"http"==a.location.protocol||ge(s,"https"),ve(s),e?Le(s.toString(),n):Xe(s.toString(),n)}else Ct(2);t.I=0,t.l&&t.l.pa(e),Ti(t),hi(t)}function Ti(t){if(t.I=0,t.ja=[],t.l){const e=ae(t.h);0==e.length&&0==t.i.length||(y(t.ja,e),y(t.ja,t.i),t.h.i.length=0,d(t.i),t.i.length=0),t.l.oa()}}function Si(t,e,n){var s=n instanceof ce?fe(n):new ce(n);if(""!=s.g)e&&(s.g=e+"."+s.g),pe(s,s.u);else{var o=a.location;s=o.protocol,e=e?e+"."+o.hostname:o.hostname,o=+o.port;const t=new ce(null);s&&ge(t,s),e&&(t.g=e),o&&pe(t,o),n&&(t.h=n),s=t}return n=t.G,e=t.wa,n&&e&&ye(s,n,e),ye(s,"VER",t.ka),ci(t,s),s}function Ei(t,e,n){if(e&&!t.L)throw Error("Can't create secondary domain capable XhrIo object.");return(e=t.Aa&&!t.ma?new We(new Fe({ab:n})):new We(t.ma)).Fa(t.L),e}function ji(){}function Ci(){}function Ai(t,e){it.call(this),this.g=new si(e),this.l=t,this.h=e&&e.messageUrlParams||null,t=e&&e.messageHeaders||null,e&&e.clientProtocolHeaderRequired&&(t?t["X-Client-Protocol"]="webchannel":t={"X-Client-Protocol":"webchannel"}),this.g.o=t,t=e&&e.initMessageHeaders||null,e&&e.messageContentType&&(t?t["X-WebChannel-Content-Type"]=e.messageContentType:t={"X-WebChannel-Content-Type":e.messageContentType}),e&&e.sa&&(t?t["X-WebChannel-Client-Profile"]=e.sa:t={"X-WebChannel-Client-Profile":e.sa}),this.g.U=t,(t=e&&e.Qb)&&!O(t)&&(this.g.u=t),this.A=e&&e.supportsCrossDomainXhr||!1,this.v=e&&e.sendRawJson||!1,(e=e&&e.httpSessionIdParam)&&!O(e)&&(this.g.G=e,null!==(t=this.h)&&e in t&&(e in(t=this.h)&&delete t[e])),this.j=new Oi(this)}function Ri(t){vt.call(this),t.__headers__&&(this.headers=t.__headers__,this.statusCode=t.__status__,delete t.__headers__,delete t.__status__);var e=t.__sm__;if(e){t:{for(const n in e){t=n;break t}t=void 0}(this.i=t)&&(t=this.i,e=null!==e&&t in e?e[t]:void 0),this.data=e}else this.data=t}function Ii(){mt.call(this),this.status=1}function Oi(t){this.g=t}(n=We.prototype).Fa=function(t){this.H=t},n.ea=function(t,e,n,s){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+t);e=e?e.toUpperCase():"GET",this.D=t,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():Mt.g(),this.g.onreadystatechange=p(c(this.Ca,this));try{this.B=!0,this.g.open(e,String(t),!0),this.B=!1}catch(t){return void ze(this,t)}if(t=n||"",n=new Map(this.headers),s)if(Object.getPrototypeOf(s)===Object.prototype)for(var o in s)n.set(o,s[o]);else{if("function"!=typeof s.keys||"function"!=typeof s.get)throw Error("Unknown input type for opt_headers: "+String(s));for(const t of s.keys())n.set(t,s.get(t))}s=Array.from(n.keys()).find(t=>"content-type"==t.toLowerCase()),o=a.FormData&&t instanceof a.FormData,!(Array.prototype.indexOf.call(Ve,e,void 0)>=0)||s||o||n.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[t,e]of n)this.g.setRequestHeader(t,e);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(t),this.v=!1}catch(t){ze(this,t)}},n.abort=function(t){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=t||7,nt(this,"complete"),nt(this,"abort"),Qe(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Qe(this,!0)),We.Z.N.call(this)},n.Ca=function(){this.u||(this.B||this.v||this.j?$e(this):this.Xa())},n.Xa=function(){$e(this)},n.isActive=function(){return!!this.g},n.ca=function(){try{return ti(this)>2?this.g.status:-1}catch(t){return-1}},n.la=function(){try{return this.g?this.g.responseText:""}catch(t){return""}},n.La=function(t){if(this.g){var e=this.g.responseText;return t&&0==e.indexOf(t)&&(e=e.substring(t.length)),ft(e)}},n.ya=function(){return this.o},n.Ha=function(){return"string"==typeof this.l?this.l:String(this.l)},(n=si.prototype).ka=8,n.I=1,n.connect=function(t,e,n,s){Ct(0),this.W=t,this.H=e||{},n&&void 0!==s&&(this.H.OSID=n,this.H.OAID=s),this.F=this.X,this.J=Si(this,null,this.W),ai(this)},n.Ea=function(t){if(this.m)if(this.m=null,1==this.I){if(!t){this.V=Math.floor(1e5*Math.random()),t=this.V++;const o=new Ft(this,this.j,t);let r=this.o;if(this.U&&(r?(r=X(r),B(r,this.U)):r=this.U),null!==this.u||this.R||(o.J=r,r=null),this.S)t:{for(var e=0,n=0;n<this.i.length;n++){var s=this.i[n];if(void 0===(s="__data__"in s.map&&"string"==typeof(s=s.map.__data__)?s.length:void 0))break;if((e+=s)>4096){e=n;break t}if(4096===e||n===this.i.length-1){e=n+1;break t}}e=1e3}else e=1e3;e=fi(this,o,e),ye(n=fe(this.J),"RID",t),ye(n,"CVER",22),this.G&&ye(n,"X-HTTP-Session-Id",this.G),ci(this,n),r&&(this.R?e="headers="+kt(Ge(r))+"&"+e:this.u&&Je(n,this.u,r)),re(this.h,o),this.Ra&&ye(n,"TYPE","init"),this.S?(ye(n,"$req",e),ye(n,"SID","null"),o.U=!0,Yt(o,n,null)):Yt(o,n,e),this.I=2}}else 3==this.I&&(t?ui(this,t):0==this.i.length||ne(this.h)||ui(this))},n.Da=function(){if(this.v=null,yi(this),this.aa&&!(this.P||null==this.g||this.T<=0)){var t=4*this.T;this.j.info("BP detection timer enabled: "+t),this.B=Rt(c(this.Wa,this),t)}},n.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,Ct(10),ri(this),yi(this))},n.Va=function(){null!=this.C&&(this.C=null,ri(this),pi(this),Ct(19))},n.bb=function(t){t?(this.j.info("Successfully pinged google.com"),Ct(2)):(this.j.info("Failed to ping google.com"),Ct(1))},n.isActive=function(){return!!this.l&&this.l.isActive(this)},(n=ji.prototype).ra=function(){},n.qa=function(){},n.pa=function(){},n.oa=function(){},n.isActive=function(){return!0},n.Ka=function(){},Ci.prototype.g=function(t,e){return new Ai(t,e)},g(Ai,it),Ai.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},Ai.prototype.close=function(){oi(this.g)},Ai.prototype.o=function(t){var e=this.g;if("string"==typeof t){var n={};n.__data__=t,t=n}else this.v&&((n={}).__data__=ct(t),t=n);e.i.push(new ee(e.Ya++,t)),3==e.I&&ai(e)},Ai.prototype.N=function(){this.g.l=null,delete this.j,oi(this.g),delete this.g,Ai.Z.N.call(this)},g(Ri,vt),g(Ii,mt),g(Oi,ji),Oi.prototype.ra=function(){nt(this.g,"a")},Oi.prototype.qa=function(t){nt(this.g,new Ri(t))},Oi.prototype.pa=function(t){nt(this.g,new Ii)},Oi.prototype.oa=function(){nt(this.g,"b")},Ci.prototype.createWebChannel=Ci.prototype.g,Ai.prototype.send=Ai.prototype.o,Ai.prototype.open=Ai.prototype.m,Ai.prototype.close=Ai.prototype.close,_e.createWebChannelTransport=e.createWebChannelTransport=function(){return new Ci},_e.getStatEventTarget=e.getStatEventTarget=function(){return Tt()},_e.Event=e.Event=bt,_e.Stat=e.Stat={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},Ht.NO_ERROR=0,Ht.TIMEOUT=8,Ht.HTTP_ERROR=6,_e.ErrorCode=e.ErrorCode=Ht,Lt.COMPLETE="complete",_e.EventType=e.EventType=Lt,dt.EventType=yt,yt.OPEN="a",yt.CLOSE="b",yt.ERROR="c",yt.MESSAGE="d",it.prototype.listen=it.prototype.J,_e.WebChannel=e.WebChannel=dt,_e.FetchXmlHttpFactory=e.FetchXmlHttpFactory=Fe,We.prototype.listenOnce=We.prototype.K,We.prototype.getLastError=We.prototype.Ha,We.prototype.getLastErrorCode=We.prototype.ya,We.prototype.getStatus=We.prototype.ca,We.prototype.getResponseJson=We.prototype.La,We.prototype.getResponseText=We.prototype.la,We.prototype.send=We.prototype.ea,We.prototype.setWithCredentials=We.prototype.Fa,_e.XhrIo=e.XhrIo=We}).apply(void 0!==t?t:'undefined'!=typeof self?self:'undefined'!=typeof window?window:{})},5591,[]);