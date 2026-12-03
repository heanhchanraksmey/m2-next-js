
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request:NextRequest){
    //logic of register to server
  try{
     const loginData = await request.json();
     console.log(`Register Data:`, loginData);

     const response = await fetch(`${process.env.ISHOP_BASE_URL}/auth/login`,
        {
            method: "POST",
            headers:{
                "Content-Type": "application/json",
            },
            body: JSON.stringify(loginData),
        },
     );
     const responseData =await response.json();

     const cookieData = cookies()
     const cookiesName = 'refresh_ishop_token';
     const cookiesValue = responseData?.refreshToken;
     (await cookieData).set(cookiesName, cookiesValue)

     return NextResponse.json(responseData);
  }catch(error){
    console.log(error);
  }
  
}