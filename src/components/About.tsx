import { placeholders } from '../data/site'
import { KTitle } from './KTitle'

export function About() {
  return (
    <section id="sobre-mi" className="claro bg-crema text-ciruela">
      <div className="mx-auto box-border flex max-w-[1320px] flex-wrap items-center gap-x-[72px] gap-y-12 px-[clamp(16px,4vw,56px)] py-[clamp(56px,8vw,104px)]">
        <div className="box-border aspect-square max-w-[480px] flex-[1_1_340px] rounded-[22px] border border-linea-clara bg-rosado p-[18px]">
          <span className="text-[13px] tracking-[0.06em] text-suave-ink uppercase">{placeholders.aboutPhoto}</span>
        </div>
        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-[22px]">
          <KTitle className="m-0 font-display text-[clamp(28px,3.6vw,36px)] leading-[1.1] font-normal">Hola, soy Paz.</KTitle>
          <p className="m-0 max-w-[560px] text-[19px]">{placeholders.bio}</p>
          <p className="m-0 font-display text-[clamp(20px,2.6vw,28px)] leading-[1.2] italic">Todavía estás a tiempo.</p>
        </div>
      </div>
    </section>
  )
}
