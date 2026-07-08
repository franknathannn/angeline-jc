"use client";

import { useState, useEffect } from "react";
import { Ribbon } from "./Ribbon";

let hasSeenIntro = false;

export function IntroLetter() {
  const [isOpen, setIsOpen] = useState(!hasSeenIntro);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const closeLetter = () => {
    setIsOpen(false);
    hasSeenIntro = true;
  };

  if (!mounted || !isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-1000"
        aria-hidden="true"
      />
      
      {/* Letter Modal */}
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[var(--ivory)] rounded-sm px-6 py-12 sm:px-12 sm:py-16 shadow-[0_30px_70px_-20px_rgba(0,0,0,1)] animate-fade-up">
        <Ribbon className="left-1/2 -translate-x-1/2" />
        
        <p className="text-center text-[12px] uppercase tracking-[0.25em] text-[var(--wine-700)]/70 mb-10">
          Happy 2nd Month
        </p>

        <div className="space-y-6 text-[16px] sm:text-[17px] leading-[1.8] font-serif-alt text-[var(--ink)]">
          <p className="font-semibold italic text-[18px]">Happy 2nd month of love to us, Babe!!!</p>
          
          <p>
            Mahal na mahal kita! I hope this monthsary will soon turn into anniversaries babe. I can't wait to see that day coming. Just know that I'll always be here for you through ups and downs, to support you, to cherish you, to care for you and to love you even more every day. Not even a single word can describe how much I love and miss you baby.
          </p>

          <p>
            I just wanna tell you how grateful I've been ever since we met. You found me when I was at a lost in my life, When I wasn't even trying to find love, and just trying to survive. I'm very very thankful kasi, you saved me from ruining myself completely from doing awful things. Thank you for always making me feel loved and cared for, babe. You took away the bitterness in my life when you took me out of the miserable state I was in. You're literally the light of my life. I couldn't even picture my life without you being a part of it.
          </p>

          <p>
            I promise to keep on loving you everyday even if the distance between us is so far, I'll always you make you feel loved everyday, even when you're down or tired.
          </p>

          <p>
            Thank you for putting the effort in for me in any way that you can, whether it be the small things or the big things.
          </p>

          <p>
            I don't know what to do without you being near me, and I cant help but cry, but everytime I do, you've shown me every time that you'd always be there to comfort me.
          </p>

          <p>
            Thank you for accepting me the past me, and making me a better person for myself, and my family, thank you for changing me for the better.
          </p>

          <p>
            sorry if sometimes im so stubborn and dont always follow up with what I say, but I promise that I'll prove myself to you.
          </p>

          <p>
            I hope that we grow and develop together, I'll always keep on praying and hoping for you and your health and your safety, that you'll always take care of yourself.
          </p>

          <p>
            I hope that we achieve our dreams together, and the plans that we've made for us.
          </p>

          <p>
            thank you for putting a smile on my face whenever im having a hard time and making me feel more human, thank you for making me realize and always reminding me that I can always be more, that I'm worth more, thank you for making me realize that I can be better.
          </p>

          <p>
            I hope we can grow old together happily, no words can really express the gratitude and love that i have for you, I hope that we can continue this love until we're stable and I hope that we can hold eachother in eachother's arms again.
          </p>

          <p>
            I really love you more than I can say, writing this letter is how I feel could express a little bit of my love for you.
          </p>

          <p className="mt-12 text-right italic text-[var(--wine-700)] font-medium">
            Sincerely your girlfriend,<br/>
            Angeline
          </p>
        </div>

        <div className="mt-16 flex justify-center">
          <button 
            onClick={closeLetter}
            className="px-8 py-3 rounded-full bg-[var(--wine-700)] text-[var(--ivory)] text-[13px] uppercase tracking-[0.2em] hover:bg-[var(--ember)] transition shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
          >
            Open the site
          </button>
        </div>
      </div>
    </div>
  );
}
