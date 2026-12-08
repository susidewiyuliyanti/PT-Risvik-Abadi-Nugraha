import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

type SiteContent = Record<string,string>;
const SiteContentContext = createContext<SiteContent>({});
const CONTENT_API = 'https://ran-admin.pages.dev/api/site-content';

export function SiteContentProvider({children}:{children:ReactNode}) {
  const [content,setContent] = useState<SiteContent>({});
  useEffect(()=>{
    let alive=true;
    fetch(CONTENT_API,{headers:{Accept:'application/json'},cache:'no-store'})
      .then(response=>response.ok?response.json():Promise.reject(new Error('CMS unavailable')))
      .then(data=>{if(alive&&data?.content&&typeof data.content==='object')setContent(data.content as SiteContent);})
      .catch(()=>{});
    return ()=>{alive=false;};
  },[]);
  return <SiteContentContext.Provider value={content}>{children}</SiteContentContext.Provider>;
}

export function useSiteContent() {
  return useContext(SiteContentContext);
}
