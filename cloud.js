// Optional Firebase configuration. Leave null for local-only operation.
const config = null; // Replace null with your Firebase web app configuration object.
if(config){
 const $=id=>document.getElementById(id);
 try{
 const {initializeApp}=await import('https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js');
 const {getAuth,GoogleAuthProvider,signInWithPopup,onAuthStateChanged,signOut}=await import('https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js');
 const {getFirestore,doc,getDoc,setDoc}=await import('https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js');
 const app=initializeApp(config),auth=getAuth(app),db=getFirestore(app);let ref=null;
 const status=s=>$('cloudStatus').textContent=s;
 $('login').disabled=false;$('login').onclick=()=>signInWithPopup(auth,new GoogleAuthProvider()).catch(e=>status(e.message));$('logout').onclick=()=>signOut(auth);
 onAuthStateChanged(auth,u=>{ref=u?doc(db,'macrotrack',u.uid):null;for(const id of ['logout','upload','download'])$(id).hidden=!u;$('login').hidden=!!u;status(u?'Signed in. Use Upload or Load to synchronize explicitly.':'Local storage active.');});
 $('upload').onclick=async()=>{if(!ref||!confirm('Replace cloud backup with current local data?'))return;try{await setDoc(ref,{data:window.getMacroData()});status('Cloud backup saved.')}catch(e){status(e.message)}};
 $('download').onclick=async()=>{if(!ref||!confirm('Replace local data with cloud backup?'))return;try{let s=await getDoc(ref);if(!s.exists())return status('No cloud backup found.');window.setMacroData(s.data().data);status('Cloud backup loaded.')}catch(e){status(e.message)}};
 }catch(e){$('cloudStatus').textContent='Firebase setup error: '+e.message}
}
