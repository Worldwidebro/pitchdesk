import {test} from "node:test";
import assert from "node:assert/strict";
import {canRead,draftDeck,templates} from "../lib/pitchdesk/portal";
const scope={organizationId:"synthetic-org",ventureId:"synthetic-venture",relationshipId:"synthetic-client",portal:"client" as const};
const draft=draftDeck(scope,"synthetic-deck","Example");
const principal={subject:"synthetic-user",scopes:[scope]};
test("deny unapproved and permit matching approved scope",()=>{assert.equal(canRead(principal,draft),false);assert.equal(canRead(principal,{...draft,approved:true}),true);});
test("deny cross-tenant, venture, relationship and portal",()=>{for(const patch of [{organizationId:"other"},{ventureId:"other"},{relationshipId:"other"},{portal:"partner" as const}])assert.equal(canRead(principal,{...draft,...patch,approved:true}),false);});
test("templates and required identity",()=>{assert.ok(templates.partner.includes("loi"));assert.ok(templates.client.includes("delivery"));assert.throws(()=>draftDeck({...scope,organizationId:""},"id","title"));});
