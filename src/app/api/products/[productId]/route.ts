import { NextRequest, NextResponse } from "next/server";


export async function GET(req: NextRequest,{
    params
}:{
    params: Promise<{productId: number | string}>
}){

    const {productId} = await params;
    console.log(`===> productId ` , productId)

    const response = await fetch(`${process.env.DUMMY_BASE_URL}/products/${productId}`);
    const product = await response.json();
    console.log(`===> Product: `, product)
    return NextResponse.json(product);
}