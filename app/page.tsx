import Card from "@/components/Card";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div className="banner">
        <h1>Exercícios</h1>
        <span>4</span>
      </div>
      <Card imagen="/imagen1.svg" subtitulo="Puxada frontal" />
      <Card imagen="/imagen2.svg" subtitulo="Remada curvada" />
      <Card imagen="/imagen3.svg" subtitulo="Remada unilateral" />
      <Card imagen="/imagen4.svg" subtitulo="Levantamento terra" />
    </div>
  );
}
