const SUPABASE_URL = "PASTE_PROJECT_URL";
const SUPABASE_KEY = "PASTE_ANON_PUBLIC_KEY";
const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
const store = db.storage.from("renders");
const url = p => store.getPublicUrl(p).data.publicUrl;
async function listRenders(){
  const {data,error} = await store.list("full",{limit:1000,sortBy:{column:"name",order:"desc"}});
  if(error) throw error;
  return data.filter(f=>f.name.endsWith(".jpg")).map(f=>f.name);
}
