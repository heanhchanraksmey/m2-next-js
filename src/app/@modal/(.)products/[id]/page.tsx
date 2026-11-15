import ProductDetailUseSWRComponent from "@/components/products/detail/ProductDetailUseSWRComponent";
import{ Dialog, DialogContent, }from "@/components/ui/dialog"

export default async function ModalProducts({
    params 
}:{
    params: Promise<{id:number}>
}) {
    const {id} = await params;
    return(
        <Dialog open >
            <DialogContent>
                <ProductDetailUseSWRComponent productId={id}/>
            </DialogContent>
        </Dialog>
    )
}