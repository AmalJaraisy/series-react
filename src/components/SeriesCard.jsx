
function SeriesCard({title,genre,StartYear,creator,ended,nextYear,seasons})
{
    return(
        <article className="series-card">
        <div className="series-card__top">
    <h2 className="series-card__title">{title}</h2>
    <span className={ended?"badge badge--ended":
        "badge badge--running"}>{ended?"משודרת":"הסתיימה"}
        </span>
  </div>
  <p className="series-card__meta">{genre} · {StartYear} · {creator}</p>
  <p className="series-card__meta">{seasons.length>0?`${seasons.length} עונות`:"עוד אין עונות"} </p>
  {nextYear&&(
      <p className="series-card__next">{nextYear} -עונה חדשה ב</p>
  )}
   
</article>
    );
}

export default SeriesCard;