import "@/components/Card.css"
import Icon from "@/components/Icon"
import Imagen from "@/components/Imagen"
import Info from "@/components/Info"

type Props = {
    imagen: string;
    subtitulo: string;
}

function Card({ imagen, subtitulo }: Props) {
  return (
    <div className="conteiner">
        <div className="left">
            <Imagen imagen={imagen} />
            <Info subtitulo={subtitulo} />
        </div>
        <div className="right">
            <Icon/>
        </div>
    </div>
  )
}

export default Card