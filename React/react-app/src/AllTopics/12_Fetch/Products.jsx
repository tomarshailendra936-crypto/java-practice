import React from 'react'

const Products = () => {
    async function Products() {
        try{
             let prod  = await fetch("site");
             let data =  await prod.json();
             console.log();
             
        }
        catch{

        }
    }
  return (
    <div>Products</div>
  )
}

export default Products