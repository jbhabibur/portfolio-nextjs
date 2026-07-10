// app/components/AvatarFrame.tsx

import React from "react";
import Image from "next/image";

interface AvatarFrameProps {
  imageSrc?: string;
  altText?: string;
}

export const AvatarFrame: React.FC<AvatarFrameProps> = ({
  imageSrc = "/images/me.jpeg",
  altText = "Avatar Image",
}) => {
  // Symmetrical blob shape calculation ensuring perfect vertical/horizontal balance before hover
  const blobStyle = {
    borderRadius: "42% 58% 42% 58% / 58% 42% 58% 42%",
  };

  return (
    <div className="lg:col-span-5 flex justify-center items-center pt-0 pb-0 relative group select-none min-h-[300px] sm:min-h-[340px] lg:min-h-[420px]">
      {/* Background Glow Layer 1: Ambient blur that expands and circles out on hover */}
      <div
        className="absolute w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 bg-gradient-to-br from-act-blue via-act-orange to-act-pink opacity-40 blur-2xl transition-all duration-700 group-hover:opacity-70 group-hover:blur-3xl group-hover:rounded-full z-0"
        style={blobStyle}
      />

      {/* Background Glow Layer 2: Inverse gradient for multidimensional depth */}
      <div
        className="absolute w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 bg-gradient-to-tr from-act-pink via-act-blue to-act-orange opacity-20 blur-xl transition-all duration-700 group-hover:opacity-40 group-hover:rounded-full z-0"
        style={{ borderRadius: "58% 42% 58% 42% / 42% 58% 42% 58%" }}
      />

      {/* Main Avatar Wrapper: Smooth morph-transition from blob to exact circle */}
      <div
        className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 bg-gradient-to-br from-act-blue via-act-orange to-act-pink shadow-[0_0_50px_rgba(0,0,0,0.6)] p-[2px] transition-all duration-700 ease-in-out group-hover:shadow-[0_0_60px_rgba(0,0,0,0.8)] group-hover:!rounded-full z-10 flex items-center justify-center"
        style={blobStyle}
      >
        {/* Inner Container: Inherits parent's border radius and masks content */}
        <div className="w-full h-full overflow-hidden rounded-[inherit] bg-bg-main relative flex items-center justify-center transition-all duration-700 ease-in-out">
          {/* Subtle contrast vignette overlay matching editorial layout specs */}
          <div className="absolute inset-0 bg-gradient-to-t from-bg-main/30 to-transparent z-20 pointer-events-none mix-blend-multiply transition-opacity duration-500 group-hover:opacity-0" />

          {/* Optimized Avatar Image: Smooth hardware-accelerated scale and grayscale shifts */}
          <Image
            src={imageSrc}
            alt={altText}
            width={400}
            height={400}
            priority
            className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-700 ease-out scale-100 group-hover:scale-105 will-change-transform"
          />
        </div>
      </div>
    </div>
  );
};
