import { useState } from "react";

export default function Home() {

    const [name, setName] = useState("");

    const [chats, setChats] = useState([])

    const sendMessage = () => {
        let msg = {
            id: new Date().getMilliseconds,
            name: name,
            message: name
        }

        setChats((prev)=>[...prev, msg]);
    }

    return (<>
        <div className="container mt-5">
            <div className="row">
                <div className="col-md-12">
                    <h1>Home</h1>

                    {
                    chats.map((user)=> (
                        <div key={user.id}>
                            <strong>{user.name}</strong><br/>
                            <p>{user.message}</p>
                        </div>
                    ))
                    }


                    <input type="text" className="form-control" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} />
                    <button className="btn btn-primary" onClick={sendMessage}>
                        Send
                    </button>
                </div>
            </div>
        </div>
    </>)
}