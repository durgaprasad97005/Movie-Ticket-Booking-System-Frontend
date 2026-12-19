import { NavLink, Routes, Route } from "react-router-dom";

interface NavItemProps {
    isActive: boolean;
}

const navLinkStyles = ({isActive}: NavItemProps) => ({
    color: isActive ? "blue" : "black", 
    borderBottom: isActive ? "1px solid black" : "none", 
    fontWeight: isActive ? "bold" : "normal", 
    // backgroundColor: isActive ? "blue" : "white",
});

const submitSignUp = () => {
    // call the api to create the user
}

const submitSignIn = () => {
    // call the api to ligin user
}

// Sign up page
function SignUp() {

    return (
        <div className="pt-5 flex flex-col">
            <label htmlFor="">Username *</label>
            <input className="border" type="text" name="username" id="username" required />
            <label htmlFor="">Password *</label>
            <input className="border" type="password" name="password" id="password" required />
            <label htmlFor="">Confirm Password *</label>
            <input className="border" type="password" name="confirmPassword" id="confirm-password" required />
            <br />
            <input onClick={submitSignUp} className="bg-blue-500 text-white font-bold" type="submit" value="Submit" />
        </div>
    )
}

// Sign in page
function SignIn() {

    return (
        <div className="pt-5 flex flex-col">
            <label htmlFor="">Username *</label>
            <input className="border" type="text" name="username" id="username" required />
            <label htmlFor="">Password *</label>
            <input className="border" type="password" name="password" id="password" required />
            <br />
            <input onClick={submitSignIn} className="bg-blue-500 text-white font-bold" type="submit" value="Submit" />
        </div>
    )
}

function SignUpPage() {

    return (
        <div className="flex justify-center h-[100vh] items-center">
            <div className="border w-xl h-100 p-5">
                <nav className="flex justify-around">
                    <div>
                        <NavLink to="/signup-signin/sign-up" style={navLinkStyles}>Sign Up</NavLink>
                    </div>
                    <div>
                        <NavLink to="/signup-signin/sign-in" style={navLinkStyles}>Sing In</NavLink>
                    </div>                    
                </nav>
                <Routes>
                    <Route path="sign-up" element={<SignUp />} />
                    <Route path="sign-in" element={<SignIn />} />
                </Routes>
            </div>
        </div>
    )
}

export default SignUpPage;