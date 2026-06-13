import Image from "next/image"
import "@/components/Imagen.css"

type Props = {
    imagen: string;
}

function Imagen({imagen}:Props) {
  return (
    <div className='imageconteiner'>
      <Image src={imagen} alt="Imagen" width={24} height={24} />
    </div>
  )
}

export default Imagen