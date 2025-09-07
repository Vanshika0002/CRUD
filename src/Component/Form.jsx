import "./Form.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { AddPost } from "../Redux/slice/Crud";

function Form() {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [name, setname] = useState("");
    const [lastname, setLastname] = useState("");
    const [email, setemail] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(AddPost({ name, lastname, email }))


        setname("");
        setLastname("");
        setemail("");
        navigate("/formdata");
    };

    return (
        <>
            <div className="form-div">
                <form onSubmit={handleSubmit}>
                    <h1>Add Data</h1>
                    <input
                        type="text"
                        placeholder="Firstname.."
                        value={name}
                        onChange={(e) => setname(e.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Lastname.."
                        value={lastname}
                        onChange={(e) => setLastname(e.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Emailname.."
                        value={email}
                        onChange={(e) => setemail(e.target.value)}
                    />
                    <button type="btn" className="btn-submit">SUBMIT</button>
                </form>
            </div>
           

        </>
    )
}
export default Form;