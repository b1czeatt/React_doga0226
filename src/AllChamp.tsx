import { useEffect, useState } from "react";
import type { Champ } from "./types/Champ";
import apiClient, { baseURL } from "./api/apiClient";
import { toast } from "react-toastify";
import  { Button, Card, Carousel, Col, Container, Row } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const AllChamp = () => {
    const navigate = useNavigate();
  const [champs, setChamps] = useState<Array<Champ>>([]);
  useEffect(() => {
    apiClient
      .get("/champions")
      .then((res) => setChamps(res.data))
      .catch(() => toast.error("Sikertelen betöltés!"));
  }, []);

  const generateItem = (url:string)=>{
    return(
        <Carousel.Item>
            <img src={`${baseURL}/images/${url}`}/>
        </Carousel.Item>
    )
  }
  const generateCard = (c:Champ)=>{
    return(
    <Col>
        <Card>
            <Carousel>
                {c.images.map((i)=>generateItem(i))}
            </Carousel>
            <Card.Body>
                <Card.Title>{c.name}</Card.Title>
                <Card.Text>{c.description}</Card.Text>
            </Card.Body>
        </Card>
    </Col>)
  }
  return (
    <Container>
        <Button onClick={()=>navigate('/add')}>Új hozzáadása</Button>
         <Row>
        {champs.map((i)=>generateCard(i))}
    </Row>
    </Container>
  );
};
export default AllChamp;
