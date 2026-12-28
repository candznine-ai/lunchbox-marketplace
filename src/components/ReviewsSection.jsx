import React, { useState, useMemo } from 'react';
import { Star, MessageSquarePlus, Send, CheckCircle2, Quote, Sparkles } from 'lucide-react';
import { Reveal } from './ScrollEffects';

export default function ReviewsSection({ reviews = [], config, onSubmitReview }) {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [dish, setDish] = useState('');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submittedMsg, setSubmittedMsg] = useState('');

  if (config && config.enabled === false) return null;

  const publishedReviews = useMemo(() => {
    return reviews
      .filter((r) => r.status === 'published')
      .sort((a, b) => {
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return new Date(b.createdAt) - new Date(a.createdAt);
      });
  }, [reviews]);

  const averageRating = useMemo(() => {
    if (publishedReviews.length === 0) return '5.0';
    const sum = publishedReviews.reduce((acc, r) => acc + (Number(r.rating) || 5), 0);
    return (sum / publishedReviews.length).toFixed(1);
  }, [publishedReviews]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    const newReview = {
      id: `rev-${Date.now()}`,
      name: name.trim(),
      dish: dish.trim(),
      rating,
      comment: comment.trim(),
      createdAt: new Date().toISOString(),
      status: config?.requireApproval ? 'pending' : 'published',
      featured: false,
      reply: '',
    };

    onSubmitReview(newReview);
    setName('');
    setDish('');
    setRating(5);
    setComment('');
    setShowForm(false);
    setSubmittedMsg(
      config?.requireApproval
        ? 'Merci ! Votre avis a été envoyé et sera publié après validation.'
        : 'Merci ! Votre avis est maintenant en ligne.'
    );
    setTimeout(() => setSubmittedMsg(''), 4000);
  };

  return (
    <section className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 py-14 sm:py-16 border-t border-[#E8E2D6]">
      <div className="space-y-8">
        {/* Section Header + Aggregate Rating */}
        <Reveal y={22}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#E1381F]">
                <Sparkles className="w-3.5 h-3.5 text-[#FFE135]" /> Avis Vérifiés
              </span>
              <h2 className="font-serif-display font-extrabold text-3xl sm:text-4xl">
                {config?.title || 'Ce que disent nos clients'}
              </h2>
              <p className="text-sm text-[#78716C] leading-relaxed">
                {config?.subtitle ||
                  'Des avis authentiques sur nos plats préparés minute et notre service Ready To Go.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              {/* Rating Pill */}
              <div className="washi-card rounded-2xl px-4 py-3 flex items-center gap-3">
                <span className="font-serif-display font-extrabold text-3xl tabular-nums leading-none">
                  {averageRating}
                </span>
                <div>
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className="w-3.5 h-3.5 text-[#FFE135] fill-[#FFE135]"
                      />
                    ))}
                  </div>
                  <p className="text-[11px] text-[#78716C] font-medium mt-0.5">
                    Basé sur {publishedReviews.length} avis
                  </p>
                </div>
              </div>

              {config?.allowSubmissions !== false && (
                <button
                  onClick={() => setShowForm((v) => !v)}
                  className="px-5 py-3 rounded-full bg-[#FFE135] keep-dark-ink text-[#14100D] font-extrabold text-xs sm:text-sm inline-flex items-center gap-2 hover:brightness-105 transition-all shadow-md cursor-pointer"
                >
                  <MessageSquarePlus className="w-4 h-4" />
                  <span>{showForm ? 'Fermer le formulaire' : 'Laisser un avis'}</span>
                </button>
              )}
            </div>
          </div>
        </Reveal>

        {submittedMsg && (
          <div className="p-4 rounded-2xl bg-[#EEF4EC] border border-[#C9DEC3] text-[#3B5434] text-xs sm:text-sm font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" /> {submittedMsg}
          </div>
        )}

        {/* Inline Customer Review Submission Form */}
        {showForm && config?.allowSubmissions !== false && (
          <form
            onSubmit={handleSubmit}
            className="washi-card rounded-3xl p-5 sm:p-6 space-y-4 max-w-3xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-serif-display font-bold text-xl">Partagez votre expérience</h3>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => {
                  const active = star <= (hoverRating || rating);
                  return (
                    <button
                      key={star}
                      type="button"
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setRating(star)}
                      className="p-1 cursor-pointer transition-transform hover:scale-110"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          active ? 'text-[#FFE135] fill-[#FFE135]' : 'text-[#78716C]/40'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Votre nom *"
                className="px-4 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E8E2D6] text-xs sm:text-sm focus:outline-none focus:border-[#FFE135]"
              />
              <input
                type="text"
                value={dish}
                onChange={(e) => setDish(e.target.value)}
                placeholder="Plat goûté (ex : LB Noodles Spécial)"
                className="px-4 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E8E2D6] text-xs sm:text-sm focus:outline-none focus:border-[#FFE135]"
              />
            </div>

            <textarea
              rows={3}
              required
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Qu’avez-vous pensé du goût, de la fraîcheur et de la livraison ? *"
              className="w-full px-4 py-3 rounded-xl bg-[#FAF8F4] border border-[#E8E2D6] text-xs sm:text-sm focus:outline-none focus:border-[#FFE135]"
            />

            <div className="flex justify-end">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-[#E1381F] hover:bg-[#C92F19] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" /> Publier mon avis
              </button>
            </div>
          </form>
        )}

        {/* Reviews Grid */}
        {publishedReviews.length === 0 ? (
          <div className="washi-card rounded-3xl p-10 text-center text-sm text-[#78716C]">
            Soyez le premier à laisser un avis sur LUNCH BOX !
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            {publishedReviews.map((rev, idx) => (
              <Reveal key={rev.id} delay={(idx % 4) * 65} y={24}>
                <article className="washi-card washi-card-hover rounded-2xl p-5 h-full flex flex-col justify-between gap-4 relative">
                  <Quote className="w-7 h-7 text-[#FFE135]/20 absolute top-4 right-4 pointer-events-none" />

                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`w-3.5 h-3.5 ${
                              s <= rev.rating
                                ? 'text-[#FFE135] fill-[#FFE135]'
                                : 'text-[#78716C]/30'
                            }`}
                          />
                        ))}
                      </div>
                      {rev.featured && (
                        <span className="px-2 py-0.5 rounded-full bg-[#FFE135] keep-dark-ink text-[#14100D] text-[9px] font-extrabold uppercase tracking-wider">
                          Top Avis
                        </span>
                      )}
                    </div>

                    <p className="text-xs sm:text-sm leading-relaxed">“{rev.comment}”</p>

                    {rev.dish && (
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#FAF8F4] border border-[#E8E2D6] text-[11px] font-semibold text-[#78716C]">
                        {rev.dish}
                      </span>
                    )}
                  </div>

                  <div className="space-y-2.5 pt-3 border-t border-[#E8E2D6]">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-serif-display font-bold">{rev.name}</span>
                      <span className="text-[11px] text-[#78716C]">
                        {new Date(rev.createdAt).toLocaleDateString('fr-FR')}
                      </span>
                    </div>

                    {rev.reply && (
                      <div className="p-3 rounded-xl bg-[#FAF8F4] border border-[#E8E2D6] text-[11px] leading-relaxed">
                        <span className="font-bold text-[#E1381F] block mb-0.5">
                          Réponse de LUNCH BOX :
                        </span>
                        <span className="text-[#78716C]">{rev.reply}</span>
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
