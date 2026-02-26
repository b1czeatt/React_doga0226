import { useState } from "react";
import type { Champ } from "./types/Champ";
import apiClient from "./api/apiClient";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import * as Sentry from "@sentry/react";
import { Button } from "react-bootstrap";
const AddChamp = () => {
  const navigate = useNavigate();
  const [champ, setChamp] = useState<Champ>({
    name: "",
    role: "",
    lane: "",
    difficulty: 0,
    blue_essence: 0,
    damage_type: "",
    images: [],
    description: "",
  });

  const submit = () => {
    apiClient.post("/champions", champ).then(() => {
      toast.success("Sikeres mentés");
      navigate("/");
    }).catch((err)=> {toast.error('Sikertelen mentés');Sentry.captureException(err)});
  };
  return (
    <>
    <h1>Hozzáadás</h1>
    <form>
        <label>Név</label>
        <input type="text" onChange={(e)=>setChamp({...champ, name: e.target.value})}/>
        <br />
         <label>Role</label>
        <input type="text" onChange={(e)=>setChamp({...champ, role: e.target.value})}/>
        <br />
         <label>Lane</label>
        <input type="text" onChange={(e)=>setChamp({...champ, lane: e.target.value})}/>
        <br />
         <label>Nehézség</label>
        <input type="number" onChange={(e)=>setChamp({...champ, difficulty: Number(e.target.value)})}/>
        <br />
        <label>Blue essence</label>
        <input type="number" onChange={(e)=>setChamp({...champ, blue_essence: Number(e.target.value)})}/>
        <br />
        <label>Damage type</label>
        <input type="text" onChange={(e)=>setChamp({...champ, damage_type: e.target.value})}/>
        <br />
        <label>Images</label>
        <input type="text" onChange={(e)=>setChamp({...champ, images: [e.target.value]})}/>
        <br />
        <Button onClick={submit}>Hozzáadás</Button>
    </form>
    </>
  );
};
export default AddChamp;
