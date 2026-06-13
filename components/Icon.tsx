import Image from "next/image"
import "@/components/Icon.css"

function Icon() {
  return (
    <div className="icono">
        <Image src="/iconito.svg" alt="Icon" width={24} height={24} />
    </div>
  )
}

export default Icon