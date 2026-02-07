import { NextRequest, NextResponse } from "next/server";
import Search from "@/src/models/Search";
import flightResponse from "@/src/data/flightResponse";
import { connectDB } from "@/src/lib/db";


export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body = await req.json();
    const { source, destination, departureDate, passengers = 1 } = body;

    const searchId = `SRCH-${Date.now()}`;

    const sectors = flightResponse.result.sectors;
    const airlineMap = flightResponse.result.metaData.airlineDetail;

    const journeys: any[] = [];
    Object.values(sectors).forEach((s: any) => {
      journeys.push(...Object.values(s));
    });

    const flights = journeys
      .filter((j: any) => {
        const first = j.flights[0];
        const last = j.flights[j.flights.length - 1];

        const src = first.departureAirport.code;
        const dst = last.arrivalAirport.code;
        const dep = first.departureAirport.time.slice(0, 10);

        if (source && src !== source) return false;
        if (destination && dst !== destination) return false;
        if (departureDate && dep !== departureDate) return false;

        return true;
      })
      .map((j: any) => {
        const first = j.flights[0];
        const last = j.flights[j.flights.length - 1];

        const base = Number(j.fares?.[0]?.price?.pricePerAdult || 0);

        return {
          flightKey: j.flUnqiueId,
          fareId: j.fares?.[0]?.fareId,
          airline: airlineMap[first.airlineCode]?.name,
          flightNumber: first.fltNo,
          departureTime: first.departureAirport.time,
          arrivalTime: last.arrivalAirport.time,
          pricePerPassenger: base,
          totalPrice: base * passengers
        };
      });

    // ✅ SAVE TO MONGODB
    await Search.create({
      searchId,
      payload: body,
      results: flights
    });

    return NextResponse.json({ searchId, flights });

  } catch (err: any) {
    return NextResponse.json(
      { error: err.message },
      { status: 500 }
    );
  }
}


// export async function POST(req: NextRequest) {

//   await connectDB();

//   const body = await req.json();

//   const { source, destination, departureDate, passengers=1 } = body;

//   const searchId = `SRCH-${Date.now()}`;

//   const sectors = flightResponse.result.sectors;
//   const airlineMap = flightResponse.result.metaData.airlineDetail;

//   let journeys:any[] = [];
//   Object.values(sectors).forEach((s:any)=>{
//     journeys.push(...Object.values(s));
//   });

//   const flights = journeys
//     .filter((j:any)=>{
//       const first = j.flights[0];
//       const last = j.flights[j.flights.length-1];

//       const src = first.departureAirport.code;
//       const dst = last.arrivalAirport.code;
//       const dep = first.departureAirport.time.slice(0,10);

//       if(source && src!==source) return false;
//       if(destination && dst!==destination) return false;
//       if(departureDate && dep!==departureDate) return false;

//       return true;
//     })
//     .map((j:any)=>{

//       const first = j.flights[0];
//       const last = j.flights[j.flights.length-1];

//       const base = Number(j.fares?.[0]?.price?.pricePerAdult||0);
//       const total = base*passengers;

//       return {
//         searchId,
//         flightKey: j.flUnqiueId,
//         fareId: j.fares?.[0]?.fareId,

//         airline: airlineMap[first.airlineCode]?.name,
//         flightNumber: first.fltNo,

//         departureTime: first.departureAirport.time,
//         arrivalTime: last.arrivalAirport.time,

//         pricePerPassenger: base,
//         totalPrice: total
//       }
//     });

//   return NextResponse.json({ searchId, flights });
// }
