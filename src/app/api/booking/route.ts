import { NextRequest, NextResponse } from "next/server";
import SelectedFlight from "@/src/models/SelectedFlight";
import Booking from "@/src/models/Booking";
import { connectDB } from "@/src/lib/db";

export async function POST(req:NextRequest){

  await connectDB();

  const { searchId, traveller } = await req.json();

  const selected = await SelectedFlight.findOne({searchId});

  if(!selected)
    return NextResponse.json(
      {error:"No flight selected"},
      {status:404}
    );

  const bookingId = "BK-"+Date.now();

  const lockedPrice =
    Number(selected.selectedFare?.price?.pricePerAdult||0);

  const booking = await Booking.create({
    bookingId,
    searchId,
    traveller,
    lockedPrice,
    flight:selected.fullFlightJson
  });

  return NextResponse.json(booking);
}
