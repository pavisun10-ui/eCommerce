import Header from "./Header";
import Products from "./Products/Products";

const Layout = ({children}) =>{
return <>
<div>
    <Header/>
    <main>{children}</main>
    {/* <Products> </Products> */}
    
</div> 

</>
}

export default Layout;