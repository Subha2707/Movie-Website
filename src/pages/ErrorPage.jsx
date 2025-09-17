import { useNavigate, useRouteError } from "react-router-dom";

export const ErrorPage =()=>{

    const error = useRouteError();
    const navigate = useNavigate();

    const handleGoBack=()=>{
       if(window.history.state && window.history.state.idx>0){
         navigate(-1);
       }
       else{
        navigate("/");
       }
    }

    
    if(error.status === 404){
        return(
            <section className="error-section">
                <div id="error-text">
                    <figure>
                        <img src="https://media.tenor.com/U2fVhJHF1bAAAAAj/error.gif" 
                        alt="404 Error Page" 
                        />
                    </figure>
                    <div className="text-center">
                        <p className="p-a">
                            The page you were looking for could not be found
                        </p>
                        <p className="p-b">
                            ....Back to previoius page
                        </p>
                    </div>
                </div>
                {/* <NavLink to="/" className="btn">Go Back to Home </NavLink> */}
                <button className="btn" onClick={handleGoBack}>Go Back</button>
            </section>
        )
    }
    return <h1>The page you were looking for could not be found</h1>
};
