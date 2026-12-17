import svgPaths from "./svg-hobvgxbexc";
import imgImageEchoesOfSilence from "figma:asset/a5409958413f32bdf92eeac45ef197d30acf2c28.png";
import imgImageGlitchSequence from "figma:asset/21f4302c3696e2024dd4a7fd533af6f2f698dbf5.png";
import imgImageUntitledPoem4 from "figma:asset/57bc5366c02bd9c90da612e59532d473bb4393ed.png";
import imgImageFrequency99 from "figma:asset/6bc0f08c2bcc2194a8c632e68dc542bd14f6d905.png";
import imgImageVoices from "figma:asset/fd6665f963bcc344fca9740d82c288237cb2ce8f.png";

function ImageEchoesOfSilence() {
  return (
    <div className="absolute blur-[1px] h-[658.487px] left-0 top-0 w-[370.4px]" data-name="Image (Echoes of Silence)">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageEchoesOfSilence} />
    </div>
  );
}

function Icon() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[12.5%]" data-name="Vector">
        <div className="absolute inset-[-5.56%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
            <path d={svgPaths.pf3beb80} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[29.17%_54.17%_54.17%_29.17%]" data-name="Vector">
        <div className="absolute inset-[-25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 5">
            <path d={svgPaths.p29efb800} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[12.5%] left-1/4 right-[12.5%] top-[47.2%]" data-name="Vector">
        <div className="absolute inset-[-10.34%_-6.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.1667 9.72631">
            <path d={svgPaths.p363f6f50} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.5)] content-stretch flex flex-col items-start left-[318.4px] pt-[8px] px-[8px] rounded-[26843500px] size-[36px] top-[16px]" data-name="Container">
      <Icon />
    </div>
  );
}

function GalleryItem() {
  return (
    <div className="h-[658.487px] overflow-clip relative shrink-0 w-full" data-name="GalleryItem">
      <ImageEchoesOfSilence />
      <Container2 />
    </div>
  );
}

function Heading() {
  return (
    <div className="h-[31.988px] relative shrink-0 w-[290.55px]" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Syne:Bold',sans-serif] font-bold leading-[32px] left-0 text-[#050505] text-[24px] top-[-1.2px] uppercase">Echoes of Silence</p>
      </div>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="absolute h-[20px] left-0 top-0 w-[84.688px]" data-name="Paragraph">
      <p className="absolute css-4hzbpn font-['Consolas:Bold',sans-serif] leading-[20px] left-0 not-italic text-[14px] text-black top-[-0.4px] w-[85px]"> // Layla M.</p>
    </div>
  );
  // Layla M.</p></div>);
  // Layla M.</p></div>);
  // Layla M.</p></div>);
  // Layla M.</p></div>);
}

function Text() {
  return (
    <div className="absolute h-[15.988px] left-[287.89px] top-[2.4px] w-[82.513px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Cairo:Regular',sans-serif] font-normal leading-[16px] left-0 not-italic text-[#6a7282] text-[12px] top-[-1px]">Generative Code</p>
    </div>
  );
}

function Container3() {
  return (
    <div className="h-[20px] relative shrink-0 w-[370.4px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Paragraph />
        <Text />
      </div>
    </div>
  );
}

function GalleryItem1() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] h-[80.787px] items-start pt-[16.8px] relative shrink-0 w-full" data-name="GalleryItem">
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0.1)] border-solid border-t-[0.8px] inset-0 pointer-events-none" />
      <Heading />
      <Container3 />
    </div>
  );
}

function Container1() {
  return (
    <div className="absolute bg-black content-stretch flex flex-col gap-[16px] h-[755.275px] items-start left-0 overflow-clip top-0 w-[370.4px]" data-name="Container">
      <GalleryItem />
      <GalleryItem1 />
    </div>
  );
}

function ImageGlitchSequence() {
  return (
    <div className="absolute blur-[1px] h-[246.925px] left-0 top-0 w-[370.4px]" data-name="Image (Glitch Sequence)">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageGlitchSequence} />
    </div>
  );
}

function Icon1() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute bottom-[12.5%] left-1/4 right-[16.67%] top-[12.5%]" data-name="Vector">
        <div className="absolute inset-[-5.56%_-7.14%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 16.6667">
            <path d={svgPaths.p1f102e00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.5)] content-stretch flex flex-col items-start left-[318.4px] pt-[8px] px-[8px] rounded-[26843500px] size-[36px] top-[16px]" data-name="Container">
      <Icon1 />
    </div>
  );
}

function GalleryItem2() {
  return (
    <div className="h-[246.925px] overflow-clip relative shrink-0 w-full" data-name="GalleryItem">
      <ImageGlitchSequence />
      <Container5 />
    </div>
  );
}

function Heading1() {
  return (
    <div className="h-[31.988px] relative shrink-0 w-[268.9px]" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Syne:Bold',sans-serif] font-bold leading-[32px] left-0 text-[#050505] text-[24px] top-[-1.2px] uppercase">Glitch Sequence</p>
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="absolute h-[20px] left-0 top-0 w-[76.988px]" data-name="Paragraph">
      <p className="absolute css-4hzbpn font-['Consolas:Bold',sans-serif] leading-[20px] left-0 not-italic text-[14px] text-black top-[-0.4px] w-[77px]"> // Noor A.</p>
    </div>
  );
  // Noor A.</p></div>);
  // Noor A.</p></div>);
  // Noor A.</p></div>);
  // Noor A.</p></div>);
}

function Text1() {
  return (
    <div className="absolute h-[15.988px] left-[295.49px] top-[2.4px] w-[55.775px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Cairo:Regular',sans-serif] font-normal leading-[16px] left-0 not-italic text-[#6a7282] text-[12px] top-[-1px]">Video Loop</p>
    </div>
  );
}

function Container6() {
  return (
    <div className="h-[20px] relative shrink-0 w-[370.4px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Paragraph1 />
        <Text1 />
      </div>
    </div>
  );
}

function GalleryItem3() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] h-[80.787px] items-start pt-[16.8px] relative shrink-0 w-full" data-name="GalleryItem">
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0.1)] border-solid border-t-[0.8px] inset-0 pointer-events-none" />
      <Heading1 />
      <Container6 />
    </div>
  );
}

function Container4() {
  return (
    <div className="absolute bg-black content-stretch flex flex-col gap-[16px] h-[343.712px] items-start left-0 overflow-clip top-[765.28px] w-[370.4px]" data-name="Container">
      <GalleryItem2 />
      <GalleryItem3 />
    </div>
  );
}

function Container() {
  return (
    <div className="flex-[1_0_0] h-[1109px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container1 />
        <Container4 />
      </div>
    </div>
  );
}

function ImageUntitledPoem() {
  return (
    <div className="absolute blur-[1px] h-[200.975px] left-0 top-0 w-[370.4px]" data-name="Image (Untitled Poem #4)">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageUntitledPoem4} />
    </div>
  );
}

function Icon2() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[8.33%_16.67%]" data-name="Vector">
        <div className="absolute inset-[-5%_-6.25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 18.3333">
            <path d={svgPaths.p26091d00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[8.33%_16.67%_66.67%_58.33%]" data-name="Vector">
        <div className="absolute inset-[-16.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.66667 6.66667">
            <path d={svgPaths.p1d33bb00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[37.5%_58.33%_62.5%_33.33%]" data-name="Vector">
        <div className="absolute inset-[-0.83px_-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 1.66667">
            <path d="M2.5 0.833333H0.833333" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[54.17%_33.33%_45.83%_33.33%]" data-name="Vector">
        <div className="absolute inset-[-0.83px_-12.5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.33333 1.66667">
            <path d="M7.5 0.833333H0.833333" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[70.83%_33.33%_29.17%_33.33%]" data-name="Vector">
        <div className="absolute inset-[-0.83px_-12.5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.33333 1.66667">
            <path d="M7.5 0.833333H0.833333" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.5)] content-stretch flex flex-col items-start left-[318.4px] pt-[8px] px-[8px] rounded-[26843500px] size-[36px] top-[16px]" data-name="Container">
      <Icon2 />
    </div>
  );
}

function GalleryItem4() {
  return (
    <div className="h-[200.975px] overflow-clip relative shrink-0 w-full" data-name="GalleryItem">
      <ImageUntitledPoem />
      <Container9 />
    </div>
  );
}

function Heading2() {
  return (
    <div className="h-[31.988px] relative shrink-0 w-[277.038px]" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Syne:Bold',sans-serif] font-bold leading-[32px] left-0 text-[#050505] text-[24px] top-[-1.2px] uppercase">Untitled Poem #4</p>
      </div>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="absolute h-[20px] left-0 top-0 w-[76.988px]" data-name="Paragraph">
      <p className="absolute css-4hzbpn font-['Consolas:Bold',sans-serif] leading-[20px] left-0 not-italic text-[14px] text-black top-[-0.4px] w-[77px]"> // Omar K.</p>
    </div>
  );
  // Omar K.</p></div>);
  // Omar K.</p></div>);
  // Omar K.</p></div>);
  // Omar K.</p></div>);
}

function Text2() {
  return (
    <div className="absolute h-[15.988px] left-[297.49px] top-[2.4px] w-[72.912px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Cairo:Regular',sans-serif] font-normal leading-[16px] left-0 not-italic text-[#6a7282] text-[12px] top-[-1px]">Text Fragment</p>
    </div>
  );
}

function Container10() {
  return (
    <div className="h-[20px] relative shrink-0 w-[370.4px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Paragraph2 />
        <Text2 />
      </div>
    </div>
  );
}

function GalleryItem5() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] h-[80.787px] items-start pt-[16.8px] relative shrink-0 w-full" data-name="GalleryItem">
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0.1)] border-solid border-t-[0.8px] inset-0 pointer-events-none" />
      <Heading2 />
      <Container10 />
    </div>
  );
}

function Container8() {
  return (
    <div className="absolute bg-black content-stretch flex flex-col gap-[16px] h-[297.763px] items-start left-0 overflow-clip top-[-0.24px] w-[370.4px]" data-name="Container">
      <GalleryItem4 />
      <GalleryItem5 />
    </div>
  );
}

function ImageUrbanDecay() {
  return (
    <div className="absolute blur-[1px] h-[658.487px] left-0 top-0 w-[370.4px]" data-name="Image (Urban Decay)">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageEchoesOfSilence} />
    </div>
  );
}

function Icon3() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[12.5%]" data-name="Vector">
        <div className="absolute inset-[-5.56%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
            <path d={svgPaths.pf3beb80} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[29.17%_54.17%_54.17%_29.17%]" data-name="Vector">
        <div className="absolute inset-[-25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 5">
            <path d={svgPaths.p29efb800} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[12.5%] left-1/4 right-[12.5%] top-[47.2%]" data-name="Vector">
        <div className="absolute inset-[-10.34%_-6.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.1667 9.72631">
            <path d={svgPaths.p363f6f50} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.5)] content-stretch flex flex-col items-start left-[318.4px] pt-[8px] px-[8px] rounded-[26843500px] size-[36px] top-[16px]" data-name="Container">
      <Icon3 />
    </div>
  );
}

function GalleryItem6() {
  return (
    <div className="h-[658.487px] overflow-clip relative shrink-0 w-full" data-name="GalleryItem">
      <ImageUrbanDecay />
      <Container12 />
    </div>
  );
}

function Heading3() {
  return (
    <div className="h-[31.988px] relative shrink-0 w-[200.188px]" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Syne:Bold',sans-serif] font-bold leading-[32px] left-0 text-[#050505] text-[24px] top-[-1.2px] uppercase">Urban Decay</p>
      </div>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="absolute h-[20px] left-0 top-0 w-[84.688px]" data-name="Paragraph">
      <p className="absolute css-4hzbpn font-['Consolas:Bold',sans-serif] leading-[20px] left-0 not-italic text-[14px] text-black top-[-0.4px] w-[85px]"> // Karim T.</p>
    </div>
  );
  // Karim T.</p></div>);
  // Karim T.</p></div>);
  // Karim T.</p></div>);
  // Karim T.</p></div>);
}

function Text3() {
  return (
    <div className="absolute h-[15.988px] left-[323.69px] top-[2.4px] w-[36.463px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Cairo:Regular',sans-serif] font-normal leading-[16px] left-0 not-italic text-[#6a7282] text-[12px] top-[-1px]">Collage</p>
    </div>
  );
}

function Container13() {
  return (
    <div className="h-[20px] relative shrink-0 w-[370.4px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Paragraph3 />
        <Text3 />
      </div>
    </div>
  );
}

function GalleryItem7() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] h-[80.787px] items-start pt-[16.8px] relative shrink-0 w-full" data-name="GalleryItem">
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0.1)] border-solid border-t-[0.8px] inset-0 pointer-events-none" />
      <Heading3 />
      <Container13 />
    </div>
  );
}

function Container11() {
  return (
    <div className="absolute bg-black content-stretch flex flex-col gap-[16px] h-[801px] items-start left-[-0.4px] overflow-clip top-[307.76px] w-[370px]" data-name="Container">
      <GalleryItem6 />
      <GalleryItem7 />
    </div>
  );
}

function Container7() {
  return (
    <div className="flex-[1_0_0] h-[1109px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container8 />
        <Container11 />
      </div>
    </div>
  );
}

function ImageFrequency() {
  return (
    <div className="absolute blur-[1px] left-0 size-[370.4px] top-0" data-name="Image (Frequency 99)">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageFrequency99} />
    </div>
  );
}

function Icon4() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[12.5%]" data-name="Vector">
        <div className="absolute inset-[-5.56%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
            <path d={svgPaths.p2a35e580} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.5)] content-stretch flex flex-col items-start left-[318.4px] pt-[8px] px-[8px] rounded-[26843500px] size-[36px] top-[16px]" data-name="Container">
      <Icon4 />
    </div>
  );
}

function GalleryItem8() {
  return (
    <div className="h-[370.4px] overflow-clip relative shrink-0 w-full" data-name="GalleryItem">
      <ImageFrequency />
      <Container16 />
    </div>
  );
}

function Heading4() {
  return (
    <div className="h-[31.988px] relative shrink-0 w-[216.387px]" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Syne:Bold',sans-serif] font-bold leading-[32px] left-0 text-[#050505] text-[24px] top-[-1.2px] uppercase">Frequency 99</p>
      </div>
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="absolute h-[20px] left-0 top-0 w-[84.688px]" data-name="Paragraph">
      <p className="absolute css-4hzbpn font-['Consolas:Bold',sans-serif] leading-[20px] left-0 not-italic text-[14px] text-black top-[-0.4px] w-[85px]"> // Samir J.</p>
    </div>
  );
  // Samir J.</p></div>);
  // Samir J.</p></div>);
  // Samir J.</p></div>);
  // Samir J.</p></div>);
}

function Text4() {
  return (
    <div className="absolute h-[15.988px] left-[323.85px] top-[2.4px] w-[46.55px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Cairo:Regular',sans-serif] font-normal leading-[16px] left-0 not-italic text-[#6a7282] text-[12px] top-[-1px]">Audio Viz</p>
    </div>
  );
}

function Container17() {
  return (
    <div className="h-[20px] relative shrink-0 w-[370.4px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Paragraph4 />
        <Text4 />
      </div>
    </div>
  );
}

function GalleryItem9() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] h-[80.787px] items-start pt-[16.8px] relative shrink-0 w-full" data-name="GalleryItem">
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0.1)] border-solid border-t-[0.8px] inset-0 pointer-events-none" />
      <Heading4 />
      <Container17 />
    </div>
  );
}

function Container15() {
  return (
    <div className="absolute bg-black content-stretch flex flex-col gap-[16px] h-[467.188px] items-start left-0 overflow-clip top-0 w-[370.4px]" data-name="Container">
      <GalleryItem8 />
      <GalleryItem9 />
    </div>
  );
}

function ImageVoices() {
  return (
    <div className="absolute blur-[1px] left-0 size-[370.4px] top-0" data-name="Image (Voices)">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageVoices} />
    </div>
  );
}

function Icon5() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[12.5%]" data-name="Vector">
        <div className="absolute inset-[-5.56%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
            <path d={svgPaths.pf3beb80} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[29.17%_54.17%_54.17%_29.17%]" data-name="Vector">
        <div className="absolute inset-[-25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 5">
            <path d={svgPaths.p29efb800} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[12.5%] left-1/4 right-[12.5%] top-[47.2%]" data-name="Vector">
        <div className="absolute inset-[-10.34%_-6.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.1667 9.72631">
            <path d={svgPaths.p363f6f50} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.5)] content-stretch flex flex-col items-start left-[318.4px] pt-[8px] px-[8px] rounded-[26843500px] size-[36px] top-[16px]" data-name="Container">
      <Icon5 />
    </div>
  );
}

function GalleryItem10() {
  return (
    <div className="h-[370.4px] overflow-clip relative shrink-0 w-full" data-name="GalleryItem">
      <ImageVoices />
      <Container19 />
    </div>
  );
}

function Heading5() {
  return (
    <div className="h-[31.988px] relative shrink-0 w-[103.875px]" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Syne:Bold',sans-serif] font-bold leading-[32px] left-0 text-[#050505] text-[24px] top-[-1.2px] uppercase">Voices</p>
      </div>
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="absolute h-[20px] left-0 top-0 w-[76.988px]" data-name="Paragraph">
      <p className="absolute css-4hzbpn font-['Consolas:Bold',sans-serif] leading-[20px] left-0 not-italic text-[14px] text-black top-[-0.4px] w-[77px]"> // Hana S.</p>
    </div>
  );
  // Hana S.</p></div>);
  // Hana S.</p></div>);
  // Hana S.</p></div>);
  // Hana S.</p></div>);
}

function Text5() {
  return (
    <div className="absolute h-[15.988px] left-[307.54px] top-[2.4px] w-[62.862px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Cairo:Regular',sans-serif] font-normal leading-[16px] left-0 not-italic text-[#6a7282] text-[12px] top-[-1px]">Ink on Paper</p>
    </div>
  );
}

function Container20() {
  return (
    <div className="h-[20px] relative shrink-0 w-[370.4px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Paragraph5 />
        <Text5 />
      </div>
    </div>
  );
}

function GalleryItem11() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] h-[80.787px] items-start pt-[16.8px] relative shrink-0 w-full" data-name="GalleryItem">
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0.1)] border-solid border-t-[0.8px] inset-0 pointer-events-none" />
      <Heading5 />
      <Container20 />
    </div>
  );
}

function Container18() {
  return (
    <div className="absolute bg-black content-stretch flex flex-col gap-[16px] h-[632px] items-start left-[0.2px] overflow-clip top-[476.76px] w-[370px]" data-name="Container">
      <GalleryItem10 />
      <GalleryItem11 />
    </div>
  );
}

function Container14() {
  return (
    <div className="flex-[1_0_0] h-[1109px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container15 />
        <Container18 />
      </div>
    </div>
  );
}

export default function Masonry() {
  return (
    <div className="content-stretch flex gap-[10px] items-start justify-center relative size-full" data-name="Masonry2">
      <Container />
      <Container7 />
      <Container14 />
    </div>
  );
}