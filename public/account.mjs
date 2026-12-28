import {userData} from "./account-data.mjs";
export function createAccount({onChange,onStatus}){
  let client=null,user=null,profile=null,trips=[],ready=false,configured=false,version=0,busy=false;
  const state=()=>({user,profile,trips,ready,configured,busy});
  const emit=()=>onChange(state());
  const clear=()=>{user=null;profile=null;trips=[];busy=false;};
  async function sync(session){
    const token=++version;clear();emit();
    if(!session||!navigator.onLine)return;
    try{
      const {data,error}=await client.auth.getUser();
      if(token!==version)return;
      if(error||!data.user||data.user.id!==session.user.id){onStatus("verify");return;}
      user=data.user;busy=true;emit();
      const db=userData(client,user.id);
      const [p,rows]=await Promise.all([db.getProfile(),db.getTrips()]);
      if(token!==version)return;
      profile=p;trips=rows;
    }catch{if(token===version)onStatus("load");}
    finally{if(token===version){busy=false;emit();}}
  }
  async function init(){
    try{
      const res=await fetch("/api/auth-config",{cache:"no-store"});
      if(!res.ok)throw Error();
      const config=await res.json();
      if(!config.url||!config.key||!globalThis.supabase?.createClient)return;
      client=globalThis.supabase.createClient(config.url,config.key,{auth:{flowType:"pkce",detectSessionInUrl:true,persistSession:true,autoRefreshToken:true}});
      configured=true;
      client.auth.onAuthStateChange((event,session)=>{
        // Clear private data synchronously when identity changes. Never call SDK from its auth callback.
        if(!session||session.user.id!==user?.id){++version;clear();emit();}
        if((event==="TOKEN_REFRESHED"||event==="SIGNED_IN")&&session&&session.user.id===user?.id)return;
        setTimeout(()=>sync(session),0);
      });
    }catch{onStatus("unavailable");}
    finally{ready=true;emit();}
  }
  function requireClient(){if(!client||!navigator.onLine)throw Error("Auth unavailable");return client;}
  async function mutate(action){
    if(!user||busy||!navigator.onLine)throw Error("Not available");
    const token=version,id=user.id,db=userData(requireClient(),id);
    busy=true;emit();
    try{
      await action(db);
      if(token!==version||user?.id!==id)return false;
      const [p,rows]=await Promise.all([db.getProfile(),db.getTrips()]);
      if(token!==version||user?.id!==id)return false;
      profile=p;trips=rows;return true;
    }finally{if(token===version){busy=false;emit();}}
  }
  return {state,init,async refresh(){if(!client)return;const {data}=await client.auth.getSession();await sync(data.session);},
    offline(){++version;clear();emit();},
    async signIn(email,password){const {error}=await requireClient().auth.signInWithPassword({email,password});if(error)throw error;},
    async signUp(email,password){const {data,error}=await requireClient().auth.signUp({email,password,options:{emailRedirectTo:location.origin+"/"}});if(error)throw error;return Boolean(data.session);},
    async google(){const {error}=await requireClient().auth.signInWithOAuth({provider:"google",options:{redirectTo:location.origin+"/"}});if(error)throw error;},
    async signOut(){++version;clear();emit();const {error}=await requireClient().auth.signOut({scope:"local"});if(error)throw error;},
    saveProfile:p=>mutate(db=>db.saveProfile(p)),
    add:(kind,id,payload)=>mutate(db=>db.add(kind,id,payload)),
    remove:(kind,id)=>mutate(db=>db.remove(kind,id))
  };
}
