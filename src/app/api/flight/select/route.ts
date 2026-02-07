import { NextRequest, NextResponse } from "next/server";
import flightResponse from "@/src/data/flightResponse";
import SelectedFlight from "@/src/models/SelectedFlight";
import { connectDB } from "@/src/lib/db";


export async function POST(req:NextRequest){

  await connectDB();

  const { searchId, flightKey, fareId } = await req.json();

  const sectors = flightResponse.result.sectors;

  let selected:any=null;

  Object.values(sectors).forEach((s:any)=>{
    if(s[flightKey]) selected=s[flightKey];
  });

  if(!selected)
    return NextResponse.json(
      {error:"Flight not found"},
      {status:404}
    );

  const fare = selected.fares.find((f:any)=>f.fareId===fareId);

  const saved = await SelectedFlight.create({
    searchId,
    flightKey,
    fareId,
    fullFlightJson:selected,
    selectedFare:fare
  });

  return NextResponse.json(saved);
}
