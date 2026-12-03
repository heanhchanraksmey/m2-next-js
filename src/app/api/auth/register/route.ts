import { NextRequest, NextResponse } from "next/server";

export async function POST(request:NextRequest){
    //logic of register to server
  try{
     const registerData = await request.json();
     console.log(`Register Data:`, registerData);

     const response = await fetch(`${process.env.ISHOP_BASE_URL}/users/user-signup?emailVerified=true`,
        {
            method: "POST",
            headers:{
                "Content-Type": "application/json",
            },
            body: JSON.stringify(registerData),
        },
     );
     const responseData =await response.json();
     console.log(`ResponseData`)
     if(response.ok){
      return NextResponse.redirect('/login');
     }
     return NextResponse.json(responseData);
  }catch(error){
    console.log(error);
  }
  
}