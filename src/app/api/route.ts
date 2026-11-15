
//support with HTTP 

import { NextResponse } from "next/server"

export function GET(req:NextResponse){
    const cookies = req.cookies.get ('kNa');
    const person = {
        "name": "nona",
        "age":12,
        "dob": "08-11-2020"
    }
    return NextResponse.json(person)
}