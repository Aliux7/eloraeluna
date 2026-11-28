"use client";
import Image from "next/image";
import { WordsPullUp } from "@/components/animation/word-pull-up";
import { FadeSlide } from "@/components/animation/fade-slide";
import eluna_gold from "@/app/assets/eluna_gold.svg";
import elora_gold from "@/app/assets/elora_gold.svg";
import eluna from "@/app/assets/the-design/eluna.svg";
import elora from "@/app/assets/the-design/elora.svg";
import { useState } from "react";
import ImagePopup from "@/components/ui/image-popup";
import {
  elunaStructure,
  type StructureNode,
  type Unit,
} from "@/constants/eluna-structure";

const getOrdinalSuffix = (n: number) => {
  const lastTwo = n % 100;
  if (lastTwo >= 11 && lastTwo <= 13) return "th";
  switch (n % 10) {
    case 1:
      return "st";
    case 2:
      return "nd";
    case 3:
      return "rd";
    default:
      return "th";
  }
};

const renderFloorHeader = (label: string) => {
  const rangeMatch = label.match(/^(\d+)\s*-\s*(\d+)$/);
  if (rangeMatch) {
    const start = Number(rangeMatch[1]);
    const end = Number(rangeMatch[2]);
    return (
      <>
        {start}
        <sup>{getOrdinalSuffix(start)}</sup> - {end}
        <sup>{getOrdinalSuffix(end)}</sup> Floor
      </>
    );
  }
  return <>{label} Floor</>;
};

const MapSection = () => {
  const structureChildren = (elunaStructure.children as StructureNode[]).filter(
    (node) => !node.hidden,
  );
  const [elunaElora, setElunaElora] = useState(true);
  const [selectedChild, setSelectedChild] = useState<StructureNode>(
    structureChildren[structureChildren.length - 1],
  );
  const [activeUnit, setActiveUnit] = useState(
    (selectedChild.children as Unit[])[0],
  );
  // The selected floor's accordion opens automatically; others can be toggled freely.
  const [openFloorId, setOpenFloorId] = useState<string | null>(
    selectedChild.id,
  );

  const selectFloor = (node: StructureNode) => {
    setSelectedChild(node);
    setActiveUnit((node.children as Unit[])[0]);
    setOpenFloorId(node.id);
  };

  const selectUnit = (node: StructureNode, unit: Unit) => {
    setSelectedChild(node);
    setActiveUnit(unit);
  };

  return (
    <section
      id="design-section"
      className="relative bg-[#464948] min-h-screen px-5 sm:px-10 xl:px-48 py-32"
    >
      <div className="relative z-10 flex flex-col justify-between items-start gap-2 sm:gap-4">
        <WordsPullUp
          text="WHERE TRANQUILITY MEETS"
          className="hidden sm:block text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extralight text-[#F3F0E8] tracking-widest"
        />
        <WordsPullUp
          text="CONTEMPORARY GLAMOUR"
          className="hidden sm:block text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium 2xl:font-normal text-[#F3F0E8] tracking-widest ml-0 lg:ml-20 mb-6 sm:mb-10"
        />
        <WordsPullUp
          text="WHERE TRANQUILITY"
          className="sm:hidden text-3xl sm:text-5xl lg:text-6xl font-extralight text-[#F3F0E8] tracking-widest"
        />
        <div className="flex justify-start items-center gap-3">
          <WordsPullUp
            text="MEETS"
            className="sm:hidden text-3xl sm:text-5xl lg:text-6xl font-extralight text-[#F3F0E8] tracking-widest"
          />
          <WordsPullUp
            text="CONTEMPORARY"
            className="sm:hidden text-3xl md:text-5xl lg:text-6xl font-medium 2xl:font-normal text-[#F3F0E8] tracking-widest"
          />
        </div>
        <WordsPullUp
          text="GLAMOUR"
          className="sm:hidden text-3xl md:text-5xl lg:text-6xl font-medium 2xl:font-normal text-[#F3F0E8] tracking-widest ml-auto lg:ml-20 mb-6 sm:mb-10"
        />
        <FadeSlide className="text-[#F3F0E8] font-normal 2xl:font-light text-lg sm:text-xl mb-14 lg:mb-16 max-w-sm sm:max-w-md 2xl:max-w-lg">
          Eluna & Elora is a refined sanctuary in the sky—where serene design
          and elevated living come together in quiet splendor.
        </FadeSlide>
        <div className="flex justify-between items-center w-full gap-5 sm:gap-10 lg:gap-28">
          <FadeSlide
            onClick={() => setElunaElora(true)}
            className={`${elunaElora ? "border-[#9D7958]" : "hover:border-[#9D7958] border-[#202020]/50"} relative group border h-10 sm:h-18 w-full flex justify-center items-center cursor-pointer transition-colors duration-200 ease-in-out`}
          >
            {elunaElora ? (
              <Image
                src={eluna_gold}
                alt="Eluna"
                className="absolute w-24 lg:w-32 xl:w-44"
              />
            ) : (
              <div>
                <Image
                  src={eluna}
                  alt="Eluna"
                  className="absolute left-1/2 top-1/2 -translate-1/2 w-24 lg:w-32 xl:w-44 opacity-50 group-hover:opacity-0 transition-opacity duration-200 ease-in-out"
                />

                <Image
                  src={eluna_gold}
                  alt=""
                  className="absolute left-1/2 top-1/2 -translate-1/2  w-24 lg:w-32 xl:w-44 opacity-0 group-hover:opacity-100 transition-opacity duration-200 ease-in-out"
                />
              </div>
            )}
          </FadeSlide>
          <FadeSlide
            onClick={() => setElunaElora(false)}
            className={`${!elunaElora ? "border-[#9D7958]" : "hover:border-[#9D7958] border-[#1D2025]/50"} relative group border w-full flex justify-center items-center h-10 sm:h-18 cursor-pointer transition-colors duration-200 ease-in-out`}
          >
            {!elunaElora ? (
              <div className="flex justify-center items-center gap-3">
                <Image
                  src={elora_gold}
                  alt="Elora"
                  className="w-24 lg:w-32 xl:w-44"
                />

                <WordsPullUp
                  text="Coming Soon Phase 2"
                  className="hidden sm:block text-xs md:text-sm lg:text-xl text-[#9D7958]"
                />
              </div>
            ) : (
              <div>
                <Image
                  src={elora}
                  alt="Elora"
                  className="absolute left-1/2 top-1/2 -translate-1/2 w-24 lg:w-32 xl:w-44 opacity-50 group-hover:opacity-0 transition-opacity duration-200 ease-in-out"
                />

                <Image
                  src={elora_gold}
                  alt=""
                  className="absolute left-1/2 top-1/2 -translate-1/2  w-24 lg:w-32 xl:w-44 opacity-0 group-hover:opacity-100 transition-opacity duration-200 ease-in-out"
                />
              </div>
            )}
          </FadeSlide>
        </div>
        <div className="mt-11.5 flex flex-col justify-center items-center w-full gap-4.5">
          <h2 className="text-center uppercase font-semibold text-[28px] leading-7.5 tracking-[0.2em] text-[#F3F0E8]">
            {elunaStructure.label} Floorplan Typical
          </h2>
          <div className="grid grid-cols-2 sm:flex justify-center items-center gap-3 sm:gap-7 w-full sm:w-auto">
            {structureChildren.map((node) => {
              const isActive = selectedChild.id === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => selectFloor(node)}
                  className={`cursor-pointer h-9 sm:h-11.25 w-full sm:w-25 border border-[#9D7958] text-center uppercase font-medium text-sm sm:text-[20px] leading-none flex items-center justify-center transition-colors duration-200 ${
                    isActive
                      ? "bg-[#9D7958] text-[#F3F0E8]"
                      : "bg-[#F3F0E8] text-[#9D7958] hover:bg-[#F3F0E8]/95"
                  }`}
                >
                  {node.label}
                </button>
              );
            })}
          </div>
        </div>
        <div className="w-full flex flex-col justify-center items-center gap-8">
          <div className="relative w-full h-auto mt-10 flex flex-col justify-center items-center gap-8">
            <div className="relative w-full h-full flex justify-center items-center mx-auto">
              {selectedChild.floorPlan && (
                <ImagePopup
                  key={selectedChild.id}
                  src={selectedChild.floorPlan}
                  alt={`${selectedChild.label} floor plan`}
                  sizes="(min-width: 1280px) calc(100vw - 384px), (min-width: 640px) calc(100vw - 80px), calc(100vw - 40px)"
                />
              )}
            </div>
            <div className="flex justify-center items-center gap-10 sm:gap-20">
              <div className="flex items-center gap-3">
                <div className="size-6 sm:size-8 border border-[#AA7A56] bg-[#D4D0CA]" />
                <span className="text-[#AA7A56] text-sm sm:text-base font-semibold tracking-widest">
                  2 BEDROOM
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="size-6 sm:size-8 border border-[#AA7A56] bg-[#EDE3DC]" />
                <span className="text-[#AA7A56] text-sm sm:text-base font-semibold tracking-widest">
                  3 BEDROOM
                </span>
              </div>
            </div>
            <div
              className={`${!elunaElora ? "opacity-100 " : "opacity-0  pointer-events-none "} select-none z-10 flex justify-center items-center absolute w-full h-full bg-[#464948]/90 top-0 right-0 transition-all duration-500 ease-in-out`}
            >
              <WordsPullUp
                text="Coming Soon Phase 2"
                className="text-3xl sm:text-5xl lg:text-7xl text-[#9D7958]"
              />
            </div>
          </div>
          <div className="mt-20 sm:mt-12 flex flex-col justify-start items-start w-full h-fit">
            <WordsPullUp
              key={`floorplan-sm-${selectedChild.id}`}
              text={`ELUNA FLOORPLAN TYPICAL ${selectedChild.label}`}
              className="hidden sm:block pr-5 sm:pr-0 mb-10 font-semibold 2xl:font-normal text-2xl md:text-3xl 2xl:text-[32px] tracking-widest text-[#F3F0E8]"
            />
            <div className="relative flex flex-col-reverse lg:flex-row justify-between w-full h-full gap-10 sm:gap-16 xl:gap-28">
              <div className="lg:w-100">
                {/* <div className="py-3">
                  <FadeSlide>
                    <button
                      onClick={() => setOpenIndex(openIndex === 0 ? null : 0)}
                      className="w-full flex justify-between items-center text-left border-b border-white cursor-pointer"
                    >
                      <h3 className="text-lg 2xl:text-xl font-medium text-white tracking-widest p-1">
                        M1 - M5
                      </h3>
                      <div className="mr-2 mt-1 text-xl font-light transition-transform duration-300">
                        <div
                          className={`${openIndex === 0 ? "rotate-135" : "-rotate-45"} border-l border-b border-white w-2.5 h-2.5`}
                        ></div>
                      </div>
                    </button>
                  </FadeSlide> */}

                {/* <FadeSlide
                    className={`overflow-auto transition-all duration-300 ease-in-out pl-16 ${openIndex === 0 ? "opacity-100 mt-3" : "max-h-0 opacity-0"}`}
                  >
                    {units.map((unit) => (
                      <button
                        key={unit.code}
                        id={unit.code}
                        onClick={() => setActiveUnit(unit)}
                        className={`${activeUnit.code === unit.code ? "bg-[#AA7A56]" : "bg-transparent hover:bg-white/5"} w-full flex justify-between items-center text-left border-b border-white cursor-pointer px-3 py-3 text-white 2xl:text-lg`}
                      >
                        UNIT {unit.code}
                      </button>
                    ))}
                  </FadeSlide> */}
                {/* </div> */}

                {structureChildren.map((node) => {
                  const floorUnits = (node.children ?? []) as Unit[];
                  const isOpen = openFloorId === node.id;
                  return (
                    <div key={node.id} className="py-3">
                      <FadeSlide>
                        <button
                          onClick={() =>
                            setOpenFloorId(isOpen ? null : node.id)
                          }
                          aria-expanded={isOpen}
                          className="w-full flex justify-between items-center text-left border-b border-white cursor-pointer"
                        >
                          <h3 className="text-lg 2xl:text-xl font-medium text-white tracking-widest p-1">
                            {renderFloorHeader(node.label)}
                          </h3>
                          <div className="mr-2 mt-1 text-xl font-light transition-transform duration-300">
                            <div
                              className={`${isOpen ? "rotate-135 " : "-rotate-45"} border-l border-b border-white w-2.5 h-2.5`}
                            ></div>
                          </div>
                        </button>
                      </FadeSlide>

                      {/* FadeSlide animates opacity/transform itself; the CSS
                          collapse transition lives on an inner div so the two don't fight. */}
                      <FadeSlide>
                        <div
                          className={`overflow-auto transition-all duration-300 ease-in-out pl-16 grid grid-cols-2 grid-flow-col gap-x-4 ${isOpen ? "opacity-100 mt-3" : "max-h-0 opacity-0"}`}
                          style={{
                            gridTemplateRows: `repeat(${Math.ceil(floorUnits.length / 2)}, auto)`,
                          }}
                        >
                          {floorUnits.map((unit) => {
                            const isActive = activeUnit === unit;
                            return (
                              <button
                                key={unit.index}
                                onClick={() => selectUnit(node, unit)}
                                className={`${isActive ? "bg-[#AA7A56]" : "bg-transparent hover:bg-white/5"} w-full flex justify-start items-center text-left border-b border-white cursor-pointer px-3 py-3 gap-2  text-white 2xl:text-lg`}
                              >
                                <div
                                  className={`${isActive ? "bg-white text-[#AA7A56]" : "bg-[#AA7A56] text-white"} size-6 flex justify-center items-center rounded-full`}
                                >
                                  <span className="translate-px text-xs font-medium">
                                    {unit.index}
                                  </span>
                                </div>
                                <span className="pt-1">UNIT {unit.code}</span>
                              </button>
                            );
                          })}
                        </div>
                      </FadeSlide>
                    </div>
                  );
                })}
              </div>

              <WordsPullUp
                key={`floorplan-mobile-${selectedChild.id}`}
                text={`ELUNA FLOORPLAN TYPICAL ${selectedChild.label}`}
                className="sm:hidden pr-5 sm:pr-0 mt-10 sm:mt-0 sm:mb-10 font-semibold text-2xl md:text-3xl 2xl:text-4xl tracking-widest text-[#F3F0E8]"
              />
              <FadeSlide className="relative flex-1 w-full h-fit sm:border-x-2 border-[#AA7A56] sm:p-10 2xl:px-20 flex flex-col gap-10">
                <div className="flex justify-between items-center">
                  <div className="flex flex-col w-full">
                    <h3 className="text-2xl xl:text-3xl 2xl:text-4xl tracking-widest text-[#AA7A56] font-medium">
                      TYPE{" "}
                      <span className="text-4xl xl:text-5xl 2xl:text-6xl font-semibold">
                        {activeUnit.code}
                      </span>
                    </h3>
                    {activeUnit.grossArea !== undefined && (
                      <h3 className="text-[#AA7A56] text-xs sm:text-base 2xl:text-2xl text-nowrap">
                        Semi Gross Area - {activeUnit.grossArea} M<sup>2</sup>
                      </h3>
                    )}
                    {activeUnit.netArea !== undefined && (
                      <h3 className="text-[#AA7A56] text-xs sm:text-base 2xl:text-2xl">
                        Net Area - {activeUnit.netArea} M<sup>2</sup>
                      </h3>
                    )}
                  </div>
                  <div className="w-full h-auto">
                    <Image
                      src={activeUnit.pathMap}
                      alt={`Key plan showing the position of unit ${activeUnit.code} on the floor`}
                      className="w-full h-full"
                      sizes="(min-width: 1024px) 25vw, 50vw"
                    />
                  </div>
                </div>
                <div className="relative px-0 w-full h-full mt-20 scale-none">
                  <ImagePopup
                    src={activeUnit.pathUnit}
                    alt={`Unit ${activeUnit.code} layout`}
                    sizes="(min-width: 1920px) 50vw, (min-width: 1024px) 45vw, 100vw"
                  />
                </div>
              </FadeSlide>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
