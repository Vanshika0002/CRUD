
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { GetData, updateData, DeleteData } from "../Redux/slice/Crud";
import { useNavigate } from "react-router-dom";
import "./Formdata.css";

function Formdata() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { data } = useSelector((state) => state.posts);

    const [editId, setEditId] = useState(null);
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [showModal, setShowModal] = useState(false);

    // 🔹 Search states
    const [searchValue, setSearchValue] = useState("");
    const [searchResult, setSearchResult] = useState(null);
    const [showSearchModal, setShowSearchModal] = useState(false);

    useEffect(() => {
        dispatch(GetData());
    }, [dispatch]);

    const handleEdit = (post) => {
        setEditId(post.id);
        setFirstName(post.name);
        setLastName(post.lastname);
        setEmail(post.email);
        setShowModal(true);
    };

    const handleUpdate = (e) => {
        e.preventDefault();
        dispatch(
            updateData({
                id: editId,
                updateData: { name: firstName, lastname: lastName, email },
            })
        );
        setShowModal(false);
    };

    const handleSearch = (e) => {
        e.preventDefault();
        const result = data.find(
            (item) => item.name.toLowerCase() === searchValue.toLowerCase()
        );
        if (result) {
            setSearchResult(result);
            setShowSearchModal(true);
        } else {
            alert("No matching name found!");
        }
    };

    return (
        <>
            <nav>
                <h1>CRUD</h1>
                <div style={{ display: "flex", marginRight: "20px"}}>
                    <input
                        placeholder="Search name"
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}    
                        className="form-control"
                        style={{ width: "250px" }}
                    />
                    <button type="submit" className="search"  onClick={handleSearch}>
                        Search
                    </button>
                </div>
            </nav>

            <div style={{ textAlign: "center", margin: "20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <h1 style={{ color: "rgb(24, 24, 87)" }}>All Data</h1>
                    <button onClick={() => navigate("/")} className="create">
                        Create
                    </button>
                </div>

                <table
                    style={{
                        margin: "20px auto",
                        borderCollapse: "collapse",
                        width: "80%",
                    }}
                >
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>NAME</th>
                            <th>LAST</th>
                            <th>EMAIL</th>
                            <th>ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((post, index) => (
                            <tr key={post.id}>
                                <td>{index + 1}</td>
                                <td>{post.name}</td>
                                <td>{post.lastname}</td>
                                <td>{post.email}</td>
                                <td>
                                    <button onClick={() => handleEdit(post)} className="edit">Edit</button>
                                    <button onClick={() => dispatch(DeleteData(post.id))} className="delete">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

           
                {showModal && (
                    <div className="modal show fade" style={{ display: "block", background: "rgba(0,0,0,0.5)" }}>
                        <div className="modal-dialog">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title">Edit Data</h5>
                                    <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                                </div>
                                <div className="modal-body">
                                    <form onSubmit={handleUpdate}>
                                        <div className="mb-3">
                                            <label className="form-label">First Name</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={firstName}
                                                onChange={(e) => setFirstName(e.target.value)}
                                            />
                                        </div>
                                        <div className="mb-3">
                                            <label className="form-label">Last Name</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={lastName}
                                                onChange={(e) => setLastName(e.target.value)}
                                            />
                                        </div>
                                        <div className="mb-3">
                                            <label className="form-label">Email</label>
                                            <input
                                                type="email"
                                                className="form-control"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                            />
                                        </div>
                                        <button type="submit" className="btn btn-primary" style={{ width: "150px" }}>
                                            Save
                                        </button>
                                        <button
                                            style={{ width: "150px" }}
                                            type="button"
                                            className="btn btn-secondary ms-2"
                                            onClick={() => setShowModal(false)}
                                        >
                                            Cancel
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {showSearchModal && searchResult && (
                    <div className="modal show fade" style={{ display: "block", background: "rgba(0,0,0,0.5)" }}>
                        <div className="modal-dialog">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title">Search Result</h5>
                                    <button type="button" className="btn-close" onClick={() => setShowSearchModal(false)}></button>
                                </div>
                                <div className="modal-body">
                                    <p><strong>Name:</strong> {searchResult.name}</p>
                                    <p><strong>Last Name:</strong> {searchResult.lastname}</p>
                                    <p><strong>Email:</strong> {searchResult.email}</p>
                                </div>
                    
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}

export default Formdata;
