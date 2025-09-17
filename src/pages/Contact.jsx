import { Form, redirect } from "react-router-dom"

export const contactData = async ({request})=>{
    try{
       const response = await request.formData();
       console.log(response);
       const data = Object.fromEntries(response);
       console.log(data);
       
       await new Promise((resolve)=>setTimeout(resolve,500));

       return redirect(`/feedback?name=${encodeURIComponent(data.username)}`);

    }catch(error){
        console.log(error.message);
        return null;
    }
};

export const Contact =()=>{
    return (
        <>
        <section className="section-contact">
            <div className="container">
                <h2 className="section-common--heading"> Contact Us </h2>
                <p className="section-common--subheading">
                    Get in touch with us. We are always here to help you.
                </p>
            </div>

            
                <div className="contact-content">
                    <Form method="POST" action="/contact">
                        <div className="mb-3">
                            <div>
                                <label htmlFor="username">Full Name</label>
                                <input 
                                    type="text" 
                                    name="username" 
                                    id="username"
                                    required
                                    autoComplete="off"
                                    placeholder="Enter Your Full Name" 
                                />
                            </div>

                             <div>
                                <label htmlFor="email">Email Address</label>
                                <input 
                                    type="email" 
                                    name="email" 
                                    id="email"
                                    required
                                    autoComplete="off"
                                    placeholder="Enter Your Email" 
                                />
                            </div>
                        </div>

                        <div className="mb-3">
                                <label htmlFor="message">Message</label>
                                <textarea
                                    name="message" 
                                    id="message"
                                    cols="30"
                                    rows="10"
                                    placeholder="We are always here to help you." 
                                />
                        </div>

                        <div className="mt-3">
                            <button type="submit" className="btn-contact btn">
                                Send Message
                            </button>
                        </div>
                    </Form>
                </div>
        </section>
        </>
    )
}