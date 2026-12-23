import Image from "next/image";

/**
 * Composição livre e aberta com as três cartas temáticas da taróloga
 * (A Lua, A Estrela e O Sol) respirando diretamente sobre o espaço lavanda.
 */
export function HeroCardFan() {
  return (
    <div
      aria-label="Cartas temáticas da taróloga: A Lua, A Estrela e O Sol"
      className="relative mx-auto flex w-full max-w-2xl items-end justify-center overflow-x-clip px-4 pt-6 pb-4"
    >
      {/* Linha celeste fina atravessando o fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-1/2 h-px bg-brand-muted/25"
      />

      {/* Carta esquerda — A Lua */}
      <div className="relative z-10 -mr-5 w-[104px] -rotate-10 sm:-mr-8 sm:w-[152px] md:w-[168px]">
        <div className="animate-float-delayed">
          <Image
            src="/theme/moon-card.png"
            alt="Carta temática XVIII — A Lua"
            width={363}
            height={556}
            priority
            className="h-auto w-full object-contain transition-transform duration-500 hover:-translate-y-2"
          />
        </div>
      </div>

      {/* Carta central — A Estrela */}
      <div className="relative z-20 -translate-y-3 w-[118px] sm:-translate-y-4 sm:w-[170px] md:w-[188px]">
        <div className="animate-float-slow">
          <Image
            src="/theme/star-card.png"
            alt="Carta temática XVII — A Estrela"
            width={356}
            height={552}
            priority
            className="h-auto w-full object-contain transition-transform duration-500 hover:-translate-y-2"
          />
        </div>
      </div>

      {/* Carta direita — O Sol */}
      <div className="relative z-10 -ml-5 w-[104px] rotate-10 sm:-ml-8 sm:w-[152px] md:w-[168px]">
        <div className="animate-float-delayed">
          <Image
            src="/theme/sun-card.png"
            alt="Carta temática XIX — O Sol"
            width={354}
            height={556}
            priority
            className="h-auto w-full object-contain transition-transform duration-500 hover:-translate-y-2"
          />
        </div>
      </div>
    </div>
  );
}
