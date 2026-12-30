export type Portal = "client" | "partner";
export type Scope = { organizationId: string; ventureId: string; relationshipId: string; portal: Portal };
export type Deck = Scope & { id: string; version: number; title: string; approved: boolean; evidence: {source:string; date:string}[] };
export type Principal = { subject: string; scopes: Scope[] };
export function canRead(principal: Principal, deck: Deck): boolean {
 return Boolean(principal.subject && deck.approved && deck.id && deck.organizationId && deck.ventureId && deck.relationshipId && principal.scopes.some(s=>s.portal===deck.portal && s.organizationId===deck.organizationId && s.ventureId===deck.ventureId && s.relationshipId===deck.relationshipId));
}
export const templates = {
 client:["introduction","proposal","demo","roi","onboarding","performance","renewal","delivery"],
 partner:["introduction","proposal","demo","roi","onboarding","performance","renewal","opportunity","revenue-sharing","licensing","loi","white-label","joint-venture","commission"]
} as const;
export function draftDeck(scope: Scope, id: string, title: string): Deck {
 if (![scope.organizationId,scope.ventureId,scope.relationshipId,id,title].every(x=>typeof x==="string" && x.trim().length>0) || !["client","partner"].includes(scope.portal)) throw new Error("Invalid deck scope");
 return {...scope,id,title,version:1,approved:false,evidence:[]};
}
