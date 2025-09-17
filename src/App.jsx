import { createBrowserRouter,  RouterProvider, useNavigation } from "react-router-dom";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Movie } from "./pages/Movie";
import { Contact, contactData } from "./pages/Contact";
import Applayout from "./components/layout/Applayout";
import "./App.css";
import { ErrorPage } from "./pages/ErrorPage";
import { GetAPIData} from "./components/api/GetAPIData";
import { MovieDetails } from "./components/UI/MovieDetails";
import { getMovieDetails } from "./components/api/GetMovieDetails";
import { Feedback } from "./pages/Feedback";

const App=()=>{
  
  const router = createBrowserRouter([

    {
      path:"/",
      element:<Applayout/>,
      errorElement:<ErrorPage/>,
      children:[
        {
          path:"/",
          element:<Home/>
        },
        {
          path:"/about",
          element:<About/>
        },
        {
          path:"/movie",
          element:<Movie/>,
          loader: GetAPIData,
        },
        {
          path:"/movie/:movieID",
          element:<MovieDetails/>,
          loader: getMovieDetails,
        },
        {
          path:"/contact",
          element:<Contact/>,
          action: contactData,
        },
        {
          path:"/feedback",
          element:<Feedback/>,
        }
      ]
    },
    
  ]);
  return <RouterProvider router={router}/>
}

export default App;

// const router= createBrowserRouter(
//     createRoutesFromElements(
//       <Route>
//         <Route path="/" element={<Home/>} />
//         <Route path="/about" element={<About/>} />
//         <Route path="/movie" element={<Movie/>} />
//         <Route path="/contact" element={<Contact/>} />
//       </Route>
//     )
//   )