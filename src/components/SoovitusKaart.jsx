// SoovitusKaart.jsx – assistendi soovituse kaart (disain 7 Assistent, olekud 1–9). Olek tuleb propsina:
// "soovitus" (tekst, "Miks?", kaks nuppu), "motleb", "eelvaade" (mis muutub), "kinnitatud", "tagasi_voetud",
// "vahe_andmeid", "viga", "positiivne" (ainult teade, suletav)
// pohi / teine: nupud { silt, onClick }; read: eelvaate read [{ nimi, praegu, uus }]; id: ankur (nt "soovitus-r1");
// pealkiri: valikuline pealkiri logo kõrval (nt R5 kaardil „Assistent“, disain 4f); paiseta: logo ja „Soovitus“ silti pole
// (kui ümbritsev aken juba ütleb „Planeerija soovitab“, nt Planeeri lehel); seis ja summad: R8 ostu kaart (olekusilt, read silt | summa)
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { vormindaSumma } from "../arvutused/yldine";
import Taepiring from "./Taepiring";
import Silt from "./Silt";
import Nupp from "./Nupp";
import Ikoon from "./Ikoon";

function SoovitusKaart({ id, olek = "soovitus", pealkiri, tekst, miks, algMiksAvatud = false, read, kokkuvote, pohi, teine, sulge, paiseta, seis, summad }) {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;

  // "Miks?" põhjendus avatud või kinni
  const [miksAvatud, setMiksAvatud] = useState(algMiksAvatud);

  // Mõtleb: ainult laadija ja tekst ühel real
  if (olek === "motleb") {
    return (
      <section id={id} className="aken soovitus-kaart motleb" role="status">
        <Taepiring suurus={36} ring="motleb" />
        <p>{t("soovitus.motlen")}</p>
      </section>
    )
  }

  // Vahe märgiga: "+40 €" või "−40 €"
  function vahe(rida) {
    const summa = rida.uus - rida.praegu;
    return (summa > 0 ? "+" : summa < 0 ? "−" : "") + vormindaSumma(Math.abs(summa), keel);
  }

  return (
    <section id={id} className="aken soovitus-kaart">
      {/* Päis: assistendi tunnus, silt (soovitus ja kinnitatud) või pealkiri (eelvaade), positiivsel sulgemisnupp */}
      {!paiseta &&
        <div className="soovitus-pais">
          <Taepiring suurus={28} />
          {(olek === "soovitus" || olek === "kinnitatud") && <Silt variant="soovitus">{t("soovitus.silt")}</Silt>}
          {olek === "eelvaade" && <h3>{t("soovitus.eelvaade")}</h3>}
          {pealkiri && <h3>{pealkiri}</h3>}
          {olek === "positiivne" && sulge &&
            <span className="soovitus-sulge"><Nupp variant="ikoon" silt={t("yldine.sulge")} onClick={sulge}><Ikoon nimi="sulge" suurus={16} /></Nupp></span>
          }
        </div>
      }

      {/* Seis (R8): { variant, ikoon, tekst } Sildina, nt „Jõuad“ / „Jõuad, kui võtad eesmärkidest“ / „Ei jõua“ */}
      {seis && <span className="soovitus-seis"><Silt variant={seis.variant} ikoon={seis.ikoon}>{seis.tekst}</Silt></span>}

      {tekst && <p className="soovitus-tekst">{tekst}</p>}

      {/* Numbrid ridadena (R8): [{ silt, summa (valmis tekst), paks }] */}
      {summad &&
        <dl className="soovitus-summad">
          {summad.map((rida, indeks) =>
            <div key={indeks} className={rida.paks ? "paks" : undefined}>
              <dt>{rida.silt}</dt>
              <dd>{rida.summa}</dd>
            </div>
          )}
        </dl>
      }
      {summad && kokkuvote && <p className="soovitus-kokkuvote">{kokkuvote}</p>}

      {/* "Miks?": põhjendus avaneb ja sulgub (aria-expanded ütleb ekraanilugejale, kas on lahti) */}
      {(olek === "soovitus" || olek === "eelvaade") && miks &&
        <>
          <button type="button" className="soovitus-miks" aria-expanded={miksAvatud} onClick={() => setMiksAvatud(!miksAvatud)}>
            {t("soovitus.miks")}
            <Ikoon nimi={miksAvatud ? "yles" : "alla"} suurus={16} />
          </button>
          {miksAvatud && <p className="soovitus-pohjendus">{miks}</p>}
        </>
      }

      {/* Eelvaade: mis muutub (kategooria, praegu, uus, vahe) ja kokkuvõte */}
      {olek === "eelvaade" && read &&
        <>
          <table className="soovitus-tabel">
            <thead>
              <tr>
                <th scope="col">{t("soovitus.kategooria")}</th>
                <th scope="col">{t("soovitus.praegu")}</th>
                <th scope="col">{t("soovitus.uus")}</th>
                <th scope="col">{t("soovitus.vahe")}</th>
              </tr>
            </thead>
            <tbody>
              {read.map(rida =>
                <tr key={rida.nimi}>
                  <th scope="row">{rida.nimi}</th>
                  <td className="soovitus-praegu">{vormindaSumma(rida.praegu, keel)}</td>
                  <td className="soovitus-uus">{vormindaSumma(rida.uus, keel)}</td>
                  <td>{vahe(rida)}</td>
                </tr>
              )}
            </tbody>
          </table>
          {kokkuvote && <p className="soovitus-kokkuvote">{kokkuvote}</p>}
        </>
      }

      {/* Nupud: põhinupp hall gradient, teine hele hall */}
      {(pohi || teine) &&
        <div className="soovitus-nupud">
          {pohi && <Nupp variant="pohi" onClick={pohi.onClick}>{pohi.silt}</Nupp>}
          {teine && <Nupp variant="teisene" onClick={teine.onClick}>{teine.silt}</Nupp>}
        </div>
      }
    </section>
  )
}

export default SoovitusKaart
