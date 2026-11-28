import { useState } from "react";
import SeasonList from "./SeasonList.jsx";
function SeriesCard({ title, genre, startYear, creator, ended, nextYear, seasons }) {
    const [saved, setSaved] = useState(false);
    const [showEpisodes, setShowEpisodes] = useState(false);
    return(
    <article class="series-card">
        <div class="series-card__top">
        <h2 class="series-card__title">{title}</h2>
        <span className={ended ? "badge badge--ended" : "badge badge--running"}>{ended ? "הסתיימה" : "משודרת"}</span>
        </div>
        <p class="series-card__meta">{genre} · {startYear} ·{creator}</p>
        {nextYear && ( <p className="series-card__next"> עונה חדשה ב־{nextYear}</p>)}
        <div className="series-card__actions">
        <button className="btn" onClick={() => setSaved(!saved)}>{saved ? "★ שמורה" : "☆ לשמור"}</button>
        <button className="btn"onClick={() => setShowEpisodes(!showEpisodes)}>{showEpisodes ? "הסתר פרקים" : "הצג פרקים"}</button>
        </div>
        {showEpisodes && <SeasonList seasons={seasons} />}
    </article>
    )

}
export default SeriesCard;