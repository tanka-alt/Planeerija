// TeadeContextProvider.jsx – hoiab praegust teadet; naitaTeadet() näitab teadet, mis kaob ise 5 sekundi pärast
import { useEffect, useState } from "react";
import { TeadeContext } from "./TeadeContext";

function TeadeContextProvider({ children }) {
  // Praegune teade: { tekst, tagasi }; null = teadet pole
  const [teade, setTeade] = useState(null);

  // Näitab teadet. tagasi on valikuline funktsioon "Võta tagasi" nupu jaoks
  function naitaTeadet(tekst, tagasi) {
    setTeade({ tekst, tagasi });
  }

  function peidaTeade() {
    setTeade(null);
  }

  // Iga uue teate korral käivitub taimer uuesti; vana taimer tühistatakse
  useEffect(() => {
    if (!teade) {
      return;
    }
    const taimer = setTimeout(() => setTeade(null), 5000);
    return () => {
      clearTimeout(taimer);
    };
  }, [teade]);

  return (
    <TeadeContext.Provider value={{ teade, naitaTeadet, peidaTeade }}>
      {children}
    </TeadeContext.Provider>
  )
}

export default TeadeContextProvider
