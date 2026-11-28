function SeriesCard({ title, genre, startYear, creator, ended, nextYear, seasons }) {
    return(
    <article class="series-card">
        <div class="series-card__top">
        <h2 class="series-card__title">{title}</h2>
        <span className={ended ? "badge badge--ended" : "badge badge--running"}>{ended ? "הסתיימה" : "משודרת"}</span>
        </div>
        <p class="series-card__meta">{genre} · {startYear} ·{creator}</p>
        {nextYear && ( <p className="series-card__next"> עונה חדשה ב־{nextYear}</p>)}
    </article>
    )

}
export default SeriesCard;