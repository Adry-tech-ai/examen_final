import Image from "next/image"
import "@/components/Imagen.css"

type Props = {
    imagen: string;
}

function Imagen({imagen}:Props) {
  return (
    <div className='imageconteiner'>
      <Image src={imagen} alt="Imagen" width={67} height={67} />
    </div>
  )
}

export default Imagen