import {NextResponse} from "next/server";
import {templates} from "@/lib/pitchdesk/portal";
export function GET(){return NextResponse.json({version:1,mode:"synthetic-only",templates,privateDeckAccess:false,externalActions:false});}
