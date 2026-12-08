import { Link, Routes, Route } from "react-router-dom";

function SignUp() {

    return (
        <div className="pt-5">
            <label htmlFor="">Username *</label>
            <input type="text" name="username" id="username" required />
            <label htmlFor="">Password *</label>
            <input type="password" name="password" id="password" required />
            <label htmlFor="">Confirm Password *</label>
            <input type="password" name="confirmPassword" id="confirm-password" required />
        </div>
    )
}

function SignIn() {

    return (
        <div className="pt-5">
            <label htmlFor="">Username *</label>
            <input type="text" name="username" id="username" required />
            <label htmlFor="">Password *</label>
            <input type="password" name="password" id="password" required />
        </div>
    )
}

function SignUpPage() {

    return (
        <div className="flex justify-center h-[100vh] items-center">
            <div className="border w-xl h-100 p-5">
                <nav className="flex justify-around">
                    <Link to="/">Sign Up</Link>
                    <Link to={"/sign-in"}>Sing In</Link>
                </nav>
                <Routes>
                    <Route path="/" element={<SignUp />} />
                    <Route path="/sign-in" element={<SignIn />} />
                </Routes>
            </div>
        </div>
    )
}

export default SignUpPage;