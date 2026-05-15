import HomePage from "./Pages/HomePage";
import SearchForm from "./Pages/SearchForm";
import ProductCanvas from "./Pages/productCanvas";
import SideNavigationBar from "./SideNavigationBar";
import AddProduct from "./AddProduct";
import ProductProfile from "./Pages/ProductProfile";


import {
    BrowserRouter,
    Routes,
    Route,
} from "react-router-dom";

const routes = [
    {path: "/",title: "Home",element: <HomePage />},
    {path: "/Search",title: "Search Products",element: <SearchForm />},
    {path: "/ProductCanvas",title: "All Products",element: <ProductCanvas />},
    {path: "/AddProduct", title: "Add Product", element: <AddProduct/>},
    {path: "/ProductProfile", title: "Profile", element: <ProductProfile/>}
    ];

const App = () => {
    return (
        <BrowserRouter>
            {/* <SideNavigationBar>

                <Routes>
                    <Route
                        path="/"
                        element={<HomePage />}
                    />

                    <Route
                        path="/Search"
                        element={<SearchForm />}
                    />

                    <Route
                        path="/ProductCanvas"
                        element={<ProductCanvas />}
                    />

                </Routes>

            </SideNavigationBar> */}
            <SideNavigationBar routes={routes}>
              <Routes>
                  {routes.map(({ path, element }) => (
                      <Route
                          key={path}
                          path={path}
                          element={element}
                      />
                  ))}
              </Routes>
            </SideNavigationBar>
        </BrowserRouter>
    );
};

export default App;