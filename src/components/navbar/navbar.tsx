import { NavLink, Route, Routes } from "react-router-dom";
import SignUpPage from "../signup/signup";

function Navbar() {
    return (
        <div>
            <nav>
                <NavLink to='/'>Home</NavLink>
                <NavLink to='/movies'>Movies</NavLink>
                <NavLink to='/signup-signin/sign-up'>SignUp / SignIn</NavLink>
            </nav>

            <Routes>
                <Route path="/" element={<div>Hello Home</div>} />
                <Route path="/movies" element={<div>Hello Movies</div>} />
                <Route path="/signup-signin/*" element={<SignUpPage />} />
            </Routes>
        </div>
    )
}

export default Navbar;