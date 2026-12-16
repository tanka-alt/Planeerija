// TeadeContextProvider.jsx – hoiab praegust teadet; naitaTeadet() näitab teadet, mis kaob ise 5 sekundi pärast.
// Kui hiir on teate peal või fookus selles (nt „Võta tagasi“ poole teel), taimer seisab (WCAG 2.2.1); lahkudes uued 5 sekundit
import { useEffect, useState } from "react";
import { TeadeContext } from "./TeadeContext";

function TeadeContextProvider({ children }) {
  // Praegune teade: { tekst, tagasi }; null = teadet pole
  const [teade, setTeade] = useState(null);
  const [peatatud, setPeatatud] = useState(false);

  // Näitab teadet. tagasi on valikuline funktsioon "Võta tagasi" nupu jaoks
  function naitaTeadet(tekst, tagasi) {
    setTeade({ tekst, tagasi });
    setPeatatud(false);
  }

  function peidaTeade() {
    setTeade(null);
    setPeatatud(false);
  }

  // Iga uue teate korral (või kui hiir/fookus lahkub) käivitub taimer uuesti; vana taimer tühistatakse; peatatud ajal taimerit pole
  useEffect(() => {
    if (!teade || peatatud) {
      return;
    }
    const taimer = setTimeout(() => setTeade(null), 5000);
    return () => {
      clearTimeout(taimer);
    };
  }, [teade, peatatud]);

  return (
    <TeadeContext.Provider value={{ teade, naitaTeadet, peidaTeade, setPeatatud }}>
      {children}
    </TeadeContext.Provider>
  )
}

export default TeadeContextProvider
