import "@/components/Info.css"

type Props = {
  subtitulo: string
}

function Info({ subtitulo }: Props) {
  return (
    <div className='info'>
        <h2 className="subtitle">{subtitulo}</h2>
        <p className="description">3 séries x 12 repetições</p>
    </div>
  )
}

export default Info